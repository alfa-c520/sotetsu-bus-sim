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
  { id: 'hama17_02_shinanocho_out', name: '品濃町［側道］', reading: 'しなのちょう', lat: 35.43614, lon: 139.55517, minRaw: 55, maxRaw: 70, isBusBay: false },
  { id: 'hama17_03_golfjo_out', name: '横浜ゴルフ場下［側道］', reading: 'よこはまごるふじょうした', lat: 35.44132, lon: 139.55877, minRaw: 80, maxRaw: 90, isBusBay: false },
  { id: 'hama17_04_imaicho_out', name: '今井町［横浜新道］', reading: 'いまいちょう', lat: 35.44608, lon: 139.56531, minRaw: 138, maxRaw: 147, isBusBay: true },
  { id: 'hama17_05_fujitsuka_out', name: '藤塚町', reading: 'ふじつかちょう', lat: 35.45175, lon: 139.57205, minRaw: 185, maxRaw: 192, isBusBay: true },
  { id: 'hama17_06_fujimibashi', name: '富士見橋', reading: 'ふじみばし', lat: 35.45255, lon: 139.57463, minRaw: 250, maxRaw: 270, isBusBay: false },
  { id: 'hama17_07_kurinosawa', name: '栗の沢', reading: 'くりのさわ', lat: 35.45419, lon: 139.57954, minRaw: 300, maxRaw: 318, isBusBay: false },
  { id: 'hama17_08_koenbashi', name: '公園橋', reading: 'こうえんばし', lat: 35.45521, lon: 139.58091, minRaw: 319, maxRaw: 335, isBusBay: false },
  { id: 'hama17_09_hoshikawa_ramp', name: '星川ランプ', reading: 'ほしかわらんぷ', lat: 35.45959, lon: 139.58717, minRaw: 374, maxRaw: 386, isBusBay: false },
  { id: 'hama17_10_fujitsuka_in', name: '藤塚町', reading: 'ふじつかちょう', lat: 35.44968, lon: 139.56868, minRaw: 423, maxRaw: 432, isBusBay: true },
  { id: 'hama17_11_imaicho_in', name: '今井町［横浜新道］', reading: 'いまいちょう', lat: 35.44320, lon: 139.56120, minRaw: 454, maxRaw: 460, isBusBay: true },
  { id: 'hama17_12_golfjo_in', name: '横浜ゴルフ場下［側道］', reading: 'よこはまごるふじょうした', lat: 35.44134, lon: 139.55882, minRaw: 478, maxRaw: 488, isBusBay: false },
  { id: 'hama17_13_shinanocho_in', name: '品濃町［側道］', reading: 'しなのちょう', lat: 35.43613, lon: 139.55518, minRaw: 498, maxRaw: 515, isBusBay: false },
  { id: 'hama17_14_higashitotsuka_end', name: '東戸塚駅西口', reading: 'ひがしとつかえきにしぐち', lat: 35.43081, lon: 139.55588, minRaw: 542, maxRaw: 549, isBusBay: false },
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

function resamplePolyline(rawPts, spacingM = 4.0) {
  const cum = [0];
  for (let i = 1; i < rawPts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(rawPts[i].x - rawPts[i - 1].x, rawPts[i].z - rawPts[i - 1].z));
  }
  const total = cum[cum.length - 1];
  const count = Math.max(10, Math.round(total / spacingM));
  const out = [];
  let cursor = 0;

  for (let k = 0; k <= count; k++) {
    const targetS = (k / count) * total;
    while (cursor < cum.length - 2 && cum[cursor + 1] < targetS) {
      cursor++;
    }
    const a = rawPts[cursor];
    const b = rawPts[cursor + 1];
    const segLen = Math.max(1e-6, cum[cursor + 1] - cum[cursor]);
    const t = Math.max(0, Math.min(1, (targetS - cum[cursor]) / segLen));
    const rawIdxFloat = a.rawIdx + (b.rawIdx - a.rawIdx) * t;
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

function separateDualCarriageway(pts, minCenterDistM = 11.4) {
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
    return Math.min(3.5, (minCenterDistM - minDist) * 0.55);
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
      next[i] = Math.max(shifts[i] * 0.5, 0.25 * shifts[i - 1] + 0.5 * shifts[i] + 0.25 * shifts[i + 1]);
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

  // 3) 高架橋区間(isBridge)・ロータリー平坦端(y===0)を固定したまま、隣接勾配 <= 7.8% にクランプ＆微平滑
  const pinned = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    if (p.isBridge || p.s <= 105 || p.s >= totalLen - 60) {
      pinned[i] = 1;
    }
    if (p.zone === 'exp_inbound' && p.s >= 5900 && p.s <= 6030) {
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
      // 藤塚ループ登坂中(3085..3682)は単調上昇を維持するため過度な平均化を抑える
      const inFujitsukaClimb = pts[i].s >= 3085 && pts[i].s <= 3682;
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

  const preserveRaw = new Set([0, 89, 132, 181, 188, 189, 247, 332, 344, 387, 409, 458, 459, 479, rawCoords.length - 1]);
  const deduped = [];
  for (const pt of rawCoords) {
    if (
      deduped.length === 0 ||
      preserveRaw.has(pt.rawIdx) ||
      Math.hypot(pt.x - deduped[deduped.length - 1].x, pt.z - deduped[deduped.length - 1].z) >= 1.0
    ) {
      deduped.push(pt);
    }
  }

  const pts = resamplePolyline(deduped, 4.0);
  separateDualCarriageway(pts, 11.4);

  const anchor11XZ = latLonToXZ(35.44320, 139.56120);
  const anchor5XZ = latLonToXZ(35.45175, 139.57205);
  const protectedIndices = new Set();
  for (let i = 0; i < pts.length; i++) {
    if (
      Math.hypot(pts[i].x - anchor11XZ.x, pts[i].z - anchor11XZ.z) < 12 ||
      Math.hypot(pts[i].x - anchor5XZ.x, pts[i].z - anchor5XZ.z) < 12
    ) {
      protectedIndices.add(i);
    }
  }
  smoothSharpCorners(pts, protectedIndices, 6);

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

  // 実在する6箇所の信号付き交差点のみを配置（往復通過する4箇所は往路・復路両方向エントリ、片道2箇所は単方向エントリ）
  const REAL_SIGNAL_SPECS = [
    {
      groupId: 1,
      crossRoadName: '東戸塚駅西口ロータリー出入口交差点',
      lat: 35.43091,
      lon: 139.55533,
      skipAutoCrosswalk: true,
      passes: [
        { direction: 'outbound', minRaw: 0, maxRaw: 40 },
        { direction: 'inbound', minRaw: 510, maxRaw: 560 },
      ],
    },
    {
      groupId: 2,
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
      crossRoadName: '品濃橋交差点',
      lat: 35.43625,
      lon: 139.55521,
      passes: [
        { direction: 'outbound', minRaw: 40, maxRaw: 105 },
        { direction: 'inbound', minRaw: 465, maxRaw: 525 },
      ],
    },
    {
      groupId: 4,
      crossRoadName: '国際ゴルフ橋南側交差点（今井IC側道合流部）',
      passes: [
        { direction: 'outbound', lat: 35.44360, lon: 139.56010, minRaw: 80, maxRaw: 155 },
        { direction: 'inbound', lat: 35.44188, lon: 139.55961, minRaw: 425, maxRaw: 495 },
      ],
    },
    {
      groupId: 5,
      crossRoadName: '藤塚インター交差点（川島岩間線交差部）',
      lat: 35.45343,
      lon: 139.57604,
      passes: [{ direction: 'outbound', minRaw: 220, maxRaw: 310 }],
    },
    {
      groupId: 6,
      crossRoadName: '横浜新道星川入口交差点（星川IC・星川ランプ折り返し部）',
      lat: 35.46027,
      lon: 139.58822,
      passes: [{ direction: 'outbound', minRaw: 320, maxRaw: 392 }],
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
        crossRoadName: spec.crossRoadName,
        intersectionGroupId: spec.groupId,
        directionPass: pass.direction,
        snapDistM: Number(bestDist.toFixed(2)),
        hasSignal: true,
      };
      if (spec.skipAutoCrosswalk) entry.skipAutoCrosswalk = true;
      intersections.push(entry);
    }
  }
  intersections.sort((a, b) => a.s - b.s);

  // 東戸塚駅西口ロータリー出入口T字交差点の直角3本横断歩道（①北側・②南西側・③東側）
  const normalizeDir = (dx, dz) => {
    const l = Math.hypot(dx, dz) || 1;
    return { tx: dx / l, tz: dz / l };
  };
  const customCrosswalks = [];
  if (pts.length > 40) {
    // ① 北側（消防署方面）
    const wNorthOut = pts[29];
    const wNorthIn = pts[pts.length - 16];
    const northAxis = normalizeDir(pts[32].x - pts[28].x, pts[32].z - pts[28].z);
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
    const wEastOut = pts[22];
    const wEastIn = pts[pts.length - 11];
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
  }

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
      plazaZoneCount: plazaZones.length,
      busBayCount: busBays.length,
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
    waypoints: waypointsOut,
    intersections,
    sideRoads,
    buildings,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `Generated ${OUTPUT_PATH}: totalLen=${output.meta.totalLength}m, wps=${waypointsOut.length}, stops=${stops.length}, signals=${intersections.length}, busBays=${busBays.length}, folds=${finalFolds}, maxGrade=${output.meta.maxGradePct}%`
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
