import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { computeAckermannWheelAngles } from './BusSpecs.js';
import {
  createSotetsuSideTexture,
  createSotetsuFrontRearTexture,
  DynamicDestinationSign,
  DynamicGlbEmissiveSign,
  DynamicDashboardPanel,
  DynamicFareDisplay,
} from './BusTextures.js';

/**
 * 中扉（戸袋引き込み式・前方スライド内引戸）の開度 [0..1] に応じたオフセットを算出する。
 * 1) 奥行き（X）: 車体外板より -0.05m 内側（一段へこんだ戸袋位置）を維持（外側張り出しなし）
 * 2) スライド（Z）: 車両前方（+Z / 側面LED方向幕の裏側方向）へ 0.95m 平行スライド
 */
export function computeMidDoorSlideOffset(openRatio) {
  const r = Math.max(0, Math.min(1, Number.isFinite(openRatio) ? openRatio : 0));
  return {
    offsetX: -0.05,
    offsetZ: r === 0 ? 0 : r * 0.95,
  };
}

export function buildBusModel(spec) {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const exteriorGroup = new THREE.Group();
  const fallbackExteriorGroup = new THREE.Group();
  const lampOverlayGroup = new THREE.Group();
  const cockpitGroup = new THREE.Group();
  const cockpitFrameGroup = new THREE.Group();
  const cockpitMirrorsGroup = new THREE.Group();
  cockpitFrameGroup.visible = false;
  cockpitMirrorsGroup.visible = false;
  cockpitGroup.add(cockpitFrameGroup, cockpitMirrorsGroup);
  bodyGroup.add(exteriorGroup, fallbackExteriorGroup, lampOverlayGroup, cockpitGroup);

  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const bodyCenterZ = (rearZ + frontZ) * 0.5;
  const floorY = dim.floorHeight;
  const roofY = dim.height;

  const sideTex = createSotetsuSideTexture(spec);
  const frontTex = createSotetsuFrontRearTexture(spec, false);
  const rearTex = createSotetsuFrontRearTexture(spec, true);
  const destSign = new DynamicDestinationSign();
  const glbEmissiveSign = new DynamicGlbEmissiveSign();
  const dashPanel = new DynamicDashboardPanel(spec.id);
  const fareDisplay = new DynamicFareDisplay();

  const whiteMat = new THREE.MeshLambertMaterial({ color: spec.colors.bodyWhite });
  const darkMat = new THREE.MeshLambertMaterial({ color: spec.colors.darkTrim });
  const dashMat = new THREE.MeshLambertMaterial({ color: spec.colors.dashBase });
  const glassMat = new THREE.MeshLambertMaterial({
    color: '#93c5fd',
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const sideGlassMat = new THREE.MeshLambertMaterial({
    color: '#1e293b',
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // === A) GLB外部モデル読込＋動的テクスチャ差し替え（GIMP編集対応） ===
  let glbLoaded = false;
  let glbMaterial = null;
  let currentViewMode = 'cockpit';
  let mirrorCaptureMode = false;
  const texLoader = new THREE.TextureLoader();

  const applyDynamicEmissive = (dest) => {
    if (dest) glbEmissiveSign.update(dest);
    if (!glbMaterial) return;
    glbMaterial.emissiveMap = glbEmissiveSign.texture;
    glbMaterial.emissive = new THREE.Color('#ffffff');
    glbMaterial.emissiveIntensity = 1.1;
    glbMaterial.needsUpdate = true;
  };

  const originalDestUpdate = destSign.update.bind(destSign);
  destSign.update = (dest) => {
    originalDestUpdate(dest);
    applyDynamicEmissive(dest);
  };

  const syncViewVisibility = () => {
    const isCockpit = currentViewMode === 'cockpit';
    const showExterior = mirrorCaptureMode || !isCockpit;
    cockpitGroup.visible = isCockpit && !mirrorCaptureMode;
    cockpitFrameGroup.visible = false;
    cockpitMirrorsGroup.visible = false;
    exteriorGroup.visible = showExterior && glbLoaded;
    fallbackExteriorGroup.visible = showExterior && !glbLoaded;
    wheelRootGroup.visible = showExterior && !glbLoaded;
    lampOverlayGroup.visible = showExterior;
  };

  if (typeof window !== 'undefined') {
    try {
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        './models/sotetsu_bus.glb',
        (gltf) => {
          const model = gltf.scene;
          // ローカル -X がフロント、-Y(Three.js +Z) が左側面 → Y軸 +90°回転で +Z 前方, +X 左側面
          model.rotation.y = Math.PI / 2;
          model.updateMatrixWorld(true);

          const box = new THREE.Box3().setFromObject(model);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const targetLen = dim.length;
          const scale = size.z > 0.1 ? targetLen / size.z : 1;
          model.scale.setScalar(scale);
          model.updateMatrixWorld(true);

          const scaledBox = new THREE.Box3().setFromObject(model);
          const scaledCenter = new THREE.Vector3();
          scaledBox.getCenter(scaledCenter);
          model.position.x -= scaledCenter.x;
          model.position.y -= scaledBox.min.y;
          model.position.z += bodyCenterZ - scaledCenter.z;

          model.traverse((child) => {
            if (!child.isMesh) return;
            child.castShadow = true;
            // 曲面ボディのセルフシャドウによる斜め縞（シャドウアクネ）を防止
            child.receiveShadow = false;
            const mat = child.material;
            if (mat && (mat.name === 'ToeiBus' || !glbMaterial)) {
              glbMaterial = mat;
              // 外部PNGを動的差し替え（後からGIMPで public/textures/sotetsu_baseColor.png を直接編集可能）
              const dynamicBase = texLoader.load('./textures/sotetsu_baseColor.png', () => {
                mat.needsUpdate = true;
              });
              dynamicBase.flipY = false;
              dynamicBase.colorSpace = THREE.SRGBColorSpace;
              dynamicBase.anisotropy = 4;
              mat.map = dynamicBase;
              mat.metalness = 0.12;
              mat.roughness = 0.58;
              applyDynamicEmissive(null);
            }
          });

          exteriorGroup.add(model);
          glbLoaded = true;
          syncViewVisibility();
        },
        undefined,
        () => {
          // GLB読み込み不可時はプロシージャル外装へ自動フォールバック
          glbLoaded = false;
          syncViewVisibility();
        }
      );
    } catch {
      glbLoaded = false;
      syncViewVisibility();
    }
  }

  // === B) プロシージャル外装（ロード中・フォールバック用） ===
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(dim.width - 0.04, 0.14, dim.length - 0.1), darkMat);
  floorMesh.position.set(0, floorY, bodyCenterZ);
  fallbackExteriorGroup.add(floorMesh);

  const roofMesh = new THREE.Mesh(new THREE.BoxGeometry(dim.width - 0.06, 0.16, dim.length - 0.2), whiteMat);
  roofMesh.position.set(0, roofY - 0.08, bodyCenterZ);
  fallbackExteriorGroup.add(roofMesh);

  const rightLowerSide = new THREE.Mesh(
    new THREE.PlaneGeometry(dim.length, 1.32),
    new THREE.MeshLambertMaterial({ map: sideTex, side: THREE.DoubleSide })
  );
  rightLowerSide.rotation.y = -Math.PI / 2;
  rightLowerSide.position.set(-halfW, floorY + 0.66, bodyCenterZ);
  fallbackExteriorGroup.add(rightLowerSide);

  const frontDoorZ = spec.doors.frontZ;
  const midDoorZ = spec.doors.midZ;
  const leftSideMat = new THREE.MeshLambertMaterial({ map: sideTex });
  [
    { z0: rearZ, z1: midDoorZ - 0.72 },
    { z0: midDoorZ + 0.72, z1: frontDoorZ - 0.58 },
    { z0: frontDoorZ + 0.58, z1: frontZ },
  ].forEach((seg) => {
    const segLen = Math.max(0.2, seg.z1 - seg.z0);
    const cz = (seg.z0 + seg.z1) * 0.5;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.24, segLen), leftSideMat);
    panel.position.set(halfW - 0.03, floorY + 0.62, cz);
    fallbackExteriorGroup.add(panel);
  });

  const frontLower = new THREE.Mesh(
    new THREE.BoxGeometry(dim.width, 1.18, 0.14),
    new THREE.MeshLambertMaterial({ map: frontTex })
  );
  frontLower.position.set(0, floorY + 0.59, frontZ - 0.05);
  fallbackExteriorGroup.add(frontLower);

  const rearPanel = new THREE.Mesh(
    new THREE.BoxGeometry(dim.width, dim.height - floorY, 0.12),
    new THREE.MeshLambertMaterial({ map: rearTex })
  );
  rearPanel.position.set(0, floorY + (dim.height - floorY) * 0.5, rearZ + 0.06);
  fallbackExteriorGroup.add(rearPanel);

  // 可動前扉・中扉（フォールバック用）
  const doorMat = new THREE.MeshLambertMaterial({ color: '#e2e8f0' });
  const frontDoorGroup = new THREE.Group();
  frontDoorGroup.position.set(halfW - 0.02, floorY, frontDoorZ);
  frontDoorGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.05, 1.08), doorMat));
  const midDoorGroup = new THREE.Group();
  midDoorGroup.position.set(halfW - 0.05, floorY, midDoorZ);
  midDoorGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.05, 1.38), doorMat));
  fallbackExteriorGroup.add(frontDoorGroup, midDoorGroup);

  // === D) リア尾灯・ブレーキ・バック灯・ウインカー・乗降中表示灯 ===
  const makeGlowPlane = (w, h, colorHex, zRotY = 0, map = null) => {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      map,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.rotation.y = zRotY;
    mesh.visible = false;
    lampOverlayGroup.add(mesh);
    return { mesh, mat };
  };

  const sRatio = dim.length / 10.43;
  // 実車 rearOverhang / frontOverhang に合わせて確実に外表面へ露出させる
  const zRearGlow = rearZ + 0.086 * sRatio - 0.018;
  const zRearBumperGlow = rearZ - 0.018;
  const zFrontGlow = frontZ - 0.070 * sRatio + 0.018;

  // テールランプ（尾灯）兼ブレーキランプ（常時表示、通常走行時は暗赤0x880000/0.6、ブレーキ・駐車時は鮮烈赤0xff1100/2.2）
  const tailBrakeMat = new THREE.MeshStandardMaterial({
    color: 0x660000,
    emissive: 0x880000,
    emissiveIntensity: 0.6,
    roughness: 0.25,
    metalness: 0.05,
    toneMapped: false,
  });
  const makeEmissiveLamp = (w, h, mat, zRotY = Math.PI, visible = true) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.rotation.y = zRotY;
    mesh.visible = visible;
    lampOverlayGroup.add(mesh);
    return { mesh, mat };
  };

  // 左コンビランプ (外側=ウインカー橙 +0.954, 内側=尾灯/ブレーキ赤 +0.830)
  const leftRearWinkerGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff9c1a', Math.PI);
  leftRearWinkerGlow.mesh.position.set(0.954 * sRatio, 1.185 * sRatio, zRearGlow);
  const leftBrakeGlow = makeEmissiveLamp(0.115 * sRatio, 0.185 * sRatio, tailBrakeMat, Math.PI, true);
  leftBrakeGlow.mesh.position.set(0.830 * sRatio, 1.185 * sRatio, zRearGlow);

  // 右コンビランプ (内側=尾灯/ブレーキ赤 -0.700, 外側=ウインカー橙 -0.824)
  const rightBrakeGlow = makeEmissiveLamp(0.115 * sRatio, 0.185 * sRatio, tailBrakeMat, Math.PI, true);
  rightBrakeGlow.mesh.position.set(-0.700 * sRatio, 1.185 * sRatio, zRearGlow);
  const rightRearWinkerGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff9c1a', Math.PI);
  rightRearWinkerGlow.mesh.position.set(-0.824 * sRatio, 1.185 * sRatio, zRearGlow);

  // バックランプ（Rギヤ時のみ白色 0xffffff / 1.8 で点灯）
  const reverseMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0xffffff,
    emissiveIntensity: 0,
    roughness: 0.2,
    metalness: 0.05,
    toneMapped: false,
  });
  const leftReverseGlow = makeEmissiveLamp(0.21 * sRatio, 0.11 * sRatio, reverseMat, Math.PI, false);
  leftReverseGlow.mesh.position.set(0.911 * sRatio, 0.504 * sRatio, zRearBumperGlow);
  const rightReverseGlow = makeEmissiveLamp(0.21 * sRatio, 0.11 * sRatio, reverseMat, Math.PI, false);
  rightReverseGlow.mesh.position.set(-0.802 * sRatio, 0.504 * sRatio, zRearBumperGlow);

  // 乗降中表示灯（背面左下・左側面：前扉または中扉開時にグリーンLED発光 0x00e64d/1.8、全閉時は消灯）
  const buildJoukouchuTextures = () => {
    if (typeof document === 'undefined') return { onTex: null, offTex: null };
    const mk = (bg, fg, border) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 160;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 64, 160);
      ctx.strokeStyle = border;
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, 60, 156);
      ctx.fillStyle = fg;
      ctx.font = 'bold 36px "Noto Sans JP", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('乗', 32, 34);
      ctx.fillText('降', 32, 80);
      ctx.fillText('中', 32, 126);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    return {
      onTex: mk('#064e3b', '#00ff55', '#00e64d'),
      offTex: mk('#0c1f17', '#2b4f3f', '#334155'),
    };
  };
  const { onTex: jkOnTex, offTex: jkOffTex } = buildJoukouchuTextures();
  const joukouchuMat = new THREE.MeshStandardMaterial({
    color: 0x1f3a2e,
    map: jkOffTex,
    emissive: 0x000000,
    emissiveMap: null,
    emissiveIntensity: 0,
    roughness: 0.3,
    metalness: 0.05,
    toneMapped: false,
  });
  const joukouchuGlow = makeEmissiveLamp(0.16 * sRatio, 0.39 * sRatio, joukouchuMat, Math.PI, true);
  joukouchuGlow.mesh.position.set(1.096 * sRatio, 0.806 * sRatio, zRearGlow);
  const sideJoukouchuGlow = makeEmissiveLamp(0.32 * sRatio, 0.14 * sRatio, joukouchuMat, Math.PI / 2, true);
  sideJoukouchuGlow.mesh.position.set(halfW + 0.016, roofY - 0.56, midDoorZ);
  let prevJoukouchuOn = null;

  // GLB/フォールバック両対応のドア開口・ステップ足元ライト演出（乗降視認性向上）
  const doorOpeningMat = new THREE.MeshBasicMaterial({
    color: 0x0b1318,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const frontDoorOpening = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.98), doorOpeningMat);
  frontDoorOpening.rotation.y = Math.PI / 2;
  frontDoorOpening.position.set(halfW + 0.014, floorY + 1.0, frontDoorZ);
  frontDoorOpening.visible = false;

  const glbMidDoorZ = bodyCenterZ - 0.750 * sRatio;
  const midDoorOpeningMat = new THREE.MeshBasicMaterial({
    color: 0x0b1318,
    transparent: true,
    opacity: 0.90,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const midDoorOpening = new THREE.Mesh(new THREE.PlaneGeometry(1.12 * sRatio, 1.94 * sRatio), midDoorOpeningMat);
  midDoorOpening.rotation.y = Math.PI / 2;
  midDoorOpening.position.set(halfW - 0.095, 1.267 * sRatio, glbMidDoorZ);
  midDoorOpening.visible = false;

  // GLB/フォールバック両対応 戸袋引き込み式・前方スライド内引戸（外板より -0.05m 内側を保ち前方 +Z へ 0.95m スライド）
  const midSlideDoorGroup = new THREE.Group();
  midSlideDoorGroup.position.set(halfW - 0.05, 0, glbMidDoorZ);
  midSlideDoorGroup.userData.glbMidDoorZ = glbMidDoorZ;
  midSlideDoorGroup.visible = false;
  const slideBaseY = 0.29 * sRatio;
  const slideLowerMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 0.72 * sRatio, 1.12 * sRatio),
    new THREE.MeshLambertMaterial({ color: '#e2e8f0' })
  );
  slideLowerMesh.position.set(0, slideBaseY + 0.36 * sRatio, 0);
  const slideOrangeBand = new THREE.Mesh(
    new THREE.BoxGeometry(0.038, 0.30 * sRatio, 1.12 * sRatio),
    new THREE.MeshLambertMaterial({ color: '#ea580c' })
  );
  slideOrangeBand.position.set(0, slideBaseY + 0.42 * sRatio, 0);
  const slideUpperFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.036, 1.22 * sRatio, 1.12 * sRatio),
    new THREE.MeshLambertMaterial({ color: '#1e293b' })
  );
  slideUpperFrame.position.set(0, slideBaseY + 1.33 * sRatio, 0);
  const slideWindowGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.040, 1.00 * sRatio, 0.94 * sRatio),
    new THREE.MeshLambertMaterial({ color: '#0f172a' })
  );
  slideWindowGlass.position.set(0, slideBaseY + 1.35 * sRatio, 0);
  midSlideDoorGroup.add(slideLowerMesh, slideOrangeBand, slideUpperFrame, slideWindowGlass);

  const stepGlowMat = new THREE.MeshBasicMaterial({
    color: 0xfef3c7,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const frontStepGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.22), stepGlowMat);
  frontStepGlow.rotation.x = -Math.PI / 2;
  frontStepGlow.rotation.z = Math.PI / 2;
  frontStepGlow.position.set(halfW - 0.06, floorY - 0.14, frontDoorZ);
  frontStepGlow.visible = false;

  const midStepGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.22), stepGlowMat);
  midStepGlow.rotation.x = -Math.PI / 2;
  midStepGlow.rotation.z = Math.PI / 2;
  midStepGlow.position.set(halfW - 0.06, floorY - 0.14, midDoorZ);
  midStepGlow.visible = false;

  lampOverlayGroup.add(frontDoorOpening, midDoorOpening, midSlideDoorGroup, frontStepGlow, midStepGlow);

  // フロントウィンカー発光プレーン（透明発光）
  const frontLeftWinkerGlow = makeGlowPlane(0.16 * sRatio, 0.12 * sRatio, '#ff9c1a', 0);
  frontLeftWinkerGlow.mesh.position.set(0.96 * sRatio, 0.62 * sRatio, zFrontGlow);
  const frontRightWinkerGlow = makeGlowPlane(0.16 * sRatio, 0.12 * sRatio, '#ff9c1a', 0);
  frontRightWinkerGlow.mesh.position.set(-0.96 * sRatio, 0.62 * sRatio, zFrontGlow);

  const headlightMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const winkerLeftMat = new THREE.MeshBasicMaterial({ color: '#451a03' });
  const winkerRightMat = new THREE.MeshBasicMaterial({ color: '#451a03' });
  const brakeLightMat = tailBrakeMat;

  // === C) コックピット視点専用内装（運転席 右側 x = -0.68） ===
  // 視界を遮る Aピラー・上部枠・運賃箱・車体側小ミラーは専用グループで非表示化し、広い前方視界を確保する
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(dim.width - 0.22, 1.44), glassMat);
  windshield.position.set(0, floorY + 1.92, frontZ - 0.04);
  if (spec.id === 'aerostar') windshield.rotation.x = -0.09;
  cockpitFrameGroup.add(windshield);

  const pillarGeo = new THREE.BoxGeometry(0.11, 1.62, 0.14);
  const leftPillar = new THREE.Mesh(pillarGeo, darkMat);
  leftPillar.position.set(halfW - 0.06, floorY + 1.94, frontZ - 0.08);
  const rightPillar = new THREE.Mesh(pillarGeo, darkMat);
  rightPillar.position.set(-halfW + 0.06, floorY + 1.94, frontZ - 0.08);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(dim.width, 0.28, 0.18), darkMat);
  topBar.position.set(0, roofY - 0.16, frontZ - 0.08);
  cockpitFrameGroup.add(leftPillar, rightPillar, topBar);

  const cockpitZ = spec.driverSeat.z;
  const driverX = spec.driverSeat.x;

  const dashBody = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.55, 0.62), dashMat);
  dashBody.position.set(driverX + 0.15, floorY + 0.82, cockpitZ + 0.55);
  cockpitGroup.add(dashBody);

  const meterMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.62, 0.27),
    new THREE.MeshBasicMaterial({ map: dashPanel.texture })
  );
  meterMesh.position.set(driverX, floorY + 1.13, cockpitZ + 0.44);
  meterMesh.rotation.y = Math.PI;
  meterMesh.rotation.x = -0.25;
  cockpitGroup.add(meterMesh);

  const steeringGroup = new THREE.Group();
  steeringGroup.position.set(driverX, floorY + 1.02, cockpitZ + 0.26);
  steeringGroup.rotation.x = -0.68;
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.46, 10), darkMat);
  column.rotation.x = Math.PI / 2;
  column.position.z = 0.22;
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.024, 8, 24), darkMat);
  const spoke1 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.036, 0.025), darkMat);
  const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.24, 0.025), darkMat);
  spoke2.position.y = -0.11;
  const hornCap = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.04, 12), darkMat);
  hornCap.rotation.x = Math.PI / 2;
  steeringGroup.add(column, wheelRim, spoke1, spoke2, hornCap);
  cockpitGroup.add(steeringGroup);

  const winkerLever = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.02), darkMat);
  winkerLever.position.set(driverX - 0.14, floorY + 1.0, cockpitZ + 0.34);
  cockpitGroup.add(winkerLever);

  const fareBox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.34, 0.1), darkMat);
  fareBox.position.set(0.18, roofY - 0.56, frontZ - 0.48);
  const fareScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.28),
    new THREE.MeshBasicMaterial({ map: fareDisplay.texture })
  );
  fareScreen.rotation.y = Math.PI;
  fareScreen.position.set(0.18, roofY - 0.56, frontZ - 0.535);
  cockpitFrameGroup.add(fareBox, fareScreen);

  // 車体側 3D ミラーは運転席ビュー時は非表示（HUD 左右サイドミラー PiP へ置換）
  const mirrorArmMat = new THREE.MeshLambertMaterial({ color: '#1e293b' });
  const createMirrorHousing = (x, y, z, w, h, name) => {
    const housing = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.06), mirrorArmMat);
    housing.position.set(x, y, z);
    const surfaceMat = new THREE.MeshBasicMaterial({ color: '#64748b' });
    // GLES/Mali-G77互換のためRenderTarget側でRepeatWrapping+負repeatを使わずジオメトリUVのU軸を直接反転
    const mirrorGeo = new THREE.PlaneGeometry(w, h);
    const uvAttr = mirrorGeo.getAttribute('uv');
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setX(i, 1 - uvAttr.getX(i));
    }
    uvAttr.needsUpdate = true;
    const surface = new THREE.Mesh(mirrorGeo, surfaceMat);
    surface.rotation.y = Math.PI;
    surface.position.set(x, y, z - 0.035);
    surface.name = name;
    cockpitMirrorsGroup.add(housing, surface);
    return { housing, surface, surfaceMat, aspect: w / h };
  };

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), mirrorArmMat);
  rightArm.position.set(-halfW - 0.14, floorY + 1.96, frontZ + 0.08);
  cockpitMirrorsGroup.add(rightArm);
  const rightMirror = createMirrorHousing(-halfW - 0.24, floorY + 1.82, frontZ + 0.14, 0.22, 0.36, 'mirrorRight');

  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.42), mirrorArmMat);
  leftArm.position.set(halfW + 0.12, floorY + 2.08, frontZ + 0.22);
  cockpitMirrorsGroup.add(leftArm);
  const leftMirror = createMirrorHousing(halfW + 0.22, floorY + 1.88, frontZ + 0.42, 0.22, 0.38, 'mirrorLeft');

  const underArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.22), mirrorArmMat);
  underArm.position.set(halfW + 0.14, floorY + 2.18, frontZ + 0.44);
  cockpitMirrorsGroup.add(underArm);
  const underMirror = createMirrorHousing(halfW + 0.18, floorY + 2.10, frontZ + 0.52, 0.22, 0.22, 'mirrorUnder');

  // 4輪タイヤ（フォールバック用）
  const wheelRootGroup = new THREE.Group();
  root.add(wheelRootGroup);
  const tireMat = new THREE.MeshLambertMaterial({ color: '#18181b' });
  const rimMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
  const tireGeo = new THREE.CylinderGeometry(dim.wheelRadius, dim.wheelRadius, dim.wheelWidth, 18);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(dim.wheelRadius * 0.56, dim.wheelRadius * 0.56, dim.wheelWidth + 0.02, 12);
  rimGeo.rotateZ(Math.PI / 2);

  const makeWheel = (wx, wz) => {
    const pivot = new THREE.Group();
    pivot.position.set(wx, dim.wheelRadius, wz);
    const spinGroup = new THREE.Group();
    spinGroup.add(new THREE.Mesh(tireGeo, tireMat), new THREE.Mesh(rimGeo, rimMat));
    pivot.add(spinGroup);
    wheelRootGroup.add(pivot);
    return { pivot, spinGroup };
  };

  const halfTrack = dim.trackWidth * 0.5;
  const wheels = {
    fl: makeWheel(halfTrack, dim.wheelbase),
    fr: makeWheel(-halfTrack, dim.wheelbase),
    rl: makeWheel(halfTrack, 0),
    rr: makeWheel(-halfTrack, 0),
  };

  const headSpot = new THREE.SpotLight('#fffbeb', 0, 55, Math.PI / 4, 0.5);
  headSpot.position.set(0, floorY + 0.6, frontZ + 0.1);
  headSpot.target.position.set(0, 0, frontZ + 22);
  bodyGroup.add(headSpot, headSpot.target);

  syncViewVisibility();

  return {
    root,
    bodyGroup,
    exteriorGroup,
    fallbackExteriorGroup,
    wheelRootGroup,
    cockpitGroup,
    cockpitFrameGroup,
    cockpitMirrorsGroup,
    destSign,
    dashPanel,
    fareDisplay,
    wheels,
    steeringGroup,
    winkerLever,
    frontDoorGroup,
    midDoorGroup,
    midSlideDoorGroup,
    mirrors: { rightMirror, leftMirror, underMirror },
    lights: {
      headlightMat,
      winkerLeftMat,
      winkerRightMat,
      brakeLightMat,
      tailBrakeMat,
      reverseMat,
      joukouchuMat,
      leftBrakeGlow,
      rightBrakeGlow,
      leftReverseGlow,
      rightReverseGlow,
      joukouchuGlow,
      sideJoukouchuGlow,
      headSpot,
    },
    setViewMode(mode) {
      if (currentViewMode !== mode) {
        currentViewMode = mode;
        syncViewVisibility();
      }
    },
    setMirrorCaptureMode(active) {
      const next = Boolean(active);
      if (mirrorCaptureMode !== next) {
        mirrorCaptureMode = next;
        syncViewVisibility();
      }
    },
    updateVisuals(physics, winkerState, blinkOn) {
      const roadY = Number.isFinite(physics.roadSurfaceY)
        ? physics.roadSurfaceY
        : (physics.roadSample?.y ?? physics.y);
      const safeY = Math.max(physics.y, roadY);
      root.position.set(physics.x, safeY, physics.z);
      root.rotation.set(physics.roadPitch || 0, physics.heading, 0);

      const kneelDrop = physics.kneelingAmount * spec.physics.kneelingDrop;
      bodyGroup.position.y = -kneelDrop;
      bodyGroup.rotation.x = physics.pitch;
      bodyGroup.rotation.z = -physics.roll;

      const spin = physics.wheelSpin;
      const ack =
        physics.ackermannWheels ||
        computeAckermannWheelAngles(physics.steerAngle, dim.wheelbase, dim.treadFront ?? dim.trackWidth);
      wheels.fl.pivot.rotation.y = -ack.left;
      wheels.fr.pivot.rotation.y = -ack.right;
      wheels.fl.spinGroup.rotation.x = spin;
      wheels.fr.spinGroup.rotation.x = spin;
      wheels.rl.spinGroup.rotation.x = spin;
      wheels.rr.spinGroup.rotation.x = spin;

      steeringGroup.rotation.z = physics.steerWheelAngle;
      winkerLever.rotation.z = winkerState.right ? 0.25 : winkerState.left ? -0.25 : 0;

      const frontOpenRatio = Math.max(0, Math.min(1, physics.frontDoorOpen ?? 0));
      const midOpenRatio = Math.max(0, Math.min(1, physics.midDoorOpen ?? 0));
      const midOffset = computeMidDoorSlideOffset(midOpenRatio);
      const activeMidDoorZ = glbLoaded ? glbMidDoorZ : midDoorZ;
      frontDoorGroup.position.x = halfW - 0.02 + physics.frontDoorOpen * 0.16;
      frontDoorGroup.position.z = frontDoorZ + physics.frontDoorOpen * 0.72;
      midDoorGroup.position.x = halfW + midOffset.offsetX;
      midDoorGroup.position.z = midDoorZ + midOffset.offsetZ;
      midDoorGroup.rotation.y = 0;

      midSlideDoorGroup.visible = midOpenRatio > 0.02;
      midSlideDoorGroup.position.x = halfW + midOffset.offsetX;
      midSlideDoorGroup.position.z = activeMidDoorZ + midOffset.offsetZ;
      midSlideDoorGroup.rotation.y = 0;

      frontDoorOpening.visible = frontOpenRatio > 0.05;
      frontDoorOpening.scale.x = Math.max(0.05, frontOpenRatio);
      frontStepGlow.visible = frontOpenRatio > 0.15;
      midDoorOpening.position.x = glbLoaded ? halfW - 0.095 : halfW - 0.08;
      midDoorOpening.position.y = glbLoaded ? 1.267 * sRatio : floorY + 1.0;
      midDoorOpening.position.z = activeMidDoorZ;
      midDoorOpening.visible = midOpenRatio > 0.02;
      midDoorOpening.scale.x = 1;
      midStepGlow.position.z = activeMidDoorZ;
      midStepGlow.visible = midOpenRatio > 0.15;

      const leftOn = (winkerState.left || winkerState.hazard) && blinkOn;
      const rightOn = (winkerState.right || winkerState.hazard) && blinkOn;
      const hasEffectiveBrake = Number.isFinite(physics.effectiveBrake);
      const brakeOn = hasEffectiveBrake
        ? physics.effectiveBrake > 0.05 || Boolean(physics.parkingBrake) || Boolean(winkerState?.handbrake)
        : Boolean(winkerState?.braking || physics.parkingBrake);
      const revOn = Boolean(physics.reverseMode);
      const anyDoorOpen =
        (physics.frontDoorOpen ?? 0) > 0.05 ||
        (physics.midDoorOpen ?? 0) > 0.05 ||
        Boolean(physics.frontDoorTarget) ||
        Boolean(physics.midDoorTarget);
      const joukouchuOn = anyDoorOpen;

      const setGlow = (g, on, op = 0.88) => {
        g.mesh.visible = on;
        g.mat.opacity = on ? op : 0;
      };
      setGlow(leftRearWinkerGlow, leftOn, 0.92);
      setGlow(frontLeftWinkerGlow, leftOn, 0.9);
      setGlow(rightRearWinkerGlow, rightOn, 0.92);
      setGlow(frontRightWinkerGlow, rightOn, 0.9);

      // テールランプ（通常走行: 暗赤0x880000 / 強度0.6）＆ブレーキ・駐車ブレーキ（鮮烈赤0xff1100 / 強度2.2）
      leftBrakeGlow.mesh.visible = true;
      rightBrakeGlow.mesh.visible = true;
      if (brakeOn) {
        tailBrakeMat.color.setHex(0xff2200);
        tailBrakeMat.emissive.setHex(0xff1100);
        tailBrakeMat.emissiveIntensity = 2.2;
      } else {
        tailBrakeMat.color.setHex(0x660000);
        tailBrakeMat.emissive.setHex(0x880000);
        tailBrakeMat.emissiveIntensity = 0.6;
      }

      // バックランプ（Rギヤ時のみ白発光 0xffffff / 強度1.8）
      leftReverseGlow.mesh.visible = revOn;
      rightReverseGlow.mesh.visible = revOn;
      reverseMat.emissive.setHex(0xffffff);
      reverseMat.emissiveIntensity = revOn ? 1.8 : 0;

      // 乗降中表示灯（前扉または中扉が開いている間のみグリーンLED発光 0x00e64d / 強度1.8、両扉全閉時は消灯）
      joukouchuGlow.mesh.visible = true;
      sideJoukouchuGlow.mesh.visible = true;
      if (joukouchuOn) {
        joukouchuMat.map = jkOnTex;
        joukouchuMat.emissiveMap = jkOnTex;
        joukouchuMat.color.setHex(0x00ff55);
        joukouchuMat.emissive.setHex(0x00e64d);
        joukouchuMat.emissiveIntensity = 1.8;
      } else {
        joukouchuMat.map = jkOffTex;
        joukouchuMat.emissiveMap = null;
        joukouchuMat.color.setHex(0x1f3a2e);
        joukouchuMat.emissive.setHex(0x000000);
        joukouchuMat.emissiveIntensity = 0;
      }
      if (prevJoukouchuOn !== joukouchuOn) {
        prevJoukouchuOn = joukouchuOn;
        joukouchuMat.needsUpdate = true;
      }

      winkerLeftMat.color.setHex(leftOn ? 0xf59e0b : 0x451a03);
      winkerRightMat.color.setHex(rightOn ? 0xf59e0b : 0x451a03);
      headSpot.intensity = winkerState.headlights ? 2.2 : 0;

      dashPanel.update(
        {
          speedKmh: physics.speedKmh,
          rpm: physics.rpm,
          gear: physics.reverseMode ? 'R' : physics.gear,
          airPressureKpa: physics.airPressureKpa,
          doorOpen: physics.isDoorInterlocked(),
          kneeling: physics.kneelingTarget,
          winkerLeft: winkerState.left,
          winkerRight: winkerState.right,
          hazard: winkerState.hazard,
          winkerBlink: blinkOn,
        },
        false
      );
    },
  };
}
