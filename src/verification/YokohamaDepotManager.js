import * as THREE from 'three';
import { BUS_SPECS } from '../vehicles/BusSpecs.js';
import {
  createSotetsuSideTexture,
  createSotetsuFrontRearTexture,
} from '../vehicles/BusTextures.js';
import { SUN_SHADOW_CONFIG } from '../world/WorldBuilder.js';
import { BtoSSweepOverlay } from './BtoSSweepOverlay.js';
import {
  YOKOHAMA_DEPOT_META,
  DEPOT_SPAWN_POSE,
  createYokohamaDepotObstacles,
  generateDepotParkingLayout,
  computeDepotClearances,
  evaluateDepotParkingCompletion,
} from './YokohamaDepotLayout.js';

function createDepotSignTexture(title, sub, bg = '#0b6b46', subColor = '#a7f3d0') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 120);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 256, 46);
  ctx.fillStyle = subColor;
  ctx.font = 'bold 24px "Noto Sans JP", sans-serif';
  ctx.fillText(sub, 256, 92);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStallLabelTexture(stallId) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 192, 96);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(8, 12, 176, 72);
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.7)';
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 12, 176, 72);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 42px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(stallId, 96, 49);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSharedBusVisualAssets() {
  const assets = {};
  for (const busId of ['erga', 'aerostar']) {
    const spec = BUS_SPECS[busId];
    const sideTex = typeof document !== 'undefined' ? createSotetsuSideTexture(spec) : null;
    const frontTex = typeof document !== 'undefined' ? createSotetsuFrontRearTexture(spec, false) : null;
    const rearTex = typeof document !== 'undefined' ? createSotetsuFrontRearTexture(spec, true) : null;
    assets[busId] = {
      spec,
      whiteMat: new THREE.MeshLambertMaterial({ color: spec.colors.bodyWhite }),
      darkMat: new THREE.MeshLambertMaterial({ color: spec.colors.darkTrim }),
      glassMat: new THREE.MeshLambertMaterial({ color: '#1e293b' }),
      tireMat: new THREE.MeshLambertMaterial({ color: '#18181b' }),
      rimMat: new THREE.MeshLambertMaterial({ color: '#cbd5e1' }),
      sideMat: new THREE.MeshLambertMaterial({
        color: sideTex ? 0xffffff : spec.colors.bodyWhite,
        map: sideTex,
      }),
      frontMat: new THREE.MeshLambertMaterial({
        color: frontTex ? 0xffffff : spec.colors.bodyWhite,
        map: frontTex,
      }),
      rearMat: new THREE.MeshLambertMaterial({
        color: rearTex ? 0xffffff : spec.colors.bodyWhite,
        map: rearTex,
      }),
    };
  }
  return assets;
}

function buildStaticParkedBusMesh(parkedBus, sharedAssets) {
  const a = sharedAssets[parkedBus.busId] || sharedAssets.erga;
  const dim = a.spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const centerZ = (rearZ + frontZ) * 0.5;
  const floorY = dim.floorHeight;
  const roofY = dim.height;

  const root = new THREE.Group();
  root.rotation.order = 'YXZ';
  root.position.set(parkedBus.pose.x, 0, parkedBus.pose.z);
  root.rotation.y = parkedBus.pose.heading;

  // ボディコア
  const bodyMesh = new THREE.Mesh(
    new THREE.BoxGeometry(dim.width - 0.04, roofY - floorY - 0.08, dim.length - 0.04),
    a.darkMat
  );
  bodyMesh.position.set(0, floorY + (roofY - floorY) * 0.5, centerZ);
  root.add(bodyMesh);

  // 屋根（白）
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(dim.width - 0.06, 0.14, dim.length - 0.14),
    a.whiteMat
  );
  roof.position.set(0, roofY - 0.07, centerZ);
  root.add(roof);

  // 左右側面カラー板
  const sideH = 1.28;
  const sideGeo = new THREE.PlaneGeometry(dim.length - 0.06, sideH);
  const leftSide = new THREE.Mesh(sideGeo, a.sideMat);
  leftSide.rotation.y = Math.PI / 2;
  leftSide.position.set(halfW + 0.005, floorY + sideH * 0.5, centerZ);
  const rightSide = new THREE.Mesh(sideGeo, a.sideMat);
  rightSide.rotation.y = -Math.PI / 2;
  rightSide.position.set(-halfW - 0.005, floorY + sideH * 0.5, centerZ);
  root.add(leftSide, rightSide);

  // 前後パネル
  const frontPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(dim.width - 0.06, 1.24),
    a.frontMat
  );
  frontPanel.position.set(0, floorY + 0.62, frontZ + 0.005);
  const rearPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(dim.width - 0.06, roofY - floorY - 0.12),
    a.rearMat
  );
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, floorY + (roofY - floorY) * 0.5, rearZ - 0.005);
  root.add(frontPanel, rearPanel);

  // 前面ガラス＋側面窓帯
  const windshield = new THREE.Mesh(
    new THREE.PlaneGeometry(dim.width - 0.24, 1.10),
    a.glassMat
  );
  windshield.position.set(0, floorY + 1.85, frontZ + 0.008);
  root.add(windshield);

  // 左右ミラー（実寸位置：隣接クリアランス視認用）
  const mirrorGeo = new THREE.BoxGeometry(0.06, 0.34, 0.14);
  const leftMirror = new THREE.Mesh(mirrorGeo, a.darkMat);
  leftMirror.position.set(halfW + 0.20, floorY + 1.86, frontZ + 0.36);
  const rightMirror = new THREE.Mesh(mirrorGeo, a.darkMat);
  rightMirror.position.set(-(halfW + 0.25), floorY + 1.86, frontZ + 0.12);
  root.add(leftMirror, rightMirror);

  // 4輪タイヤ
  const wheelGeo = new THREE.CylinderGeometry(dim.wheelRadius, dim.wheelRadius, dim.wheelWidth, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const halfTrack = dim.trackWidth * 0.5;
  for (const [wx, wz] of [
    [halfTrack, dim.wheelbase],
    [-halfTrack, dim.wheelbase],
    [halfTrack, 0],
    [-halfTrack, 0],
  ]) {
    const w = new THREE.Mesh(wheelGeo, a.tireMat);
    w.position.set(wx, dim.wheelRadius, wz);
    root.add(w);
  }

  return root;
}

/**
 * 相鉄バス 横浜営業所（峰沢町）車庫入れ教習・検証 3Dシーン＆ロジック管理
 */
export class YokohamaDepotManager {
  constructor(scene, spec, depotRoute, quality = 'standard', options = {}) {
    this.scene = scene;
    this.spec = spec;
    this.route = depotRoute;
    this.quality = quality;
    this.areaFilter = options.areaFilter || 'all';
    this.onComplete = options.onComplete || null;

    this.rootGroup = new THREE.Group();
    this.rootGroup.name = 'yokohama_depot_root';
    this.scene.add(this.rootGroup);

    this.parkedGroup = new THREE.Group();
    this.parkedGroup.name = 'yokohama_depot_parked_buses';
    this.rootGroup.add(this.parkedGroup);

    this.guidesGroup = new THREE.Group();
    this.guidesGroup.name = 'yokohama_depot_guides';
    this.rootGroup.add(this.guidesGroup);

    this.sweepOverlay = new BtoSSweepOverlay(spec);
    this.scene.add(this.sweepOverlay.group);

    this.overlayVisible = true;
    this.obstacles = createYokohamaDepotObstacles();
    this.sharedBusAssets = createSharedBusVisualAssets();
    this.layout = null;

    // レーザー距離線（隣接バス + 背面フェンス）
    this.adjMeasureLine = this._createMeasureLine('#38bdf8');
    this.backMeasureLine = this._createMeasureLine('#f97316');
    this.rootGroup.add(this.adjMeasureLine, this.backMeasureLine);

    this.targetGuideMeshes = [];
    this.targetBadgeMat = null;

    this._buildLighting();
    this._buildYardAndFacilities();
    this.reroll(this.areaFilter, null, options.rng);
  }

  _createMeasureLine(colorHex) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const mat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.9,
      depthTest: false,
    });
    const line = new THREE.Line(geo, mat);
    line.renderOrder = 930;
    line.frustumCulled = false;
    line.visible = false;
    return line;
  }

  _buildLighting() {
    this.scene.background = new THREE.Color('#9ec5e8');
    this.scene.fog = new THREE.FogExp2('#b8d4ec', this.quality === 'low' ? 0.0022 : 0.0014);

    const hemi = new THREE.HemisphereLight('#dff0ff', '#4b5548', 0.95);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff7e8', 1.45);
    sun.position.set(SUN_SHADOW_CONFIG.offset.x, SUN_SHADOW_CONFIG.offset.y, SUN_SHADOW_CONFIG.offset.z);
    if (this.quality !== 'low') {
      sun.castShadow = true;
      sun.shadow.mapSize.set(SUN_SHADOW_CONFIG.mapSize, SUN_SHADOW_CONFIG.mapSize);
      sun.shadow.bias = SUN_SHADOW_CONFIG.bias;
      sun.shadow.normalBias = SUN_SHADOW_CONFIG.normalBias;
      sun.shadow.camera.near = SUN_SHADOW_CONFIG.near;
      sun.shadow.camera.far = SUN_SHADOW_CONFIG.far;
      const d = SUN_SHADOW_CONFIG.frustumHalfSize;
      sun.shadow.camera.left = -d;
      sun.shadow.camera.right = d;
      sun.shadow.camera.top = d;
      sun.shadow.camera.bottom = -d;
    }
    this.scene.add(sun);
    this.scene.add(sun.target);
    this.sunLight = sun;
  }

  _buildYardAndFacilities() {
    // 周囲緑地
    const grass = new THREE.Mesh(
      new THREE.PlaneGeometry(520, 420),
      new THREE.MeshLambertMaterial({ color: '#64765b' })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -0.04;
    this.rootGroup.add(grass);

    // 営業所メイン構内アスファルト (130m × 92m)
    const asphaltMat = new THREE.MeshLambertMaterial({ color: '#373e47' });
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(130.5, 92.5), asphaltMat);
    yard.rotation.x = -Math.PI / 2;
    yard.position.set(-1.0, 0.0, 0);
    yard.receiveShadow = true;
    this.rootGroup.add(yard);

    // 北東進入道路＋公道アプローチ
    const approachRoad = new THREE.Mesh(new THREE.PlaneGeometry(42.0, 22.0), asphaltMat);
    approachRoad.rotation.x = -Math.PI / 2;
    approachRoad.position.set(84.0, 0.002, -29.0);
    approachRoad.receiveShadow = true;
    this.rootGroup.add(approachRoad);

    // 進入ガイド白線
    const lineMat = new THREE.MeshBasicMaterial({ color: '#f1f5f9' });
    const yellowMat = new THREE.MeshBasicMaterial({ color: '#facc15' });
    const laneCenter = new THREE.Mesh(new THREE.PlaneGeometry(38.0, 0.16), yellowMat);
    laneCenter.rotation.x = -Math.PI / 2;
    laneCenter.position.set(82.0, 0.015, -29.0);
    this.rootGroup.add(laneCenter);

    // 全26枠の白線枠・枠番号ペイント
    for (const obs of this.obstacles) {
      if (obs.kind === 'building') {
        this._buildOfficeAndGarage(obs);
      } else if (obs.kind === 'carpark') {
        this._buildStaffCarpark(obs);
      } else if (obs.kind === 'facility') {
        this._buildWashAndFuelIsland(obs);
      } else if (obs.kind === 'back_fence' || obs.kind === 'fence') {
        this._buildFence(obs);
      }
    }

    // 東側ゲート門柱＆サイン
    const postGeo = new THREE.BoxGeometry(0.6, 2.8, 0.6);
    const postMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
    for (const gz of [-34.6, -19.2]) {
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(64.2, 1.4, gz);
      this.rootGroup.add(post);
    }
    const gateSignTex = createDepotSignTexture('相鉄バス 横浜営業所', '入口ゲート ▶ 車庫入れ検証');
    const gateSign = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.2, 5.2),
      new THREE.MeshBasicMaterial({ map: gateSignTex, color: gateSignTex ? 0xffffff : 0x0b6b46 })
    );
    gateSign.position.set(64.3, 2.2, -16.2);
    this.rootGroup.add(gateSign);
  }

  _buildOfficeAndGarage(obs) {
    const g = new THREE.Group();
    g.position.set(obs.cx, 0, obs.cz);

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width, obs.height, obs.depth),
      new THREE.MeshLambertMaterial({ color: '#dce3eb' })
    );
    wall.position.y = obs.height * 0.5;
    wall.castShadow = true;
    wall.receiveShadow = true;
    g.add(wall);

    // 2階窓帯
    const winBand = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width + 0.12, 1.5, obs.depth + 0.12),
      new THREE.MeshLambertMaterial({ color: '#334155' })
    );
    winBand.position.y = 5.4;
    g.add(winBand);

    // 整備工場シャッター3門（南側・東側側面）
    const shutterMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
    for (const sx of [-6.5, 0, 6.5]) {
      const shutter = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.8, 0.18), shutterMat);
      shutter.position.set(sx, 1.9, obs.depth * 0.5 + 0.04);
      g.add(shutter);
    }

    // 屋上「相鉄バス 横浜営業所」看板
    const signTex = createDepotSignTexture('相鉄バス 横浜営業所', '横浜市保土ケ谷区峰沢町112-1');
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 2.2, 13.5),
      new THREE.MeshBasicMaterial({ map: signTex, color: signTex ? 0xffffff : 0x0b6b46 })
    );
    board.position.set(obs.width * 0.5 - 0.5, obs.height + 1.1, 0);
    g.add(board);

    this.rootGroup.add(g);
  }

  _buildStaffCarpark(obs) {
    const g = new THREE.Group();
    g.position.set(obs.cx, 0, obs.cz);

    // 境界縁石アイランド
    const curb = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width, 0.18, obs.depth),
      new THREE.MeshLambertMaterial({ color: '#64748b' })
    );
    curb.position.y = 0.09;
    g.add(curb);

    const innerPad = new THREE.Mesh(
      new THREE.PlaneGeometry(obs.width - 0.8, obs.depth - 0.8),
      new THREE.MeshLambertMaterial({ color: '#475569' })
    );
    innerPad.rotation.x = -Math.PI / 2;
    innerPad.position.y = 0.19;
    g.add(innerPad);

    // 社員乗用車8台
    const carColors = ['#e2e8f0', '#94a3b8', '#1e293b', '#dc2626', '#2563eb', '#475569', '#f8fafc', '#0f766e'];
    const bodyGeo = new THREE.BoxGeometry(1.75, 1.15, 4.1);
    const cabinGeo = new THREE.BoxGeometry(1.55, 0.55, 2.1);
    for (let i = 0; i < 8; i++) {
      const car = new THREE.Group();
      const col = carColors[i % carColors.length];
      const cBody = new THREE.Mesh(bodyGeo, new THREE.MeshLambertMaterial({ color: col }));
      cBody.position.y = 0.65;
      const cRoof = new THREE.Mesh(cabinGeo, new THREE.MeshLambertMaterial({ color: '#1e293b' }));
      cRoof.position.y = 1.40;
      car.add(cBody, cRoof);
      car.position.set(-10.5 + i * 3.0, 0.19, i % 2 === 0 ? -2.2 : 2.2);
      g.add(car);
    }

    this.rootGroup.add(g);
  }

  _buildWashAndFuelIsland(obs) {
    const g = new THREE.Group();
    g.position.set(obs.cx, 0, obs.cz);

    const island = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width, 0.22, obs.depth),
      new THREE.MeshLambertMaterial({ color: '#94a3b8' })
    );
    island.position.y = 0.11;
    g.add(island);

    const canopy = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width - 0.6, 0.35, obs.depth - 0.4),
      new THREE.MeshLambertMaterial({ color: '#0369a1' })
    );
    canopy.position.y = 4.4;
    g.add(canopy);

    const pillarGeo = new THREE.CylinderGeometry(0.14, 0.16, 4.3, 8);
    const pillarMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1' });
    for (const px of [-4.5, 4.5]) {
      for (const pz of [-2.3, 2.3]) {
        const p = new THREE.Mesh(pillarGeo, pillarMat);
        p.position.set(px, 2.15, pz);
        g.add(p);
      }
    }

    // 洗車ブラシ柱・給油計量機
    const machine = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 3.6, 3.2),
      new THREE.MeshLambertMaterial({ color: '#0284c7' })
    );
    machine.position.set(-2.5, 2.0, 0);
    const pump = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 2.1, 1.0),
      new THREE.MeshLambertMaterial({ color: '#ea580c' })
    );
    pump.position.set(3.2, 1.25, 0);
    g.add(machine, pump);

    this.rootGroup.add(g);
  }

  _buildFence(obs) {
    const g = new THREE.Group();
    g.position.set(obs.cx, 0, obs.cz);

    const isBack = obs.id === 'lot2_back_fence';
    const fenceMat = new THREE.MeshLambertMaterial({ color: isBack ? '#94a3b8' : '#64748b' });
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(obs.width, obs.height, obs.depth),
      fenceMat
    );
    mesh.position.y = obs.height * 0.5;
    g.add(mesh);

    if (isBack) {
      // 第2駐車場背面フェンスの注意警戒バー（車体後端との距離感を視認しやすくする）
      const warnBar = new THREE.Mesh(
        new THREE.BoxGeometry(obs.width, 0.24, obs.depth + 0.08),
        new THREE.MeshLambertMaterial({ color: '#f97316' })
      );
      warnBar.position.y = 1.15;
      g.add(warnBar);
    }

    this.rootGroup.add(g);
  }

  _rebuildStallMarkingsAndParkedBuses() {
    while (this.parkedGroup.children.length > 0) {
      this.parkedGroup.remove(this.parkedGroup.children[0]);
    }
    while (this.guidesGroup.children.length > 0) {
      this.guidesGroup.remove(this.guidesGroup.children[0]);
    }
    this.targetGuideMeshes = [];

    const whiteLineMat = new THREE.MeshBasicMaterial({ color: '#e2e8f0' });
    const emptyGuideMat = new THREE.MeshBasicMaterial({
      color: '#38bdf8',
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const targetFillMat = new THREE.MeshBasicMaterial({
      color: '#22c55e',
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const targetBorderMat = new THREE.MeshBasicMaterial({
      color: '#4ade80',
      transparent: true,
      opacity: 0.95,
    });
    this.targetBadgeMat = targetFillMat;
    this.targetBorderMat = targetBorderMat;

    const emptySet = new Set(this.layout.emptyStallIds);

    for (const stall of this.layout.stalls) {
      const sg = new THREE.Group();
      sg.position.set(stall.x, 0, stall.z);
      sg.rotation.y = stall.heading;

      const hw = stall.width * 0.5;
      const hl = stall.length * 0.5;
      const lineW = 0.13;
      const leftBar = new THREE.Mesh(new THREE.PlaneGeometry(lineW, stall.length), whiteLineMat);
      leftBar.rotation.x = -Math.PI / 2;
      leftBar.position.set(hw, 0.014, 0);
      const rightBar = new THREE.Mesh(new THREE.PlaneGeometry(lineW, stall.length), whiteLineMat);
      rightBar.rotation.x = -Math.PI / 2;
      rightBar.position.set(-hw, 0.014, 0);
      const backBar = new THREE.Mesh(new THREE.PlaneGeometry(stall.width + lineW, lineW), whiteLineMat);
      backBar.rotation.x = -Math.PI / 2;
      backBar.position.set(0, 0.014, -hl);
      sg.add(leftBar, rightBar, backBar);

      // 枠番号ペイント
      const lblTex = createStallLabelTexture(stall.id);
      const lbl = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 0.88),
        new THREE.MeshBasicMaterial({
          map: lblTex,
          color: lblTex ? 0xffffff : 0x94a3b8,
          transparent: true,
          depthWrite: false,
        })
      );
      lbl.rotation.x = -Math.PI / 2;
      lbl.position.set(0, 0.016, hl - 1.15);
      sg.add(lbl);

      if (stall.id === this.layout.targetStallId) {
        // 指定入庫枠の発光ガイド
        const pad = new THREE.Mesh(new THREE.PlaneGeometry(stall.width - 0.18, stall.length - 0.18), targetFillMat);
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(0, 0.022, 0);
        sg.add(pad);

        const glowFrameGeoL = new THREE.PlaneGeometry(0.24, stall.length + 0.12);
        const fL = new THREE.Mesh(glowFrameGeoL, targetBorderMat);
        fL.rotation.x = -Math.PI / 2;
        fL.position.set(hw, 0.024, 0);
        const fR = new THREE.Mesh(glowFrameGeoL, targetBorderMat);
        fR.rotation.x = -Math.PI / 2;
        fR.position.set(-hw, 0.024, 0);
        const fB = new THREE.Mesh(new THREE.PlaneGeometry(stall.width + 0.24, 0.24), targetBorderMat);
        fB.rotation.x = -Math.PI / 2;
        fB.position.set(0, 0.024, -hl);
        const fF = new THREE.Mesh(new THREE.PlaneGeometry(stall.width + 0.24, 0.24), targetBorderMat);
        fF.rotation.x = -Math.PI / 2;
        fF.position.set(0, 0.024, hl);
        sg.add(fL, fR, fB, fF);

        // 四隅ガイドコーン
        const coneGeo = new THREE.ConeGeometry(0.18, 0.55, 8);
        for (const [cx, cz] of [
          [hw + 0.15, -hl - 0.15],
          [-hw - 0.15, -hl - 0.15],
          [hw + 0.15, hl + 0.15],
          [-hw - 0.15, hl + 0.15],
        ]) {
          const cone = new THREE.Mesh(coneGeo, targetBorderMat);
          cone.position.set(cx, 0.275, cz);
          sg.add(cone);
        }
        this.targetGuideMeshes.push(pad, fL, fR, fB, fF);
      } else if (emptySet.has(stall.id)) {
        // 自由利用可能な他の空き枠
        const emptyPad = new THREE.Mesh(new THREE.PlaneGeometry(stall.width - 0.25, stall.length - 0.25), emptyGuideMat);
        emptyPad.rotation.x = -Math.PI / 2;
        emptyPad.position.set(0, 0.018, 0);
        sg.add(emptyPad);
      }

      this.guidesGroup.add(sg);
    }

    // 他車バス配置
    for (const pb of this.layout.parkedBuses) {
      const mesh = buildStaticParkedBusMesh(pb, this.sharedBusAssets);
      this.parkedGroup.add(mesh);
    }
  }

  resetSessionCounters() {
    this.elapsedSec = 0;
    this.stopHoldSec = 0;
    this.reversalCount = 0;
    this._lastDriveDir = 0;
    this.contactCount = 0;
    this.contactTargets = [];
    this._contactCooldown = 0;
    this.minClearanceCm = Infinity;
    this.minClearanceTarget = '--';
    this.completed = false;
    this.completionResult = null;
    this._lastSafePose = null;
    this.lastMeasurement = null;
    this.lastCompletion = null;
    this.sweepOverlay?.clearTrail();
  }

  resetEgoToSpawn(physics) {
    if (!physics) return;
    physics.x = DEPOT_SPAWN_POSE.x;
    physics.y = 0;
    physics.z = DEPOT_SPAWN_POSE.z;
    physics.heading = DEPOT_SPAWN_POSE.heading;
    physics.speed = 0;
    physics.speedKmh = 0;
    physics.steerAngle = 0;
    physics.steerWheelAngle = 0;
    physics.reverseMode = false;
    physics.gear = 1;
    physics.parkingBrake = false;
    physics.frontDoorTarget = false;
    physics.midDoorTarget = false;
    physics.frontDoorOpen = 0;
    physics.midDoorOpen = 0;
    physics.kneelingTarget = false;
    physics.kneelingAmount = 0;
    physics.pitch = 0;
    physics.roll = 0;
    physics.roadPitch = 0;
    physics.roadSurfaceY = 0;
    physics.capturePrevState?.();
    this._lastSafePose = {
      x: physics.x,
      z: physics.z,
      heading: physics.heading,
    };
  }

  reroll(areaFilter = this.areaFilter, physics = null, rng = Math.random) {
    this.areaFilter = areaFilter || 'all';
    this.layout = generateDepotParkingLayout(this.areaFilter, typeof rng === 'function' ? rng : Math.random);
    this._rebuildStallMarkingsAndParkedBuses();
    this.resetSessionCounters();
    if (physics) {
      this.resetEgoToSpawn(physics);
      this.refreshMeasurement(physics);
    }
    return this.layout;
  }

  resetSameLayout(physics = null) {
    this.resetSessionCounters();
    if (physics) {
      this.resetEgoToSpawn(physics);
      this.refreshMeasurement(physics);
    }
  }

  setAreaFilter(areaFilter, physics = null) {
    return this.reroll(areaFilter, physics);
  }

  setOverlayVisible(visible) {
    this.overlayVisible = Boolean(visible);
    if (!this.overlayVisible) {
      this.adjMeasureLine.visible = false;
      this.backMeasureLine.visible = false;
    }
  }

  setSweepToggle(key, enabled) {
    this.sweepOverlay?.setToggle(key, enabled);
  }

  refreshMeasurement(physics, mirrorConfig = null) {
    this.lastMeasurement = computeDepotClearances(
      physics,
      this.spec,
      this.layout,
      this.obstacles,
      mirrorConfig
    );
    return this.lastMeasurement;
  }

  update(dt, physics, mirrorConfig = null) {
    const safeDt = Math.max(0, Number(dt) || 0);
    if (!physics || !this.layout) return null;

    if (!this.completed) {
      this.elapsedSec += safeDt;
    }
    if (this._contactCooldown > 0) {
      this._contactCooldown = Math.max(0, this._contactCooldown - safeDt);
    }

    // 切り返し回数カウント（前進 ⇔ 後退 の実質走行切替）
    if (physics.speed > 0.12) {
      if (this._lastDriveDir === -1) {
        this.reversalCount++;
      }
      this._lastDriveDir = 1;
    } else if (physics.speed < -0.12) {
      if (this._lastDriveDir === 1) {
        this.reversalCount++;
      }
      this._lastDriveDir = -1;
    }

    let meas = this.refreshMeasurement(physics, mirrorConfig);

    // 構内障害物（駐車バス・背面フェンス・庁舎・乗用車駐車場・外周フェンス）との衝突解決
    if (meas.hasAnyCollision) {
      if (this._contactCooldown <= 0) {
        this.contactCount++;
        const lbl = meas.nearestAny?.targetLabel || '障害物';
        if (!this.contactTargets.includes(lbl)) {
          this.contactTargets.push(lbl);
        }
        this._contactCooldown = 0.6;
      }

      if (this._lastSafePose) {
        physics.x = this._lastSafePose.x;
        physics.z = this._lastSafePose.z;
        physics.heading = this._lastSafePose.heading;
      }
      physics.speed = 0;
      physics.speedKmh = 0;
      meas = this.refreshMeasurement(physics, mirrorConfig);

      // 万一押し戻し先も接触している場合は、最近接点から外向きに微小押し出し
      if (meas.hasAnyCollision) {
        const src = meas.adjacentBus.isCollision ? meas.adjacentBus : meas.otherObstacle;
        if (src?.fromPt && src?.toPt) {
          const dx = src.fromPt.x - src.toPt.x;
          const dz = src.fromPt.z - src.toPt.z;
          const d = Math.hypot(dx, dz);
          if (d > 1e-4) {
            physics.x += (dx / d) * 0.05;
            physics.z += (dz / d) * 0.05;
          }
        }
        meas = this.refreshMeasurement(physics, mirrorConfig);
      }
    } else {
      this._lastSafePose = {
        x: physics.x,
        z: physics.z,
        heading: physics.heading,
      };
    }

    // 移動実績があれば最小クリアランスを更新（初期スポーン静止時を除く）
    if (this.elapsedSec > 0.5 && Math.hypot(physics.x - DEPOT_SPAWN_POSE.x, physics.z - DEPOT_SPAWN_POSE.z) > 1.5) {
      const curCm = meas.nearestAny?.distanceCm ?? 999;
      if (curCm < this.minClearanceCm) {
        this.minClearanceCm = curCm;
        this.minClearanceTarget = meas.nearestAny?.targetLabel || '--';
      }
    }

    // 停止保持時間更新
    if (Math.abs(physics.speedKmh || 0) < 0.15) {
      this.stopHoldSec += safeDt;
    } else {
      this.stopHoldSec = 0;
    }

    // 完了判定
    const comp = evaluateDepotParkingCompletion(
      physics,
      this.spec,
      this.layout.targetStall,
      this.layout.emptyStalls,
      {
        parkingBrake: physics.parkingBrake,
        stopHoldSec: this.stopHoldSec,
      }
    );
    this.lastCompletion = comp;

    if (!this.completed && comp.completed) {
      this.completed = true;
      this.completionResult = this.getSummary();
      this.onComplete?.(this.completionResult);
    }

    this.sweepOverlay?.recordTrail(physics);
    return { measurement: meas, completion: comp };
  }

  updateVisuals(renderPose, isTopDown = false, elapsed = 0) {
    if (this.sunLight && renderPose) {
      this.sunLight.position.set(
        renderPose.x + SUN_SHADOW_CONFIG.offset.x,
        renderPose.y + SUN_SHADOW_CONFIG.offset.y,
        renderPose.z + SUN_SHADOW_CONFIG.offset.z
      );
      this.sunLight.target.position.set(renderPose.x, renderPose.y, renderPose.z);
      this.sunLight.target.updateMatrixWorld();
    }

    this.sweepOverlay?.update(renderPose, isTopDown, this.overlayVisible);

    // 指定枠ガイドの色・パルス演出（枠内に整列中は鮮やかな緑、アプローチ中はオレンジ/緑交互ガイド）
    const aligned = Boolean(this.lastCompletion?.inTargetStall || this.lastCompletion?.inAnyEmptyStall);
    const pulse = 0.24 + 0.16 * Math.sin(elapsed * 4.2);
    if (this.targetBadgeMat) {
      this.targetBadgeMat.color.setHex(aligned ? 0x10b981 : 0xf97316);
      this.targetBadgeMat.opacity = aligned ? 0.45 : pulse;
    }
    if (this.targetBorderMat) {
      this.targetBorderMat.color.setHex(aligned ? 0x34d399 : 0xfbbf24);
    }

    const showLines = Boolean(this.overlayVisible && isTopDown && this.lastMeasurement);
    const updateLine = (line, ptA, ptB, showDistM, maxShowM = 12) => {
      if (!showLines || !ptA || !ptB || !Number.isFinite(showDistM) || showDistM > maxShowM) {
        line.visible = false;
        return;
      }
      const attr = line.geometry.getAttribute('position');
      attr.setXYZ(0, ptA.x, 0.25, ptA.z);
      attr.setXYZ(1, ptB.x, 0.25, ptB.z);
      attr.needsUpdate = true;
      line.geometry.computeBoundingSphere();
      line.visible = true;
    };

    updateLine(
      this.adjMeasureLine,
      this.lastMeasurement?.adjacentBus?.fromPt,
      this.lastMeasurement?.adjacentBus?.toPt,
      this.lastMeasurement?.adjacentBus?.distanceM,
      10.0
    );
    updateLine(
      this.backMeasureLine,
      this.lastMeasurement?.backFence?.fromPt,
      this.lastMeasurement?.backFence?.toPt,
      this.lastMeasurement?.backFence?.distanceM,
      12.0
    );
  }

  getSweepMetrics() {
    return this.sweepOverlay?.lastMetrics || null;
  }

  getMinimapData() {
    if (!this.layout) return null;
    return {
      meta: YOKOHAMA_DEPOT_META,
      obstacles: this.obstacles,
      stalls: this.layout.stalls,
      emptyStallIds: this.layout.emptyStallIds,
      targetStallId: this.layout.targetStallId,
    };
  }

  getSummary() {
    const minCm = Number.isFinite(this.minClearanceCm) ? this.minClearanceCm : 999;
    return {
      completed: this.completed,
      elapsedSec: Number(this.elapsedSec.toFixed(1)),
      reversalCount: this.reversalCount,
      minClearanceCm: minCm,
      minClearanceTarget: this.minClearanceTarget,
      contactCount: this.contactCount,
      contactTargets: [...this.contactTargets],
      targetStallId: this.layout?.targetStallId || '--',
      matchedStallId: this.lastCompletion?.matchedStall?.id || this.layout?.targetStallId || '--',
      isDesignatedTarget: Boolean(this.lastCompletion?.isDesignatedTarget),
      areaLabel: this.lastCompletion?.matchedStall?.areaLabel || this.layout?.targetStall?.areaLabel || '',
      angleErrDeg: this.lastCompletion?.angleErrDeg ?? 0,
      areaFilter: this.areaFilter,
    };
  }

  dispose() {
    this.sweepOverlay?.dispose();
  }
}
