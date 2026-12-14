import * as THREE from 'three';
import { pointToSegmentClosest2D } from '../world/RouteLoader.js';
import { buildBusModel } from '../vehicles/BusModelBuilder.js';
import { BUS_SPECS, computeAckermannWheelAngles } from '../vehicles/BusSpecs.js';
import { computeMaxSteerAngleRad } from '../vehicles/BusPhysics.js';
import { BtoSSweepOverlay } from './BtoSSweepOverlay.js';
import {
  IchizawaObstacleManager,
  computeVehicleObstacleClearance,
} from './IchizawaObstacles.js';

export const DEFAULT_MIRROR_CONFIG = {
  leftProtrusion: 0.23,
  rightProtrusion: 0.28,
  minProtrusion: 0.15,
  maxProtrusion: 0.35,
};

function clampMirrorProtrusion(val, fallback) {
  const v = Number.isFinite(val) ? val : fallback;
  return Math.max(DEFAULT_MIRROR_CONFIG.minProtrusion, Math.min(DEFAULT_MIRROR_CONFIG.maxProtrusion, v));
}

/**
 * サイドミラー先端張り出し寸法 [m]（調整可能：標準 左+0.23m / 右+0.28m、範囲 0.15m〜0.35m）
 * Three.js ローカル座標 (+X = 車体左, -X = 車体右, +Z = 車体前方)
 */
export function getBusMirrorGeometriesLocal(spec, mirrorConfig = null) {
  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const leftProt = clampMirrorProtrusion(
    mirrorConfig?.leftProtrusion ?? spec?.mirrors?.leftProtrusion,
    DEFAULT_MIRROR_CONFIG.leftProtrusion
  );
  const rightProt = clampMirrorProtrusion(
    mirrorConfig?.rightProtrusion ?? spec?.mirrors?.rightProtrusion,
    DEFAULT_MIRROR_CONFIG.rightProtrusion
  );
  return {
    left: {
      minX: halfW + Math.min(0.08, leftProt * 0.5),
      maxX: halfW + leftProt,
      minZ: frontZ + 0.28,
      maxZ: frontZ + 0.48,
      tipX: halfW + leftProt,
      tipZ: frontZ + 0.38,
    },
    right: {
      minX: -(halfW + rightProt),
      maxX: -(halfW + Math.min(0.08, rightProt * 0.5)),
      minZ: frontZ + 0.04,
      maxZ: frontZ + 0.22,
      tipX: -(halfW + rightProt),
      tipZ: frontZ + 0.14,
    },
  };
}

export function localToWorldXZ(pose, lx, lz) {
  const cosH = Math.cos(pose.heading);
  const sinH = Math.sin(pose.heading);
  return {
    x: pose.x + lx * cosH + lz * sinH,
    z: pose.z - lx * sinH + lz * cosH,
  };
}

function makeBoxCornersWorld(pose, minX, maxX, minZ, maxZ) {
  return [
    localToWorldXZ(pose, minX, maxZ),
    localToWorldXZ(pose, maxX, maxZ),
    localToWorldXZ(pose, maxX, minZ),
    localToWorldXZ(pose, minX, minZ),
  ];
}

function makeRotatedWheelCornersWorld(pose, wx, wz, wheelW, wheelRad, steerAngle = 0) {
  const halfW = wheelW * 0.5;
  const halfL = Math.max(0.24, wheelRad * 0.62);
  const cosS = Math.cos(-steerAngle);
  const sinS = Math.sin(-steerAngle);
  const localCorners = [
    [-halfW, halfL],
    [halfW, halfL],
    [halfW, -halfL],
    [-halfW, -halfL],
  ];
  return localCorners.map(([dx, dz]) => {
    const rx = dx * cosS + dz * sinS;
    const rz = -dx * sinS + dz * cosS;
    return localToWorldXZ(pose, wx + rx, wz + rz);
  });
}

/**
 * 車両の全幅・前後オーバーハング・左右ミラー・4輪タイヤ接地面をワールド座標で算出する
 */
export function computeBusFootprint(pose, spec, mirrorConfig = null) {
  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;

  const bodyCorners = makeBoxCornersWorld(pose, -halfW, halfW, rearZ, frontZ);
  const mirrorsLocal = getBusMirrorGeometriesLocal(spec, mirrorConfig);
  const leftMirrorPoly = makeBoxCornersWorld(
    pose,
    mirrorsLocal.left.minX,
    mirrorsLocal.left.maxX,
    mirrorsLocal.left.minZ,
    mirrorsLocal.left.maxZ
  );
  const rightMirrorPoly = makeBoxCornersWorld(
    pose,
    mirrorsLocal.right.minX,
    mirrorsLocal.right.maxX,
    mirrorsLocal.right.minZ,
    mirrorsLocal.right.maxZ
  );
  const leftMirrorTip = localToWorldXZ(pose, mirrorsLocal.left.tipX, mirrorsLocal.left.tipZ);
  const rightMirrorTip = localToWorldXZ(pose, mirrorsLocal.right.tipX, mirrorsLocal.right.tipZ);

  const halfTrack = (dim.treadFront ?? dim.trackWidth) * 0.5;
  const steer = pose.steerAngle || 0;
  const ack = computeAckermannWheelAngles(steer, dim.wheelbase, dim.treadFront ?? dim.trackWidth);
  const tires = {
    fl: makeRotatedWheelCornersWorld(pose, halfTrack, dim.wheelbase, dim.wheelWidth, dim.wheelRadius, ack.left),
    fr: makeRotatedWheelCornersWorld(pose, -halfTrack, dim.wheelbase, dim.wheelWidth, dim.wheelRadius, ack.right),
    rl: makeRotatedWheelCornersWorld(pose, dim.trackWidth * 0.5, 0, dim.wheelWidth, dim.wheelRadius, 0),
    rr: makeRotatedWheelCornersWorld(pose, -dim.trackWidth * 0.5, 0, dim.wheelWidth, dim.wheelRadius, 0),
  };

  return {
    bodyCorners,
    leftMirrorPoly,
    rightMirrorPoly,
    leftMirrorTip,
    rightMirrorTip,
    tires,
    halfW,
    rearZ,
    frontZ,
  };
}

function pointInConvexPoly2D(px, pz, poly) {
  if (!Number.isFinite(px) || !Number.isFinite(pz)) return false;
  const n = poly.length;
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const cr = (b.x - a.x) * (pz - a.z) - (b.z - a.z) * (px - a.x);
    if (cr > 1e-8) pos++;
    else if (cr < -1e-8) neg++;
    if (pos > 0 && neg > 0) return false;
  }
  return true;
}

function segmentIntersection2D(a0, a1, b0, b1) {
  const dax = a1.x - a0.x;
  const daz = a1.z - a0.z;
  const dbx = b1.x - b0.x;
  const dbz = b1.z - b0.z;
  const denom = dax * dbz - daz * dbx;
  if (Math.abs(denom) < 1e-9) return null;
  const dx = b0.x - a0.x;
  const dz = b0.z - a0.z;
  const t = (dx * dbz - dz * dbx) / denom;
  const u = (dx * daz - dz * dax) / denom;
  if (t >= -1e-7 && t <= 1 + 1e-7 && u >= -1e-7 && u <= 1 + 1e-7) {
    return { x: a0.x + t * dax, z: a0.z + t * daz };
  }
  return null;
}

export function closestDistBetweenConvexPolygons2D(polyA, polyB) {
  for (const pt of polyA) {
    if (pointInConvexPoly2D(pt.x, pt.z, polyB)) {
      return { dist: 0, ptA: pt, ptB: pt };
    }
  }
  for (const pt of polyB) {
    if (pointInConvexPoly2D(pt.x, pt.z, polyA)) {
      return { dist: 0, ptA: pt, ptB: pt };
    }
  }
  for (let i = 0; i < polyA.length; i++) {
    const a0 = polyA[i];
    const a1 = polyA[(i + 1) % polyA.length];
    for (let j = 0; j < polyB.length; j++) {
      const hit = segmentIntersection2D(a0, a1, polyB[j], polyB[(j + 1) % polyB.length]);
      if (hit) {
        return { dist: 0, ptA: hit, ptB: hit };
      }
    }
  }

  let bestDist = Infinity;
  let bestA = polyA[0];
  let bestB = polyB[0];

  const checkVertsAgainstEdges = (verts, edgesPoly, swap) => {
    for (const v of verts) {
      for (let i = 0; i < edgesPoly.length; i++) {
        const e0 = edgesPoly[i];
        const e1 = edgesPoly[(i + 1) % edgesPoly.length];
        const res = pointToSegmentClosest2D(v.x, v.z, e0.x, e0.z, e1.x, e1.z);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          if (!swap) {
            bestA = v;
            bestB = { x: res.cx, z: res.cz };
          } else {
            bestA = { x: res.cx, z: res.cz };
            bestB = v;
          }
        }
      }
    }
  };

  checkVertsAgainstEdges(polyA, polyB, false);
  checkVertsAgainstEdges(polyB, polyA, true);
  return { dist: bestDist, ptA: bestA, ptB: bestB };
}

/**
 * 指定路線上の車両左側サンプル点群から左側歩道縁石までの最短符号付き距離を求める
 * 返り値: 正値 = 車道内側余裕, 負値 = 縁石乗り上げ
 */
export function computeLeftCurbMinDistance(pose, spec, routeLoader, hintIdx = -1) {
  const sample = routeLoader.sampleRoad(pose.x, pose.z, hintIdx >= 0 ? hintIdx : pose.hintWaypointIdx ?? -1, pose.heading);
  const wps = routeLoader.waypoints;
  const n = wps.length;
  if (n < 2) {
    return { distanceM: 1.0, distanceCm: 100, isContact: false, isMounted: false, fromPt: { x: pose.x, z: pose.z }, toPt: { x: pose.x, z: pose.z } };
  }

  const iStart = Math.max(0, sample.index - 10);
  const iEnd = Math.min(n - 2, sample.index + 10);
  const curbSegs = [];
  for (let i = iStart; i <= iEnd; i++) {
    const a = wps[i];
    const b = wps[i + 1];
    const ax = a.x - a.rx * (a.width * 0.5);
    const az = a.z - a.rz * (a.width * 0.5);
    const bx = b.x - b.rx * (b.width * 0.5);
    const bz = b.z - b.rz * (b.width * 0.5);
    curbSegs.push({
      ax,
      az,
      bx,
      bz,
      rx: (a.rx + b.rx) * 0.5,
      rz: (a.rz + b.rz) * 0.5,
    });
  }

  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const probePoints = [];
  for (let k = 0; k <= 8; k++) {
    const lz = rearZ + ((frontZ - rearZ) * k) / 8;
    probePoints.push({ pt: localToWorldXZ(pose, halfW, lz), kind: 'body' });
  }
  const tireLeftX = dim.trackWidth * 0.5 + dim.wheelWidth * 0.5;
  probePoints.push({ pt: localToWorldXZ(pose, tireLeftX, dim.wheelbase), kind: 'tire' });
  probePoints.push({ pt: localToWorldXZ(pose, tireLeftX, 0), kind: 'tire' });

  let minSignedM = Infinity;
  let bestFrom = probePoints[0].pt;
  let bestTo = probePoints[0].pt;
  let bestKind = 'body';

  for (const probe of probePoints) {
    let bestSegRes = null;
    let bestSegDist = Infinity;
    let bestSeg = null;
    for (const seg of curbSegs) {
      const res = pointToSegmentClosest2D(probe.pt.x, probe.pt.z, seg.ax, seg.az, seg.bx, seg.bz);
      if (res.dist < bestSegDist) {
        bestSegDist = res.dist;
        bestSegRes = res;
        bestSeg = seg;
      }
    }
    if (bestSegRes && bestSeg) {
      const sideSign = (probe.pt.x - bestSegRes.cx) * bestSeg.rx + (probe.pt.z - bestSegRes.cz) * bestSeg.rz >= 0 ? 1 : -1;
      const signedM = sideSign * bestSegRes.dist;
      if (signedM < minSignedM) {
        minSignedM = signedM;
        bestFrom = probe.pt;
        bestTo = { x: bestSegRes.cx, z: bestSegRes.cz };
        bestKind = probe.kind;
      }
    }
  }

  return {
    distanceM: Number(minSignedM.toFixed(3)),
    distanceCm: Math.round(minSignedM * 100),
    isContact: minSignedM <= 0.03,
    isMounted: minSignedM < 0.0,
    closestKind: bestKind,
    fromPt: bestFrom,
    toPt: bestTo,
  };
}

/**
 * ① 左側歩道縁石までの最短距離、② 対向バス（車体またはミラー先端）までの最短距離を計測
 */
export function computePassingMeasurements(
  egoPose,
  egoSpec,
  oncomingPose,
  oncomingSpec,
  egoRouteLoader,
  mirrorConfig = null
) {
  const leftCurb = computeLeftCurbMinDistance(egoPose, egoSpec, egoRouteLoader);
  const egoFoot = computeBusFootprint(egoPose, egoSpec, mirrorConfig);
  const oncFoot = computeBusFootprint(oncomingPose, oncomingSpec, mirrorConfig);

  const bodyRes = closestDistBetweenConvexPolygons2D(egoFoot.bodyCorners, oncFoot.bodyCorners);
  let mirrorMinRes = { dist: Infinity, ptA: egoFoot.rightMirrorTip, ptB: oncFoot.rightMirrorTip };

  const mirrorPairs = [
    [egoFoot.rightMirrorPoly, oncFoot.bodyCorners],
    [egoFoot.rightMirrorPoly, oncFoot.rightMirrorPoly],
    [egoFoot.rightMirrorPoly, oncFoot.leftMirrorPoly],
    [egoFoot.leftMirrorPoly, oncFoot.bodyCorners],
    [egoFoot.leftMirrorPoly, oncFoot.rightMirrorPoly],
    [egoFoot.bodyCorners, oncFoot.rightMirrorPoly],
    [egoFoot.bodyCorners, oncFoot.leftMirrorPoly],
  ];
  for (const [pA, pB] of mirrorPairs) {
    const res = closestDistBetweenConvexPolygons2D(pA, pB);
    if (res.dist < mirrorMinRes.dist) {
      mirrorMinRes = res;
    }
  }

  const useMirror = mirrorMinRes.dist <= bodyRes.dist;
  const minRes = useMirror ? mirrorMinRes : bodyRes;
  const distM = minRes.dist;

  return {
    leftCurb,
    oncoming: {
      distanceM: Number(distM.toFixed(3)),
      distanceCm: Math.round(distM * 100),
      bodyDistanceCm: Math.round(bodyRes.dist * 100),
      mirrorDistanceCm: Math.round(mirrorMinRes.dist * 100),
      closestKind: useMirror ? 'mirror' : 'body',
      isDanger: distM <= 0.25,
      isCollision: distM <= 0.015,
      fromPt: minRes.ptA,
      toPt: minRes.ptB,
    },
    egoFootprint: egoFoot,
    oncomingFootprint: oncFoot,
  };
}

/**
 * 対向バスの3モード挙動制御（理論限界15cm / 通常運行AI 40cm+待機 / 任意位置固定停止）
 */
export class OncomingBusController {
  constructor(opposingRouteLoader, egoRouteLoader, spec = BUS_SPECS.aerostar) {
    this.route = opposingRouteLoader;
    this.egoRoute = egoRouteLoader;
    this.spec = spec;
    this.mode = 'limit'; // 'limit' | 'ai' | 'static'
    this.staticProgressPct = 58;
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.heading = 0;
    this.steerAngle = 0;
    this.wheelSpin = 0;
    this.speed = 0;
    this.speedKmh = 0;
    this.pitch = 0;
    this.roll = 0;
    this.kneelingAmount = 0;
    this.frontDoorOpen = 0;
    this.midDoorOpen = 0;
    this.reverseMode = false;
    this.hintWaypointIdx = 0;
    this.currentS = 0;
    this.aiWaiting = false;
    this.leftCurbClearanceM = 0.15;
    this._latIntegral = 0;
    this.reset();
  }

  setMode(mode) {
    if (['limit', 'ai', 'static'].includes(mode)) {
      this.mode = mode;
      this.reset();
    }
  }

  setStaticProgress(pct) {
    this.staticProgressPct = Math.max(0, Math.min(100, Number(pct) || 0));
    if (this.mode === 'static') {
      this._placeAtS((this.staticProgressPct / 100) * this.route.totalLength, 0.18);
    }
  }

  _placeAtS(s, marginFromLeftCurbM = 0.15) {
    const dim = this.spec.dimensions;
    const sp = this.route.sampleRoadAtS(s);
    const halfBusW = dim.width * 0.5;
    const latOffset = -(sp.roadHalfWidth - halfBusW - marginFromLeftCurbM);
    this.x = sp.x + sp.rx * latOffset;
    this.z = sp.z + sp.rz * latOffset;
    this.y = sp.y;
    this.heading = sp.heading;
    const curv = sp.curvature || 0;
    const maxSteer = computeMaxSteerAngleRad(0, this.spec.physics.maxSteerAngle);
    this.steerAngle = Math.max(-maxSteer, Math.min(maxSteer, Math.atan(dim.wheelbase * curv)));
    this.speed = 0;
    this.speedKmh = 0;
    this.hintWaypointIdx = sp.index;
    this.currentS = sp.s;
    this.aiWaiting = false;
    this._latIntegral = 0;
    const curbRes = computeLeftCurbMinDistance(this, this.spec, this.route, this.hintWaypointIdx);
    this.leftCurbClearanceM = curbRes.distanceM;
  }

  reset() {
    if (this.mode === 'static') {
      this._placeAtS((this.staticProgressPct / 100) * this.route.totalLength, 0.18);
    } else if (this.mode === 'limit') {
      this._placeAtS(28, 0.15);
    } else {
      this._placeAtS(28, 0.40);
    }
  }

  _stepAckermannAlongRoute(dt, targetMarginM, targetSpeedMs) {
    const dim = this.spec.dimensions;
    const L = dim.wheelbase;
    const sample = this.route.sampleRoad(this.x, this.z, this.hintWaypointIdx, this.heading);
    this.hintWaypointIdx = sample.index;
    this.currentS = sample.s;
    this.y = sample.y;

    // 速度スムーズ追従
    const accel = 2.0;
    if (this.speed < targetSpeedMs) {
      this.speed = Math.min(targetSpeedMs, this.speed + accel * dt);
    } else if (this.speed > targetSpeedMs) {
      this.speed = Math.max(targetSpeedMs, this.speed - 3.6 * dt);
    }
    this.speedKmh = this.speed * 3.6;

    // 実車ホイールベース・内輪差・前後オーバーハングによる現在クリアランス誤差を計算し補正
    const curbNow = computeLeftCurbMinDistance(this, this.spec, this.route, this.hintWaypointIdx);
    this.leftCurbClearanceM = curbNow.distanceM;
    const curbErr = curbNow.distanceM - targetMarginM;
    if (this.speed > 0.2) {
      this._latIntegral = Math.max(-0.35, Math.min(0.35, this._latIntegral + curbErr * dt * 0.45));
    }

    const lookAheadM = this.mode === 'limit' ? 5.6 : 7.5;
    const spAhead = this.route.sampleRoadAtS(sample.s + lookAheadM);
    const halfBusW = dim.width * 0.5;
    const kappa = spAhead.curvature || 0;
    const frontZ = dim.wheelbase + dim.frontOverhang;
    // 左カーブ(kappa>0)の内輪差切れ込み + 右カーブ(kappa<0)の前輪オーバーハング振り出し補償
    const sweptShift = Math.max(0, kappa) * (L * L * 0.32) + Math.max(0, -kappa) * (frontZ * frontZ * 0.16);
    // 左クリアランス誤差が負（縁石に近すぎる）なら右(+)へ、正なら目標ラインへ寄せる
    const feedbackShift =
      Math.max(-0.40, Math.min(0.55, -(curbErr * 0.65 + this._latIntegral * 0.45))) +
      Math.min(0.45, sweptShift);
    const targetLat = -(spAhead.roadHalfWidth - halfBusW - targetMarginM) + feedbackShift;
    const aimX = spAhead.x + spAhead.rx * targetLat;
    const aimZ = spAhead.z + spAhead.rz * targetLat;

    const desiredHeading = Math.atan2(aimX - this.x, aimZ - this.z);
    let alpha = (desiredHeading - this.heading + Math.PI) % (Math.PI * 2);
    if (alpha < 0) alpha += Math.PI * 2;
    alpha -= Math.PI;

    const distToAim = Math.max(2.0, Math.hypot(aimX - this.x, aimZ - this.z));
    // dTheta = -(speed / L) * tan(steer) * dt なので、alpha > 0 (左向きへ回頭) には負のsteerが必要
    const reqSteer = -Math.atan((2 * L * Math.sin(alpha)) / distToAim);
    const maxSteer = computeMaxSteerAngleRad(Math.abs(this.speedKmh), this.spec.physics.maxSteerAngle);
    const targetSteer = Math.max(-maxSteer, Math.min(maxSteer, reqSteer));
    const steerRate = 2.6 * dt;
    this.steerAngle += Math.max(-steerRate, Math.min(steerRate, targetSteer - this.steerAngle));

    if (Math.abs(this.speed) > 0.002) {
      const dTheta = -(this.speed / L) * Math.tan(this.steerAngle) * dt;
      const midH = this.heading + dTheta * 0.5;
      this.x += Math.sin(midH) * this.speed * dt;
      this.z += Math.cos(midH) * this.speed * dt;
      this.heading += dTheta;
      this.wheelSpin += (this.speed / dim.wheelRadius) * dt;
    }
  }

  update(dt, egoPhysics) {
    if (this.mode === 'static') {
      const curbNow = computeLeftCurbMinDistance(this, this.spec, this.route, this.hintWaypointIdx);
      this.leftCurbClearanceM = curbNow.distanceM;
      this.aiWaiting = false;
      return;
    }

    if (this.currentS >= this.route.totalLength - 18) {
      this._placeAtS(22, this.mode === 'limit' ? 0.15 : 0.40);
    }

    if (this.mode === 'limit') {
      // 理論限界走行モード: 15cm 限界ラインを内輪差・オーバーハング補償しながら一定巡航
      this._stepAckermannAlongRoute(dt, 0.15, 16 / 3.6);
      this.aiWaiting = false;
      return;
    }

    // 通常運行AIモード: 左縁石40cmマージン、接近時は最狭部手前で減速・左寄せ(20cm)待機
    const pinch = this.route.raw?.meta?.pinchRange || { startS: 140, endS: 260 };
    const distBetweenM = Math.hypot(egoPhysics.x - this.x, egoPhysics.z - this.z);
    const forwardVecX = Math.sin(this.heading);
    const forwardVecZ = Math.cos(this.heading);
    const relAlong = (egoPhysics.x - this.x) * forwardVecX + (egoPhysics.z - this.z) * forwardVecZ;

    // 対向バスがボトルネック手前〜進入中で、かつ自車が前方 95m 以内に接近しているとき待機
    const approachingEgo = relAlong > -6.0 && distBetweenM < 95.0;
    const beforeOrInPinch = this.currentS < pinch.endS - 15;
    let targetSpeedMs = 22 / 3.6;
    let targetMarginM = 0.40;
    this.aiWaiting = false;

    if (approachingEgo && beforeOrInPinch) {
      targetMarginM = 0.20;
      if (this.currentS >= pinch.startS - 32 || distBetweenM < 55) {
        targetSpeedMs = 0;
        this.aiWaiting = true;
      } else {
        targetSpeedMs = 11 / 3.6;
      }
    }
    this._stepAckermannAlongRoute(dt, targetMarginM, targetSpeedMs);
  }

  getPose() {
    return {
      x: this.x,
      y: this.y,
      z: this.z,
      heading: this.heading,
      steerAngle: this.steerAngle,
      steerWheelAngle: this.steerAngle * 3.0,
      wheelSpin: this.wheelSpin,
      speedKmh: this.speedKmh,
      rpm: 700 + Math.abs(this.speedKmh) * 35,
      gear: this.speedKmh > 12 ? 2 : 1,
      reverseMode: false,
      airPressureKpa: 820,
      kneelingAmount: 0,
      frontDoorOpen: 0,
      midDoorOpen: 0,
      pitch: 0,
      roll: 0,
      isDoorInterlocked: () => false,
    };
  }
}

function setStripPositions(mesh, ax, az, bx, bz, y, halfThickness = 0.045) {
  const dx = bx - ax;
  const dz = bz - az;
  const len = Math.hypot(dx, dz);
  const posAttr = mesh.geometry.getAttribute('position');
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  const nx = (-dz / len) * halfThickness;
  const nz = (dx / len) * halfThickness;
  posAttr.setXYZ(0, ax - nx, y, az - nz);
  posAttr.setXYZ(1, ax + nx, y, az + nz);
  posAttr.setXYZ(2, bx + nx, y, bz + nz);
  posAttr.setXYZ(3, bx - nx, y, bz - nz);
  posAttr.needsUpdate = true;
  mesh.geometry.computeBoundingSphere();
}

function createLaserStripMesh(colorHex) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(12);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    side: THREE.DoubleSide,
    depthTest: false,
    transparent: true,
    opacity: 0.95,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 999;
  mesh.frustumCulled = false;
  return mesh;
}

function createPinRingMesh(colorHex) {
  const geo = new THREE.RingGeometry(0.08, 0.22, 18);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    side: THREE.DoubleSide,
    depthTest: false,
    transparent: true,
    opacity: 0.95,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 1000;
  return mesh;
}

function createPolyLoopLine(vertexCount, colorHex) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(vertexCount * 2 * 3);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    depthTest: false,
    transparent: true,
    opacity: 0.95,
  });
  const lines = new THREE.LineSegments(geo, mat);
  lines.renderOrder = 998;
  lines.frustumCulled = false;
  return lines;
}

function updatePolyLoopLine(lines, poly, y) {
  const posAttr = lines.geometry.getAttribute('position');
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    posAttr.setXYZ(i * 2, a.x, y, a.z);
    posAttr.setXYZ(i * 2 + 1, b.x, y, b.z);
  }
  posAttr.needsUpdate = true;
}

function createBusWireGuide(colorHex) {
  const group = new THREE.Group();
  const bodyBottom = createPolyLoopLine(4, colorHex);
  const bodyTop = createPolyLoopLine(4, colorHex);
  const mirrorL = createPolyLoopLine(4, '#fbbf24');
  const mirrorR = createPolyLoopLine(4, '#fbbf24');
  const tireColor = 0xf43f5e;
  const tires = {
    fl: createPolyLoopLine(4, tireColor),
    fr: createPolyLoopLine(4, tireColor),
    rl: createPolyLoopLine(4, tireColor),
    rr: createPolyLoopLine(4, tireColor),
  };
  group.add(bodyBottom, bodyTop, mirrorL, mirrorR, tires.fl, tires.fr, tires.rl, tires.rr);
  return {
    group,
    update(foot, baseY, height) {
      updatePolyLoopLine(bodyBottom, foot.bodyCorners, baseY + 0.08);
      updatePolyLoopLine(bodyTop, foot.bodyCorners, baseY + height + 0.06);
      updatePolyLoopLine(mirrorL, foot.leftMirrorPoly, baseY + height * 0.72);
      updatePolyLoopLine(mirrorR, foot.rightMirrorPoly, baseY + height * 0.72);
      updatePolyLoopLine(tires.fl, foot.tires.fl, baseY + 0.05);
      updatePolyLoopLine(tires.fr, foot.tires.fr, baseY + 0.05);
      updatePolyLoopLine(tires.rl, foot.tires.rl, baseY + 0.05);
      updatePolyLoopLine(tires.rr, foot.tires.rr, baseY + 0.05);
    },
  };
}

/**
 * 3Dワイヤーフレーム・レーザーメジャー・対向バスモデルを統合管理する
 */
export class PassingVerificationManager {
  constructor(scene, egoSpec, egoRouteLoader, opposingRouteLoader, routeEntry, options = {}) {
    this.scene = scene;
    this.egoSpec = egoSpec;
    this.egoRoute = egoRouteLoader;
    this.opposingRoute = opposingRouteLoader;
    this.oncomingSpec = BUS_SPECS.aerostar;
    const baseOutboundRoute =
      options.baseOutboundRoute ||
      (egoRouteLoader.direction === 'outbound' ? egoRouteLoader : opposingRouteLoader);

    this.controller = new OncomingBusController(opposingRouteLoader, egoRouteLoader, this.oncomingSpec);
    this.oncomingModel = buildBusModel(this.oncomingSpec);
    this.oncomingModel.setViewMode('chase');
    const oppIsInbound = egoRouteLoader.direction !== 'inbound';
    const oppDestText = oppIsInbound
      ? routeEntry?.inbound?.destText || '市沢町'
      : routeEntry?.outbound?.destText || '環2市沢下町';
    const oppDest = {
      routeNo: routeEntry?.routeNo || '検証',
      text: oppDestText,
      sub: '離合検証対向車',
    };
    this.oncomingModel.destSign.update(oppDest);
    this.scene.add(this.oncomingModel.root);

    this.overlayGroup = new THREE.Group();
    this.overlayVisible = true;
    this.scene.add(this.overlayGroup);

    this.egoGuide = createBusWireGuide('#38bdf8');
    this.oncGuide = createBusWireGuide('#fb923c');
    this.overlayGroup.add(this.egoGuide.group, this.oncGuide.group);

    // 最短距離計測用 レーザーメジャー（①左縁石 / ②対向バス / ③最寄り電柱・標識）
    this.curbLaserMesh = createLaserStripMesh('#ef4444');
    this.curbPinA = createPinRingMesh('#ef4444');
    this.curbPinB = createPinRingMesh('#ef4444');
    this.oncomingLaserMesh = createLaserStripMesh('#ff2a55');
    this.oncomingPinA = createPinRingMesh('#ff2a55');
    this.oncomingPinB = createPinRingMesh('#ff2a55');
    this.obstacleLaserMesh = createLaserStripMesh('#fb923c');
    this.obstaclePinA = createPinRingMesh('#fb923c');
    this.obstaclePinB = createPinRingMesh('#fb923c');
    this.overlayGroup.add(
      this.curbLaserMesh,
      this.curbPinA,
      this.curbPinB,
      this.oncomingLaserMesh,
      this.oncomingPinA,
      this.oncomingPinB,
      this.obstacleLaserMesh,
      this.obstaclePinA,
      this.obstaclePinB
    );

    // 15cm 理論限界基準ライン（自車側・対向側）
    this._addLimitGuideRibbons();

    this.mirrorConfig = {
      leftProtrusion: egoSpec?.mirrors?.leftProtrusion ?? DEFAULT_MIRROR_CONFIG.leftProtrusion,
      rightProtrusion: egoSpec?.mirrors?.rightProtrusion ?? DEFAULT_MIRROR_CONFIG.rightProtrusion,
    };

    // 電柱・道路標識・カーブミラー管理
    this.obstaclesEnabled = options.obstaclesEnabled ?? true;
    this.obstacleManager = new IchizawaObstacleManager(this.scene, baseOutboundRoute, options.obstaclesData);
    this.obstacleManager.setEnabled(this.obstaclesEnabled);

    // BtoS式 掃過リボン（内輪差・前外角・尻振り）＆走行軌跡オーバーレイ
    this.sweepOverlay = new BtoSSweepOverlay(this.egoSpec);
    this.scene.add(this.sweepOverlay.group);

    this.startS = Number.isFinite(options.startS) ? options.startS : null;
    this.lastMeasurement = null;
  }

  setStartS(startS) {
    this.startS = Number.isFinite(startS) ? startS : null;
  }

  setObstaclesEnabled(enabled) {
    this.obstaclesEnabled = Boolean(enabled);
    this.obstacleManager.setEnabled(this.obstaclesEnabled);
    return this.obstaclesEnabled;
  }

  getPoles() {
    return this.obstacleManager.getPoles();
  }

  setSelectedPoleId(poleId) {
    this.obstacleManager.setSelectedPoleId(poleId);
  }

  updatePoleConfig(poleId, patch) {
    return this.obstacleManager.updatePoleConfig(poleId, patch);
  }

  resetObstacleConfigs() {
    this.obstacleManager.resetConfigs();
  }

  exportObstacleConfigJson() {
    return this.obstacleManager.exportConfigJson();
  }

  setMirrorProtrusion(side, meters) {
    const clamped = clampMirrorProtrusion(
      Number(meters),
      side === 'left' ? DEFAULT_MIRROR_CONFIG.leftProtrusion : DEFAULT_MIRROR_CONFIG.rightProtrusion
    );
    if (side === 'left') {
      this.mirrorConfig.leftProtrusion = clamped;
    } else if (side === 'right') {
      this.mirrorConfig.rightProtrusion = clamped;
    }
    return clamped;
  }

  setSweepToggle(key, enabled) {
    this.sweepOverlay.setToggle(key, enabled);
  }

  getSweepMetrics() {
    return this.sweepOverlay.lastMetrics;
  }

  refreshMeasurement(egoPhysics) {
    if (!egoPhysics) return this.lastMeasurement;
    const meas = computePassingMeasurements(
      egoPhysics,
      this.egoSpec,
      this.controller,
      this.oncomingSpec,
      this.egoRoute,
      this.mirrorConfig
    );
    if (this.obstaclesEnabled) {
      meas.obstacle = computeVehicleObstacleClearance(
        egoPhysics,
        this.egoSpec,
        this.obstacleManager.resolved,
        this.mirrorConfig,
        meas.egoFootprint
      );
      meas.oncomingObstacle = computeVehicleObstacleClearance(
        this.controller,
        this.oncomingSpec,
        this.obstacleManager.resolved,
        this.mirrorConfig,
        meas.oncomingFootprint
      );
    } else {
      meas.obstacle = {
        enabled: false,
        distanceM: Infinity,
        distanceCm: null,
        isWarn: false,
        isCollision: false,
        obstacleId: null,
        obstacleType: null,
        obstacleLabel: '',
        obstaclePart: null,
        vehiclePart: null,
        contactLabel: '障害物判定OFF',
        fromPt: { x: egoPhysics.x, z: egoPhysics.z },
        toPt: { x: egoPhysics.x, z: egoPhysics.z },
      };
      meas.oncomingObstacle = { enabled: false, distanceM: Infinity, distanceCm: null, isWarn: false, isCollision: false };
    }
    this.lastMeasurement = meas;
    return this.lastMeasurement;
  }

  _addLimitGuideRibbons() {
    const buildGuideLine = (wps, offsetFn, colorHex) => {
      const pts = [];
      for (const wp of wps) {
        const off = offsetFn(wp);
        pts.push(new THREE.Vector3(wp.x + wp.rx * off, wp.y + 0.04, wp.z + wp.rz * off));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 });
      const line = new THREE.Line(geo, mat);
      line.renderOrder = 500;
      return line;
    };
    this.overlayGroup.add(buildGuideLine(this.egoRoute.waypoints, (wp) => -(wp.width * 0.5 - 0.15), '#22d3ee'));
    this.overlayGroup.add(buildGuideLine(this.egoRoute.waypoints, (wp) => wp.width * 0.5 - 0.15, '#f59e0b'));
  }

  setOverlayVisible(visible) {
    this.overlayVisible = Boolean(visible);
    this.overlayGroup.visible = this.overlayVisible;
  }

  setMode(mode) {
    this.controller.setMode(mode);
  }

  setStaticProgress(pct) {
    this.controller.setStaticProgress(pct);
  }

  reset(egoPhysics) {
    if (egoPhysics) {
      if (Number.isFinite(this.startS) && typeof egoPhysics.resetToS === 'function') {
        egoPhysics.resetToS(this.startS);
      } else {
        egoPhysics.resetToStop(0);
      }
    }
    this.controller.reset();
    this.sweepOverlay.clearTrail();
    if (egoPhysics) {
      this.refreshMeasurement(egoPhysics);
    }
  }

  update(dt, egoPhysics) {
    this.controller.update(dt, egoPhysics);
    this.sweepOverlay.recordTrail(egoPhysics);
    const meas = this.refreshMeasurement(egoPhysics);
    if (this.obstaclesEnabled && meas?.obstacle?.isCollision) {
      if (meas.obstacle.vehiclePart === 'body' && meas.obstacle.obstaclePart === 'pole') {
        egoPhysics.speed *= 0.65;
      } else {
        egoPhysics.speed *= 0.92;
      }
      egoPhysics.speedKmh = egoPhysics.speed * 3.6;
    }
    return meas;
  }

  updateVisuals(egoPose, blinkOn, isTopDown = false) {
    const oncPose = this.controller.getPose();
    const winker = {
      left: false,
      right: false,
      hazard: this.controller.aiWaiting,
      headlights: true,
      braking: this.controller.speedKmh < 0.5,
    };
    this.oncomingModel.updateVisuals(oncPose, winker, blinkOn);

    this.obstacleManager.updateVisuals(isTopDown, this.overlayVisible);
    this.sweepOverlay.update(egoPose, isTopDown, this.overlayVisible);

    if (!this.overlayVisible) return;
    const meas =
      this.lastMeasurement ||
      this.refreshMeasurement(egoPose);

    this.egoGuide.update(meas.egoFootprint, egoPose.y, this.egoSpec.dimensions.height);
    this.oncGuide.update(meas.oncomingFootprint, oncPose.y, this.oncomingSpec.dimensions.height);

    const laserY = Math.max(egoPose.y, oncPose.y) + 0.14;
    setStripPositions(
      this.curbLaserMesh,
      meas.leftCurb.fromPt.x,
      meas.leftCurb.fromPt.z,
      meas.leftCurb.toPt.x,
      meas.leftCurb.toPt.z,
      egoPose.y + 0.12,
      0.045
    );
    this.curbPinA.position.set(meas.leftCurb.fromPt.x, egoPose.y + 0.13, meas.leftCurb.fromPt.z);
    this.curbPinB.position.set(meas.leftCurb.toPt.x, egoPose.y + 0.13, meas.leftCurb.toPt.z);

    setStripPositions(
      this.oncomingLaserMesh,
      meas.oncoming.fromPt.x,
      meas.oncoming.fromPt.z,
      meas.oncoming.toPt.x,
      meas.oncoming.toPt.z,
      laserY,
      0.055
    );
    this.oncomingPinA.position.set(meas.oncoming.fromPt.x, laserY + 0.01, meas.oncoming.fromPt.z);
    this.oncomingPinB.position.set(meas.oncoming.toPt.x, laserY + 0.01, meas.oncoming.toPt.z);

    const obs = meas.obstacle;
    const showObsLaser = Boolean(this.obstaclesEnabled && obs?.enabled && obs.obstacleId);
    this.obstacleLaserMesh.visible = showObsLaser;
    this.obstaclePinA.visible = showObsLaser;
    this.obstaclePinB.visible = showObsLaser;
    if (showObsLaser) {
      const obsLaserColor = obs.isCollision ? 0xef4444 : obs.isWarn ? 0xfacc15 : 0xfb923c;
      this.obstacleLaserMesh.material.color.setHex(obsLaserColor);
      this.obstaclePinA.material.color.setHex(obsLaserColor);
      this.obstaclePinB.material.color.setHex(obsLaserColor);
      const obsY = egoPose.y + (obs.vehiclePart !== 'body' || obs.obstaclePart === 'head' ? 2.15 : 0.22);
      setStripPositions(
        this.obstacleLaserMesh,
        obs.fromPt.x,
        obs.fromPt.z,
        obs.toPt.x,
        obs.toPt.z,
        obsY,
        0.048
      );
      this.obstaclePinA.position.set(obs.fromPt.x, obsY + 0.01, obs.fromPt.z);
      this.obstaclePinB.position.set(obs.toPt.x, obsY + 0.01, obs.toPt.z);
    }
  }

  dispose() {
    this.obstacleManager.dispose();
    this.sweepOverlay.dispose();
    this.scene.remove(this.sweepOverlay.group);
    this.scene.remove(this.oncomingModel.root);
    this.scene.remove(this.overlayGroup);
  }
}
