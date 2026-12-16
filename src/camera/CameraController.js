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

// 運転席ビュー限定・大型HUDサイドミラーPiP用カメラ配置仕様
export const HUD_MIRROR_CONFIG = {
  fov: 38,
  leftFov: 46,
  mountHeightM: 1.72,
  leftMountHeightM: 1.80,
  mountOffsetZFromFrontAxleM: -0.55,
  leftMountForwardOfFrontZ: 0.70,
  sideOutM: 0.18,
  leftSideOutM: 0.34,
  lookDownY: 0.12,
  leftLookDownY: 0.35,
  lookBackZ: -1.6,
  leftLookOutM: 1.30,
  leftLookBackZ: -0.80,
};

// 運転席ビュー限定・リバース連動バックモニター仕様（RP4対応 320x240 RenderTarget / 広角110°）
export const BACK_MONITOR_CONFIG = {
  width: 320,
  height: 240,
  fov: 110,
  near: 0.15,
  far: 45,
  mountHeightM: 2.92,
  mountRearOffsetM: 0.04,
  lookBackDistM: 4.5,
  lookDownY: 0.0,
};

// 運転席カメラのピッチ追従率（勾配65%追従 / 35%水平維持 + エアサス揺動反映）
export const COCKPIT_PITCH_CONFIG = {
  followRatio: 0.65,
  horizonRatio: 0.35,
  suspPitchGain: 1.35,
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
      this._createMirrorRig('right', HUD_MIRROR_CONFIG.fov, busModel.mirrors.rightMirror),
      this._createMirrorRig('left', HUD_MIRROR_CONFIG.leftFov, busModel.mirrors.leftMirror),
      this._createMirrorRig('under', 62, busModel.mirrors.underMirror),
    ];
    this._mirrorCycleIdx = 0;

    // 運転席HUDオーバーレイ(PiP)用の鏡像ブリットシーン＆正射影カメラ
    this._hudBlitCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this._hudBlitLeft = this._createMirrorBlitPass('left', this.getMirrorRig('left'));
    this._hudBlitRight = this._createMirrorBlitPass('right', this.getMirrorRig('right'));

    // リバース連動バックモニター用RenderTarget＆鏡像ブリットパス
    this._reverseActive = false;
    this.cockpitPitchRad = 0;
    this.backMonitorRig = this._createBackMonitorRig();
    this._hudBlitBack = this._createMirrorBlitPass('back', this.backMonitorRig);
  }

  _createBackMonitorRig() {
    const rt = new THREE.WebGLRenderTarget(BACK_MONITOR_CONFIG.width, BACK_MONITOR_CONFIG.height, {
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
    const cam = new THREE.PerspectiveCamera(
      BACK_MONITOR_CONFIG.fov,
      BACK_MONITOR_CONFIG.width / BACK_MONITOR_CONFIG.height,
      BACK_MONITOR_CONFIG.near,
      BACK_MONITOR_CONFIG.far
    );
    cam.layers.enableAll();
    return { id: 'backMonitor', rt, cam };
  }

  getMirrorRig(id) {
    return this.mirrorRigs.find((r) => r.id === id) || null;
  }

  _createMirrorBlitPass(id, rig) {
    const scene = new THREE.Scene();
    const geo = new THREE.PlaneGeometry(2, 2);
    const uvAttr = geo.getAttribute('uv');
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setX(i, 1 - uvAttr.getX(i));
    }
    uvAttr.needsUpdate = true;
    const mat = new THREE.MeshBasicMaterial({
      map: rig?.rt?.texture || null,
      toneMapped: false,
      depthTest: false,
      depthWrite: false,
    });
    const quad = new THREE.Mesh(geo, mat);
    quad.name = `hudMirrorBlit_${id}`;
    quad.userData.mirrored = true;
    scene.add(quad);
    return { id, scene, geo, mat, quad };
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
    cam.layers.enableAll();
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
    this._reverseActive = Boolean(physics?.reverseMode);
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
      // 運転席カメラは車体・路面ピッチを65%追従（35%水平維持）＋勾配変化点のサスペンションピッチ反映
      const cockpitPitch =
        roadPitch * COCKPIT_PITCH_CONFIG.followRatio +
        (physics.pitch || 0) * COCKPIT_PITCH_CONFIG.suspPitchGain;
      this.cockpitPitchRad = cockpitPitch;
      const lookSinP = Math.sin(cockpitPitch);
      const lookCosP = Math.cos(cockpitPitch);
      const fwdDist = 20.0;
      const relY = -0.62;
      const localPy = relY * lookCosP - fwdDist * lookSinP;
      const localPz = relY * lookSinP + fwdDist * lookCosP;
      const lookTarget = new THREE.Vector3(
        eye.x + 0.04 * cosH + localPz * sinH,
        eye.y + localPy,
        eye.z - 0.04 * sinH + localPz * cosH
      );
      this.mainCamera.position.copy(eye);
      this.mainCamera.lookAt(lookTarget);
      const kneelRoll = (physics.kneelingAmount || 0) * (this.spec.physics?.kneelingRoll || 0) * 0.85;
      if (Math.abs(kneelRoll) > 1e-4) {
        this.mainCamera.rotateZ(kneelRoll);
      }
      this.mainCamera.fov = 68;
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

    // コックピット視点時のみミラーRenderTargetを更新（俯瞰等の別視点では負荷・描画ともオフ）
    if (this.mirrorsEnabled && this.mode === 'cockpit') {
      if (!this._mirrorsInitialized) {
        for (const rig of this.mirrorRigs) {
          this._renderMirror(rig, toWorld);
        }
        this._mirrorsInitialized = true;
        this._mirrorFrameCount = 1;
      } else if (this.mirrorFrameSkip <= 1) {
        // 標準60fps設定時は左右大型HUDミラーを毎フレーム更新
        this._renderMirror(this.mirrorRigs[0], toWorld);
        this._renderMirror(this.mirrorRigs[1], toWorld);
        this._mirrorFrameCount++;
      } else {
        if (this._mirrorFrameCount % this.mirrorFrameSkip === 0) {
          const rig = this.mirrorRigs[this._mirrorCycleIdx];
          this._mirrorCycleIdx = (this._mirrorCycleIdx + 1) % this.mirrorRigs.length;
          this._renderMirror(rig, toWorld);
        }
        this._mirrorFrameCount++;
      }
    }

    // 運転席ビュー＋リバースギヤ(R)連動時のみバックモニター映像を更新
    if (this.isBackMonitorVisible(physics)) {
      this._renderBackMonitor(toWorld);
    }
  }

  _renderBackMonitor(toWorld) {
    const rig = this.backMonitorRig;
    if (!rig) return;
    const dim = this.spec.dimensions;
    const mountY = Math.min(dim.height - 0.1, BACK_MONITOR_CONFIG.mountHeightM);
    const mountZ = -dim.rearOverhang + BACK_MONITOR_CONFIG.mountRearOffsetM;
    const lookZ = -dim.rearOverhang - BACK_MONITOR_CONFIG.lookBackDistM;
    rig.cam.position.copy(toWorld(0, mountY, mountZ));
    rig.cam.lookAt(toWorld(0, BACK_MONITOR_CONFIG.lookDownY, lookZ));

    const prevVisibility = this.mirrorRigs.map((r) => ({
      surface: r.mirrorObj.surface.visible,
      housing: r.mirrorObj.housing.visible,
    }));
    const prevTarget = this.renderer.getRenderTarget();
    const hadShadowMap = Boolean(this.renderer.shadowMap);
    const prevShadowAuto = hadShadowMap ? this.renderer.shadowMap.autoUpdate : false;

    try {
      this.busModel.setMirrorCaptureMode?.(true);
      for (const r of this.mirrorRigs) {
        r.mirrorObj.surface.visible = false;
        r.mirrorObj.housing.visible = false;
      }
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = false;
      this.renderer.setRenderTarget(rig.rt);
      this.renderer.clear();
      this.renderer.render(this.scene, rig.cam);
    } finally {
      this.busModel.setMirrorCaptureMode?.(false);
      this.renderer.setRenderTarget(prevTarget);
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = prevShadowAuto;
      this.mirrorRigs.forEach((r, idx) => {
        r.mirrorObj.surface.visible = prevVisibility[idx].surface;
        r.mirrorObj.housing.visible = prevVisibility[idx].housing;
      });
    }
  }

  _renderMirror(rig, toWorld) {
    const dim = this.spec.dimensions;
    const halfW = dim.width * 0.5;
    const frontZ = dim.wheelbase + dim.frontOverhang;
    const mountY = HUD_MIRROR_CONFIG.mountHeightM;
    const mountZ = dim.wheelbase + HUD_MIRROR_CONFIG.mountOffsetZFromFrontAxleM;
    const sideOut = HUD_MIRROR_CONFIG.sideOutM;

    if (rig.id === 'right') {
      const pos = toWorld(-(halfW + sideOut), mountY, mountZ);
      const look = toWorld(-(halfW + 0.42), HUD_MIRROR_CONFIG.lookDownY, HUD_MIRROR_CONFIG.lookBackZ);
      rig.cam.position.copy(pos);
      rig.cam.lookAt(look);
    } else if (rig.id === 'left') {
      const leftPos = toWorld(
        halfW + HUD_MIRROR_CONFIG.leftSideOutM,
        HUD_MIRROR_CONFIG.leftMountHeightM,
        frontZ + HUD_MIRROR_CONFIG.leftMountForwardOfFrontZ
      );
      const leftLook = toWorld(
        halfW + HUD_MIRROR_CONFIG.leftLookOutM,
        HUD_MIRROR_CONFIG.leftLookDownY,
        HUD_MIRROR_CONFIG.leftLookBackZ
      );
      rig.cam.position.copy(leftPos);
      rig.cam.lookAt(leftLook);
    } else {
      // 左アンダーミラー：左前バンパー下と左縁石を見下ろす
      const pos = toWorld(halfW + 0.18, dim.floorHeight + 2.08, frontZ + 0.54);
      const look = toWorld(halfW + 0.35, 0.0, frontZ - 0.85);
      rig.cam.position.copy(pos);
      rig.cam.lookAt(look);
    }

    // サイドミラー描画中は車体側面と後輪タイヤが一時的に映るよう切り替え、ミラー面自体は非表示化
    const prevVisibility = this.mirrorRigs.map((r) => ({
      surface: r.mirrorObj.surface.visible,
      housing: r.mirrorObj.housing.visible,
    }));
    const prevTarget = this.renderer.getRenderTarget();
    const hadShadowMap = Boolean(this.renderer.shadowMap);
    const prevShadowAuto = hadShadowMap ? this.renderer.shadowMap.autoUpdate : false;

    try {
      this.busModel.setMirrorCaptureMode?.(true);
      for (const r of this.mirrorRigs) {
        r.mirrorObj.surface.visible = false;
        r.mirrorObj.housing.visible = false;
      }
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = false;

      this.renderer.setRenderTarget(rig.rt);
      this.renderer.clear();
      this.renderer.render(this.scene, rig.cam);
    } finally {
      this.busModel.setMirrorCaptureMode?.(false);
      this.renderer.setRenderTarget(prevTarget);
      if (hadShadowMap) this.renderer.shadowMap.autoUpdate = prevShadowAuto;
      this.mirrorRigs.forEach((r, idx) => {
        r.mirrorObj.surface.visible = prevVisibility[idx].surface;
        r.mirrorObj.housing.visible = prevVisibility[idx].housing;
      });
    }
  }

  isHudMirrorsVisible() {
    return !this.topDownActive && this.mode === 'cockpit' && this.mirrorsEnabled;
  }

  isBackMonitorVisible(physics = null) {
    const rev = physics ? Boolean(physics.reverseMode) : this._reverseActive;
    return !this.topDownActive && this.mode === 'cockpit' && rev;
  }

  _computeDefaultBackMonitorRect(viewWidth, viewHeight) {
    const w = Math.round(Math.max(168, Math.min(256, viewWidth * 0.19)));
    const h = Math.round((w * 3) / 4);
    const x = Math.round(Math.max(14, viewWidth * 0.16));
    const y = Math.round(Math.max(16, viewHeight * 0.28));
    return { x, y, width: w, height: h };
  }

  /**
   * 運転席ビュー + リバース(R)時限定で、ダッシュボード上部のバックモニター映像を鏡像PiP描画する
   */
  renderBackMonitor(viewWidth, viewHeight, rect = null, physics = null) {
    if (!this.isBackMonitorVisible(physics)) return false;
    const rig = this.backMonitorRig;
    const blit = this._hudBlitBack;
    if (!rig || !blit) return false;
    const safeW = Math.max(1, Math.round(viewWidth || 1280));
    const safeH = Math.max(1, Math.round(viewHeight || 720));
    const resolved = rect || this._computeDefaultBackMonitorRect(safeW, safeH);
    const { x, y, width, height } = resolved;
    if (width <= 2 || height <= 2) return false;

    const targetAspect = width / height;
    if (Math.abs(rig.cam.aspect - targetAspect) > 1e-3) {
      rig.cam.aspect = targetAspect;
      rig.cam.updateProjectionMatrix();
    }

    const prevAutoClear = this.renderer.autoClear;
    try {
      this.renderer.autoClear = false;
      this.renderer.setScissorTest?.(true);
      this.renderer.setViewport?.(x, y, width, height);
      this.renderer.setScissor?.(x, y, width, height);
      this.renderer.clearDepth?.();
      this.renderer.render(blit.scene, this._hudBlitCamera);
    } finally {
      if (prevAutoClear !== undefined) this.renderer.autoClear = prevAutoClear;
      this.renderer.setScissorTest?.(false);
      this.renderer.setViewport?.(0, 0, safeW, safeH);
    }
    return true;
  }

  _computeDefaultHudMirrorRects(viewWidth, viewHeight) {
    const w = Math.round(Math.max(112, Math.min(184, viewWidth * 0.135)));
    const h = Math.round(Math.max(240, Math.min(400, viewHeight * 0.44)));
    const marginX = 14;
    const y = Math.round(Math.max(16, viewHeight * 0.48 - h * 0.5));
    return {
      left: { x: marginX, y, width: w, height: h },
      right: { x: Math.max(0, Math.round(viewWidth - marginX - w)), y, width: w, height: h },
    };
  }

  /**
   * 運転席ビュー限定で、renderer.setViewport / setScissor を用いて
   * 画面左右端に鏡像の縦長大型サイドミラー映像をPiPオーバーレイ描画する
   */
  renderHudMirrors(viewWidth, viewHeight, rects = null) {
    if (!this.isHudMirrorsVisible()) return false;
    const safeW = Math.max(1, Math.round(viewWidth || 1280));
    const safeH = Math.max(1, Math.round(viewHeight || 720));
    const resolved = rects || this._computeDefaultHudMirrorRects(safeW, safeH);

    const passes = [
      { rect: resolved.left, rig: this.getMirrorRig('left'), blit: this._hudBlitLeft },
      { rect: resolved.right, rig: this.getMirrorRig('right'), blit: this._hudBlitRight },
    ];

    const prevAutoClear = this.renderer.autoClear;
    try {
      this.renderer.autoClear = false;
      this.renderer.setScissorTest?.(true);
      for (const p of passes) {
        if (!p.rect || !p.rig || !p.blit) continue;
        const { x, y, width, height } = p.rect;
        if (width <= 2 || height <= 2) continue;
        const targetAspect = width / height;
        if (Math.abs(p.rig.cam.aspect - targetAspect) > 1e-3) {
          p.rig.cam.aspect = targetAspect;
          p.rig.cam.updateProjectionMatrix();
        }
        this.renderer.setViewport?.(x, y, width, height);
        this.renderer.setScissor?.(x, y, width, height);
        this.renderer.clearDepth?.();
        this.renderer.render(p.blit.scene, this._hudBlitCamera);
      }
    } finally {
      if (prevAutoClear !== undefined) this.renderer.autoClear = prevAutoClear;
      this.renderer.setScissorTest?.(false);
      this.renderer.setViewport?.(0, 0, safeW, safeH);
    }
    return true;
  }

  dispose() {
    for (const rig of this.mirrorRigs) {
      rig.rt.dispose();
    }
    this.backMonitorRig?.rt.dispose();
    this._hudBlitLeft?.geo.dispose();
    this._hudBlitLeft?.mat.dispose();
    this._hudBlitRight?.geo.dispose();
    this._hudBlitRight?.mat.dispose();
    this._hudBlitBack?.geo.dispose();
    this._hudBlitBack?.mat.dispose();
  }
}
