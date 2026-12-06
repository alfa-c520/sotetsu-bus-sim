import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  smoothAndClampWaypointsElevation,
  MAX_ROAD_GRADE,
} from '../src/world/RouteLoader.js';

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
      oneWay: true,
      carriageway: '',
      width: 6.8,
      lanes: 1,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0.16,
      roadName: '藤塚IC 流出ランプ',
      highway: 'motorway_link',
    };
  }
  if (rawIdx <= 387) {
    return {
      zone: 'hoshikawa_surface',
      isExpressway: false,
      isRamp: false,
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

const ELEVATION_ANCHORS_BY_RAW_IDX = [
  { rawIdx: 0, elev: 32.0 },
  { rawIdx: 45, elev: 41.0 },
  { rawIdx: 63, elev: 48.0 },
  { rawIdx: 85, elev: 53.0 },
  { rawIdx: 128, elev: 58.0 },
  { rawIdx: 150, elev: 62.0 },
  { rawIdx: 185, elev: 60.0 },
  { rawIdx: 245, elev: 45.0 },
  { rawIdx: 258, elev: 42.0 },
  { rawIdx: 321, elev: 35.0 },
  { rawIdx: 380, elev: 28.0 },
  { rawIdx: 405, elev: 29.0 },
  { rawIdx: 415, elev: 44.0 },
  { rawIdx: 427, elev: 62.0 },
  { rawIdx: 458, elev: 58.0 },
  { rawIdx: 479, elev: 53.5 },
  { rawIdx: 505, elev: 48.0 },
  { rawIdx: 549, elev: 32.0 },
];

function sampleElevationByRawIdx(rawIdx) {
  const arr = ELEVATION_ANCHORS_BY_RAW_IDX;
  if (rawIdx <= arr[0].rawIdx) return arr[0].elev;
  const last = arr[arr.length - 1];
  if (rawIdx >= last.rawIdx) return last.elev;
  for (let i = 0; i < arr.length - 1; i++) {
    const a = arr[i];
    const b = arr[i + 1];
    if (rawIdx >= a.rawIdx && rawIdx <= b.rawIdx) {
      const t = (rawIdx - a.rawIdx) / Math.max(1, b.rawIdx - a.rawIdx);
      const st = t * t * (3 - 2 * t);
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
  { id: 'hama17_05_fujitsuka_out', name: '藤塚町', reading: 'ふじつかちょう', lat: 35.44919, lon: 139.56795, minRaw: 148, maxRaw: 162, isBusBay: true },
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
      elevation: sampleElevationByRawIdx(rawIdxFloat),
      busBayExtraLeft: 0,
      ...meta,
    });
  }
  return out;
}

function smoothSharpCorners(pts, anchorIndices = new Set(), passes = 4) {
  // 角度の急なコーナー周辺だけ軽微に丸めて道路端折れ(ribbonFold)を防ぐ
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
  // 横浜新道の上り・下り本線が 11.4m 未満に接近する区間は、それぞれ左外側（中央分離帯の反対側）へ滑らかに押し広げる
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
    // 11. 今井町［横浜新道］付近 (35.4432, 139.5612) は実在指定座標を維持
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

  // シフト量を前後10ポイントで平滑化して段差や屈曲を防ぐ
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

  // 左外側方向 (-rx, -rz) へオフセット
  for (let i = 0; i < pts.length; i++) {
    if (shifts[i] > 1e-4) {
      pts[i].x -= pts[i].rx * shifts[i];
      pts[i].z -= pts[i].rz * shifts[i];
    }
  }
}

function buildSideRoadsAndBuildings(wps, baseElev) {
  const sideRoads = [];
  // 東戸塚駅西口周辺接続・国道16号/環2接続の視覚用側道（横浜新道本線とは交差・重複しない区間のみ）
  const totsukaStart = wps[0];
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

  // 一般道・側道沿いのみ建物を生成（横浜新道本線・ランプ区間には一般店舗ビルを配置しない）
  const expresswayPts = wps.filter((w) => w.isExpressway);
  const buildings = [];
  const seen = [];

  for (let i = 8; i < wps.length - 8; i += 6) {
    const wp = wps[i];
    if (wp.isExpressway || wp.busBayExtraLeft > 0) continue;

    for (const side of [-1, 1]) {
      const bW = 11.0 + ((i * 7 + (side > 0 ? 3 : 1)) % 5) * 2.2;
      const bD = 9.0 + ((i * 3 + (side > 0 ? 5 : 2)) % 4) * 1.8;
      const distOut = wp.width * 0.5 + 3.2 + bD * 0.5 + 4.0 + ((i * 11) % 4);
      const bx = wp.x + wp.rx * side * distOut;
      const bz = wp.z + wp.rz * side * distOut;

      // 横浜新道本線・ランプ付近 (35m以内) や他の全道路線分 (18m以内) は除外
      if (expresswayPts.some((ep) => Math.hypot(ep.x - bx, ep.z - bz) < 34.0)) continue;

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

  // 1.0m 未満の極短重複点を間引き（ただし KML 重要点は維持）
  const preserveRaw = new Set([0, 89, 132, 181, 247, 387, 409, 458, 459, 479, rawCoords.length - 1]);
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

  // 約 4.0m 間隔で均等リサンプリング
  const pts = resamplePolyline(deduped, 4.0);

  // 横浜新道 上り/下り分離（別車線化）
  separateDualCarriageway(pts, 11.4);

  // 角部の折れ防止平滑化（ただし11. 今井町の座標付近は保護）
  const anchor11XZ = latLonToXZ(35.44320, 139.56120);
  const protectedIndices = new Set();
  for (let i = 0; i < pts.length; i++) {
    if (Math.hypot(pts[i].x - anchor11XZ.x, pts[i].z - anchor11XZ.z) < 12) {
      protectedIndices.add(i);
    }
  }
  smoothSharpCorners(pts, protectedIndices, 6);

  // 距離 s と標高フィルタ適用
  let totalS = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i > 0) totalS += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    pts[i].s = totalS;
  }

  const baseElevation = 32.0;
  for (const p of pts) {
    p.y = p.elevation - baseElevation;
  }
  const filteredYs = smoothAndClampWaypointsElevation(pts, {
    maxGrade: MAX_ROAD_GRADE,
    windowSize: 7,
    clampOnly: false,
  });
  for (let i = 0; i < pts.length; i++) {
    pts[i].y = Number(filteredYs[i].toFixed(3));
    pts[i].elevation = Number((baseElevation + pts[i].y).toFixed(2));
  }

  // 全14停留所を順方向かつ担当rawIdxウィンドウ内で投影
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
      // 横浜新道上バスベイ：左側 +3.5m × 全長45m（流入テーパー15m + 停車帯15m + 流出テーパー15m）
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

  // 最終勾配・折れチェック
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

  // 信号機は一般道・側道のみに配置（横浜新道本線 isExpressway 上には一切配置しない）
  const rawSignalTargets = [
    { rawIdx: 42, crossRoadName: '品濃町交差点' },
    { rawIdx: 76, crossRoadName: '品濃坂下交差点' },
    { rawIdx: 278, crossRoadName: '富士見橋東交差点' },
    { rawIdx: 348, crossRoadName: '保土ケ谷公園入口交差点' },
    { rawIdx: 492, crossRoadName: '川上町側道交差点' },
    { rawIdx: 522, crossRoadName: '東戸塚駅前西口入口' },
  ];
  const intersections = rawSignalTargets
    .map((sig) => {
      let bestIdx = 0;
      let bestDiff = Infinity;
      for (let i = 0; i < pts.length; i++) {
        const diff = Math.abs(pts[i].rawIdxFloat - sig.rawIdx);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestIdx = i;
        }
      }
      const w = pts[bestIdx];
      if (w.isExpressway) return null;
      return {
        s: Number(w.s.toFixed(2)),
        x: Number(w.x.toFixed(2)),
        y: Number(w.y.toFixed(3)),
        z: Number(w.z.toFixed(2)),
        waypointIndex: bestIdx,
        crossRoadName: sig.crossRoadName,
        hasSignal: true,
      };
    })
    .filter(Boolean);

  const { sideRoads, buildings } = buildSideRoadsAndBuildings(pts, baseElevation);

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
      isBridge: false,
      layer: 0,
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
    waypoints: waypointsOut,
    intersections,
    sideRoads,
    buildings,
  };

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `Generated ${OUTPUT_PATH}: totalLen=${output.meta.totalLength}m, wps=${waypointsOut.length}, stops=${stops.length}, busBays=${busBays.length}, signals=${intersections.length}, buildings=${buildings.length}, folds=${finalFolds}, maxGrade=${output.meta.maxGradePct}%`
  );
  stops.forEach((st, idx) => {
    console.log(
      `  Stop ${String(idx + 1).padStart(2)}: ${st.name} (s=${st.s}m, bay=${Boolean(st.isBusBay)}, lat=${st.lat}, lon=${st.lon})`
    );
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
