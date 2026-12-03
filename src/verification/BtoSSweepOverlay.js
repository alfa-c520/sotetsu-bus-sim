import * as THREE from 'three';

const DEFAULT_SWEEP_DIST_M = 14.0;
const DEFAULT_SWEEP_STEPS = 28;
const MAX_TRAIL_POINTS = 320;
const MIN_TRAIL_STEP_M = 0.35;

export function localPointToWorld(pose, lx, lz) {
  const cosH = Math.cos(pose.heading);
  const sinH = Math.sin(pose.heading);
  return {
    x: pose.x + lx * cosH + lz * sinH,
    z: pose.z - lx * sinH + lz * cosH,
  };
}

/**
 * BtoS arcWorld ロジック:
 * 車両ローカル点 (lx, lz) が現在の舵角 steerAngle・ホイールベース wheelbase で
 * 走行距離 sweepDist [m] だけ移動したときのワールド予測円弧座標列を算出する。
 */
export function arcWorld(pose, lx, lz, steerAngle, wheelbase, sweepDist = DEFAULT_SWEEP_DIST_M, steps = DEFAULT_SWEEP_STEPS) {
  const wb = Math.max(1.0, wheelbase || 5.3);
  const kappa = Math.tan(steerAngle || 0) / wb;
  const dirSign = sweepDist < 0 ? -1 : 1;
  const absDist = Math.abs(sweepDist);
  const pts = [];

  if (Math.abs(kappa) < 1e-4) {
    for (let i = 0; i <= steps; i++) {
      const s = (i / steps) * absDist * dirSign;
      pts.push(localPointToWorld(pose, lx, lz + s));
    }
    return pts;
  }

  const cx = -1 / kappa;
  const dx = lx - cx;
  const dz = lz;
  // 最大旋回角を ±75° に制限してオーバーラップを防止
  const maxArcTheta = (75 * Math.PI) / 180;
  const totalThetaSigned = Math.max(-maxArcTheta, Math.min(maxArcTheta, kappa * absDist * dirSign));

  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * totalThetaSigned;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const rotLx = cx + dx * cosT - dz * sinT;
    const rotLz = dx * sinT + dz * cosT;
    pts.push(localPointToWorld(pose, rotLx, rotLz));
  }
  return pts;
}

/**
 * 基準半径 rInner の円弧帯を、基準角点の円弧外周 outerPts と同位相で生成する
 */
function buildConcentricBandPair(pose, outerLx, outerLz, rInner, steerAngle, wheelbase, sweepDist, steps) {
  const wb = Math.max(1.0, wheelbase || 5.3);
  const kappa = Math.tan(steerAngle || 0) / wb;
  const cx = -1 / kappa;
  const dx0 = outerLx - cx;
  const dz0 = outerLz;
  const rOuter = Math.hypot(dx0, dz0);
  if (rOuter <= rInner + 0.005 || rOuter < 0.2) {
    return { inner: [], outer: [], visible: false };
  }

  const ratio = rInner / rOuter;
  const maxArcTheta = (75 * Math.PI) / 180;
  const dirSign = sweepDist < 0 ? -1 : 1;
  const absDist = Math.abs(sweepDist);
  const totalThetaSigned = Math.max(-maxArcTheta, Math.min(maxArcTheta, kappa * absDist * dirSign));

  const inner = [];
  const outer = [];
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * totalThetaSigned;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const rotDx = dx0 * cosT - dz0 * sinT;
    const rotDz = dx0 * sinT + dz0 * cosT;
    outer.push(localPointToWorld(pose, cx + rotDx, rotDz));
    inner.push(localPointToWorld(pose, cx + rotDx * ratio, rotDz * ratio));
  }
  return { inner, outer, visible: true };
}

/**
 * BtoS sweepOf ロジック:
 * 現在のハンドル舵角から予測される3種の掃過帯と定量メトリクスを算出する。
 * 1) innerWheelDiff (黄): 前内輪〜後内輪の通過帯（内輪差）
 * 2) frontOverhang (薄黄): 外側車体側面〜前外角のはみ出し帯
 * 3) tailSwing (赤): 外側車体側面〜後外角の振り出し（尻振り）危険帯
 */
export function sweepOf(pose, spec, steerAngle, options = {}) {
  const reverseMode = Boolean(options.reverseMode ?? pose.reverseMode);
  const absSweep = options.sweepDist ?? DEFAULT_SWEEP_DIST_M;
  const sweepDist = reverseMode ? -absSweep : absSweep;
  const steps = options.steps ?? DEFAULT_SWEEP_STEPS;

  const dim = spec.dimensions;
  const wb = dim.wheelbase;
  const halfW = dim.width * 0.5;
  const frontZ = wb + dim.frontOverhang;
  const rearZ = -dim.rearOverhang;
  const halfTread = (dim.treadFront ?? dim.trackWidth ?? 2.04) * 0.5;
  const wheelOuterX = halfTread + (dim.wheelWidth ?? 0.28) * 0.5;

  const absSteer = Math.abs(steerAngle || 0);
  if (absSteer < 0.015) {
    return {
      active: false,
      turnRadiusM: Infinity,
      innerWheelDiffM: 0,
      frontOutSwingM: 0,
      tailSwingM: 0,
      innerWheelDiff: { inner: [], outer: [], visible: false },
      frontOverhang: { inner: [], outer: [], visible: false },
      tailSwing: { inner: [], outer: [], visible: false },
    };
  }

  const kappa = Math.tan(steerAngle) / wb;
  const cx = -1 / kappa;
  const turnRadiusM = Math.abs(cx);
  // steerAngle > 0 (右切り) => 右側(-X)が内側、左側(+X)が外側
  const inSign = steerAngle > 0 ? -1 : 1;
  const outSign = -inSign;

  // 1) 内輪差 (黄色): 旋回内側の後輪(z=0)と前輪(z=WB)の旋回半径差
  const rearInnerLx = inSign * wheelOuterX;
  const frontInnerLx = inSign * wheelOuterX;
  const rRearInner = Math.abs(rearInnerLx - cx);
  const rFrontInner = Math.hypot(frontInnerLx - cx, wb);
  const innerWheelDiffM = Math.max(0, rFrontInner - rRearInner);
  const innerWheelDiff = buildConcentricBandPair(
    pose,
    frontInnerLx,
    wb,
    rRearInner,
    steerAngle,
    wb,
    sweepDist,
    steps
  );

  // 2) 前外角はみ出し (薄黄色): 旋回外側の車体側面半径とフロント角(z=frontZ)の半径差
  const outerSideLx = outSign * halfW;
  const rOuterBody = Math.abs(outerSideLx - cx);
  const rFrontCorner = Math.hypot(outerSideLx - cx, frontZ);
  const frontOutSwingM = Math.max(0, rFrontCorner - rOuterBody);
  const frontOverhang = buildConcentricBandPair(
    pose,
    outerSideLx,
    frontZ,
    rOuterBody,
    steerAngle,
    wb,
    sweepDist,
    steps
  );

  // 3) 後の振り出し / 尻振り (赤色): 旋回外側の車体側面半径とリア角(z=-rearOH)の半径差
  const rRearCorner = Math.hypot(outerSideLx - cx, rearZ);
  const tailSwingM = Math.max(0, rRearCorner - rOuterBody);
  const tailSwing = buildConcentricBandPair(
    pose,
    outerSideLx,
    rearZ,
    rOuterBody,
    steerAngle,
    wb,
    sweepDist,
    steps
  );

  return {
    active: true,
    turnRadiusM,
    innerWheelDiffM,
    frontOutSwingM,
    tailSwingM,
    innerWheelDiff,
    frontOverhang,
    tailSwing,
  };
}

function createRibbonStripMesh(colorHex, opacity, renderOrder, maxSteps = DEFAULT_SWEEP_STEPS) {
  const maxVerts = (maxSteps + 1) * 2;
  const positions = new Float32Array(maxVerts * 3);
  const indices = [];
  for (let i = 0; i < maxSteps; i++) {
    const b = i * 2;
    indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.setDrawRange(0, 0);

  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = renderOrder;
  mesh.frustumCulled = false;
  mesh.visible = false;
  return mesh;
}

function updateRibbonStripMesh(mesh, band, y, maxSteps = DEFAULT_SWEEP_STEPS) {
  if (!band?.visible || band.inner.length < 2 || band.outer.length < 2) {
    mesh.visible = false;
    mesh.geometry.setDrawRange(0, 0);
    return;
  }
  const count = Math.min(maxSteps + 1, band.inner.length, band.outer.length);
  const posAttr = mesh.geometry.getAttribute('position');
  for (let i = 0; i < count; i++) {
    const pIn = band.inner[i];
    const pOut = band.outer[i];
    posAttr.setXYZ(i * 2, pIn.x, y, pIn.z);
    posAttr.setXYZ(i * 2 + 1, pOut.x, y, pOut.z);
  }
  posAttr.needsUpdate = true;
  mesh.geometry.setDrawRange(0, (count - 1) * 6);
  mesh.geometry.computeBoundingSphere();
  mesh.visible = true;
}

function createTrailLine(colorHex, opacity, renderOrder) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(MAX_TRAIL_POINTS * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setDrawRange(0, 0);
  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    depthTest: false,
  });
  const line = new THREE.Line(geo, mat);
  line.renderOrder = renderOrder;
  line.frustumCulled = false;
  line.visible = false;
  return { line, points: [] };
}

/**
 * 真上俯瞰カメラ時に予測掃過リボン3帯と実走行軌跡を描画・管理する Three.js オーバーレイ
 */
export class BtoSSweepOverlay {
  constructor(spec) {
    this.spec = spec;
    this.group = new THREE.Group();
    this.group.visible = false;

    this.toggles = {
      innerWheelDiff: true,
      frontOverhang: true,
      tailSwing: true,
      trail: true,
    };

    // 半透明予測掃過リボン（黄色・薄黄色・赤色）
    this.innerRibbon = createRibbonStripMesh('#facc15', 0.36, 910);
    this.frontRibbon = createRibbonStripMesh('#fef08a', 0.34, 911);
    this.tailRibbon = createRibbonStripMesh('#ef4444', 0.42, 912);
    this.group.add(this.innerRibbon, this.frontRibbon, this.tailRibbon);

    // 実走行軌跡ライン（左後輪・左前輪・右前外角・左後外角）
    this.trailGroup = new THREE.Group();
    this.trails = {
      leftRearWheel: createTrailLine('#facc15', 0.88, 920),
      leftFrontWheel: createTrailLine('#22d3ee', 0.88, 921),
      frontOutCorner: createTrailLine('#fef08a', 0.82, 922),
      rearOutCorner: createTrailLine('#f87171', 0.88, 923),
    };
    for (const tr of Object.values(this.trails)) {
      this.trailGroup.add(tr.line);
    }
    this.group.add(this.trailGroup);

    this._lastTrailPose = null;
    this.lastMetrics = {
      active: false,
      turnRadiusM: Infinity,
      innerWheelDiffM: 0,
      frontOutSwingM: 0,
      tailSwingM: 0,
    };
  }

  setToggle(key, enabled) {
    if (key in this.toggles) {
      this.toggles[key] = Boolean(enabled);
    }
  }

  clearTrail() {
    this._lastTrailPose = null;
    for (const tr of Object.values(this.trails)) {
      tr.points = [];
      tr.line.geometry.setDrawRange(0, 0);
      tr.line.visible = false;
    }
  }

  recordTrail(pose) {
    if (!pose) return;
    if (this._lastTrailPose) {
      const moved = Math.hypot(pose.x - this._lastTrailPose.x, pose.z - this._lastTrailPose.z);
      if (moved < MIN_TRAIL_STEP_M) return;
    }
    this._lastTrailPose = { x: pose.x, z: pose.z };

    const dim = this.spec.dimensions;
    const halfW = dim.width * 0.5;
    const halfTread = (dim.treadFront ?? dim.trackWidth ?? 2.04) * 0.5;
    const wheelOut = halfTread + (dim.wheelWidth ?? 0.28) * 0.5;
    const frontZ = dim.wheelbase + dim.frontOverhang;
    const rearZ = -dim.rearOverhang;
    const y = (pose.y ?? 0) + 0.09;

    const pushPt = (tr, lx, lz) => {
      const wp = localPointToWorld(pose, lx, lz);
      tr.points.push({ x: wp.x, y, z: wp.z });
      if (tr.points.length > MAX_TRAIL_POINTS) {
        tr.points.shift();
      }
      const posAttr = tr.line.geometry.getAttribute('position');
      for (let i = 0; i < tr.points.length; i++) {
        const p = tr.points[i];
        posAttr.setXYZ(i, p.x, p.y, p.z);
      }
      posAttr.needsUpdate = true;
      tr.line.geometry.setDrawRange(0, tr.points.length);
      tr.line.geometry.computeBoundingSphere();
      tr.line.visible = tr.points.length >= 2;
    };

    pushPt(this.trails.leftRearWheel, wheelOut, 0);
    pushPt(this.trails.leftFrontWheel, wheelOut, dim.wheelbase);
    pushPt(this.trails.frontOutCorner, halfW, frontZ);
    pushPt(this.trails.rearOutCorner, halfW, rearZ);
  }

  update(pose, isTopDown = false, masterVisible = true) {
    const sweep = sweepOf(pose, this.spec, pose.steerAngle, {
      reverseMode: pose.reverseMode,
    });
    this.lastMetrics = {
      active: sweep.active,
      turnRadiusM: sweep.turnRadiusM,
      innerWheelDiffM: sweep.innerWheelDiffM,
      frontOutSwingM: sweep.frontOutSwingM,
      tailSwingM: sweep.tailSwingM,
    };

    const showOverlay = Boolean(isTopDown && masterVisible);
    this.group.visible = showOverlay;
    if (!showOverlay) return this.lastMetrics;

    const baseY = (pose.y ?? 0) + 0.06;
    if (this.toggles.innerWheelDiff) {
      updateRibbonStripMesh(this.innerRibbon, sweep.innerWheelDiff, baseY);
    } else {
      this.innerRibbon.visible = false;
    }
    if (this.toggles.frontOverhang) {
      updateRibbonStripMesh(this.frontRibbon, sweep.frontOverhang, baseY + 0.005);
    } else {
      this.frontRibbon.visible = false;
    }
    if (this.toggles.tailSwing) {
      updateRibbonStripMesh(this.tailRibbon, sweep.tailSwing, baseY + 0.01);
    } else {
      this.tailRibbon.visible = false;
    }
    this.trailGroup.visible = this.toggles.trail;
    return this.lastMetrics;
  }

  dispose() {
    for (const mesh of [this.innerRibbon, this.frontRibbon, this.tailRibbon]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    for (const tr of Object.values(this.trails)) {
      tr.line.geometry.dispose();
      tr.line.material.dispose();
    }
  }
}
