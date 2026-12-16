import { computeAckermannWheelAngles } from './BusSpecs.js';

export const BASE_STEER_GAIN = 0.58;
export const LOW_SPEED_MAX_STEER_DEG = 46.0;
export const MID_SPEED_MAX_STEER_DEG = 18.0;
export const HIGH_SPEED_MAX_STEER_DEG = 8.0;
export const MAX_FORWARD_SPEED_KMH = 60.0;
export const MAX_FORWARD_SPEED_MS = MAX_FORWARD_SPEED_KMH / 3.6;
export const SPEED_WARN_KMH = 50.0;
export const GEAR_TORQUE_MULTIPLIERS = [2.25, 2.20, 1.65, 1.18, 0.92, 0.78];
export const REVERSE_TORQUE_MULTIPLIER = 2.0;
export const MAX_NET_FORWARD_ACCEL = 2.2;
export const MAX_DYNAMIC_ROLL_RAD = (3.0 * Math.PI) / 180;
export const MAX_TOTAL_ROLL_RAD = (3.4 * Math.PI) / 180;
export const FIXED_DT = 1 / 60;
export const MAX_FRAME_DT = 0.05;
export const HEIGHT_DEADBAND_M = 0.002;
export const SUSPENSION_ANGLE_DEADBAND_RAD = 0.00035;

/**
 * 固定タイムステップ (60Hz) アキュムレータ実行器
 * 高リフレッシュレート端末 (120Hz/144Hz/240Hz等) でも物理更新間隔を一定に保つ
 */
export class FixedTimestepRunner {
  constructor(fixedDt = FIXED_DT, maxFrameDt = MAX_FRAME_DT, maxSubsteps = 4) {
    this.fixedDt = fixedDt;
    this.maxFrameDt = maxFrameDt;
    this.maxSubsteps = maxSubsteps;
    this.accumulator = 0;
  }

  reset() {
    this.accumulator = 0;
  }

  advance(rawFrameDt, stepFn) {
    const frameDt = Math.min(this.maxFrameDt, Math.max(0, Number(rawFrameDt) || 0));
    this.accumulator += frameDt;
    let steps = 0;
    while (this.accumulator >= this.fixedDt - 1e-9 && steps < this.maxSubsteps) {
      stepFn(this.fixedDt);
      this.accumulator = Math.max(0, this.accumulator - this.fixedDt);
      steps++;
    }
    if (this.accumulator >= this.fixedDt * this.maxSubsteps) {
      this.accumulator = 0;
    }
    const alpha = Math.max(0, Math.min(1, this.accumulator / this.fixedDt));
    return { steps, alpha, frameDt };
  }
}

function lerpAngleRad(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2));
  if (diff < 0) diff += Math.PI * 2;
  diff -= Math.PI;
  return a + diff * t;
}

function smoothstep01(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * 車速に応じた最大実舵角 [deg]（低速 0〜25km/h は車両アッカーマン最大舵角、40km/h で 18°、60km/h で 8°）
 */
export function computeMaxSteerAngleDeg(absKmh, lowSpeedMaxDeg = LOW_SPEED_MAX_STEER_DEG) {
  const topDeg = Number.isFinite(lowSpeedMaxDeg) ? lowSpeedMaxDeg : LOW_SPEED_MAX_STEER_DEG;
  if (absKmh <= 25) return topDeg;
  if (absKmh <= 40) {
    return topDeg - (topDeg - MID_SPEED_MAX_STEER_DEG) * smoothstep01((absKmh - 25) / 15);
  }
  if (absKmh <= 60) {
    return MID_SPEED_MAX_STEER_DEG - (MID_SPEED_MAX_STEER_DEG - HIGH_SPEED_MAX_STEER_DEG) * smoothstep01((absKmh - 40) / 20);
  }
  return HIGH_SPEED_MAX_STEER_DEG - (HIGH_SPEED_MAX_STEER_DEG - 6.0) * smoothstep01((absKmh - 60) / 20);
}

export function computeMaxSteerAngleRad(absKmh, maxSteerRad = null) {
  const lowSpeedDeg = Number.isFinite(maxSteerRad) ? (maxSteerRad * 180) / Math.PI : LOW_SPEED_MAX_STEER_DEG;
  return (computeMaxSteerAngleDeg(absKmh, lowSpeedDeg) * Math.PI) / 180;
}

export class BusPhysics {
  constructor(spec, routeLoader) {
    this.spec = spec;
    this.route = routeLoader;

    // 後輪車軸中心 (rear axle midpoint) のワールド座標
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.heading = 0;

    // 運動状態
    this.speed = 0; // m/s (前進正, 後退負)
    this.speedKmh = 0;
    this.steerAngle = 0; // rad (+ = 右切り, - = 左切り)
    this.steerWheelAngle = 0; // rad (ハンドル角)
    this.ackermannWheels = { left: 0, right: 0, turnRadius: Infinity };
    this.wheelSpin = 0;

    // パワートレイン・エア圧
    this.gear = 1; // 1..6 (0=N, -1=R)
    this.reverseMode = false;
    this.rpm = spec.physics.idleRpm;
    this.smoothedThrottle = 0;
    this.shiftTimer = 0;
    this.shiftShock = 0;
    this.airPressureKpa = 820;
    this.wasBraking = false;
    this.effectiveBrake = 0;

    // バス固有機構
    this.frontDoorTarget = false;
    this.midDoorTarget = false;
    this.frontDoorOpen = 0; // 0..1
    this.midDoorOpen = 0;   // 0..1
    this.parkingBrake = false;
    this.exhaustBrakeEnabled = false;
    this.kneelingTarget = false;
    this.kneelingAmount = 0; // 0..1

    // サスペンション姿勢・接地高さ追従
    this.pitch = 0;
    this.roll = 0;
    this.roadPitch = 0;
    this.roadSurfaceY = 0;
    this.pitchVel = 0;
    this.rollVel = 0;
    this.yVel = 0;
    this.roadGrade = 0;
    this._prevRoadGrade = 0;
    this.slopeSin = 0;
    this.gravityForceN = 0;
    this.grossMassKg = (spec.physics.mass || 11200) + 800;
    this.roadSample = null;
    this.hintWaypointIdx = 0;
    this.curbScraping = false;
    this.tireCurbStatus = {
      fl: false,
      fr: false,
      rl: false,
      rr: false,
      anyContact: false,
      anyMounted: false,
      leftMinClearanceM: 1.0,
    };
    this.hardBraking = false;
    this.hillHoldActive = false;
    this.speedLimiterActive = false;
    this.speedWarningActive = false;
    this.effectiveBrake = 0;
    this._prevPose = null;

    // コールバック（音声連携用）
    this.onAirBrakeRelease = null;
    this.onShiftShock = null;

    this.resetToStop(0);
  }

  capturePrevState() {
    this._prevPose = {
      x: this.x,
      y: this.y,
      z: this.z,
      heading: this.heading,
      pitch: this.pitch,
      roll: this.roll,
      roadPitch: this.roadPitch,
      roadSurfaceY: this.roadSurfaceY,
      kneelingAmount: this.kneelingAmount,
      steerAngle: this.steerAngle,
      steerWheelAngle: this.steerWheelAngle,
      wheelSpin: this.wheelSpin,
      frontDoorOpen: this.frontDoorOpen,
      midDoorOpen: this.midDoorOpen,
      effectiveBrake: this.effectiveBrake,
    };
  }

  getInterpolatedState(alpha = 1) {
    const t = Math.max(0, Math.min(1, alpha));
    const prev = this._prevPose;
    if (!prev || t >= 0.9999) return this;
    const pose = Object.create(this);
    pose.x = prev.x + (this.x - prev.x) * t;
    pose.y = prev.y + (this.y - prev.y) * t;
    pose.z = prev.z + (this.z - prev.z) * t;
    pose.heading = lerpAngleRad(prev.heading, this.heading, t);
    pose.pitch = prev.pitch + (this.pitch - prev.pitch) * t;
    pose.roll = prev.roll + (this.roll - prev.roll) * t;
    pose.roadPitch = prev.roadPitch + (this.roadPitch - prev.roadPitch) * t;
    pose.roadSurfaceY = prev.roadSurfaceY + (this.roadSurfaceY - prev.roadSurfaceY) * t;
    if (pose.y < pose.roadSurfaceY) {
      pose.y = pose.roadSurfaceY;
    }
    pose.kneelingAmount = prev.kneelingAmount + (this.kneelingAmount - prev.kneelingAmount) * t;
    pose.steerAngle = prev.steerAngle + (this.steerAngle - prev.steerAngle) * t;
    pose.steerWheelAngle = prev.steerWheelAngle + (this.steerWheelAngle - prev.steerWheelAngle) * t;
    pose.wheelSpin = prev.wheelSpin + (this.wheelSpin - prev.wheelSpin) * t;
    pose.frontDoorOpen = prev.frontDoorOpen + (this.frontDoorOpen - prev.frontDoorOpen) * t;
    pose.midDoorOpen = prev.midDoorOpen + (this.midDoorOpen - prev.midDoorOpen) * t;
    pose.effectiveBrake = this.effectiveBrake;
    return pose;
  }

  /**
   * 後輪軸・中間・前輪軸の3点から路面接地Y座標（強制下限）と路面縦断ピッチを算出する
   */
  _computeRoadGroundState(x, z, heading, hintIdx) {
    const L = Math.max(1.0, this.spec.dimensions.wheelbase);
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const rearSample = this.route.sampleRoad(x, z, hintIdx, heading);
    const midSample = this.route.sampleRoad(x + fx * (L * 0.5), z + fz * (L * 0.5), rearSample.index, heading);
    const frontSample = this.route.sampleRoad(x + fx * L, z + fz * L, rearSample.index, heading);
    const chordMidY = 0.5 * (rearSample.y + frontSample.y);
    const crestLift = Math.max(0, midSample.y - chordMidY);
    const minGroundY = rearSample.y + crestLift;
    const targetRoadPitch = Math.max(-0.15, Math.min(0.15, -Math.atan2(frontSample.y - rearSample.y, L)));
    return { rearSample, minGroundY, targetRoadPitch };
  }

  resetToStop(stopIndex = 0) {
    const st = this.route.stops[stopIndex] || this.route.stops[0];
    const spawn = st
      ? {
          x: st.x,
          y: st.y,
          z: st.z,
          heading: st.heading,
          waypointIndex: st.waypointIndex,
        }
      : this.route.getSpawnTransform();

    // 停留所の先頭目標枠に合わせて後輪車軸を配置
    const frontAxleOffset = this.spec.dimensions.wheelbase;
    this.heading = spawn.heading;
    this.x = spawn.x - Math.sin(this.heading) * (frontAxleOffset * 0.5);
    this.z = spawn.z - Math.cos(this.heading) * (frontAxleOffset * 0.5);
    this.y = spawn.y;
    this.hintWaypointIdx = spawn.waypointIndex || 0;

    this.speed = 0;
    this.speedKmh = 0;
    this.steerAngle = 0;
    this.steerWheelAngle = 0;
    this.ackermannWheels = { left: 0, right: 0, turnRadius: Infinity };
    this.gear = 1;
    this.reverseMode = false;
    this.rpm = this.spec.physics.idleRpm;
    this.smoothedThrottle = 0;
    this.shiftTimer = 0;
    this.shiftShock = 0;
    this.pitch = 0;
    this.roll = 0;
    this.pitchVel = 0;
    this.rollVel = 0;
    this.yVel = 0;
    this.hillHoldActive = false;
    this.speedLimiterActive = false;
    this.speedWarningActive = false;
    this.effectiveBrake = 0;
    const ground = this._computeRoadGroundState(this.x, this.z, this.heading, this.hintWaypointIdx);
    this.roadSample = ground.rearSample;
    this.roadSurfaceY = ground.minGroundY;
    this.y = Math.max(this.roadSample.y, ground.minGroundY);
    this.roadPitch = ground.targetRoadPitch;
    this.roadGrade = Math.max(-0.18, Math.min(0.18, this.roadSample.grade));
    this._prevRoadGrade = this.roadGrade;
    this.slopeSin = this.roadGrade / Math.sqrt(1 + this.roadGrade * this.roadGrade);
    this.gravityForceN = -this.grossMassKg * 9.81 * this.slopeSin;
    this.capturePrevState();
  }

  resetToS(targetS, laneMarginM = 0.45) {
    const sp = this.route.sampleRoadAtS(targetS);
    const halfBusW = this.spec.dimensions.width * 0.5;
    const latOffset = -Math.max(0.2, sp.roadHalfWidth - halfBusW - laneMarginM);
    this.x = sp.x + sp.rx * latOffset;
    this.z = sp.z + sp.rz * latOffset;
    this.y = sp.y;
    this.heading = sp.heading;
    this.hintWaypointIdx = sp.index || 0;

    this.speed = 0;
    this.speedKmh = 0;
    this.steerAngle = 0;
    this.steerWheelAngle = 0;
    this.ackermannWheels = { left: 0, right: 0, turnRadius: Infinity };
    this.gear = 1;
    this.reverseMode = false;
    this.rpm = this.spec.physics.idleRpm;
    this.smoothedThrottle = 0;
    this.shiftTimer = 0;
    this.shiftShock = 0;
    this.frontDoorTarget = false;
    this.midDoorTarget = false;
    this.frontDoorOpen = 0;
    this.midDoorOpen = 0;
    this.kneelingTarget = false;
    this.kneelingAmount = 0;
    this.pitch = 0;
    this.roll = 0;
    this.pitchVel = 0;
    this.rollVel = 0;
    this.yVel = 0;
    this.curbScraping = false;
    this.hardBraking = false;
    this.effectiveBrake = 0;
    this.hillHoldActive = false;
    this.speedLimiterActive = false;
    this.speedWarningActive = false;
    this.effectiveBrake = 0;
    this.tireCurbStatus = {
      fl: false,
      fr: false,
      rl: false,
      rr: false,
      anyContact: false,
      anyMounted: false,
      leftMinClearanceM: laneMarginM,
    };
    const ground = this._computeRoadGroundState(this.x, this.z, this.heading, this.hintWaypointIdx);
    this.roadSample = ground.rearSample;
    this.roadSurfaceY = ground.minGroundY;
    this.y = Math.max(this.roadSample.y, ground.minGroundY);
    this.roadPitch = ground.targetRoadPitch;
    this.roadGrade = Math.max(-0.18, Math.min(0.18, this.roadSample.grade));
    this._prevRoadGrade = this.roadGrade;
    this.slopeSin = this.roadGrade / Math.sqrt(1 + this.roadGrade * this.roadGrade);
    this.gravityForceN = -this.grossMassKg * 9.81 * this.slopeSin;
    this.capturePrevState();
  }

  resetToNearestRoad() {
    const sample = this.route.sampleRoad(this.x, this.z, this.hintWaypointIdx, this.heading);
    const wp = this.route.waypoints[sample.index];
    if (!wp) return;
    const halfW = (wp.width || 10) * 0.5;
    const laneOffset = -(halfW - 1.75);
    this.x = wp.x + wp.rx * laneOffset;
    this.z = wp.z + wp.rz * laneOffset;
    this.heading = wp.heading;
    this.speed = 0;
    this.speedKmh = 0;
    this.steerAngle = 0;
    this.steerWheelAngle = 0;
    this.ackermannWheels = { left: 0, right: 0, turnRadius: Infinity };
    this.pitch = 0;
    this.roll = 0;
    this.pitchVel = 0;
    this.rollVel = 0;
    this.yVel = 0;
    this.curbScraping = false;
    this.effectiveBrake = 0;
    this.hintWaypointIdx = sample.index;
    const ground = this._computeRoadGroundState(this.x, this.z, this.heading, this.hintWaypointIdx);
    this.roadSample = ground.rearSample;
    this.roadSurfaceY = ground.minGroundY;
    this.y = Math.max(wp.y, ground.minGroundY);
    this.roadPitch = ground.targetRoadPitch;
    this.roadGrade = Math.max(-0.18, Math.min(0.18, this.roadSample.grade));
    this._prevRoadGrade = this.roadGrade;
    this.slopeSin = this.roadGrade / Math.sqrt(1 + this.roadGrade * this.roadGrade);
    this.gravityForceN = -this.grossMassKg * 9.81 * this.slopeSin;
    this.capturePrevState();
  }

  toggleFrontDoor() {
    if (Math.abs(this.speedKmh) > 1.5) return false;
    this.frontDoorTarget = !this.frontDoorTarget;
    return true;
  }

  toggleMidDoor() {
    if (Math.abs(this.speedKmh) > 1.5) return false;
    this.midDoorTarget = !this.midDoorTarget;
    return true;
  }

  /** 前扉を絶対指定で開閉する（すでにその状態なら何もしない） */
  setFrontDoor(open) {
    if (Math.abs(this.speedKmh) > 1.5) return false;
    const next = Boolean(open);
    if (this.frontDoorTarget === next) return false;
    this.frontDoorTarget = next;
    return true;
  }

  /** 中扉を絶対指定で開閉する（すでにその状態なら何もしない） */
  setMidDoor(open) {
    if (Math.abs(this.speedKmh) > 1.5) return false;
    const next = Boolean(open);
    if (this.midDoorTarget === next) return false;
    this.midDoorTarget = next;
    return true;
  }

  /** 排気ブレーキのON/OFFを切り替える */
  toggleExhaustBrake() {
    this.exhaustBrakeEnabled = !this.exhaustBrakeEnabled;
    return this.exhaustBrakeEnabled;
  }

  setDoors(front, mid) {
    if (Math.abs(this.speedKmh) > 1.5) return false;
    this.frontDoorTarget = front;
    this.midDoorTarget = mid;
    return true;
  }

  toggleKneeling() {
    if (Math.abs(this.speedKmh) > 2.0) return false;
    this.kneelingTarget = !this.kneelingTarget;
    return true;
  }

  toggleReverse() {
    if (Math.abs(this.speedKmh) > 2.5) return false;
    this.reverseMode = !this.reverseMode;
    return true;
  }

  isDoorInterlocked() {
    return this.frontDoorOpen > 0.03 || this.midDoorOpen > 0.03 || this.frontDoorTarget || this.midDoorTarget;
  }

  /**
   * バス車体各部位のワールド座標を厳密計算（内輪差・オーバーハング振り出し・正着評価用）
   */
  getBodyGeometryPoints() {
    const sinH = Math.sin(this.heading);
    const cosH = Math.cos(this.heading);
    // localToWorld: local +Z = forward (sinH, cosH), local +X = left (cosH, -sinH)
    const toWorld = (lx, lz) => ({
      x: this.x + lx * cosH + lz * sinH,
      z: this.z - lx * sinH + lz * cosH,
    });

    const { wheelbase, frontOverhang, rearOverhang, width } = this.spec.dimensions;
    const halfW = width * 0.5;
    const frontBumperZ = wheelbase + frontOverhang;
    const rearBumperZ = -rearOverhang;

    return {
      rearAxle: toWorld(0, 0),
      frontAxle: toWorld(0, wheelbase),
      leftRearWheel: toWorld(halfW - 0.14, 0),
      leftFrontWheel: toWorld(halfW - 0.14, wheelbase),
      leftFrontCorner: toWorld(halfW, frontBumperZ),
      rightFrontCorner: toWorld(-halfW, frontBumperZ),
      leftRearCorner: toWorld(halfW, rearBumperZ),
      rightRearCorner: toWorld(-halfW, rearBumperZ),
      frontDoorWorld: toWorld(halfW, this.spec.doors.frontZ),
      midDoorWorld: toWorld(halfW, this.spec.doors.midZ),
      frontStopPoint: toWorld(halfW, frontBumperZ),
      frontBumperCenter: toWorld(0, frontBumperZ),
      centerMidWorld: toWorld(0, wheelbase * 0.5),
    };
  }

  step(dt, input) {
    this.capturePrevState();
    const p = this.spec.physics;
    const clampedDt = Math.min(MAX_FRAME_DT, Math.max(0.001, dt));

    // ドアアニメーション更新
    const doorSpeed = 1.15;
    const fTarget = this.frontDoorTarget ? 1 : 0;
    const mTarget = this.midDoorTarget ? 1 : 0;
    this.frontDoorOpen += Math.sign(fTarget - this.frontDoorOpen) * Math.min(Math.abs(fTarget - this.frontDoorOpen), doorSpeed * clampedDt);
    this.midDoorOpen += Math.sign(mTarget - this.midDoorOpen) * Math.min(Math.abs(mTarget - this.midDoorOpen), doorSpeed * clampedDt);

    // 発進時ニーリング自動解除
    if (Math.abs(this.speedKmh) > 3.5 && this.kneelingTarget) {
      this.kneelingTarget = false;
    }
    const kTarget = this.kneelingTarget ? 1 : 0;
    this.kneelingAmount += Math.sign(kTarget - this.kneelingAmount) * Math.min(Math.abs(kTarget - this.kneelingAmount), 0.75 * clampedDt);

    // 速度感応型ステアリング＋アッカーマン幾何学＋操舵角速度ダンピング
    const absKmh = Math.abs(this.speedKmh);
    const rawSteer = Math.max(-1, Math.min(1, input.steer || 0));
    const shapedSteer = Math.sign(rawSteer) * (0.65 * Math.abs(rawSteer) + 0.35 * rawSteer * rawSteer);
    const effectiveMaxSteer = computeMaxSteerAngleRad(absKmh, p.maxSteerAngle);
    const targetSteer = shapedSteer * effectiveMaxSteer;

    const speedRateFactor = absKmh <= 25 ? 1.0 : 1 / (1 + (absKmh - 25) / 22);
    const maxRate =
      (Math.abs(targetSteer) > Math.abs(this.steerAngle) ? p.steerSpeed * 0.92 : p.steerReturnSpeed * 0.95) *
      speedRateFactor;
    const diffSteer = targetSteer - this.steerAngle;
    const dampedStep = diffSteer * Math.min(1, 7.5 * speedRateFactor * clampedDt);
    const maxStep = maxRate * clampedDt;
    this.steerAngle += Math.max(-maxStep, Math.min(maxStep, dampedStep));
    const refMaxSteer = p.maxSteerAngle || ((LOW_SPEED_MAX_STEER_DEG * Math.PI) / 180);
    this.steerWheelAngle = (this.steerAngle / refMaxSteer) * (Math.PI * 2.5);
    this.ackermannWheels = computeAckermannWheelAngles(
      this.steerAngle,
      this.spec.dimensions.wheelbase,
      this.spec.dimensions.treadFront ?? this.spec.dimensions.trackWidth
    );

    // 路面サンプリング
    const prevRoadGrade = this._prevRoadGrade ?? this.roadGrade;
    this.roadSample = this.route.sampleRoad(this.x, this.z, this.hintWaypointIdx, this.heading);
    this.hintWaypointIdx = this.roadSample.index;
    this.roadGrade = Math.max(-0.18, Math.min(0.18, this.roadSample.grade));
    this._prevRoadGrade = this.roadGrade;

    // ドアインターロック＆パーキングブレーキ（正規化・デッドゾーン処理後の有効ブレーキ踏力 > 0.05）
    const interlocked = this.isDoorInterlocked();
    const rawThrottle = interlocked ? 0 : Math.max(0, Math.min(1, input.throttle || 0));
    const rawBrake = Math.max(0, Math.min(1, Number(input.brake) || 0));
    const effectiveBrake = rawBrake > 0.05 ? rawBrake : 0;
    this.effectiveBrake = effectiveBrake;
    const handbrake = Boolean(input.handbrake) || this.parkingBrake || interlocked;

    // 車種別アクセルレスポンス（エルガは機敏、エアロスターはマイルド）
    this.smoothedThrottle += (rawThrottle - this.smoothedThrottle) * Math.min(1, p.throttleResponse * clampedDt);

    // エアブレーキ解放イベント
    const brakingNow = effectiveBrake > 0.18;
    if (this.wasBraking && !brakingNow && this.airPressureKpa > 420) {
      this.airPressureKpa = Math.max(380, this.airPressureKpa - 14);
      this.onAirBrakeRelease?.(this.speedKmh);
    }
    this.wasBraking = brakingNow;
    // コンプレッサー充填
    if (this.airPressureKpa < 830) {
      this.airPressureKpa = Math.min(830, this.airPressureKpa + (12 + (this.rpm / 2400) * 18) * clampedDt);
    }

    // 6速ATギア判定
    const absSpeed = Math.abs(this.speed);
    const wheelRad = this.spec.dimensions.wheelRadius;
    if (this.shiftTimer > 0) {
      this.shiftTimer = Math.max(0, this.shiftTimer - clampedDt);
    }
    this.shiftShock = Math.max(0, this.shiftShock - clampedDt * 2.8);

    if (!this.reverseMode) {
      const targetGear = this._selectAutoGear(absSpeed, rawThrottle, this.roadGrade);
      if (targetGear !== this.gear && this.shiftTimer <= 0) {
        this.gear = targetGear;
        this.shiftTimer = p.shiftDelaySec;
        this.shiftShock = p.shiftShockAmount;
        this.onShiftShock?.(this.gear);
      }
    }

    // エンジンRPMと駆動力計算（低速1速・2速トルク約2.2倍強化＋登坂対応）
    const gearRatio = this.reverseMode ? 5.1 : p.gearRatios[Math.max(0, this.gear - 1)];
    const gearTorqueMult = this.reverseMode
      ? REVERSE_TORQUE_MULTIPLIER
      : GEAR_TORQUE_MULTIPLIERS[Math.max(0, this.gear - 1)] ?? 1.0;
    const wheelRpm = (absSpeed / (2 * Math.PI * wheelRad)) * 60;
    const coupledRpm = wheelRpm * gearRatio * p.finalDrive;
    const targetRpm = Math.max(
      p.idleRpm + this.smoothedThrottle * 980,
      Math.min(p.redlineRpm, coupledRpm + this.smoothedThrottle * 220)
    );
    this.rpm += (targetRpm - this.rpm) * Math.min(1, 9.0 * clampedDt);

    // トルクカーブ（エルガ低速厚め）＋中高速巡航アクセルカーブ＋60km/hソフト速度リミッター
    const rpmNorm = Math.max(0, Math.min(1, (this.rpm - p.idleRpm) / (p.redlineRpm - p.idleRpm)));
    const torqueCurve = 0.68 + Math.sin(rpmNorm * Math.PI * 0.85) * 0.32 + (1 - rpmNorm) * (p.lowEndBoost - 1.0);
    const shiftCut = this.shiftTimer > 0 ? 0.55 : 1.0;
    const effectiveThrottle =
      !this.reverseMode && this.roadGrade < 0.03 && this.speedKmh >= 28
        ? Math.pow(this.smoothedThrottle, 1.25)
        : this.smoothedThrottle;
    let limiterFactor = 1.0;
    if (!this.reverseMode && this.speed > 16.0) {
      limiterFactor = Math.max(0, Math.min(1, (MAX_FORWARD_SPEED_MS - this.speed) / (MAX_FORWARD_SPEED_MS - 16.0)));
    }
    const engineTorque = p.maxTorqueNm * torqueCurve * effectiveThrottle * shiftCut * limiterFactor;
    const driveForce = ((engineTorque * gearRatio * p.finalDrive * 0.86) / wheelRad) * gearTorqueMult;
    const signedDriveAccel = (this.reverseMode ? -driveForce : driveForce) / p.mass;

    // 抵抗・勾配・ブレーキ計算（車両総重量 × sinθ に基づく厳密な重力勾配成分 + 排気ブレーキ任意作動）
    const slopeSin = this.roadGrade / Math.sqrt(1 + this.roadGrade * this.roadGrade);
    const slopeCos = 1 / Math.sqrt(1 + this.roadGrade * this.roadGrade);
    const grossMassKg = this.grossMassKg;
    const gravityForceN = -grossMassKg * 9.81 * slopeSin;
    this.slopeSin = slopeSin;
    this.gravityForceN = gravityForceN;
    const gradeAccel = gravityForceN / grossMassKg;
    const airDrag = (0.5 * 1.225 * p.dragCoeff * p.frontalArea * this.speed * absSpeed) / p.mass;
    const rolling = Math.sign(this.speed) * (absSpeed > 0.05 ? p.rollingResistance * 9.81 * slopeCos : 0);
    const coastingEngineBrake = !this.reverseMode && rawThrottle < 0.05 && this.speed > 2.5 ? 0.16 : 0;
    const exhaustBrake =
      !this.reverseMode && this.exhaustBrakeEnabled && rawThrottle < 0.05 && this.speed > 2.5
        ? p.exhaustBrakeDecel
        : coastingEngineBrake;

    const airBrakeEff = Math.max(0.45, Math.min(1.0, this.airPressureKpa / 680));
    const serviceBrakeDecel = effectiveBrake * p.maxBrakeDecel * airBrakeEff;
    const parkingDecel = handbrake ? 7.5 : 0;
    const totalBrakeDecel = serviceBrakeDecel + parkingDecel + exhaustBrake;
    this.hardBraking = effectiveBrake > 0.72 && this.speedKmh > 18;

    // 速度積分（平坦路ロケット加速抑止のため正味推進加速度をソフトクランプ）
    let netAccel = signedDriveAccel + gradeAccel - airDrag - rolling;
    if (!this.reverseMode && signedDriveAccel > 0 && netAccel > MAX_NET_FORWARD_ACCEL) {
      netAccel = MAX_NET_FORWARD_ACCEL;
    } else if (this.reverseMode && signedDriveAccel < 0 && netAccel < -2.0) {
      netAccel = -2.0;
    }
    let nextSpeed = this.speed + netAccel * clampedDt;
    if (totalBrakeDecel > 0) {
      const brakeSign = Math.abs(nextSpeed) > 0.02 ? Math.sign(nextSpeed) : 0;
      const decelMag = totalBrakeDecel * clampedDt;
      if (Math.abs(nextSpeed) <= decelMag) {
        nextSpeed = 0;
      } else {
        nextSpeed -= brakeSign * decelMag;
      }
    }

    // 坂道発進補助装置（ヒルホールド：上り坂停止・低速時の後退防止＆静止維持）
    this.hillHoldActive = false;
    if (!this.reverseMode && this.roadGrade > 0.015 && this.speed <= 0.6) {
      if (nextSpeed < 0 || (Math.abs(this.speed) < 0.35 && rawThrottle < 0.05 && nextSpeed <= 0.02)) {
        nextSpeed = 0;
        this.hillHoldActive = true;
      }
    } else if (this.reverseMode && this.roadGrade < -0.015 && this.speed >= -0.6) {
      if (nextSpeed > 0 || (Math.abs(this.speed) < 0.35 && rawThrottle < 0.05 && nextSpeed >= -0.02)) {
        nextSpeed = 0;
        this.hillHoldActive = true;
      }
    }

    // 坂道停止時のヒルホールド/静止摩擦（微小クリープ・振動を完全抑止）
    if (Math.abs(nextSpeed) < 0.04 && rawThrottle < 0.04 && (effectiveBrake > 0.05 || handbrake || Math.abs(this.roadGrade) < 0.025)) {
      nextSpeed = 0;
    }

    // 最高速制限（路線バス実車リミッター 60 km/h、後退 18 km/h）
    nextSpeed = Math.max(-5.0, Math.min(MAX_FORWARD_SPEED_MS, nextSpeed));

    const prevSpeed = this.speed;
    this.speed = nextSpeed;
    this.speedKmh = this.speed * 3.6;
    this.speedLimiterActive = !this.reverseMode && this.speedKmh >= 59.5;
    this.speedWarningActive = !this.reverseMode && this.speedKmh > SPEED_WARN_KMH;
    const isStationary = Math.abs(this.speed) < 0.002 && Math.abs(prevSpeed) < 0.002;
    const longAccel = isStationary
      ? 0
      : Math.max(-9.0, Math.min(6.0, (this.speed - prevSpeed) / clampedDt));

    // 後輪車軸中心キネマティクス（内輪差とフロントオーバーハング振り出しの源泉）
    const L = this.spec.dimensions.wheelbase;
    if (Math.abs(this.speed) > 0.002) {
      const dTheta = -(this.speed / L) * Math.tan(this.steerAngle) * clampedDt;
      const midHeading = this.heading + dTheta * 0.5;
      this.x += Math.sin(midHeading) * this.speed * clampedDt;
      this.z += Math.cos(midHeading) * this.speed * clampedDt;
      this.heading += dTheta;
      this.wheelSpin += (this.speed / wheelRad) * clampedDt;
    }

    // 道路幅境界と縁石ソフトガード（歩道乗り上げ防止・接触検知）＋接地高さ臨界減衰・路面下限強制クランプ
    const ground = this._computeRoadGroundState(this.x, this.z, this.heading, this.hintWaypointIdx);
    this.roadSample = ground.rearSample;
    this.hintWaypointIdx = this.roadSample.index;

    const minGroundY = Math.max(this.roadSample.y, ground.minGroundY);
    this.roadSurfaceY = minGroundY;
    const targetY = minGroundY;
    const dy = targetY - this.y;
    if (Math.abs(dy) > 1.5) {
      this.y = targetY;
      this.yVel = 0;
    } else if (Math.abs(dy) < HEIGHT_DEADBAND_M && (isStationary || Math.abs(this.yVel) < 0.015)) {
      this.yVel = 0;
    } else {
      const kY = 220;
      const dampY = 2 * Math.sqrt(kY);
      this.yVel += (dy * kY - this.yVel * dampY) * clampedDt;
      this.y += this.yVel * clampedDt;
    }
    // 強制下限クランプ: 車体基準Y座標（タイヤ接地面）は絶対に直下の道路路面Y座標を下回らない
    if (this.y < minGroundY) {
      this.y = minGroundY;
      if (this.yVel < 0) this.yVel = 0;
    }

    const pitchDiff = ground.targetRoadPitch - this.roadPitch;
    if (Math.abs(pitchDiff) < 0.0002) {
      this.roadPitch = ground.targetRoadPitch;
    } else {
      this.roadPitch += pitchDiff * Math.min(1, 14.0 * clampedDt);
    }

    // すべての有効道路（本線＋側道＋交差点合流ポリゴン）の和集合で縁石接触と押し戻しを判定
    const dims = this.spec.dimensions;
    const fx = Math.sin(this.heading);
    const fz = Math.cos(this.heading);
    const rx = -fz;
    const rz = fx;
    const halfBusW = dims.width * 0.5;
    const zFront = dims.wheelbase + dims.frontOverhang;
    const zRear = -dims.rearOverhang;
    const zMid = dims.wheelbase * 0.5;
    const bodyPoint = (localZ, latFactor) => ({
      x: this.x + fx * localZ + rx * (halfBusW * latFactor),
      z: this.z + fz * localZ + rz * (halfBusW * latFactor),
    });

    const cornerFL = bodyPoint(zFront, -1);
    const cornerFR = bodyPoint(zFront, 1);
    const cornerRL = bodyPoint(zRear, -1);
    const cornerRR = bodyPoint(zRear, 1);
    const leftMid = bodyPoint(zMid, -1);
    const axleLeft = bodyPoint(0, -1);
    const bodyCenter = bodyPoint(zMid, 0);

    const allCornersOnRoad = [cornerFL, cornerFR, cornerRL, cornerRR].every((pt) =>
      this.route.isPointOnDrivableRoad(pt.x, pt.z, 0.03)
    );
    const leftSideOnRoad =
      this.route.isPointOnDrivableRoad(axleLeft.x, axleLeft.z, 0.03) &&
      this.route.isPointOnDrivableRoad(leftMid.x, leftMid.z, 0.03);
    this.curbScraping = !(allCornersOnRoad || leftSideOnRoad);

    const rearUnion = this.route.queryDrivableUnion(this.x, this.z);
    const centerUnion = this.route.queryDrivableUnion(bodyCenter.x, bodyCenter.z);
    const anyCornerInsideRoad = [cornerFL, cornerFR, cornerRL, cornerRR].some((pt) =>
      this.route.isPointOnDrivableRoad(pt.x, pt.z, 0.0)
    );

    // 4輪タイヤ接地面外側端による実寸15cm縁石の接触・乗り上げ物理判定
    const tireOutLat = dims.trackWidth * 0.5 + dims.wheelWidth * 0.5;
    const tirePoint = (localZ, latM) => ({
      x: this.x + fx * localZ + rx * latM,
      z: this.z + fz * localZ + rz * latM,
    });
    const tFl = this.route.queryDrivableUnion(
      tirePoint(dims.wheelbase, -tireOutLat).x,
      tirePoint(dims.wheelbase, -tireOutLat).z
    );
    const tFr = this.route.queryDrivableUnion(
      tirePoint(dims.wheelbase, tireOutLat).x,
      tirePoint(dims.wheelbase, tireOutLat).z
    );
    const tRl = this.route.queryDrivableUnion(tirePoint(0, -tireOutLat).x, tirePoint(0, -tireOutLat).z);
    const tRr = this.route.queryDrivableUnion(tirePoint(0, tireOutLat).x, tirePoint(0, tireOutLat).z);

    const flMount = tFl.signedDist > 0.04;
    const frMount = tFr.signedDist > 0.04;
    const rlMount = tRl.signedDist > 0.04;
    const rrMount = tRr.signedDist > 0.04;
    const anyContact = [tFl, tFr, tRl, tRr].some((r) => r.signedDist > -0.02);
    const anyMounted = flMount || frMount || rlMount || rrMount;
    this.tireCurbStatus = {
      fl: flMount,
      fr: frMount,
      rl: rlMount,
      rr: rrMount,
      anyContact,
      anyMounted,
      leftMinClearanceM: Number(Math.min(-tFl.signedDist, -tRl.signedDist).toFixed(3)),
    };
    if (flMount || rlMount) {
      this.curbScraping = true;
    }
    if (anyMounted && (this.roadSample.curbHeight ?? 0.16) <= 0.155) {
      this.speed *= 0.985;
    }

    const minUnionDist = Math.min(rearUnion.signedDist, centerUnion.signedDist);
    if (!anyCornerInsideRoad && minUnionDist > 1.2) {
      const push = minUnionDist - 1.2;
      const pushSrc = rearUnion.signedDist <= centerUnion.signedDist ? rearUnion : centerUnion;
      this.x += pushSrc.pushX * push * 0.65;
      this.z += pushSrc.pushZ * push * 0.65;
      this.speed *= 0.94;
      this.curbScraping = true;

      // 押し戻しでXZ座標が移動した後も路面サンプルとY下限クランプを最新位置に同期
      const postGround = this._computeRoadGroundState(this.x, this.z, this.heading, this.hintWaypointIdx);
      this.roadSample = postGround.rearSample;
      this.hintWaypointIdx = this.roadSample.index;
      const postMinY = Math.max(this.roadSample.y, postGround.minGroundY);
      this.roadSurfaceY = postMinY;
      if (this.y < postMinY) {
        this.y = postMinY;
        if (this.yVel < 0) this.yVel = 0;
      }
      this.roadPitch = postGround.targetRoadPitch;
    }

    // エアサス ピッチ・ロール（完全臨界減衰 ζ=1.0＋微小変位デッドバンドで微振動・発振を完全抑止）
    const rawLatAccel = ((this.speed * this.speed) / L) * Math.tan(this.steerAngle);
    const latAccel = Math.max(-5.5, Math.min(5.5, rawLatAccel));
    const dynamicRoll = Math.max(-MAX_DYNAMIC_ROLL_RAD, Math.min(MAX_DYNAMIC_ROLL_RAD, latAccel * 0.0085));
    const targetRoll = Math.max(
      -MAX_TOTAL_ROLL_RAD,
      Math.min(MAX_TOTAL_ROLL_RAD, dynamicRoll + this.kneelingAmount * p.kneelingRoll)
    );
    const gradeChange = absSpeed > 0.5 ? this.roadGrade - prevRoadGrade : 0;
    const gradeChangePitch = Math.max(-0.018, Math.min(0.018, gradeChange * Math.min(absSpeed, 14) * 0.18));
    const targetPitch = Math.max(
      -MAX_DYNAMIC_ROLL_RAD,
      Math.min(MAX_DYNAMIC_ROLL_RAD, -longAccel * 0.0045 - this.shiftShock * 0.006 + gradeChangePitch)
    );

    const kPitch = p.suspensionFreq * 20;
    const dampPitch = 2 * Math.sqrt(kPitch);
    const dPitch = targetPitch - this.pitch;
    if (Math.abs(dPitch) < SUSPENSION_ANGLE_DEADBAND_RAD && Math.abs(this.pitchVel) < 0.002) {
      this.pitch = targetPitch;
      this.pitchVel = 0;
    } else {
      this.pitchVel += (dPitch * kPitch - this.pitchVel * dampPitch) * clampedDt;
      this.pitch += this.pitchVel * clampedDt;
    }

    const kRoll = p.suspensionFreq * 30;
    const dampRoll = 2 * Math.sqrt(kRoll);
    const dRoll = targetRoll - this.roll;
    if (Math.abs(dRoll) < SUSPENSION_ANGLE_DEADBAND_RAD && Math.abs(this.rollVel) < 0.002) {
      this.roll = targetRoll;
      this.rollVel = 0;
    } else {
      this.rollVel += (dRoll * kRoll - this.rollVel * dampRoll) * clampedDt;
      this.roll += this.rollVel * clampedDt;
    }
    if (this.roll > MAX_TOTAL_ROLL_RAD) {
      this.roll = MAX_TOTAL_ROLL_RAD;
      if (this.rollVel > 0) this.rollVel = 0;
    } else if (this.roll < -MAX_TOTAL_ROLL_RAD) {
      this.roll = -MAX_TOTAL_ROLL_RAD;
      if (this.rollVel < 0) this.rollVel = 0;
    }
  }

  _selectAutoGear(absSpeed, throttle, roadGrade = 0) {
    const kmh = absSpeed * 3.6;
    const upShiftOffset = throttle > 0.7 ? 5 : 0;
    const gradeHold = roadGrade > 0.03 ? Math.min(12, (roadGrade - 0.03) * 110) : 0;
    if (kmh < 11 + upShiftOffset * 0.4 + gradeHold * 0.25) return 1;
    if (kmh < 22 + upShiftOffset * 0.7 + gradeHold * 0.55) return 2;
    if (kmh < 35 + upShiftOffset + gradeHold) return 3;
    if (kmh < 48 + upShiftOffset + gradeHold * 0.6) return 4;
    if (kmh < 60 + upShiftOffset) return 5;
    return 6;
  }
}
