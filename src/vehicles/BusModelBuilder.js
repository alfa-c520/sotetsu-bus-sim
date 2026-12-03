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

export function buildBusModel(spec) {
  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const exteriorGroup = new THREE.Group();
  const fallbackExteriorGroup = new THREE.Group();
  const cockpitGroup = new THREE.Group();
  bodyGroup.add(exteriorGroup, fallbackExteriorGroup, cockpitGroup);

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
    cockpitGroup.visible = isCockpit;
    exteriorGroup.visible = !isCockpit && glbLoaded;
    fallbackExteriorGroup.visible = !isCockpit && !glbLoaded;
    wheelRootGroup.visible = !isCockpit && !glbLoaded;
  };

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
  midDoorGroup.position.set(halfW - 0.02, floorY, midDoorZ);
  midDoorGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.05, 1.38), doorMat));
  fallbackExteriorGroup.add(frontDoorGroup, midDoorGroup);

  // === D) 純正コンビランプ・バンパーバック灯・乗降中ランプ発光プレーン ===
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
    exteriorGroup.add(mesh);
    return { mesh, mat };
  };

  const sRatio = dim.length / 10.43;
  const zRearGlow = -2.914 * sRatio - 0.015; // 背面GLB表面よりわずかに後方
  const zRearBumperGlow = -3.014 * sRatio;   // リアバンパー表面(-3.000)よりわずかに後方
  const zFrontGlow = 7.36 * sRatio + 0.015;  // 前面GLB表面よりわずかに前方

  // 左コンビランプ (外側=ウインカー橙 +0.954, 内側=ブレーキ赤 +0.830)
  const leftRearWinkerGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff9c1a', Math.PI);
  leftRearWinkerGlow.mesh.position.set(0.954 * sRatio, 1.185 * sRatio, zRearGlow);
  const leftBrakeGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff2626', Math.PI);
  leftBrakeGlow.mesh.position.set(0.830 * sRatio, 1.185 * sRatio, zRearGlow);

  // 右コンビランプ (内側=ブレーキ赤 -0.700, 外側=ウインカー橙 -0.824)
  const rightBrakeGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff2626', Math.PI);
  rightBrakeGlow.mesh.position.set(-0.700 * sRatio, 1.185 * sRatio, zRearGlow);
  const rightRearWinkerGlow = makeGlowPlane(0.115 * sRatio, 0.185 * sRatio, '#ff9c1a', Math.PI);
  rightRearWinkerGlow.mesh.position.set(-0.824 * sRatio, 1.185 * sRatio, zRearGlow);

  // バックランプ（リアバンパー左右の白レンズ位置へ移設、Rギヤ時のみ白発光）
  const leftReverseGlow = makeGlowPlane(0.21 * sRatio, 0.11 * sRatio, '#ffffff', Math.PI);
  leftReverseGlow.mesh.position.set(0.911 * sRatio, 0.504 * sRatio, zRearBumperGlow);
  const rightReverseGlow = makeGlowPlane(0.21 * sRatio, 0.11 * sRatio, '#ffffff', Math.PI);
  rightReverseGlow.mesh.position.set(-0.802 * sRatio, 0.504 * sRatio, zRearBumperGlow);

  // 乗降中表示灯（左下位置：前扉または中扉が開いている間のみ緑発光）
  const jkCanvas = document.createElement('canvas');
  jkCanvas.width = 64;
  jkCanvas.height = 160;
  const jkCtx = jkCanvas.getContext('2d');
  jkCtx.fillStyle = '#059669';
  jkCtx.fillRect(0, 0, 64, 160);
  jkCtx.fillStyle = '#ecfdf5';
  jkCtx.font = 'bold 36px "Noto Sans JP", sans-serif';
  jkCtx.textAlign = 'center';
  jkCtx.textBaseline = 'middle';
  jkCtx.fillText('乗', 32, 34);
  jkCtx.fillText('降', 32, 80);
  jkCtx.fillText('中', 32, 126);
  const jkTex = new THREE.CanvasTexture(jkCanvas);
  jkTex.colorSpace = THREE.SRGBColorSpace;
  const joukouchuGlow = makeGlowPlane(0.16 * sRatio, 0.39 * sRatio, '#ffffff', Math.PI, jkTex);
  joukouchuGlow.mesh.position.set(1.096 * sRatio, 0.806 * sRatio, zRearGlow);

  // フロントウィンカー発光プレーン（透明発光）
  const frontLeftWinkerGlow = makeGlowPlane(0.16 * sRatio, 0.12 * sRatio, '#ff9c1a', 0);
  frontLeftWinkerGlow.mesh.position.set(0.96 * sRatio, 0.62 * sRatio, zFrontGlow);
  const frontRightWinkerGlow = makeGlowPlane(0.16 * sRatio, 0.12 * sRatio, '#ff9c1a', 0);
  frontRightWinkerGlow.mesh.position.set(-0.96 * sRatio, 0.62 * sRatio, zFrontGlow);

  const headlightMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
  const winkerLeftMat = new THREE.MeshBasicMaterial({ color: '#451a03' });
  const winkerRightMat = new THREE.MeshBasicMaterial({ color: '#451a03' });
  const brakeLightMat = new THREE.MeshBasicMaterial({ color: '#7f1d1d' });

  // === C) コックピット視点専用内装（運転席 右側 x = -0.68） ===
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(dim.width - 0.22, 1.44), glassMat);
  windshield.position.set(0, floorY + 1.92, frontZ - 0.04);
  if (spec.id === 'aerostar') windshield.rotation.x = -0.09;
  cockpitGroup.add(windshield);

  const pillarGeo = new THREE.BoxGeometry(0.11, 1.62, 0.14);
  const leftPillar = new THREE.Mesh(pillarGeo, darkMat);
  leftPillar.position.set(halfW - 0.06, floorY + 1.94, frontZ - 0.08);
  const rightPillar = new THREE.Mesh(pillarGeo, darkMat);
  rightPillar.position.set(-halfW + 0.06, floorY + 1.94, frontZ - 0.08);
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(dim.width, 0.28, 0.18), darkMat);
  topBar.position.set(0, roofY - 0.16, frontZ - 0.08);
  cockpitGroup.add(leftPillar, rightPillar, topBar);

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
  cockpitGroup.add(fareBox, fareScreen);

  // 左右サイドミラー＆左アンダーミラー（コックピット視点で常時ライブ表示）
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
    cockpitGroup.add(housing, surface);
    return { housing, surface, surfaceMat, aspect: w / h };
  };

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), mirrorArmMat);
  rightArm.position.set(-halfW - 0.14, floorY + 1.96, frontZ + 0.08);
  cockpitGroup.add(rightArm);
  const rightMirror = createMirrorHousing(-halfW - 0.24, floorY + 1.82, frontZ + 0.14, 0.22, 0.36, 'mirrorRight');

  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.42), mirrorArmMat);
  leftArm.position.set(halfW + 0.12, floorY + 2.08, frontZ + 0.22);
  cockpitGroup.add(leftArm);
  const leftMirror = createMirrorHousing(halfW + 0.22, floorY + 1.88, frontZ + 0.42, 0.22, 0.38, 'mirrorLeft');

  const underArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.22), mirrorArmMat);
  underArm.position.set(halfW + 0.14, floorY + 2.18, frontZ + 0.44);
  cockpitGroup.add(underArm);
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
    cockpitGroup,
    destSign,
    dashPanel,
    fareDisplay,
    wheels,
    steeringGroup,
    winkerLever,
    frontDoorGroup,
    midDoorGroup,
    mirrors: { rightMirror, leftMirror, underMirror },
    lights: { headlightMat, winkerLeftMat, winkerRightMat, brakeLightMat, headSpot },
    setViewMode(mode) {
      if (currentViewMode !== mode) {
        currentViewMode = mode;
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

      frontDoorGroup.position.x = halfW - 0.02 + physics.frontDoorOpen * 0.16;
      frontDoorGroup.position.z = frontDoorZ + physics.frontDoorOpen * 0.72;
      midDoorGroup.position.x = halfW - 0.02 + physics.midDoorOpen * 0.08;
      midDoorGroup.position.z = midDoorZ - physics.midDoorOpen * 1.24;

      const leftOn = (winkerState.left || winkerState.hazard) && blinkOn;
      const rightOn = (winkerState.right || winkerState.hazard) && blinkOn;
      const brakeOn = Boolean(winkerState.braking);
      const revOn = Boolean(physics.reverseMode);
      const anyDoorOpen = physics.frontDoorOpen > 0.05 || physics.midDoorOpen > 0.05;

      const setGlow = (g, on, op = 0.88) => {
        g.mesh.visible = on;
        g.mat.opacity = on ? op : 0;
      };
      setGlow(leftBrakeGlow, brakeOn, 0.86);
      setGlow(rightBrakeGlow, brakeOn, 0.86);
      setGlow(leftRearWinkerGlow, leftOn, 0.92);
      setGlow(frontLeftWinkerGlow, leftOn, 0.9);
      setGlow(rightRearWinkerGlow, rightOn, 0.92);
      setGlow(frontRightWinkerGlow, rightOn, 0.9);
      setGlow(leftReverseGlow, revOn, 0.92);
      setGlow(rightReverseGlow, revOn, 0.92);
      setGlow(joukouchuGlow, anyDoorOpen, 0.95);

      winkerLeftMat.color.setHex(leftOn ? 0xf59e0b : 0x451a03);
      winkerRightMat.color.setHex(rightOn ? 0xf59e0b : 0x451a03);
      brakeLightMat.color.setHex(brakeOn ? 0xef4444 : 0x7f1d1d);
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
