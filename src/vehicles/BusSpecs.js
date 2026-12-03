/**
 * 最小回転半径(最外輪基準 Rout)とホイールベース・前輪トレッドからアッカーマン最大タイヤ切れ角[rad]を逆算
 * 式: atan(WB / (sqrt(Rout^2 - WB^2) - treadFront / 2))
 */
export function computeAckermannMaxSteerRad(dim) {
  const wb = dim.wheelbase;
  const rOut = dim.minTurnRadius || 8.3;
  const treadFront = dim.treadFront ?? dim.trackWidth ?? 2.04;
  const rearOuterR = Math.sqrt(Math.max(1.0, rOut * rOut - wb * wb));
  const rearCenterR = Math.max(1.0, rearOuterR - treadFront * 0.5);
  return Math.atan(wb / rearCenterR);
}

/**
 * 等価センター舵角から左右前輪の実アッカーマン切れ角[rad]と後輪中心旋回半径[m]を算出
 * centerSteerRad > 0: 右切り（右前輪が内輪） / centerSteerRad < 0: 左切り（左前輪が内輪）
 */
export function computeAckermannWheelAngles(centerSteerRad, wheelbase, treadFront = 2.04) {
  const absSteer = Math.abs(centerSteerRad || 0);
  if (absSteer < 1e-5) {
    return { left: 0, right: 0, turnRadius: Infinity };
  }
  const sign = Math.sign(centerSteerRad);
  const turnRadius = wheelbase / Math.tan(absSteer);
  const halfTread = treadFront * 0.5;
  const rIn = Math.max(0.5, turnRadius - halfTread);
  const rOut = turnRadius + halfTread;
  const innerAngle = Math.atan(wheelbase / rIn);
  const outerAngle = Math.atan(wheelbase / rOut);
  if (sign > 0) {
    // 右切り: 右が内輪、左が外輪
    return { left: outerAngle, right: innerAngle, turnRadius };
  }
  // 左切り: 左が内輪、右が外輪
  return { left: -innerAngle, right: -outerAngle, turnRadius };
}

const ERGA_DIMENSIONS = {
  length: 10.43,
  width: 2.485,
  height: 3.04,
  wheelbase: 5.30,
  frontOverhang: 2.071,
  rearOverhang: 3.059,
  minTurnRadius: 8.3,
  treadFront: 2.04,
  wheelRadius: 0.49,
  wheelWidth: 0.28,
  trackWidth: 2.04,
  floorHeight: 0.34,
};

const AEROSTAR_DIMENSIONS = {
  length: 10.705,
  width: 2.49,
  height: 3.11,
  wheelbase: 4.995,
  frontOverhang: 2.46,
  rearOverhang: 3.25,
  minTurnRadius: 8.3,
  treadFront: 2.05,
  wheelRadius: 0.50,
  wheelWidth: 0.28,
  trackWidth: 2.05,
  floorHeight: 0.36,
};

export const BUS_SPECS = {
  erga: {
    id: 'erga',
    name: 'いすゞ エルガ',
    modelCode: '2WG-LV290N5',
    fleetNo: '2609',
    plate: '横浜 230 あ 26-09',
    subtitle: 'ノンステップ大型路線バス・N尺（WB 5.30m）直4ターボ',
    description:
      '全長10.43m / 全幅2.485m / WB5.30m（N尺）。長いホイールベースによる明快な内輪差と最小回転半径8.3mのアッカーマン操舵特性。',
    dimensions: ERGA_DIMENSIONS,
    mirrors: {
      leftProtrusion: 0.23,
      rightProtrusion: 0.28,
      minProtrusion: 0.15,
      maxProtrusion: 0.35,
    },
    driverSeat: {
      x: -0.68, // 右ハンドル (Three.js ローカル -X = 右側, +X = 左側, +Z = 前方)
      y: 2.14,
      z: 6.12,
    },
    doors: {
      frontZ: 6.20, // 前輪より前方の前扉
      midZ: 2.65,   // ホイールベース中央の中扉
    },
    physics: {
      mass: 11200,
      maxSteerAngle: computeAckermannMaxSteerRad(ERGA_DIMENSIONS),
      steerSpeed: 2.1,
      steerReturnSpeed: 2.8,
      idleRpm: 620,
      redlineRpm: 2550,
      maxTorqueNm: 1080,
      lowEndBoost: 1.24, // 低回転トルク厚め
      throttleResponse: 6.5,
      shiftDelaySec: 0.16,
      shiftShockAmount: 0.22,
      gearRatios: [5.45, 3.32, 2.18, 1.50, 1.08, 0.82],
      finalDrive: 4.62,
      maxBrakeDecel: 6.4,
      exhaustBrakeDecel: 0.72,
      dragCoeff: 0.68,
      frontalArea: 6.8,
      rollingResistance: 0.011,
      kneelingDrop: 0.075,
      kneelingRoll: 0.028,
      suspensionFreq: 1.55,
    },
    audio: {
      engineType: 'erga_i4',
      baseFreq: 26.5,
      harmonicGain: 0.48,
      clatterFreq: 145,
      turboWhistleGain: 0.14,
    },
    colors: {
      bodyWhite: '#F4F2EA',
      sotetsuGreen: '#132238',
      accentMint: '#E85D1A',
      darkTrim: '#1c2622',
      dashBase: '#1b2226',
    },
  },
  aerostar: {
    id: 'aerostar',
    name: '三菱ふそう エアロスター',
    modelCode: 'MP38FK',
    fleetNo: '2564',
    plate: '横浜 230 あ 25-64',
    subtitle: '現行フェイス大型路線バス・K尺（WB 4.995m）',
    description:
      '全長10.705m / 全幅2.49m / WB4.995m（K尺）。前後オーバーハングが大きく（前2.46m / 後3.25m）、旋回時の角はみ出し・尻振りが特徴。',
    dimensions: AEROSTAR_DIMENSIONS,
    mirrors: {
      leftProtrusion: 0.23,
      rightProtrusion: 0.28,
      minProtrusion: 0.15,
      maxProtrusion: 0.35,
    },
    driverSeat: {
      x: -0.68,
      y: 2.20,
      z: 6.12,
    },
    doors: {
      frontZ: 6.22,
      midZ: 2.48,
    },
    physics: {
      mass: 11650,
      maxSteerAngle: computeAckermannMaxSteerRad(AEROSTAR_DIMENSIONS),
      steerSpeed: 1.95,
      steerReturnSpeed: 2.65,
      idleRpm: 580,
      redlineRpm: 2450,
      maxTorqueNm: 1140,
      lowEndBoost: 1.04, // エルガよりマイルドな立ち上がり
      throttleResponse: 3.9,
      shiftDelaySec: 0.28, // 長めの変速トルク抜け＆シフトショック
      shiftShockAmount: 0.55,
      gearRatios: [5.28, 3.18, 2.08, 1.44, 1.04, 0.79],
      finalDrive: 4.55,
      maxBrakeDecel: 6.2,
      exhaustBrakeDecel: 0.85,
      dragCoeff: 0.66,
      frontalArea: 7.0,
      rollingResistance: 0.0115,
      kneelingDrop: 0.075,
      kneelingRoll: 0.026,
      suspensionFreq: 1.42,
    },
    audio: {
      engineType: 'aerostar_i6',
      baseFreq: 23.0,
      harmonicGain: 0.62,
      clatterFreq: 118,
      turboWhistleGain: 0.09,
    },
    colors: {
      bodyWhite: '#F4F2EA',
      sotetsuGreen: '#132238',
      accentMint: '#E85D1A',
      darkTrim: '#19201e',
      dashBase: '#202624',
    },
  },
};

export const DESTINATION_OPTIONS = [
  { id: 'hama7_shako', emissiveKey: 'outbound', routeNo: '浜7', text: '横浜車庫', sub: '三ツ沢公園経由' },
  { id: 'hama7_yokohama', emissiveKey: 'inbound', routeNo: '浜7', text: '横浜駅西口', sub: '浅間下・岡野町経由' },
  { id: 'kaisou', emissiveKey: 'kaisou', routeNo: '回送', text: '回　送', sub: 'Out of Service' },
  { id: 'sotetsu', emissiveKey: 'sotetsu', routeNo: '相鉄', text: '相鉄バス', sub: 'SOTETSU BUS' },
];
