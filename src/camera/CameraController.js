import * as THREE from 'three';

export const CAMERA_MODES = ['cockpit', 'chase', 'curb', 'bumper'];
export const CAMERA_LABELS = {
  cockpit: '運転席',
  chase: '後方追跡',
  curb: '左側面(正着)',
  bumper: 'フロント',
  ortho: '俯瞰視点(トップダウン)',
};
export const ORTHO_ZOOM_MIN = 4.5;
export const ORTHO_ZOOM_MAX = 70.0;

// Android (Mali-G77 / OpenGL ES) で確実に描画可能な2のべき乗 RenderTarget 構成
export const MIRROR_RT_CONFIG = {
  width: 256,
  height: 512,
  type: THREE.UnsignedByteType,
  format: THREE.RGBAFormat,
  minFilter: THREE.LinearFilter,
  magFilter: THREE.LinearFilter,
  generateMipmaps: false,
  samples: 0,
  depthBuffer: true,
  stencilBuffer: false,
};

export class CameraController {
  constructor(renderer, scene, busModel, spec, quality = 'standard', options = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.busModel = busModel;
    this.spec = spec;
    this.quality = quality;
    this.modeIndex = 0;
    this.mode = CAMERA_MODES[0];

    const aspect =
      typeof window !== 'undefined'
        ? window.innerWidth / Math.max(1, window.innerHeight)
        : 16 / 9;
    this.mainCamera = new THREE.PerspectiveCamera(62, aspect, 0.12, 1600);
    this.defaultOrthoZoom = Number.isFinite(options.orthoZoom) ? options.orthoZoom : 15.0;
    this.orthoZoom = this.defaultOrthoZoom;
    this.orthoHeightM = Number.isFinite(options.orthoHeightM) ? options.orthoHeightM : 32.0;
    this.orthoPitchDeg = Number.isFinite(options.orthoPitchDeg) ? options.orthoPitchDeg : 80.0;
    this.orthoAspect = aspect;
    this.orthoCamera = new THREE.OrthographicCamera(
      -this.orthoZoom * aspect,
      this.orthoZoom * aspect,
      this.orthoZoom,
      -this.orthoZoom,
      0.5,
      400
    );
    this.orthoCamera.up.set(0, 0, -1);
    this.topDownActive = Boolean(options.initialTopDown);
    this.orthoFollow = true;
    this.orthoTargetX = 0;
    this.orthoTargetY = 0;
    this.orthoTargetZ = 0;
    this._orthoHeading = 0;

    // モバイル/low画質でもミラーは無効化せず、描画距離(far)とフレーム間引きで負荷を調整する
    this.mirrorsEnabled = true;
    this.mirrorFar = options.mirrorFar ?? (quality === 'low' ? 125 : 150);
    this.mirrorFrameSkip = Math.max(1, options.mirrorFrameSkip ?? (quality === 'low' ? 2 : 1));
    this._mirrorFrameCount = 0;
    this._mirrorsInitialized = false;

    this.mirrorRigs = [
      this._createMirrorRig('right', 42, busModel.mirrors.rightMirror),
      this._createMirrorRig('left', 44, busModel.mirrors.leftMirror),
      this._createMirrorRig('under', 62, busModel.mirrors.underMirror),
    ];
    this._mirrorCycleIdx = 0;
  }

  _createMirrorRig(id, fov, mirrorObj) {
    const rt = new THREE.WebGLRenderTarget(MIRROR_RT_CONFIG.width, MIRROR_RT_CONFIG.height, {
      type: MIRROR_RT_CONFIG.type,
      format: MIRROR_RT_CONFIG.format,
      minFilter: MIRROR_RT_CONFIG.minFilter,
      magFilter: MIRROR_RT_CONFIG.magFilter,
      generateMipmaps: MIRROR_RT_CONFIG.generateMipmaps,
      samples: MIRROR_RT_CONFIG.samples,
      depthBuffer: MIRROR_RT_CONFIG.depthBuffer,
      stencilBuffer: MIRROR_RT_CONFIG.stencilBuffer,
    });
    rt.texture.wrapS = THREE.ClampToEdgeWrapping;
    rt.texture.wrapT = THREE.ClampToEdgeWrapping;
    rt.texture.generateMipmaps = false;
    rt.texture.colorSpace = THREE.NoColorSpace;

    mirrorObj.surfaceMat.map = rt.texture;
    mirrorObj.surfaceMat.color.setHex(0xffffff);
    mirrorObj.surfaceMat.needsUpdate = true;

    const camAspect = mirrorObj.aspect || MIRROR_RT_CONFIG.width / MIRROR_RT_CONFIG.height;
    const cam = new THREE.PerspectiveCamera(fov, camAspect, 0.15, this.mirrorFar);
    return { id, rt, cam, mirrorObj };
  }

  toggleMode() {
    if (this.topDownActive) {
      this.topDownActive = false;
      return this.mode;
    }
    this.modeIndex = (this.modeIndex + 1) % CAMERA_MODES.length;
    this.mode = CAMERA_MODES[this.modeIndex];
    return this.mode;
  }

  setMode(mode) {
    if (mode === 'ortho') {
      this.setTopDown(true);
      return;
    }
    const idx = CAMERA_MODES.indexOf(mode);
    if (idx >= 0) {
      this.topDownActive = false;
      this.modeIndex = idx;
      this.mode = mode;
    }
  }

  setTopDown(active) {
    this.topDownActive = Boolean(active);
    return this.topDownActive;
  }

  toggleTopDown() {
    this.topDownActive = !this.topDownActive;
    return this.topDownActive;
  }

  resetToOverhead() {
    this.topDownActive = true;
    this.orthoFollow = true;
    this.setOrthoZoom(this.defaultOrthoZoom);
    return true;
  }

  setOrthoFollow(follow) {
    this.orthoFollow = Boolean(follow);
    return this.orthoFollow;
  }

  toggleOrthoFollow() {
    this.orthoFollow = !this.orthoFollow;
    return this.orthoFollow;
  }

  setOrthoZoom(halfHeightM) {
    this.orthoZoom = Math.max(ORTHO_ZOOM_MIN, Math.min(ORTHO_ZOOM_MAX, Number(halfHeightM) || 16.0));
    this._syncOrthoFrustum();
    return this.orthoZoom;
  }

  adjustOrthoZoom(factor) {
    return this.setOrthoZoom(this.orthoZoom * factor);
  }

  panOrtho(dxPx, dyPx, viewportHeight = 720) {
    if (this.orthoFollow) {
      this.orthoFollow = false;
    }
    const worldPerPx = (this.orthoZoom * 2) / Math.max(1, viewportHeight);
    const h = this._orthoHeading || 0;
    const fwdX = Math.sin(h);
    const fwdZ = Math.cos(h);
    const rightX = -fwdZ;
    const rightZ = fwdX;
    this.orthoTargetX -= (rightX * dxPx - fwdX * dyPx) * worldPerPx;
    this.orthoTargetZ -= (rightZ * dxPx - fwdZ * dyPx) * worldPerPx;
  }

  _syncOrthoFrustum() {
    const hw = this.orthoZoom * this.orthoAspect;
    const hh = this.orthoZoom;
    this.orthoCamera.left = -hw;
    this.orthoCamera.right = hw;
    this.orthoCamera.top = hh;
    this.orthoCamera.bottom = -hh;
    this.orthoCamera.updateProjectionMatrix();
  }

  getActiveCamera() {
    return this.topDownActive ? this.orthoCamera : this.mainCamera;
  }

  getActiveModeKey() {
    return this.topDownActive ? 'ortho' : this.mode;
  }

  onResize(width, height) {
    const aspect = width / Math.max(1, height);
    this.mainCamera.aspect = aspect;
    this.mainCamera.updateProjectionMatrix();
    this.orthoAspect = aspect;
    this._syncOrthoFrustum();
  }

  update(physics, renderDt = 1 / 60) {
    const activeView = this.topDownActive ? 'ortho' : this.mode;
    this.busModel.setViewMode?.(activeView);
    const dim = this.spec.dimensions;
    const sinH = Math.sin(physics.heading);
    const cosH = Math.cos(physics.heading);
    const roadPitch = physics.roadPitch || 0;
    const sinP = Math.sin(roadPitch);
    const cosP = Math.cos(roadPitch);
    const baseY = Math.max(
      physics.y,
      Number.isFinite(physics.roadSurfaceY) ? physics.roadSurfaceY : (physics.roadSample?.y ?? physics.y)
    );
    const kneelY = -physics.kneelingAmount * this.spec.physics.kneelingDrop;

    const toWorld = (lx, ly, lz) => {
      const py = ly * cosP - lz * sinP;
      const pz = ly * sinP + lz * cosP;
      return new THREE.Vector3(
        physics.x + lx * cosH + pz * sinH,
        baseY + py + kneelY,
        physics.z - lx * sinH + pz * cosH
      );
    };

    if (this.topDownActive) {
      if (this.orthoFollow) {
        const bodyCenter = toWorld(0, 0, dim.wheelbase * 0.5);
        this.orthoTargetX = bodyCenter.x;
        this.orthoTargetY = baseY;
        this.orthoTargetZ = bodyCenter.z;
        this._orthoHeading = physics.heading || 0;
      }
      const h = Math.max(20, this.orthoHeightM ?? 32.0);
      const pitchDeg = Math.max(60, Math.min(89.5, this.orthoPitchDeg ?? 80.0));
      const pitchRad = (pitchDeg * Math.PI) / 180;
      const backDist = h / Math.tan(pitchRad);
      const oh = this._orthoHeading || 0;
      const fwdX = Math.sin(oh);
      const fwdZ = Math.cos(oh);
      this.orthoCamera.position.set(
        this.orthoTargetX - fwdX * backDist,
        this.orthoTargetY + h,
        this.orthoTargetZ - fwdZ * backDist
      );
      this.orthoCamera.up.set(fwdX, 0, fwdZ);
      this.orthoCamera.lookAt(this.orthoTargetX, this.orthoTargetY, this.orthoTargetZ);
      this._syncOrthoFrustum();
      return;
    }

    if (this.mode === 'cockpit') {
      const ds = this.spec.driverSeat;
      const eye = toWorld(ds.x, ds.y, ds.z);
      // 前方＋少し下向き（フロントガラス＋ダッシュボード＋路面白線を見渡す）
      const lookTarget = toWorld(ds.x + 0.08, ds.y - 0.72, ds.z + 18.0);
      this.mainCamera.position.copy(eye);
      this.mainCamera.lookAt(lookTarget);
      this.mainCamera.fov = 66;
      this.mainCamera.updateProjectionMatrix();
    } else if (this.mode === 'chase') {
      const eye = toWorld(0, dim.height + 2.15, -dim.rearOverhang - 7.8);
      const lookTarget = toWorld(0, 1.75, dim.wheelbase + 4.5);
      const clampedRenderDt = Math.min(0.05, Math.max(0.001, renderDt));
      const followAlpha = 1 - Math.exp(-17.26 * clampedRenderDt);
      this.mainCamera.position.lerp(eye, followAlpha);
      this.mainCamera.lookAt(lookTarget);
      this.mainCamera.fov = 58;
      this.mainCamera.updateProjectionMatrix();
    } else if (this.mode === 'curb') {
      // 左側面（正着確認用：左前輪と中扉・縁石が一目で見える）
      const eye = toWorld(dim.width * 0.5 + 1.65, 2.35, dim.wheelbase + 2.6);
      const lookTarget = toWorld(dim.width * 0.5 - 0.15, 0.35, 1.2);
      this.mainCamera.position.copy(eye);
      this.mainCamera.lookAt(lookTarget);
      this.mainCamera.fov = 56;
      this.mainCamera.updateProjectionMatrix();
    } else {
      // bumper
      const frontZ = dim.wheelbase + dim.frontOverhang;
      const eye = toWorld(0, 1.35, frontZ + 0.25);
      const lookTarget = toWorld(0, 1.15, frontZ + 20.0);
      this.mainCamera.position.copy(eye);
      this.mainCamera.lookAt(lookTarget);
      this.mainCamera.fov = 64;
      this.mainCamera.updateProjectionMatrix();
    }

    // コックピット視点時のみミラーRenderTargetを更新
    if (this.mirrorsEnabled && this.mode === 'cockpit') {
      if (!this._mirrorsInitialized) {
        // 初回フレームは全3枚を即時描画して未初期化の黒画面を防ぐ
        for (const rig of this.mirrorRigs) {
          this._renderMirror(rig, toWorld);
        }
        this._mirrorsInitialized = true;
        this._mirrorFrameCount = 1;
      } else {
        if (this._mirrorFrameCount % this.mirrorFrameSkip === 0) {
          const rig = this.mirrorRigs[this._mirrorCycleIdx];
          this._mirrorCycleIdx = (this._mirrorCycleIdx + 1) % this.mirrorRigs.length;
          this._renderMirror(rig, toWorld);
        }
        this._mirrorFrameCount++;
      }
    }
  }

  _renderMirror(rig, toWorld) {
    const dim = this.spec.dimensions;
    const halfW = dim.width * 0.5;
    const frontZ = dim.wheelbase + dim.frontOverhang;

    if (rig.id === 'right') {
      const pos = toWorld(-halfW - 0.28, dim.floorHeight + 1.85, frontZ + 0.15);
      const look = toWorld(-halfW - 0.9, 1.25, -4.0);
      rig.cam.position.copy(pos);
      rig.cam.lookAt(look);
    } else if (rig.id === 'left') {
      const pos = toWorld(halfW + 0.24, dim.floorHeight + 1.9, frontZ + 0.45);
      const look = toWorld(halfW + 0.85, 1.15, -4.2);
      rig.cam.position.copy(pos);
      rig.cam.lookAt(look);
    } else {
      // 左アンダーミラー：左前バンパー下と左縁石を見下ろす
      const pos = toWorld(halfW + 0.18, dim.floorHeight + 2.08, frontZ + 0.54);
      const look = toWorld(halfW + 0.35, 0.0, frontZ - 0.85);
      rig.cam.position.copy(pos);
      rig.cam.lookAt(look);
    }

    // Mali-G77等モバイルGPUでのフィードバックループ防止：ミラー描画中は全ミラーメッシュを非表示化
    const prevVisibility = this.mirrorRigs.map((r) => ({
      surface: r.mirrorObj.surface.visible,
      housing: r.mirrorObj.housing.visible,
    }));
    const prevTarget = this.renderer.getRenderTarget();
    const hadShadowMap = Boolean(this.renderer.shadowMap);
    const prevShadowAuto = hadShadowMap ? this.renderer.shadowMap.autoUpdate : false;

    try {
      for (const r of this.mirrorRigs) {
        r.mirrorObj.surface.visible = false;
        r.mirrorObj.housing.visible = false;
      }
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = false;

      this.renderer.setRenderTarget(rig.rt);
      this.renderer.clear();
      this.renderer.render(this.scene, rig.cam);
    } finally {
      this.renderer.setRenderTarget(prevTarget);
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = prevShadowAuto;
      this.mirrorRigs.forEach((r, idx) => {
        r.mirrorObj.surface.visible = prevVisibility[idx].surface;
        r.mirrorObj.housing.visible = prevVisibility[idx].housing;
      });
    }
  }

  dispose() {
    for (const rig of this.mirrorRigs) {
      rig.rt.dispose();
    }
  }
}
