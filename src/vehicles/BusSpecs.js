export const BUS_SPECS = {
  erga: {
    id: 'erga',
    name: 'いすゞ エルガ',
    modelCode: 'QDG-LV290N1',
    fleetNo: '2609',
    plate: '横浜 230 あ 26-09',
    subtitle: 'ノンステップ大型路線バス・直4ターボ高トルク型',
    description:
      'シャープな角型ヘッドライトとフラットなフロントマスクが特徴。低回転から力強いトルクを発生し、前輪オーバーハングの振り出しと内輪差が明快な都市型路線バス。',
    dimensions: {
      length: 10.43,
      width: 2.48,
      height: 3.04,
      wheelbase: 5.30,
      frontOverhang: 2.13,
      rearOverhang: 3.00,
      wheelRadius: 0.49,
      wheelWidth: 0.28,
      trackWidth: 2.04,
      floorHeight: 0.34,
    },
    driverSeat: {
      x: -0.68, // 右ハンドル (Three.js ローカル -X = 右側, +X = 左側, +Z = 前方)
      y: 2.14,
      z: 6.18, // 後輪基準: wheelbase(5.30) + 0.88m (前輪より前方)
    },
    doors: {
      frontZ: 6.26, // 前輪より前方の前扉（降車口）
      midZ: 2.65,   // ホイールベース中央の中扉（乗車口）
    },
    physics: {
      mass: 11200,
      maxSteerAngle: 0.803, // ~46.0 deg (大型ノンステップバス実車準拠の最大舵角)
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
    modelCode: 'QKG-MP38FK',
    fleetNo: '2564',
    plate: '横浜 230 あ 25-64',
    subtitle: '現行フェイス大型路線バス・直6重厚シフトフィーリング',
    description:
      '精悍な縦型異形ヘッドライトと左前セーフティウィンドウを持つ現行エアロスター。マイルドなアクセル応答と変速時の明確なシフトショック、重厚な直6サウンドが魅力。',
    dimensions: {
      length: 10.75,
      width: 2.49,
      height: 3.11,
      wheelbase: 5.30,
      frontOverhang: 2.25,
      rearOverhang: 3.20,
      wheelRadius: 0.50,
      wheelWidth: 0.28,
      trackWidth: 2.05,
      floorHeight: 0.36,
    },
    driverSeat: {
      x: -0.68,
      y: 2.20,
      z: 6.22,
    },
    doors: {
      frontZ: 6.32,
      midZ: 2.55,
    },
    physics: {
      mass: 11650,
      maxSteerAngle: 0.803, // ~46.0 deg (大型ノンステップバス実車準拠の最大舵角)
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
