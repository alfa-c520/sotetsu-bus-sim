import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAX_ROAD_GRADE } from '../src/world/RouteLoader.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const KML_PATH = path.join(PROJECT_ROOT, 'public', 'data', 'hama17.kml');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'public', 'routes', 'hama17.json');

const SIM_ORIGIN = { lat: 35.46585, lon: 139.62100 };
const EARTH_RADIUS_M = 6378137;
const COS_LAT = Math.cos((SIM_ORIGIN.lat * Math.PI) / 180);

function latLonToXZ(lat, lon) {
  const x = (lon - SIM_ORIGIN.lon) * (Math.PI / 180) * EARTH_RADIUS_M * COS_LAT;
  const z = -(lat - SIM_ORIGIN.lat) * (Math.PI / 180) * EARTH_RADIUS_M;
  return { x, z };
}

function xzToLatLon(x, z) {
  const lat = SIM_ORIGIN.lat - (z / EARTH_RADIUS_M) * (180 / Math.PI);
  const lon = SIM_ORIGIN.lon + (x / (EARTH_RADIUS_M * COS_LAT)) * (180 / Math.PI);
  return { lat, lon };
}

function classifyKmlIndex(rawIdx) {
  if (rawIdx <= 89) {
    return {
      zone: 'surface_out',
      isExpressway: false,
      isRamp: false,
      isBridge: false,
      oneWay: false,
      carriageway: '',
      width: 9.0,
      lanes: 2,
      leftSidewalkWidth: 2.2,
      rightSidewalkWidth: 2.2,
      curbHeight: 0.16,
      roadName: '東戸塚駅西口・品濃町側道',
      highway: 'secondary',
    };
  }
  if (rawIdx <= 131) {
    return {
      zone: 'imai_in_ramp',
      isExpressway: true,
      isRamp: true,
      isBridge: false,
      oneWay: true,
      carriageway: '',
      width: 6.8,
      lanes: 1,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '今井IC 流入ランプ',
      highway: 'motorway_link',
    };
  }
  if (rawIdx <= 181) {
    return {
      zone: 'exp_outbound',
      isExpressway: true,
      isRamp: false,
      isBridge: false,
      oneWay: true,
      carriageway: 'outbound',
      width: 8.8,
      lanes: 2,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '横浜新道（E83）本線（星川方面）',
      highway: 'motorway',
    };
  }
  if (rawIdx <= 247) {
    return {
      zone: 'fujitsuka_out_ramp',
      isExpressway: true,
      isRamp: true,
      isBridge: false,
      oneWay: true,
      carriageway: '',
      width: 7.0,
      lanes: 1,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '新保土ヶ谷IC・藤塚出口ランプ',
      highway: 'motorway_link',
    };
  }
  if (rawIdx >= 332 && rawIdx <= 344) {
    return {
      zone: 'hoshikawa_overpass',
      isExpressway: false,
      isRamp: false,
      isBridge: true,
      oneWay: false,
      carriageway: '',
      width: 9.2,
      lanes: 2,
      leftSidewalkWidth: 1.4,
      rightSidewalkWidth: 1.4,
      curbHeight: 0.16,
      roadName: '横浜新道横断高架橋（公園橋〜星川ランプ）',
      highway: 'primary',
    };
  }
  if (rawIdx <= 387) {
    return {
      zone: 'hoshikawa_surface',
      isExpressway: false,
      isRamp: false,
      isBridge: false,
      oneWay: false,
      carriageway: '',
      width: 9.6,
      lanes: 2,
      leftSidewalkWidth: 2.2,
      rightSidewalkWidth: 2.2,
      curbHeight: 0.16,
      roadName: '国道16号・星川ランプ側道',
      highway: 'primary',
    };
  }
  if (rawIdx <= 408) {
    return {
      zone: 'hoshikawa_turn_ramp',
      isExpressway: true,
      isRamp: true,
      isBridge: false,
      oneWay: true,
      carriageway: '',
      width: 7.0,
      lanes: 1,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '星川ランプ（横浜新道流入）',
      highway: 'motorway_link',
    };
  }
  if (rawIdx <= 459) {
    return {
      zone: 'exp_inbound',
      isExpressway: true,
      isRamp: false,
      isBridge: false,
      oneWay: true,
      carriageway: 'inbound',
      width: 8.8,
      lanes: 2,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '横浜新道（E83）本線（東戸塚方面）',
      highway: 'motorway',
    };
  }
  if (rawIdx <= 479) {
    return {
      zone: 'imai_out_ramp',
      isExpressway: true,
      isRamp: true,
      isBridge: false,
      oneWay: true,
      carriageway: '',
      width: 6.8,
      lanes: 1,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '今井IC 流出ランプ',
      highway: 'motorway_link',
    };
  }
  return {
    zone: 'surface_in',
    isExpressway: false,
    isRamp: false,
    isBridge: false,
    oneWay: false,
    carriageway: '',
    width: 9.0,
    lanes: 2,
    leftSidewalkWidth: 2.2,
    rightSidewalkWidth: 2.2,
    curbHeight: 0.16,
    roadName: '品濃町側道・東戸塚駅西口',
    highway: 'secondary',
  };
}

/**
 * 距離 s [m] に基づく実在縦断プロファイル（m・海抜基準）
 * 1) 東戸塚駅西口ロータリー (s=0..105m): 平坦 32.0m (y=0.0m)
 * 2) 藤塚分岐 (s~3085m, 36.0m) -> 5.藤塚町ランプ (s~3183m, 37.5m) -> 6.富士見橋 (s~3682m, 50.5m):
 *    ループ旋回しながら高台へ +14.5m 連続上り勾配（下りなし）
 * 3) 公園橋->星川ランプ 横浜新道横断高架橋 (isBridge): 直下の新道本線(32.0m)から +7.5m 上空 = 39.5m
 * 4) 復路終盤(品濃町〜東戸塚ロータリー): 後段で往路路面高さへ厳密スナップし地下落下を完全防止
 */
const ELEV_PROFILE_BY_S = [
  { s: 0, elev: 32.0 },
  { s: 105, elev: 32.0 },     // 東戸塚ロータリー出口
  { s: 711, elev: 42.0 },     // 2. 品濃町［側道］
  { s: 1391, elev: 46.0 },    // 3. 横浜ゴルフ場下［側道］
  { s: 1495, elev: 45.5 },    // 今井IC流入分岐
  { s: 1825, elev: 36.5 },    // 横浜新道下り合流
  { s: 2267, elev: 36.2 },    // 4. 今井町［横浜新道］
  { s: 3085, elev: 36.0 },    // 藤塚ランプ分岐点（基準 +0m）
  { s: 3183, elev: 37.5 },    // 5. 藤塚町（新保土ヶ谷IC出口ランプ・登坂開始）
  { s: 3310, elev: 41.2 },    // 藤塚ループ旋回中腹（連続上り）
  { s: 3440, elev: 45.4 },    // 藤塚ループ旋回後半（連続上り）
  { s: 3560, elev: 49.0 },    // 高台合流直前
  { s: 3682, elev: 50.5 },    // 6. 富士見橋 (+14.5m到達)
  { s: 4204, elev: 46.5 },    // 7. 栗の沢
  { s: 4372, elev: 44.0 },    // 8. 公園橋
  { s: 4520, elev: 39.5 },    // 横断高架橋 始点（新道+7.5m上空）
  { s: 4645, elev: 39.5 },    // 横断高架橋 終点（新道+7.5m上空）
  { s: 5155, elev: 28.0 },    // 9. 星川ランプ
  { s: 5485, elev: 28.5 },    // 星川折り返し流入
  { s: 5900, elev: 32.0 },    // 横浜新道上り（高架橋直下区間開始）
  { s: 6030, elev: 32.0 },    // 横浜新道上り（高架橋直下区間終了）
  { s: 7447, elev: 36.0 },    // 10. 藤塚町（上り）
  { s: 8453, elev: 36.0 },    // 11. 今井町［横浜新道］
  { s: 8505, elev: 36.2 },    // 今井IC流出開始
  { s: 8740, elev: 46.0 },    // 今井IC流出完了（側道合流）
  { s: 10200, elev: 32.0 },
];

function sampleElevationByS(s) {
  const arr = ELEV_PROFILE_BY_S;
  if (s <= arr[0].s) return arr[0].elev;
  const last = arr[arr.length - 1];
  if (s >= last.s) return last.elev;
  for (let i = 0; i < arr.length - 1; i++) {
    const a = arr[i];
    const b = arr[i + 1];
    if (s >= a.s && s <= b.s) {
      const t = (s - a.s) / Math.max(1e-5, b.s - a.s);
      // 区間境界の自然な連続性のため Smoothstep（ただし平坦・単調増加区間は線形寄りにして反転しない）
      const st = a.elev === b.elev ? t : 0.65 * t + 0.35 * (t * t * (3 - 2 * t));
      return a.elev + (b.elev - a.elev) * st;
    }
  }
  return last.elev;
}

const STOP_SPECS = [
  { id: 'hama17_01_higashitotsuka', name: '東戸塚駅西口', reading: 'ひがしとつかえきにしぐち', lat: 35.43058, lon: 139.55592, minRaw: 0, maxRaw: 12, isBusBay: false },
  { id: 'hama17_02_shinanocho_out', name: '品濃町［側道］', reading: 'しなのちょう', lat: 35.43625, lon: 139.55521, minRaw: 55, maxRaw: 70, isBusBay: false },
  { id: 'hama17_03_golfjo_out', name: '横浜ゴルフ場下［側道］', reading: 'よこはまごるふじょうした', lat: 35.44132, lon: 139.55877, minRaw: 80, maxRaw: 90, isBusBay: false },
  { id: 'hama17_04_imaicho_out', name: '今井町［横浜新道］', reading: 'いまいちょう', lat: 35.44608, lon: 139.56531, minRaw: 138, maxRaw: 147, isBusBay: true },
  { id: 'hama17_05_fujitsuka_out', name: '藤塚町', reading: 'ふじつかちょう', lat: 35.45175, lon: 139.57205, minRaw: 185, maxRaw: 192, isBusBay: true },
  { id: 'hama17_06_fujimibashi', name: '富士見橋', reading: 'ふじみばし', lat: 35.45255, lon: 139.57463, minRaw: 250, maxRaw: 270, isBusBay: false },
  { id: 'hama17_07_kurinosawa', name: '栗の沢', reading: 'くりのさわ', lat: 35.45419, lon: 139.57954, minRaw: 300, maxRaw: 318, isBusBay: false },
  { id: 'hama17_08_koenbashi', name: '公園橋', reading: 'こうえんばし', lat: 35.45521, lon: 139.58091, minRaw: 319, maxRaw: 335, isBusBay: false },
  { id: 'hama17_09_hoshikawa_ramp', name: '星川ランプ', reading: 'ほしかわらんぷ', lat: 35.45959, lon: 139.58717, minRaw: 374, maxRaw: 386, isBusBay: false },
  { id: 'hama17_10_fujitsuka_in', name: '藤塚町', reading: 'ふじつかちょう', lat: 35.44968, lon: 139.56868, minRaw: 423, maxRaw: 432, isBusBay: true },
  { id: 'hama17_11_imaicho_in', name: '今井町［横浜新道］', reading: 'いまいちょう', lat: 35.44600, lon: 139.56546, minRaw: 435, maxRaw: 442, isBusBay: true },
  { id: 'hama17_12_golfjo_in', name: '横浜ゴルフ場下［側道］', reading: 'よこはまごるふじょうした', lat: 35.44134, lon: 139.55882, minRaw: 478, maxRaw: 488, isBusBay: false },
  { id: 'hama17_13_shinanocho_in', name: '品濃町［側道］', reading: 'しなのちょう', lat: 35.43625, lon: 139.55521, minRaw: 498, maxRaw: 515, isBusBay: false },
  { id: 'hama17_14_higashitotsuka_end', name: '東戸塚駅西口', reading: 'ひがしとつかえきにしぐち', lat: 35.43081, lon: 139.55588, minRaw: 542, maxRaw: 549, isBusBay: false },
];

// 実在する6箇所の信号付き交差点のみを配置（往復通過する4箇所は往路・復路両方向エントリ、片道2箇所は単方向エントリ）
const REAL_SIGNAL_SPECS = [
  {
    groupId: 1,
    name: '東戸塚駅西口',
    nameEn: 'Higashi-Totsuka Sta. West',
    crossRoadName: '東戸塚駅西口ロータリー出入口交差点',
    lat: 35.43091,
    lon: 139.55533,
    skipAutoCrosswalk: true,
    passes: [
      { direction: 'outbound', minRaw: 0, maxRaw: 40, phaseRole: 'main' },
      { direction: 'inbound', minRaw: 510, maxRaw: 560, phaseRole: 'cross' },
    ],
  },
  {
    groupId: 2,
    name: '東戸塚消防署前',
    nameEn: 'Higashi-Totsuka Fire Sta.',
    crossRoadName: '戸塚消防署東戸塚出張所前交差点（LINKS東戸塚西側）',
    lat: 35.43192,
    lon: 139.55527,
    passes: [
      { direction: 'outbound', minRaw: 10, maxRaw: 65 },
      { direction: 'inbound', minRaw: 495, maxRaw: 545 },
    ],
  },
  {
    groupId: 3,
    name: '品濃橋',
    nameEn: 'Shinonohashi',
    crossRoadName: '品濃橋交差点',
    lat: 35.43580,
    lon: 139.55507,
    passes: [
      { direction: 'outbound', minRaw: 40, maxRaw: 105, overheadSign: '横浜新道・保土ケ谷方面' },
      { direction: 'inbound', minRaw: 465, maxRaw: 525 },
    ],
  },
  {
    groupId: 4,
    name: '国際ゴルフ橋南側',
    nameEn: 'Kokusai Golf Bridge S.',
    crossRoadName: '国際ゴルフ橋南側交差点（今井IC側道合流部）',
    pedestrianBridge: true,
    passes: [
      {
        direction: 'outbound',
        lat: 35.44192,
        lon: 139.55967,
        minRaw: 80,
        maxRaw: 115,
        stopLineOffsetM: 23.0,
        fullStopLine: true,
        skipAutoCrosswalk: true,
        phaseRole: 'main',
        overheadSign: 'E83 横浜新道 入口',
      },
      {
        direction: 'inbound',
        lat: 35.44184,
        lon: 139.55967,
        minRaw: 468,
        maxRaw: 485,
        stopLineOffsetM: 2.5,
        fullStopLine: true,
        skipAutoCrosswalk: true,
        signalVisualForwardOffsetM: 15.5,
        phaseRole: 'cross',
      },
    ],
  },
  {
    groupId: 5,
    name: '藤塚インター',
    nameEn: 'Fujitsuka IC',
    crossRoadName: '藤塚インター交差点（川島岩間線交差部）',
    lat: 35.45343,
    lon: 139.57604,
    passes: [{ direction: 'outbound', minRaw: 220, maxRaw: 310, overheadSign: '川島町・星川ランプ' }],
  },
  {
    groupId: 6,
    name: '横浜新道星川入口',
    nameEn: 'Yokohama-Shindo Hoshikawa Ent.',
    crossRoadName: '横浜新道星川入口交差点（星川IC・星川ランプ折り返し部）',
    lat: 35.46027,
    lon: 139.58822,
    wideIntersection: true,
    passes: [{ direction: 'outbound', minRaw: 320, maxRaw: 392 }],
  },
];

function computeNormalsAndFolds(wps) {
  const n = wps.length;
  for (let i = 0; i < n; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(n - 1, i + 1);
    const dx = wps[i1].x - wps[i0].x;
    const dz = wps[i1].z - wps[i0].z;
    const len = Math.max(1e-5, Math.hypot(dx, dz));
    wps[i].tx = dx / len;
    wps[i].tz = dz / len;
    wps[i].rx = -wps[i].tz;
    wps[i].rz = wps[i].tx;
    wps[i].heading = Math.atan2(wps[i].tx, wps[i].tz);
  }
  let folds = 0;
  for (let i = 0; i < n - 1; i++) {
    const a = wps[i];
    const b = wps[i + 1];
    for (const side of [-1, 1]) {
      const aOff = side < 0 ? -(a.width * 0.5 + (a.busBayExtraLeft || 0)) : a.width * 0.5;
      const bOff = side < 0 ? -(b.width * 0.5 + (b.busBayExtraLeft || 0)) : b.width * 0.5;
      const dot =
        (b.x + b.rx * bOff - (a.x + a.rx * aOff)) * a.tx +
        (b.z + b.rz * bOff - (a.z + a.rz * aOff)) * a.tz;
      if (dot <= 0) folds++;
    }
  }
  return folds;
}

function pointToLineDist2D(p, a, b) {
  const vx = b.x - a.x;
  const vz = b.z - a.z;
  const l2 = vx * vx + vz * vz;
  if (l2 < 1e-8) return Math.hypot(p.x - a.x, p.z - a.z);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.z - a.z) * vz) / l2));
  const px = a.x + vx * t;
  const pz = a.z + vz * t;
  return Math.hypot(p.x - px, p.z - pz);
}

/**
 * 1) バスベイ開始・終了点 (±22.5m) を KML 生座標上へ明示挿入し、
 *    ゾーン境界・バス停・信号・バスベイ端点・実交差点角を保護アンカーとしてマーキングする
 */
function prepareAnchoredKmlCoords(rawCoords) {
  const n = rawCoords.length;
  const rawS = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    rawS[i] = rawS[i - 1] + Math.hypot(rawCoords[i].x - rawCoords[i - 1].x, rawCoords[i].z - rawCoords[i - 1].z);
  }

  const protectedFlags = new Uint8Array(n);
  const preserveBoundaries = [0, 89, 131, 132, 181, 188, 189, 247, 332, 344, 387, 408, 409, 458, 459, 479, n - 1];
  for (const idx of preserveBoundaries) {
    if (idx >= 0 && idx < n) protectedFlags[idx] = 1;
  }

  // 全14バス停最寄り点保護＆バスベイ開始・終了点座標の抽出
  const baySpecs = [];
  for (const spec of STOP_SPECS) {
    const tXZ = latLonToXZ(spec.lat, spec.lon);
    let bestIdx = -1;
    let bestD = Infinity;
    for (let i = 0; i < n; i++) {
      if (rawCoords[i].rawIdx < spec.minRaw - 2 || rawCoords[i].rawIdx > spec.maxRaw + 2) continue;
      const d = Math.hypot(rawCoords[i].x - tXZ.x, rawCoords[i].z - tXZ.z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    if (bestIdx >= 0) {
      protectedFlags[bestIdx] = 1;
      if (spec.isBusBay) {
        const cS = rawS[bestIdx];
        baySpecs.push({
          bayId: spec.id,
          centerS: cS,
          startS: Math.max(0.5, cS - 22.5),
          endS: Math.min(rawS[n - 1] - 0.5, cS + 22.5),
          centerIdx: bestIdx,
        });
      }
    }
  }

  // 実在6信号交差点（全10方向パス）最寄り点保護
  for (const spec of REAL_SIGNAL_SPECS) {
    for (const pass of spec.passes) {
      const tXZ = latLonToXZ(pass.lat ?? spec.lat, pass.lon ?? spec.lon);
      let bestIdx = -1;
      let bestD = Infinity;
      for (let i = 0; i < n; i++) {
        if (rawCoords[i].rawIdx < pass.minRaw || rawCoords[i].rawIdx > pass.maxRaw) continue;
        const d = Math.hypot(rawCoords[i].x - tXZ.x, rawCoords[i].z - tXZ.z);
        if (d < bestD) {
          bestD = d;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0) protectedFlags[bestIdx] = 1;
    }
  }

  // 実際の大きな曲がり角・交差点角（前後12m弦同士の角度 >= 38deg の極大点）を保護
  const chordDeg = new Float64Array(n);
  for (let i = 1; i < n - 1; i++) {
    let iPrev = i - 1;
    while (iPrev > 0 && rawS[i] - rawS[iPrev] < 12.0) iPrev--;
    let iNext = i + 1;
    while (iNext < n - 1 && rawS[iNext] - rawS[i] < 12.0) iNext++;
    const ax = rawCoords[i].x - rawCoords[iPrev].x;
    const az = rawCoords[i].z - rawCoords[iPrev].z;
    const bx = rawCoords[iNext].x - rawCoords[i].x;
    const bz = rawCoords[iNext].z - rawCoords[i].z;
    const la = Math.hypot(ax, az);
    const lb = Math.hypot(bx, bz);
    if (la > 1.0 && lb > 1.0) {
      const dot = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)));
      chordDeg[i] = (Math.acos(dot) * 180) / Math.PI;
    }
  }
  for (let i = 2; i < n - 2; i++) {
    if (chordDeg[i] >= 38.0 && chordDeg[i] >= chordDeg[i - 1] && chordDeg[i] >= chordDeg[i + 1]) {
      protectedFlags[i] = 1;
    }
  }

  const sampleRawAtS = (targetS) => {
    for (let i = 0; i < n - 1; i++) {
      if (targetS >= rawS[i] && targetS <= rawS[i + 1]) {
        const span = Math.max(1e-6, rawS[i + 1] - rawS[i]);
        const t = (targetS - rawS[i]) / span;
        const rawIdxFloat = rawCoords[i].rawIdx + (rawCoords[i + 1].rawIdx - rawCoords[i].rawIdx) * t;
        return {
          rawIdx: Math.round(rawIdxFloat),
          rawIdxFloat,
          x: rawCoords[i].x + (rawCoords[i + 1].x - rawCoords[i].x) * t,
          z: rawCoords[i].z + (rawCoords[i + 1].z - rawCoords[i].z) * t,
          rawS: targetS,
          isProtected: true,
        };
      }
    }
    return null;
  };

  // 全頂点をベース配列に入れ、バスベイ開始・終了点を挿入
  const combined = rawCoords.map((p, i) => ({
    rawIdx: p.rawIdx,
    rawIdxFloat: p.rawIdx,
    x: p.x,
    z: p.z,
    rawS: rawS[i],
    isProtected: Boolean(protectedFlags[i]),
    isCorner: chordDeg[i] >= 38.0,
    bayBoundaryId: null,
    bayRole: null,
  }));

  for (const bay of baySpecs) {
    combined[bay.centerIdx].bayCenterId = bay.bayId;
    const pStart = sampleRawAtS(bay.startS);
    if (pStart) {
      pStart.bayBoundaryId = bay.bayId;
      pStart.bayRole = 'start';
      combined.push(pStart);
    }
    const pEnd = sampleRawAtS(bay.endS);
    if (pEnd) {
      pEnd.bayBoundaryId = bay.bayId;
      pEnd.bayRole = 'end';
      combined.push(pEnd);
    }
  }

  combined.sort((a, b) => a.rawS - b.rawS);

  // 同じ rawS (< 0.4m) で重複した点は保護優先で統合
  const merged = [];
  for (const pt of combined) {
    const prev = merged[merged.length - 1];
    if (prev && Math.hypot(pt.x - prev.x, pt.z - prev.z) < 0.4) {
      if (pt.isProtected) {
        prev.isProtected = true;
        if (pt.bayBoundaryId) {
          prev.bayBoundaryId = pt.bayBoundaryId;
          prev.bayRole = pt.bayRole;
        }
        if (pt.bayCenterId) prev.bayCenterId = pt.bayCenterId;
      }
      continue;
    }
    merged.push(pt);
  }
  return merged;
}

/**
 * 2) 距離ベースの間引き: 保護点は保持し、隣接距離 minDistM (8.0m) 未満の冗長中間点を間引く
 */
function thinByDistance(pts, minDistM = 8.0) {
  if (pts.length <= 2) return [...pts];
  const nextProtectedDist = new Float64Array(pts.length);
  let lastProtIdx = pts.length - 1;
  for (let i = pts.length - 1; i >= 0; i--) {
    if (pts[i].isProtected) lastProtIdx = i;
    nextProtectedDist[i] = Math.hypot(pts[lastProtIdx].x - pts[i].x, pts[lastProtIdx].z - pts[i].z);
  }

  const kept = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const pt = pts[i];
    if (pt.isProtected) {
      kept.push(pt);
      continue;
    }
    const prev = kept[kept.length - 1];
    const distFromPrev = Math.hypot(pt.x - prev.x, pt.z - prev.z);
    if (distFromPrev < minDistM) continue;
    // 次の保護点が 4.0m 未満に迫っている中間点は、保護点直前の1.1m丸め段差防止のためスキップ
    if (nextProtectedDist[i] < 4.0) continue;
    kept.push(pt);
  }
  kept.push(pts[pts.length - 1]);
  return kept;
}

function douglasPeuckerSubRange(pts, startIdx, endIdx, epsilon, keepMask) {
  if (endIdx - startIdx <= 1) return;
  let maxDist = -1;
  let maxIdx = -1;
  const a = pts[startIdx];
  const b = pts[endIdx];
  for (let i = startIdx + 1; i < endIdx; i++) {
    const d = pointToLineDist2D(pts[i], a, b);
    if (d > maxDist) {
      maxDist = d;
      maxIdx = i;
    }
  }
  if (maxDist > epsilon && maxIdx > startIdx) {
    keepMask[maxIdx] = 1;
    douglasPeuckerSubRange(pts, startIdx, maxIdx, epsilon, keepMask);
    douglasPeuckerSubRange(pts, maxIdx, endIdx, epsilon, keepMask);
  }
}

/**
 * 3) アンカー保護付き Douglas-Peucker (許容誤差 0.8m) + バスベイ停車帯直線性・テンション付与
 */
function simplifyDouglasPeuckerAnchored(pts, epsilon = 0.8) {
  const n = pts.length;
  if (n <= 2) return pts.map((p) => ({ ...p, tension: 0 }));
  const keepMask = new Uint8Array(n);
  const anchorIndices = [];
  for (let i = 0; i < n; i++) {
    if (i === 0 || i === n - 1 || pts[i].isProtected) {
      keepMask[i] = 1;
      anchorIndices.push(i);
    }
  }
  for (let k = 0; k < anchorIndices.length - 1; k++) {
    douglasPeuckerSubRange(pts, anchorIndices[k], anchorIndices[k + 1], epsilon, keepMask);
  }

  const out = [];
  for (let i = 0; i < n; i++) {
    if (keepMask[i]) out.push({ ...pts[i], tension: 0, inBusBay: false });
  }

  // バスベイ区間 [start..end] の内部制御点を直線弦上へ整列＆高テンション (0.95) を設定してオーバーシュートを完全防止
  const bayStarts = new Map();
  for (let i = 0; i < out.length; i++) {
    if (out[i].bayBoundaryId && out[i].bayRole === 'start') {
      bayStarts.set(out[i].bayBoundaryId, i);
    } else if (out[i].bayBoundaryId && out[i].bayRole === 'end' && bayStarts.has(out[i].bayBoundaryId)) {
      const sIdx = bayStarts.get(out[i].bayBoundaryId);
      const eIdx = i;
      const a = out[sIdx];
      const b = out[eIdx];
      const vx = b.x - a.x;
      const vz = b.z - a.z;
      const len2 = Math.max(1e-6, vx * vx + vz * vz);
      for (let k = sIdx; k <= eIdx; k++) {
        out[k].tension = 0.95;
        out[k].inBusBay = true;
        if (k > sIdx && k < eIdx) {
          const dLine = pointToLineDist2D(out[k], a, b);
          if (dLine < 2.0) {
            const t = Math.max(0.05, Math.min(0.95, ((out[k].x - a.x) * vx + (out[k].z - a.z) * vz) / len2));
            out[k].x = a.x + vx * t;
            out[k].z = a.z + vz * t;
          }
        }
      }
      if (sIdx - 1 >= 0) out[sIdx - 1].tension = Math.max(out[sIdx - 1].tension, 0.35);
      if (eIdx + 1 < out.length) out[eIdx + 1].tension = Math.max(out[eIdx + 1].tension, 0.35);
    }
  }
  return out;
}

/**
 * 4) テンション付き求心 Catmull-Rom スプライン補間＆約3.5m等間隔再サンプリング
 */
function resampleCatmullRom(controlPts, spacingM = 3.5) {
  const m = controlPts.length;
  if (m < 2) return [];

  const dt = new Float64Array(Math.max(1, m - 1));
  const segLen = new Float64Array(Math.max(1, m - 1));
  for (let i = 0; i < m - 1; i++) {
    const d = Math.hypot(controlPts[i + 1].x - controlPts[i].x, controlPts[i + 1].z - controlPts[i].z);
    segLen[i] = Math.max(0.25, d);
    dt[i] = Math.sqrt(Math.max(0.5, d)); // 求心 Catmull-Rom (alpha = 0.5)
  }

  // 各制御点の速度ベクトル m_i (t微分) と前後角度
  const mx = new Float64Array(m);
  const mz = new Float64Array(m);
  const cornerScale = new Float64Array(m).fill(1.0);

  mx[0] = (controlPts[1].x - controlPts[0].x) / dt[0];
  mz[0] = (controlPts[1].z - controlPts[0].z) / dt[0];
  mx[m - 1] = (controlPts[m - 1].x - controlPts[m - 2].x) / dt[m - 2];
  mz[m - 1] = (controlPts[m - 1].z - controlPts[m - 2].z) / dt[m - 2];

  for (let i = 1; i < m - 1; i++) {
    const dtPrev = dt[i - 1];
    const dtNext = dt[i];
    const dtSum = dtPrev + dtNext;
    mx[i] =
      (controlPts[i].x - controlPts[i - 1].x) / dtPrev -
      (controlPts[i + 1].x - controlPts[i - 1].x) / dtSum +
      (controlPts[i + 1].x - controlPts[i].x) / dtNext;
    mz[i] =
      (controlPts[i].z - controlPts[i - 1].z) / dtPrev -
      (controlPts[i + 1].z - controlPts[i - 1].z) / dtSum +
      (controlPts[i + 1].z - controlPts[i].z) / dtNext;

    const ax = controlPts[i].x - controlPts[i - 1].x;
    const az = controlPts[i].z - controlPts[i - 1].z;
    const bx = controlPts[i + 1].x - controlPts[i].x;
    const bz = controlPts[i + 1].z - controlPts[i].z;
    const la = Math.hypot(ax, az);
    const lb = Math.hypot(bx, bz);
    if (la > 1e-4 && lb > 1e-4) {
      const dot = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)));
      const deg = (Math.acos(dot) * 180) / Math.PI;
      if (deg > 42) {
        cornerScale[i] = Math.max(0.35, 1.0 - (deg - 42) / 90);
      }
    }
  }

  // セグメントを高密度展開（約 0.25m 刻み）
  const dense = [];
  for (let i = 0; i < m - 1; i++) {
    const p0 = controlPts[i];
    const p1 = controlPts[i + 1];
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    const len = segLen[i];
    const tau = Math.max(p0.tension || 0, p1.tension || 0);

    let t0x = mx[i] * dt[i] * cornerScale[i];
    let t0z = mz[i] * dt[i] * cornerScale[i];
    let t1x = mx[i + 1] * dt[i] * cornerScale[i + 1];
    let t1z = mz[i + 1] * dt[i] * cornerScale[i + 1];

    // 接線長の上限クランプ（オーバーシュート・自己交差防止）
    const maxTanLen = len * 1.08;
    const l0 = Math.hypot(t0x, t0z);
    if (l0 > maxTanLen) {
      t0x *= maxTanLen / l0;
      t0z *= maxTanLen / l0;
    }
    const l1 = Math.hypot(t1x, t1z);
    if (l1 > maxTanLen) {
      t1x *= maxTanLen / l1;
      t1z *= maxTanLen / l1;
    }

    // テンションによる直線方向へのブレンド（tau=0.95 のバスベイ区間は完全直線的）
    t0x = (1 - tau) * t0x + tau * dx;
    t0z = (1 - tau) * t0z + tau * dz;
    t1x = (1 - tau) * t1x + tau * dx;
    t1z = (1 - tau) * t1z + tau * dz;

    // 長大セグメントでの横方向（弦法線方向）オーバーシュート膨らみ制限
    const ux = dx / len;
    const uz = dz / len;
    const nx = -uz;
    const nz = ux;
    const maxPerp = Math.min(len * 0.22, 6.0);
    const clampPerp = (tx, tz) => {
      const par = tx * ux + tz * uz;
      const perp = tx * nx + tz * nz;
      if (Math.abs(perp) <= maxPerp) return [tx, tz];
      const cp = Math.sign(perp) * maxPerp;
      return [ux * par + nx * cp, uz * par + nz * cp];
    };
    [t0x, t0z] = clampPerp(t0x, t0z);
    [t1x, t1z] = clampPerp(t1x, t1z);

    const subSteps = Math.max(4, Math.ceil(len / 0.25));
    const startK = i === 0 ? 0 : 1;
    for (let k = startK; k <= subSteps; k++) {
      const u = k / subSteps;
      const u2 = u * u;
      const u3 = u2 * u;
      const h00 = 2 * u3 - 3 * u2 + 1;
      const h10 = u3 - 2 * u2 + u;
      const h01 = -2 * u3 + 3 * u2;
      const h11 = u3 - u2;
      const x = h00 * p0.x + h10 * t0x + h01 * p1.x + h11 * t1x;
      const z = h00 * p0.z + h10 * t0z + h01 * p1.z + h11 * t1z;
      const rawIdxFloat = p0.rawIdxFloat + (p1.rawIdxFloat - p0.rawIdxFloat) * u;
      dense.push({ x, z, rawIdxFloat });
    }
  }

  // 累積弧長に沿って等間隔 spacingM (3.5m) で再サンプリング
  const cum = new Float64Array(dense.length);
  for (let i = 1; i < dense.length; i++) {
    cum[i] = cum[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].z - dense[i - 1].z);
  }
  const total = cum[dense.length - 1];
  const count = Math.max(10, Math.round(total / spacingM));
  const out = [];
  let cursor = 0;

  for (let k = 0; k <= count; k++) {
    const targetS = (k / count) * total;
    while (cursor < cum.length - 2 && cum[cursor + 1] < targetS) {
      cursor++;
    }
    const a = dense[cursor];
    const b = dense[cursor + 1];
    const sSpan = Math.max(1e-6, cum[cursor + 1] - cum[cursor]);
    const t = Math.max(0, Math.min(1, (targetS - cum[cursor]) / sSpan));
    const rawIdxFloat = a.rawIdxFloat + (b.rawIdxFloat - a.rawIdxFloat) * t;
    const rawIdxNearest = Math.round(rawIdxFloat);
    const meta = classifyKmlIndex(rawIdxNearest);

    out.push({
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      rawIdxFloat,
      rawIdx: rawIdxNearest,
      busBayExtraLeft: 0,
      ...meta,
    });
  }
  return out;
}

function measureZigzagMetrics(pts) {
  let signFlips15 = 0;
  let signFlips30 = 0;
  let maxStepDeg = 0;
  let prevDeg = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const ax = pts[i].x - pts[i - 1].x;
    const az = pts[i].z - pts[i - 1].z;
    const bx = pts[i + 1].x - pts[i].x;
    const bz = pts[i + 1].z - pts[i].z;
    const la = Math.hypot(ax, az);
    const lb = Math.hypot(bx, bz);
    if (la < 1e-4 || lb < 1e-4) continue;
    const cross = (ax * bz - az * bx) / (la * lb);
    const dot = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)));
    const deg = (Math.atan2(cross, dot) * 180) / Math.PI;
    maxStepDeg = Math.max(maxStepDeg, Math.abs(deg));
    if (i > 1) {
      if (deg * prevDeg < 0 && Math.abs(deg) > 1.5 && Math.abs(prevDeg) > 1.5) signFlips15++;
      if (deg * prevDeg < 0 && Math.abs(deg) > 3.0 && Math.abs(prevDeg) > 3.0) signFlips30++;
    }
    prevDeg = deg;
  }
  return { signFlips15, signFlips30, maxStepDeg: Number(maxStepDeg.toFixed(2)) };
}

function smoothSharpCorners(pts, anchorIndices = new Set(), passes = 4) {
  for (let pass = 0; pass < passes; pass++) {
    const n = pts.length;
    const isSharp = new Uint8Array(n);
    for (let i = 1; i < n - 1; i++) {
      const p = pts[i - 1], c = pts[i], nx = pts[i + 1];
      const ax = c.x - p.x, az = c.z - p.z;
      const bx = nx.x - c.x, bz = nx.z - c.z;
      const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
      if (la < 1e-4 || lb < 1e-4) continue;
      const dot = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)));
      const deg = (Math.acos(dot) * 180) / Math.PI;
      if (deg > 18) {
        for (let k = Math.max(1, i - 2); k <= Math.min(n - 2, i + 2); k++) {
          isSharp[k] = 1;
        }
      }
    }
    const nextX = pts.map((p) => p.x);
    const nextZ = pts.map((p) => p.z);
    for (let i = 1; i < n - 1; i++) {
      if (!isSharp[i] || anchorIndices.has(i)) continue;
      nextX[i] = 0.25 * pts[i - 1].x + 0.5 * pts[i].x + 0.25 * pts[i + 1].x;
      nextZ[i] = 0.25 * pts[i - 1].z + 0.5 * pts[i].z + 0.25 * pts[i + 1].z;
    }
    for (let i = 1; i < n - 1; i++) {
      pts[i].x = nextX[i];
      pts[i].z = nextZ[i];
    }
  }
}

function separateDualCarriageway(pts, minCenterDistM = 11.8) {
  computeNormalsAndFolds(pts);
  const outIdx = [];
  const inIdx = [];
  for (let i = 0; i < pts.length; i++) {
    if (pts[i].carriageway === 'outbound') outIdx.push(i);
    else if (pts[i].carriageway === 'inbound') inIdx.push(i);
  }
  if (outIdx.length === 0 || inIdx.length === 0) return;

  const target11 = latLonToXZ(35.44320, 139.56120);
  const shifts = new Float64Array(pts.length);

  const computeRequiredShift = (idx, oppIndices) => {
    const p = pts[idx];
    if (Math.hypot(p.x - target11.x, p.z - target11.z) < 40) return 0;
    let minDist = Infinity;
    for (const j of oppIndices) {
      const q = pts[j];
      const d = Math.hypot(p.x - q.x, p.z - q.z);
      if (d < minDist) minDist = d;
    }
    if (minDist >= minCenterDistM) return 0;
    return Math.min(4.5, (minCenterDistM - minDist) * 0.58);
  };

  for (const i of outIdx) shifts[i] = computeRequiredShift(i, inIdx);
  for (const j of inIdx) shifts[j] = computeRequiredShift(j, outIdx);

  for (let pass = 0; pass < 8; pass++) {
    const next = new Float64Array(shifts);
    for (let i = 1; i < pts.length - 1; i++) {
      if (!pts[i].isExpressway) {
        next[i] = 0;
        continue;
      }
      next[i] = Math.max(shifts[i] * 0.85, 0.25 * shifts[i - 1] + 0.5 * shifts[i] + 0.25 * shifts[i + 1]);
    }
    shifts.set(next);
  }

  for (let i = 0; i < pts.length; i++) {
    if (shifts[i] > 1e-4) {
      pts[i].x -= pts[i].rx * shifts[i];
      pts[i].z -= pts[i].rz * shifts[i];
    }
  }
}

function enforceGradeClampAndSnapReturn(pts, baseElevation) {
  const n = pts.length;
  // 1) まず往路〜横浜新道上り〜今井IC流出までの標高を距離sプロファイルで設定
  for (let i = 0; i < n; i++) {
    pts[i].elevation = sampleElevationByS(pts[i].s);
    pts[i].y = pts[i].elevation - baseElevation;
  }

  // 2) 復路側道(surface_in)は往路側道(surface_out)の最寄り路面Yへ厳密スナップし、
  //    東戸塚駅西口ロータリー終端(s >= totalLen - 65m)は 0.0m 平坦へ着地させる
  const totalLen = pts[n - 1].s;
  const outSurfacePts = pts.filter((p) => p.zone === 'surface_out');
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (p.zone !== 'surface_in') continue;
    if (p.s >= totalLen - 65.0) {
      p.y = 0.0;
      p.elevation = baseElevation;
      continue;
    }
    let bestY = p.y;
    let bestD = Infinity;
    for (const q of outSurfacePts) {
      const d = Math.hypot(p.x - q.x, p.z - q.z);
      if (d < bestD) {
        bestD = d;
        bestY = q.y;
      }
    }
    if (bestD < 15.0) {
      p.y = bestY;
      p.elevation = baseElevation + bestY;
    }
  }

  // 3) 高架橋区間(isBridge)・直下の横浜新道・ロータリー平坦端(y===0)を固定したまま、隣接勾配 <= 7.8% にクランプ＆微平滑
  const bridgeCoords = pts.filter((p) => p.isBridge).map((p) => ({ x: p.x, z: p.z }));
  const pinned = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (p.isBridge) {
      p.y = 7.5;
      p.elevation = baseElevation + 7.5;
      pinned[i] = 1;
    } else if (p.s <= 105 || p.s >= totalLen - 60) {
      pinned[i] = 1;
    }
    if (
      p.zone === 'exp_inbound' &&
      bridgeCoords.some((bc) => Math.hypot(bc.x - p.x, bc.z - p.z) <= 28.0)
    ) {
      p.y = 0.0;
      p.elevation = baseElevation;
      pinned[i] = 1;
    }
  }

  // ローパス微平滑（固定区間以外）
  const smoothBuf = new Float64Array(n);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < n; i++) smoothBuf[i] = pts[i].y;
    for (let i = 2; i < n - 2; i++) {
      if (pinned[i]) continue;
      // 藤塚ループ登坂中(5.藤塚町〜6.富士見橋)は単調上昇を維持するため過度な平均化を抑える
      const inFujitsukaClimb = (pts[i].rawIdx >= 187 && pts[i].rawIdx <= 262) || (pts[i].s >= 3050 && pts[i].s <= 3700);
      if (inFujitsukaClimb) {
        pts[i].y = Math.max(
          pts[i - 1].y,
          0.25 * smoothBuf[i - 1] + 0.5 * smoothBuf[i] + 0.25 * smoothBuf[i + 1]
        );
      } else {
        pts[i].y =
          0.15 * smoothBuf[i - 2] +
          0.2 * smoothBuf[i - 1] +
          0.3 * smoothBuf[i] +
          0.2 * smoothBuf[i + 1] +
          0.15 * smoothBuf[i + 2];
      }
    }
  }

  // 前後双方向最大勾配クランプ (<= 7.8% < 8.0%)
  const safeGrade = Math.min(0.078, MAX_ROAD_GRADE - 0.002);
  for (let iter = 0; iter < 6; iter++) {
    for (let i = 1; i < n; i++) {
      if (pinned[i]) continue;
      const ds = Math.max(0.5, pts[i].s - pts[i - 1].s);
      const maxDelta = ds * safeGrade;
      const delta = pts[i].y - pts[i - 1].y;
      if (delta > maxDelta) pts[i].y = pts[i - 1].y + maxDelta;
      else if (delta < -maxDelta) pts[i].y = pts[i - 1].y - maxDelta;
    }
    for (let i = n - 2; i >= 0; i--) {
      if (pinned[i]) continue;
      const ds = Math.max(0.5, pts[i + 1].s - pts[i].s);
      const maxDelta = ds * safeGrade;
      const delta = pts[i].y - pts[i + 1].y;
      if (delta > maxDelta) pts[i].y = pts[i + 1].y + maxDelta;
      else if (delta < -maxDelta) pts[i].y = pts[i + 1].y - maxDelta;
    }
  }

  for (let i = 0; i < n; i++) {
    pts[i].y = Number(pts[i].y.toFixed(3));
    pts[i].elevation = Number((baseElevation + pts[i].y).toFixed(2));
  }
}

function buildSideRoadsAndBuildings(wps, plazaZones = [], rotaryExitXZ = null) {
  const sideRoads = [];
  const totsukaStart = wps[0];
  const totsukaEnd = wps[wps.length - 1];

  // 南西側幹線道路（T字路の南西方向への連続路面）
  const swStubPts = [];
  if (rotaryExitXZ) {
    const swLen = Math.hypot(-0.58, 0.815);
    const swTx = -0.58 / swLen;
    const swTz = 0.815 / swLen;
    for (let dist = 0; dist <= 55; dist += 11) {
      swStubPts.push({
        x: Number((rotaryExitXZ.x + swTx * dist).toFixed(2)),
        y: 0,
        z: Number((rotaryExitXZ.z + swTz * dist).toFixed(2)),
      });
    }
    sideRoads.push({
      name: '東戸塚駅西口幹線道路（南西側）',
      width: 10.5,
      highway: 'secondary',
      preserve: true,
      points: swStubPts,
    });
  }

  // 降車場終端(35.43081, 139.55588)から乗り場始点(35.43058, 139.55592)へ連続接続するロータリー外周ループ
  const rotaryLoopPts = [];
  if (totsukaStart && totsukaEnd) {
    const overlapDist = 3.0;
    const ctrlDist = 11.0;
    const p0 = { x: totsukaEnd.x, z: totsukaEnd.z };
    const p1 = { x: totsukaEnd.x + totsukaEnd.tx * ctrlDist, z: totsukaEnd.z + totsukaEnd.tz * ctrlDist };
    const p2 = { x: totsukaStart.x - totsukaStart.tx * ctrlDist, z: totsukaStart.z - totsukaStart.tz * ctrlDist };
    const p3 = { x: totsukaStart.x, z: totsukaStart.z };

    rotaryLoopPts.push({
      x: Number((totsukaEnd.x - totsukaEnd.tx * overlapDist).toFixed(2)),
      y: totsukaEnd.y,
      z: Number((totsukaEnd.z - totsukaEnd.tz * overlapDist).toFixed(2)),
    });
    const steps = 10;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const u = 1 - t;
      const bx = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
      const bz = u * u * u * p0.z + 3 * u * u * t * p1.z + 3 * u * t * t * p2.z + t * t * t * p3.z;
      rotaryLoopPts.push({
        x: Number(bx.toFixed(2)),
        y: Number((totsukaEnd.y * (1 - t) + totsukaStart.y * t).toFixed(3)),
        z: Number(bz.toFixed(2)),
      });
    }
    rotaryLoopPts.push({
      x: Number((totsukaStart.x + totsukaStart.tx * overlapDist).toFixed(2)),
      y: totsukaStart.y,
      z: Number((totsukaStart.z + totsukaStart.tz * overlapDist).toFixed(2)),
    });

    sideRoads.push({
      name: '東戸塚駅西口ロータリー外周接続',
      width: 9.0,
      highway: 'secondary',
      preserve: true,
      points: rotaryLoopPts,
    });
  }

  sideRoads.push({
    name: '東戸塚駅西口駅前通り',
    width: 11.0,
    highway: 'secondary',
    points: [
      { x: Number((totsukaStart.x - 45).toFixed(2)), y: totsukaStart.y, z: Number((totsukaStart.z - 15).toFixed(2)) },
      { x: Number((totsukaStart.x + 12).toFixed(2)), y: totsukaStart.y, z: Number((totsukaStart.z + 4).toFixed(2)) },
      { x: Number((totsukaStart.x + 55).toFixed(2)), y: totsukaStart.y, z: Number((totsukaStart.z + 18).toFixed(2)) },
    ],
  });

  const expresswayPts = wps.filter((w) => w.isExpressway);
  const bridgePts = wps.filter((w) => w.isBridge);
  const buildings = [];
  const seen = [];

  for (let i = 8; i < wps.length - 8; i += 6) {
    const wp = wps[i];
    if (wp.isExpressway || wp.isBridge || wp.busBayExtraLeft > 0) continue;

    for (const side of [-1, 1]) {
      const bW = 11.0 + ((i * 7 + (side > 0 ? 3 : 1)) % 5) * 2.2;
      const bD = 9.0 + ((i * 3 + (side > 0 ? 5 : 2)) % 4) * 1.8;
      const distOut = wp.width * 0.5 + 3.2 + bD * 0.5 + 4.0 + ((i * 11) % 4);
      const bx = wp.x + wp.rx * side * distOut;
      const bz = wp.z + wp.rz * side * distOut;

      if (expresswayPts.some((ep) => Math.hypot(ep.x - bx, ep.z - bz) < 34.0)) continue;
      if (bridgePts.some((bp) => Math.hypot(bp.x - bx, bp.z - bz) < 20.0)) continue;
      if (plazaZones.some((pz) => Math.hypot(pz.x - bx, pz.z - bz) < (pz.radius || 18.0) + bD * 0.6 + 3.0)) continue;
      if (rotaryLoopPts.some((rp) => Math.hypot(rp.x - bx, rp.z - bz) < 7.5 + bD * 0.55)) continue;
      if (swStubPts.some((sp) => Math.hypot(sp.x - bx, sp.z - bz) < 7.5 + bD * 0.55)) continue;

      let nearRoad = false;
      for (let k = 0; k < wps.length; k += 2) {
        const w = wps[k];
        const minClr = (w.width || 9.0) * 0.5 + (w.busBayExtraLeft || 0) + 3.0 + bD * 0.55;
        if (Math.hypot(w.x - bx, w.z - bz) < minClr) {
          nearRoad = true;
          break;
        }
      }
      if (nearRoad) continue;
      if (seen.some((p) => Math.hypot(p.x - bx, p.z - bz) < 16.5)) continue;
      seen.push({ x: bx, z: bz });

      buildings.push({
        x: Number(bx.toFixed(2)),
        y: Number(wp.y.toFixed(3)),
        z: Number(bz.toFixed(2)),
        w: Number(bW.toFixed(2)),
        d: Number(bD.toFixed(2)),
        h: Number((7.5 + ((i * 13 + (side > 0 ? 7 : 2)) % 8) * 2.4).toFixed(2)),
        rot: Number(wp.heading.toFixed(4)),
        style: (i + (side > 0 ? 2 : 0)) % 5,
      });
    }
  }

  return { sideRoads, buildings };
}

async function main() {
  const kmlText = await fs.readFile(KML_PATH, 'utf-8');
  const coordMatch = kmlText.match(/<LineString>[\s\S]*?<coordinates>([\s\S]*?)<\/coordinates>/);
  if (!coordMatch) {
    throw new Error('LineString coordinates not found in hama17.kml');
  }

  const rawCoords = coordMatch[1]
    .trim()
    .split(/\s+/)
    .map((line, rawIdx) => {
      const [lon, lat] = line.split(',').map(Number);
      const { x, z } = latLonToXZ(lat, lon);
      return { rawIdx, lat, lon, x, z };
    })
    .filter((p) => Number.isFinite(p.lat) && Number.isFinite(p.lon));

  const anchoredRaw = prepareAnchoredKmlCoords(rawCoords);
  const thinnedPts = thinByDistance(anchoredRaw, 8.0);
  const dpControlPts = simplifyDouglasPeuckerAnchored(thinnedPts, 0.8);
  const SPLINE_SPACING_M = 3.5;
  const pts = resampleCatmullRom(dpControlPts, SPLINE_SPACING_M);
  separateDualCarriageway(pts, 11.8);

  // スプライン後のリボン折り返しがある場合のみ局所的コーナー平滑を実行（通常は0回）
  if (computeNormalsAndFolds(pts) > 0) {
    const anchor11XZ = latLonToXZ(35.44600, 139.56546);
    const anchor5XZ = latLonToXZ(35.45175, 139.57205);
    const protectedIndices = new Set();
    for (let i = 0; i < pts.length; i++) {
      if (
        Math.hypot(pts[i].x - anchor11XZ.x, pts[i].z - anchor11XZ.z) < 24 ||
        Math.hypot(pts[i].x - anchor5XZ.x, pts[i].z - anchor5XZ.z) < 24
      ) {
        protectedIndices.add(i);
      }
    }
    smoothSharpCorners(pts, protectedIndices, 3);
  }

  let totalS = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) totalS += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    pts[i].s = totalS;
  }

  const baseElevation = 32.0;
  enforceGradeClampAndSnapReturn(pts, baseElevation);

  computeNormalsAndFolds(pts);
  let lastStopWpIdx = 0;
  const stops = [];
  const busBays = [];

  for (let sIdx = 0; sIdx < STOP_SPECS.length; sIdx++) {
    const spec = STOP_SPECS[sIdx];
    const targetXZ = latLonToXZ(spec.lat, spec.lon);
    let bestWpIdx = -1;
    let bestDist = Infinity;

    for (let i = lastStopWpIdx; i < pts.length; i++) {
      if (pts[i].rawIdx < spec.minRaw - 4 || pts[i].rawIdx > spec.maxRaw + 4) continue;
      const d = Math.hypot(pts[i].x - targetXZ.x, pts[i].z - targetXZ.z);
      if (d < bestDist) {
        bestDist = d;
        bestWpIdx = i;
      }
    }
    if (bestWpIdx < 0) {
      throw new Error(`Could not match Hama17 stop #${sIdx + 1} (${spec.name}) inside rawIdx [${spec.minRaw}..${spec.maxRaw}]`);
    }
    lastStopWpIdx = bestWpIdx + 2;
    const wp = pts[bestWpIdx];
    const { lat, lon } = xzToLatLon(wp.x, wp.z);

    if (spec.isBusBay) {
      const centerS = wp.s;
      const entryStartS = centerS - 22.5;
      const pocketStartS = centerS - 7.5;
      const pocketEndS = centerS + 7.5;
      const exitEndS = centerS + 22.5;
      for (const p of pts) {
        if (p.s < entryStartS || p.s > exitEndS) continue;
        let extra = 0;
        if (p.s <= pocketStartS) {
          extra = 3.5 * ((p.s - entryStartS) / 15.0);
        } else if (p.s <= pocketEndS) {
          extra = 3.5;
        } else {
          extra = 3.5 * ((exitEndS - p.s) / 15.0);
        }
        p.busBayExtraLeft = Math.max(p.busBayExtraLeft || 0, Number(extra.toFixed(3)));
      }
      busBays.push({
        stopIndex: sIdx,
        stopId: spec.id,
        stopName: spec.name,
        centerS: Number(centerS.toFixed(2)),
        entryStartS: Number(entryStartS.toFixed(2)),
        pocketStartS: Number(pocketStartS.toFixed(2)),
        pocketEndS: Number(pocketEndS.toFixed(2)),
        exitEndS: Number(exitEndS.toFixed(2)),
        widthM: 3.5,
        totalLengthM: 45,
        taperM: 15,
        pocketM: 15,
      });
    }

    stops.push({
      id: spec.id,
      name: spec.name,
      reading: spec.reading,
      lat: Number(lat.toFixed(6)),
      lon: Number(lon.toFixed(6)),
      x: Number(wp.x.toFixed(2)),
      y: Number(wp.y.toFixed(3)),
      z: Number(wp.z.toFixed(2)),
      s: Number(wp.s.toFixed(2)),
      waypointIndex: bestWpIdx,
      heading: Number(wp.heading.toFixed(4)),
      roadWidth: Number((wp.width + (spec.isBusBay ? 3.5 : 0)).toFixed(2)),
      isBusBay: spec.isBusBay,
      matchedOsm: true,
    });
  }

  const finalFolds = computeNormalsAndFolds(pts);
  let maxGrade = 0;
  for (let i = 0; i < pts.length; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(pts.length - 1, i + 1);
    const ds = Math.max(0.5, pts[i1].s - pts[i0].s);
    const g = (pts[i1].y - pts[i0].y) / ds;
    pts[i].grade = Number(g.toFixed(4));
    if (Math.abs(g) > maxGrade) maxGrade = Math.abs(g);
  }

  const rotaryExitXZ = latLonToXZ(35.43091, 139.55533);
  const plazaZones = [
    {
      name: '東戸塚駅西口ロータリー出入口交差点',
      lat: 35.43091,
      lon: 139.55533,
      x: Number(rotaryExitXZ.x.toFixed(2)),
      y: 0,
      z: Number(rotaryExitXZ.z.toFixed(2)),
      radius: 18.0,
    },
  ];

  const intersections = [];
  for (const spec of REAL_SIGNAL_SPECS) {
    for (const pass of spec.passes) {
      const targetLat = pass.lat ?? spec.lat;
      const targetLon = pass.lon ?? spec.lon;
      const targetXZ = latLonToXZ(targetLat, targetLon);
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const w = pts[i];
        if (w.rawIdx < pass.minRaw || w.rawIdx > pass.maxRaw) continue;
        if ((w.isExpressway && !w.isRamp) || w.isBridge) continue;
        const d = Math.hypot(w.x - targetXZ.x, w.z - targetXZ.z);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx < 0) {
        throw new Error(
          `Could not match signal #${spec.groupId} (${spec.crossRoadName} - ${pass.direction}) in rawIdx [${pass.minRaw}..${pass.maxRaw}]`
        );
      }
      const w = pts[bestIdx];
      const { lat, lon } = xzToLatLon(w.x, w.z);
      const entry = {
        s: Number(w.s.toFixed(2)),
        x: Number(w.x.toFixed(2)),
        y: Number(w.y.toFixed(3)),
        z: Number(w.z.toFixed(2)),
        lat: Number(lat.toFixed(6)),
        lon: Number(lon.toFixed(6)),
        waypointIndex: bestIdx,
        name: spec.name,
        nameEn: spec.nameEn,
        crossRoadName: spec.crossRoadName,
        intersectionGroupId: spec.groupId,
        directionPass: pass.direction,
        snapDistM: Number(bestDist.toFixed(2)),
        hasSignal: true,
      };
      if (pass.overheadSign || spec.overheadSign) entry.overheadSign = pass.overheadSign || spec.overheadSign;
      if (pass.pedestrianBridge || spec.pedestrianBridge) entry.pedestrianBridge = true;
      if (pass.wideIntersection || spec.wideIntersection) entry.wideIntersection = true;
      if (spec.skipAutoCrosswalk || pass.skipAutoCrosswalk) entry.skipAutoCrosswalk = true;
      if (Number.isFinite(pass.stopLineOffsetM)) entry.stopLineOffsetM = pass.stopLineOffsetM;
      if (pass.fullStopLine) entry.fullStopLine = true;
      if (Number.isFinite(pass.signalVisualForwardOffsetM)) entry.signalVisualForwardOffsetM = pass.signalVisualForwardOffsetM;
      if (pass.signalArmSide) entry.signalArmSide = pass.signalArmSide;
      if (Number.isFinite(pass.signalVisualHeadingRad)) entry.signalVisualHeadingRad = pass.signalVisualHeadingRad;
      if (pass.phaseRole) entry.phaseRole = pass.phaseRole;
      intersections.push(entry);
    }
  }
  intersections.sort((a, b) => a.s - b.s);

  // 東戸塚駅西口ロータリー出入口T字交差点の直角3本横断歩道（①北側・②南西側・③東側：空間検索で動的決定）
  const normalizeDir = (dx, dz) => {
    const l = Math.hypot(dx, dz) || 1;
    return { tx: dx / l, tz: dz / l };
  };
  const findNearestWpToTargetDist = (minS, maxS, predFn, targetDistFromPlaza) => {
    let best = null;
    let bestScore = Infinity;
    for (const w of pts) {
      if (w.s < minS || w.s > maxS) continue;
      if (predFn && !predFn(w)) continue;
      const d = Math.hypot(w.x - rotaryExitXZ.x, w.z - rotaryExitXZ.z);
      const score = Math.abs(d - targetDistFromPlaza);
      if (score < bestScore) {
        bestScore = score;
        best = w;
      }
    }
    return best;
  };
  const totalRouteS = pts[pts.length - 1].s;
  const customCrosswalks = [];
  const wNorthOut = findNearestWpToTargetDist(95, 160, (w) => w.z < rotaryExitXZ.z - 8, 15.5);
  const wNorthIn = findNearestWpToTargetDist(totalRouteS - 100, totalRouteS - 35, (w) => w.z < rotaryExitXZ.z - 8, 15.5);
  const wEastOut = findNearestWpToTargetDist(60, 100, (w) => w.x > rotaryExitXZ.x + 5, 13.5);
  const wEastIn = findNearestWpToTargetDist(totalRouteS - 65, totalRouteS - 20, (w) => w.x > rotaryExitXZ.x + 5, 13.5);

  if (wNorthOut && wNorthIn && wEastOut && wEastIn) {
    // ① 北側（消防署方面）
    const northAxis = normalizeDir(wNorthOut.tx - wNorthIn.tx, wNorthOut.tz - wNorthIn.tz);
    customCrosswalks.push({
      name: '東戸塚駅西口T字_北側（消防署方面）',
      x: Number(((wNorthOut.x + wNorthIn.x) * 0.5).toFixed(2)),
      y: 0,
      z: Number(((wNorthOut.z + wNorthIn.z) * 0.5).toFixed(2)),
      heading: Number(Math.atan2(northAxis.tx, northAxis.tz).toFixed(5)),
      roadTx: Number(northAxis.tx.toFixed(5)),
      roadTz: Number(northAxis.tz.toFixed(5)),
      width: 10.0,
      length: 3.6,
    });

    // ② 南西側（幹線道路側）
    const swAxis = normalizeDir(-0.58, 0.815);
    customCrosswalks.push({
      name: '東戸塚駅西口T字_南西側（幹線道路側）',
      x: Number((rotaryExitXZ.x + swAxis.tx * 14.0).toFixed(2)),
      y: 0,
      z: Number((rotaryExitXZ.z + swAxis.tz * 14.0).toFixed(2)),
      heading: Number(Math.atan2(swAxis.tx, swAxis.tz).toFixed(5)),
      roadTx: Number(swAxis.tx.toFixed(5)),
      roadTz: Number(swAxis.tz.toFixed(5)),
      width: 10.0,
      length: 3.6,
    });

    // ③ 東側（ロータリー出入口側）
    const eastAxis = normalizeDir(-wEastOut.tx + wEastIn.tx, -wEastOut.tz + wEastIn.tz);
    customCrosswalks.push({
      name: '東戸塚駅西口T字_東側（ロータリー出入口）',
      x: Number(((wEastOut.x + wEastIn.x) * 0.5).toFixed(2)),
      y: 0,
      z: Number(((wEastOut.z + wEastIn.z) * 0.5).toFixed(2)),
      heading: Number(Math.atan2(eastAxis.tx, eastAxis.tz).toFixed(5)),
      roadTx: Number(eastAxis.tx.toFixed(5)),
      roadTz: Number(eastAxis.tz.toFixed(5)),
      width: 15.0,
      length: 3.6,
    });

    // 東戸塚駅西口ロータリー交差点の2基の信号機向きを各横断歩道と平行に設定
    const cwEastHeading = Math.atan2(eastAxis.tx, eastAxis.tz);
    const cwNorthHeading = Math.atan2(northAxis.tx, northAxis.tz);
    const normRad = (r) => {
      let a = r;
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return Number(a.toFixed(5));
    };
    const rotaryOutSig = intersections.find((it) => it.intersectionGroupId === 1 && it.directionPass === 'outbound');
    const rotaryInSig = intersections.find((it) => it.intersectionGroupId === 1 && it.directionPass === 'inbound');
    if (rotaryOutSig) rotaryOutSig.signalVisualHeadingRad = normRad(cwEastHeading - Math.PI);
    if (rotaryInSig) rotaryInSig.signalVisualHeadingRad = normRad(cwNorthHeading - Math.PI);
  } else {
    throw new Error('Failed to locate T-junction arms dynamically for East Totsuka customCrosswalks');
  }

  const sampleWpAtS = (targetS) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (targetS >= a.s && targetS <= b.s) {
        const span = Math.max(1e-5, b.s - a.s);
        const t = (targetS - a.s) / span;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const len = Math.max(1e-5, Math.hypot(dx, dz));
        const tx = dx / len;
        const tz = dz / len;
        return {
          x: a.x + dx * t,
          y: a.y + (b.y - a.y) * t,
          z: a.z + dz * t,
          tx,
          tz,
          heading: Math.atan2(tx, tz),
        };
      }
    }
    return pts[0];
  };

  // 国際ゴルフ橋南側交差点：往路南西側流入部の横断歩道（停止線直前、道路幅いっぱい）
  const golfOutSig = intersections.find((it) => it.intersectionGroupId === 4 && it.directionPass === 'outbound');
  const golfInSig = intersections.find((it) => it.intersectionGroupId === 4 && it.directionPass === 'inbound');
  if (!golfOutSig || !golfInSig) {
    throw new Error('Missing outbound/inbound intersection entries for groupId 4');
  }
  const golfOutStopS = golfOutSig.s - (golfOutSig.stopLineOffsetM ?? 3.5);
  const golfOutCwSp = sampleWpAtS(golfOutStopS + 3.8);
  customCrosswalks.push({
    name: '国際ゴルフ橋南側_南西側流入部（往路）',
    x: Number(golfOutCwSp.x.toFixed(2)),
    y: Number(golfOutCwSp.y.toFixed(3)),
    z: Number(golfOutCwSp.z.toFixed(2)),
    heading: Number(golfOutCwSp.heading.toFixed(5)),
    roadTx: Number(golfOutCwSp.tx.toFixed(5)),
    roadTz: Number(golfOutCwSp.tz.toFixed(5)),
    width: 9.6,
    length: 3.6,
  });

  // 国際ゴルフ橋南側交差点：復路ランプ出口停止線手前の赤いカラー舗装（減速帯）
  const golfInStopS = golfInSig.s - (golfInSig.stopLineOffsetM ?? 3.5);
  const coloredPavements = [
    {
      name: '国際ゴルフ橋南側_今井IC出口ランプ減速帯',
      startS: Number((golfInStopS - 30.0).toFixed(2)),
      endS: Number((golfInStopS - 1.5).toFixed(2)),
      color: '#b83c32',
      widthRatio: 0.88,
      stripeIntervalM: 2.6,
    },
  ];

  const { sideRoads, buildings } = buildSideRoadsAndBuildings(pts, plazaZones, rotaryExitXZ);

  const waypointsOut = pts.map((p) => {
    const obj = {
      x: Number(p.x.toFixed(2)),
      y: p.y,
      z: Number(p.z.toFixed(2)),
      s: Number(p.s.toFixed(2)),
      grade: p.grade,
      width: Number(p.width.toFixed(2)),
      lanes: p.lanes,
      leftSidewalkWidth: Number(p.leftSidewalkWidth.toFixed(2)),
      rightSidewalkWidth: Number(p.rightSidewalkWidth.toFixed(2)),
      curbHeight: p.curbHeight,
      roadName: p.roadName,
      highway: p.highway,
      isBridge: Boolean(p.isBridge),
      layer: p.isBridge ? 1 : 0,
    };
    if (p.isExpressway) obj.isExpressway = true;
    if (p.isRamp) obj.isRamp = true;
    if (p.oneWay) obj.oneWay = true;
    if (p.carriageway) obj.carriageway = p.carriageway;
    if (p.busBayExtraLeft > 0) obj.busBayExtraLeft = p.busBayExtraLeft;
    return obj;
  });

  const zigzagMetrics = measureZigzagMetrics(pts);
  const minElev = Math.min(...pts.map((p) => p.elevation));
  const maxElev = Math.max(...pts.map((p) => p.elevation));

  const output = {
    meta: {
      routeId: 'sotetsu-hama17-loop',
      routeNo: '浜17',
      direction: 'outbound',
      isLoop: true,
      routeName: '相鉄バス 浜17系統（東戸塚駅西口 ⇔ 星川ランプ・循環）',
      origin: SIM_ORIGIN,
      baseElevation,
      minElevation: Number(minElev.toFixed(2)),
      maxElevation: Number(maxElev.toFixed(2)),
      totalLength: Number(pts[pts.length - 1].s.toFixed(2)),
      stopCount: stops.length,
      waypointCount: waypointsOut.length,
      buildingCount: buildings.length,
      sideRoadCount: sideRoads.length,
      intersectionCount: intersections.length,
      customCrosswalkCount: customCrosswalks.length,
      coloredPavementCount: coloredPavements.length,
      plazaZoneCount: plazaZones.length,
      busBayCount: busBays.length,
      kmlRawCount: rawCoords.length,
      thinnedCount: thinnedPts.length,
      dpControlCount: dpControlPts.length,
      splineSpacingM: SPLINE_SPACING_M,
      zigzagSignFlips15: zigzagMetrics.signFlips15,
      zigzagSignFlips30: zigzagMetrics.signFlips30,
      maxStepDeg: zigzagMetrics.maxStepDeg,
      generatedAt: new Date().toISOString(),
      elevationFiltered: true,
      maxAllowedGrade: MAX_ROAD_GRADE,
      maxGradePct: Number((maxGrade * 100).toFixed(2)),
      ribbonFoldCount: finalFolds,
      sourceKml: 'public/data/hama17.kml',
    },
    stops,
    busBays,
    plazaZones,
    customCrosswalks,
    coloredPavements,
    waypoints: waypointsOut,
    intersections,
    sideRoads,
    buildings,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `Generated ${OUTPUT_PATH}: totalLen=${output.meta.totalLength}m, raw=${rawCoords.length}->thin=${thinnedPts.length}->dp=${dpControlPts.length}->spline=${waypointsOut.length}, zigzag(>1.5/${'>'}3deg)=${zigzagMetrics.signFlips15}/${zigzagMetrics.signFlips30}, folds=${finalFolds}, maxGrade=${output.meta.maxGradePct}%`
  );
  intersections.forEach((sig) => {
    console.log(
      `  Signal #${sig.intersectionGroupId} (${sig.directionPass}): ${sig.crossRoadName} (s=${sig.s}m, snapDist=${sig.snapDistM}m)`
    );
  });
  stops.forEach((st, idx) => {
    console.log(
      `  Stop ${String(idx + 1).padStart(2)}: ${st.name} (s=${st.s}m, y=${st.y}m, bay=${Boolean(st.isBusBay)}, lat=${st.lat}, lon=${st.lon})`
    );
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
