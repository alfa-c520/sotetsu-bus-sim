import { pointToSegmentClosest2D } from '../world/RouteLoader.js';
import { localToWorldXZ } from './PassingVerificationManager.js';

const DEFAULT_MAX_ALERT_CM = 100;
export const CURB_ALERT_THRESHOLD_CM = 30;
const DANGER_THRESHOLD_CM = 30;
const CONTACT_THRESHOLD_M = 0.02;
const RELEASE_THRESHOLD_M = 0.08;
const RELEASE_HOLD_SEC = 0.5;

/**
 * 車体四隅・左右側面中央・左右後輪外側から、道路の左右縁石までの最短符号付き水平距離を計算する
 * 正値 = 車道内側余裕 [m] / 負値 = 縁石乗り上げ [m]
 */
export function computeCurbClearanceBothSides(pose, spec, routeLoader, hintIdx = -1) {
  const emptySide = {
    distanceM: Infinity,
    distanceCm: 999,
    busPartLabel: '',
    targetLabel: '',
    isContact: false,
  };
  if (!pose || !spec || !routeLoader || !routeLoader.waypoints || routeLoader.waypoints.length < 2) {
    return { left: { ...emptySide }, right: { ...emptySide } };
  }

  const resolvedHint = hintIdx >= 0 ? hintIdx : pose.hintWaypointIdx ?? -1;
  const sample = routeLoader.sampleRoad(pose.x, pose.z, resolvedHint, pose.heading);
  const wps = routeLoader.waypoints;
  const n = wps.length;
  const iStart = Math.max(0, sample.index - 10);
  const iEnd = Math.min(n - 2, sample.index + 10);

  const leftSegs = [];
  const rightSegs = [];
  for (let i = iStart; i <= iEnd; i++) {
    const a = wps[i];
    const b = wps[i + 1];
    const rxMid = (a.rx + b.rx) * 0.5;
    const rzMid = (a.rz + b.rz) * 0.5;
    const leftEdgeA = (a.width * 0.5) + (a.busBayExtraLeft || 0);
    const leftEdgeB = (b.width * 0.5) + (b.busBayExtraLeft || 0);
    leftSegs.push({
      ax: a.x - a.rx * leftEdgeA,
      az: a.z - a.rz * leftEdgeA,
      bx: b.x - b.rx * leftEdgeB,
      bz: b.z - b.rz * leftEdgeB,
      inwardX: rxMid,
      inwardZ: rzMid,
    });
    rightSegs.push({
      ax: a.x + a.rx * (a.width * 0.5),
      az: a.z + a.rz * (a.width * 0.5),
      bx: b.x + b.rx * (b.width * 0.5),
      bz: b.z + b.rz * (b.width * 0.5),
      inwardX: -rxMid,
      inwardZ: -rzMid,
    });
  }

  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const midZ = (rearZ + frontZ) * 0.5;
  const rearTireOutX = (dim.trackWidth || 2.04) * 0.5 + (dim.wheelWidth || 0.28) * 0.5;

  const leftProbes = [
    { label: '左前角', pt: localToWorldXZ(pose, halfW, frontZ) },
    { label: '左側面', pt: localToWorldXZ(pose, halfW, midZ) },
    { label: '左後角', pt: localToWorldXZ(pose, halfW, rearZ) },
    { label: '左後輪', pt: localToWorldXZ(pose, rearTireOutX, 0) },
  ];
  const rightProbes = [
    { label: '右前角', pt: localToWorldXZ(pose, -halfW, frontZ) },
    { label: '右側面', pt: localToWorldXZ(pose, -halfW, midZ) },
    { label: '右後角', pt: localToWorldXZ(pose, -halfW, rearZ) },
    { label: '右後輪', pt: localToWorldXZ(pose, -rearTireOutX, 0) },
  ];

  const evalSide = (probes, segs, targetLabel) => {
    let minSignedM = Infinity;
    let bestPart = '';
    for (const probe of probes) {
      let bestDist = Infinity;
      let bestRes = null;
      let bestSeg = null;
      for (const seg of segs) {
        const res = pointToSegmentClosest2D(probe.pt.x, probe.pt.z, seg.ax, seg.az, seg.bx, seg.bz);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          bestRes = res;
          bestSeg = seg;
        }
      }
      if (!bestRes || !bestSeg) continue;
      // 交差口や広場で他路面・側道へ開口している縁石位置は対象外とする
      if (typeof routeLoader.queryDrivableUnion === 'function') {
        const unionCheck = routeLoader.queryDrivableUnion(bestRes.cx, bestRes.cz);
        if (unionCheck.signedDist < -0.65) continue;
      }
      const dotIn = (probe.pt.x - bestRes.cx) * bestSeg.inwardX + (probe.pt.z - bestRes.cz) * bestSeg.inwardZ;
      const signedM = (dotIn >= 0 ? 1 : -1) * bestRes.dist;
      if (signedM < minSignedM) {
        minSignedM = signedM;
        bestPart = probe.label;
      }
    }
    if (!Number.isFinite(minSignedM)) {
      return { ...emptySide };
    }
    return {
      distanceM: Number(minSignedM.toFixed(3)),
      distanceCm: Math.round(minSignedM * 100),
      busPartLabel: bestPart,
      targetLabel,
      isContact: minSignedM <= CONTACT_THRESHOLD_M,
    };
  };

  return {
    left: evalSide(leftProbes, leftSegs, '左縁石'),
    right: evalSide(rightProbes, rightSegs, '右縁石'),
  };
}

function formatObstacleVehiclePart(vehiclePart) {
  if (vehiclePart === 'leftMirror') return '左ミラー';
  if (vehiclePart === 'rightMirror') return '右ミラー';
  return '車体側面/四隅';
}

/**
 * 走行中のリアルタイム最接近距離(cm)・ビープ判定・最小クリアランス・接触回数を追跡する
 */
export class ClearanceTracker {
  constructor(spec, routeLoader, options = {}) {
    this.spec = spec;
    this.route = routeLoader;
    this.isPassingMode = Boolean(options.isPassingMode);
    this.alertMaxCm = options.alertMaxCm ?? DEFAULT_MAX_ALERT_CM;
    this.curbAlertMaxCm = options.curbAlertMaxCm ?? CURB_ALERT_THRESHOLD_CM;
    this.dangerCm = options.dangerCm ?? DANGER_THRESHOLD_CM;
    this.reset();
  }

  reset() {
    this.minClearanceCm = Infinity;
    this.minClearanceInfo = null;
    this.contactCount = 0;
    this.contactTargets = [];
    this.travelledM = 0;
    this.hasMoved = false;
    this.narrowEntered = false;
    this.narrowCompleted = false;
    this.resultShown = false;
    this._postNarrowM = 0;
    this._inContact = false;
    this._clearHoldSec = 0;
    this._beepCooldown = 0;
    this._prevS = null;
    this.lastState = {
      distanceM: Infinity,
      distanceCm: 999,
      showAlert: false,
      isDanger: false,
      shouldBeep: false,
      targetLabel: '',
      busPartLabel: '',
      narrowJustCompleted: false,
    };
  }

  markResultShown() {
    this.resultShown = true;
  }

  update(dt, physics, passingMeasurement = null) {
    const safeDt = Math.max(0, Number(dt) || 0);
    if (!physics || !this.route) return this.lastState;

    if (this._beepCooldown > 0) {
      this._beepCooldown = Math.max(0, this._beepCooldown - safeDt);
    }

    const curS = Number(physics.s || 0);
    if (this._prevS !== null) {
      const ds = Math.abs(curS - this._prevS);
      if (ds < 12.0) {
        this.travelledM += ds;
      }
    }
    this._prevS = curS;

    if (this.travelledM >= 2.0 || Math.abs(physics.speedKmh || 0) >= 0.8) {
      this.hasMoved = true;
    }

    // 1) 左右縁石との距離（PassingVerification時は高精度計算結果を優先利用）
    const curbs = computeCurbClearanceBothSides(physics, this.spec, this.route);
    const candidates = [];

    if (passingMeasurement?.leftCurb && Number.isFinite(passingMeasurement.leftCurb.distanceM)) {
      candidates.push({
        kind: 'curb',
        alertMaxCm: this.curbAlertMaxCm,
        distanceM: passingMeasurement.leftCurb.distanceM,
        targetLabel: '左歩道縁石',
        busPartLabel: passingMeasurement.leftCurb.closestKind === 'tire' ? '左タイヤ' : '左車体',
      });
    } else if (Number.isFinite(curbs.left.distanceM)) {
      candidates.push({
        kind: 'curb',
        alertMaxCm: this.curbAlertMaxCm,
        ...curbs.left,
      });
    }

    if (Number.isFinite(curbs.right.distanceM)) {
      candidates.push({
        kind: 'curb',
        alertMaxCm: this.curbAlertMaxCm,
        ...curbs.right,
      });
    }

    // 2) 電柱・標識・カーブミラー
    const obs = passingMeasurement?.obstacle;
    if (obs && obs.enabled !== false && Number.isFinite(obs.distanceM)) {
      candidates.push({
        kind: 'obstacle',
        alertMaxCm: this.alertMaxCm,
        distanceM: obs.distanceM,
        targetLabel: obs.obstacleLabel || '電柱/障害物',
        busPartLabel: formatObstacleVehiclePart(obs.vehiclePart),
      });
    }

    // 3) 対向バス
    const onc = passingMeasurement?.oncoming;
    if (onc && Number.isFinite(onc.distanceM)) {
      candidates.push({
        kind: 'oncoming',
        alertMaxCm: this.alertMaxCm,
        distanceM: onc.distanceM,
        targetLabel: '対向バス',
        busPartLabel: onc.closestKind === 'mirror' ? '右ミラー先端' : '車体右側面',
      });
    }

    let best = null;
    let alertBest = null;
    for (const c of candidates) {
      if (!best || c.distanceM < best.distanceM) {
        best = c;
      }
      const cCm = Math.max(0, Math.round(c.distanceM * 100));
      if (cCm <= c.alertMaxCm && (!alertBest || c.distanceM < alertBest.distanceM)) {
        alertBest = c;
      }
    }

    const minDistM = best ? best.distanceM : Infinity;
    const distanceCm = Number.isFinite(minDistM) ? Math.max(0, Math.round(minDistM * 100)) : 999;

    const showAlert = Boolean(alertBest);
    const outDistM = alertBest ? alertBest.distanceM : minDistM;
    const outDistCm = alertBest ? Math.max(0, Math.round(alertBest.distanceM * 100)) : distanceCm;
    const isDanger = alertBest
      ? alertBest.kind === 'curb'
        ? outDistCm <= this.curbAlertMaxCm
        : outDistCm < this.dangerCm
      : false;
    const targetLabel = (alertBest || best)?.targetLabel || '';
    const busPartLabel = (alertBest || best)?.busPartLabel || '';

    // 走行開始後の最小クリアランス記録
    if (this.hasMoved && Number.isFinite(minDistM) && distanceCm < this.minClearanceCm) {
      this.minClearanceCm = distanceCm;
      this.minClearanceInfo = {
        distanceCm,
        targetLabel,
        busPartLabel,
        s: Number(curS.toFixed(1)),
      };
    }

    // 接触判定（ヒステリシス付きエッジカウント）
    const isContactNow = Number.isFinite(minDistM) && minDistM <= CONTACT_THRESHOLD_M;
    if (this.hasMoved && isContactNow) {
      this._clearHoldSec = 0;
      if (!this._inContact) {
        this._inContact = true;
        this.contactCount += 1;
        if (targetLabel && !this.contactTargets.includes(targetLabel)) {
          this.contactTargets.push(targetLabel);
        }
      }
    } else if (this._inContact && (!Number.isFinite(minDistM) || minDistM > RELEASE_THRESHOLD_M)) {
      this._clearHoldSec += safeDt;
      if (this._clearHoldSec >= RELEASE_HOLD_SEC) {
        this._inContact = false;
        this._clearHoldSec = 0;
      }
    } else {
      this._clearHoldSec = 0;
    }

    // 30cm以下(縁石)/30cm未満(障害物等)かつ移動中は警告ビープ発火
    let shouldBeep = false;
    if (isDanger && Math.abs(physics.speedKmh || 0) > 0.3 && this._beepCooldown <= 0) {
      shouldBeep = true;
      this._beepCooldown = outDistCm < 15 ? 0.22 : 0.36;
    }

    // 狭隘路区間通過完了判定
    let narrowJustCompleted = false;
    if (this.isPassingMode && !this.narrowCompleted) {
      const roadW = (physics.roadSample?.roadHalfWidth || 4.0) * 2;
      if (roadW <= 6.55) {
        this.narrowEntered = true;
        this._postNarrowM = 0;
      } else if (this.narrowEntered && roadW >= 6.8 && this._prevS !== null) {
        this._postNarrowM += Math.max(0, Math.abs(physics.speed || 0) * safeDt);
      }

      const totalLen = this.route.totalLength || 0;
      const reachedEnd = totalLen > 60 && curS >= totalLen - 35;
      const exitedCorridor = this.narrowEntered && this._postNarrowM >= 95;
      if (this.hasMoved && (reachedEnd || (this.narrowEntered && curS >= totalLen - 45) || exitedCorridor)) {
        this.narrowCompleted = true;
        narrowJustCompleted = true;
      }
    }

    this.lastState = {
      distanceM: outDistM,
      distanceCm: outDistCm,
      showAlert,
      isDanger,
      shouldBeep,
      targetLabel,
      busPartLabel,
      narrowJustCompleted,
    };
    return this.lastState;
  }

  getSummary() {
    const minCm = Number.isFinite(this.minClearanceCm) ? this.minClearanceCm : null;
    return {
      minClearanceCm: minCm,
      targetLabel: this.minClearanceInfo?.targetLabel || '--',
      busPartLabel: this.minClearanceInfo?.busPartLabel || '--',
      contactCount: this.contactCount,
      contactTargets: [...this.contactTargets],
      hasMoved: this.hasMoved,
    };
  }
}
