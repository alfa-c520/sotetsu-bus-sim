import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { computeConvexHull2D, pointInConvexPolygon2D } from './RouteLoader.js';
import {
  buildIntersectionNameplateGroup,
  buildOverheadSignGantry,
  buildPedestrianBridge,
  buildWideIntersectionMarkings,
} from './IntersectionLandmarks.js';

function createAsphaltTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#2b3038';
  ctx.fillRect(0, 0, 256, 256);

  // 縦方向のわずかな走行帯コントラスト（縦断勾配・奥行き視認性向上）
  ctx.fillStyle = 'rgba(20, 24, 30, 0.24)';
  ctx.fillRect(36, 0, 52, 256);
  ctx.fillRect(168, 0, 52, 256);

  for (let i = 0; i < 5200; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 34 + Math.floor(Math.random() * 44);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(x, y, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 16);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRetainingWallTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#9aa3ae';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 136 + Math.floor(Math.random() * 34);
    ctx.fillStyle = `rgb(${v},${v + 3},${v + 6})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // 垂直方向の伸縮目地（縦目地）：斜面上でも鉛直方向にまっすぐ見え勾配対比を強調
  ctx.fillStyle = '#4b5563';
  for (const x of [0, 128]) {
    ctx.fillRect(x, 0, 5, 256);
  }
  ctx.fillStyle = '#6b7280';
  for (const y of [64, 192]) {
    ctx.fillRect(0, y, 256, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSidewalkTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#9aa1a8';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#7e868e';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      const shade = 144 + ((x * 7 + y * 13) % 16);
      ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
      ctx.fillRect(x + 1, y + 1, 30, 30);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 20);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBuildingFacadeTexture(styleId) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const palettes = [
    { wall: '#94a3b8', win: '#1e3a5f', trim: '#64748b' }, // 0: 高層オフィス
    { wall: '#cbd5e1', win: '#233b53', trim: '#94a3b8' }, // 1: 商業ビル
    { wall: '#e2e8f0', win: '#2c3e50', trim: '#cbd5e1' }, // 2: マンション
    { wall: '#f1ede4', win: '#334155', trim: '#d6d0c4' }, // 3: 住宅アイボリー
    { wall: '#e6dccb', win: '#374151', trim: '#c9bca8' }, // 4: 住宅ベージュ
    { wall: '#9ca3af', win: '#1f2937', trim: '#4b5563' }, // 5: 営業所・倉庫
  ];
  const pal = palettes[styleId % palettes.length];
  ctx.fillStyle = pal.wall;
  ctx.fillRect(0, 0, 128, 256);

  // 階ごとのスラブ線と窓パターン
  const floors = styleId <= 2 ? 8 : 4;
  const fh = 256 / floors;
  for (let f = 0; f < floors; f++) {
    const y0 = f * fh;
    ctx.fillStyle = pal.trim;
    ctx.fillRect(0, y0, 128, 3);
    for (let c = 0; c < 4; c++) {
      ctx.fillStyle = pal.win;
      ctx.fillRect(10 + c * 30, y0 + 7, 18, fh * 0.54);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildRibbonGeometry(points, offsetLeftFn, offsetRightFn, yOffset = 0, uvScaleU = 1, uvScaleV = 0.1, segmentMask = null) {
  const count = points.length;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < count; i++) {
    const wp = points[i];
    const lOff = offsetLeftFn(wp, i);
    const rOff = offsetRightFn(wp, i);
    const yOff = typeof yOffset === 'function' ? yOffset(wp, i) : yOffset;
    const y = wp.y + yOff;

    // 左法線 = (-rx, -rz) だが offset が右基準符号で与えられるとする
    const lx = wp.x + wp.rx * lOff;
    const lz = wp.z + wp.rz * lOff;
    const rx = wp.x + wp.rx * rOff;
    const rz = wp.z + wp.rz * rOff;

    positions.push(lx, y, lz, rx, y, rz);
    normals.push(0, 1, 0, 0, 1, 0);
    const v = wp.s * uvScaleV;
    uvs.push(0, v, uvScaleU, v);

    if (i < count - 1 && (!segmentMask || segmentMask[i])) {
      const base = i * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function pointToSegmentDistSq2D(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2)) : 0;
  const dx = px - (ax + vx * t);
  const dz = pz - (az + vz * t);
  return dx * dx + dz * dz;
}

/**
 * 循環・往復重複区間（距離 overlapDistM 以内で並行している道路区間）を検出し、
 * 二重道路メッシュ・歩道・電柱・街路樹の生成を抑止するマスクを算出する
 */
export function computeUniqueRoadSegmentMask(waypoints, options = {}) {
  const overlapDistM = options.overlapDistM ?? 8.0;
  const parallelDotMin = options.parallelDotMin ?? 0.72;
  const minRouteGapM = options.minRouteGapM ?? 45.0;
  const cellSize = options.cellSize ?? 24.0;
  const plazaZones = Array.isArray(options.plazaZones) ? options.plazaZones : [];

  const isPointInPlaza = (px, pz, extraMargin = 0) => {
    for (const z of plazaZones) {
      if (!z) continue;
      const r = (z.radius ?? 18.0) + extraMargin;
      if (Math.hypot(px - z.x, pz - z.z) <= r) return true;
    }
    return false;
  };

  const n = waypoints?.length || 0;
  const segCount = Math.max(0, n - 1);
  const keepSegment = new Uint8Array(segCount);
  const keepVertex = new Uint8Array(n);
  const leftSidewalkMask = new Uint8Array(segCount);
  const rightSidewalkMask = new Uint8Array(segCount);

  if (segCount === 0) {
    return {
      keepSegment,
      keepVertex,
      leftSidewalkMask,
      rightSidewalkMask,
      skippedCount: 0,
      totalSegments: 0,
      isPointOnOtherRoad: () => false,
    };
  }

  const segInfos = new Array(segCount);
  const grid = new Map();
  const allSegGrid = new Map();
  let skippedCount = 0;

  for (let i = 0; i < segCount; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    const tx = dx / len;
    const tz = dz / len;
    const mx = (a.x + b.x) * 0.5;
    const mz = (a.z + b.z) * 0.5;
    const halfW = (a.width || 10.0) * 0.5;
    const sMid = ((a.s || 0) + (b.s || 0)) * 0.5;

    const info = {
      ax: a.x,
      az: a.z,
      bx: b.x,
      bz: b.z,
      mx,
      mz,
      tx,
      tz,
      halfW,
      sMid,
      isExpressway: Boolean(a.isExpressway || b.isExpressway),
      isBridge: Boolean(a.isBridge || b.isBridge),
    };
    segInfos[i] = info;

    const gx = Math.floor(mx / cellSize);
    const gz = Math.floor(mz / cellSize);
    const gKey = `${gx},${gz}`;
    if (!allSegGrid.has(gKey)) allSegGrid.set(gKey, []);
    allSegGrid.get(gKey).push(i);

    let duplicate = false;
    const inProtectedPlaza =
      plazaZones.length > 0 &&
      (isPointInPlaza(mx, mz, 0) || isPointInPlaza(a.x, a.z, 0) || isPointInPlaza(b.x, b.z, 0));

    if (!info.isExpressway && !info.isBridge && !inProtectedPlaza) {
      for (let ox = -1; ox <= 1 && !duplicate; ox++) {
        for (let oz = -1; oz <= 1 && !duplicate; oz++) {
          const bucket = grid.get(`${gx + ox},${gz + oz}`);
          if (!bucket) continue;
          for (const prevIdx of bucket) {
            const prev = segInfos[prevIdx];
            if (prev.isExpressway || prev.isBridge) continue;
            const signedDot = tx * prev.tx + tz * prev.tz;
            const isOpposingPiston = signedDot <= -0.75;
            const reqRouteGap = isOpposingPiston ? Math.min(minRouteGapM, 26.0) : minRouteGapM;
            if (Math.abs(sMid - prev.sMid) < reqRouteGap) continue;
            const absDot = Math.abs(signedDot);
            if (absDot < parallelDotMin) continue;
            const reqDist = isOpposingPiston ? Math.max(overlapDistM, 11.5) : overlapDistM;
            const dSq = pointToSegmentDistSq2D(mx, mz, prev.ax, prev.az, prev.bx, prev.bz);
            if (dSq <= reqDist * reqDist) {
              duplicate = true;
              break;
            }
          }
        }
      }
    }

    if (duplicate) {
      keepSegment[i] = 0;
      skippedCount++;
    } else {
      keepSegment[i] = 1;
      keepVertex[i] = 1;
      keepVertex[i + 1] = 1;
      if (!grid.has(gKey)) grid.set(gKey, []);
      grid.get(gKey).push(i);
    }
  }

  // 合流・分岐部の接続半径 junctionKeepRadiusM (既定 15m) 以内の遷移区間を重複スキップから保護し、
  // 病院出庫合流カーブ等で交差点接続ポリゴンが途切れないようにする
  const junctionKeepRadiusM = options.junctionKeepRadiusM ?? 15.0;
  const junctionPoints = [];
  for (let i = 0; i < segCount - 1; i++) {
    if (keepSegment[i] !== keepSegment[i + 1]) {
      const jp = waypoints[i + 1];
      junctionPoints.push({ x: jp.x, z: jp.z, s: jp.s || 0, segIdx: i + 1 });
    }
  }
  if (junctionPoints.length > 0 && junctionKeepRadiusM > 0) {
    const rSq = junctionKeepRadiusM * junctionKeepRadiusM;
    for (let i = 0; i < segCount; i++) {
      if (keepSegment[i]) continue;
      const info = segInfos[i];
      // 本線と完全同軸で長い往復中央部ではなく、遷移点から半径15m以内の接続カーブ端のみ復活
      const nearJunction = junctionPoints.some((jp) => {
        if (Math.abs(info.sMid - jp.s) > junctionKeepRadiusM + 8.0) return false;
        const dx = info.mx - jp.x;
        const dz = info.mz - jp.z;
        return dx * dx + dz * dz <= rSq;
      });
      if (nearJunction) {
        keepSegment[i] = 1;
        keepVertex[i] = 1;
        keepVertex[i + 1] = 1;
        skippedCount = Math.max(0, skippedCount - 1);
      }
    }
  }

  const isPointOnOtherRoad = (px, pz, refS, extraMargin = 0.8) => {
    const gx = Math.floor(px / cellSize);
    const gz = Math.floor(pz / cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = allSegGrid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const segIdx of bucket) {
          if (!keepSegment[segIdx]) continue;
          const prev = segInfos[segIdx];
          if (Math.abs(refS - prev.sMid) < 18.0) continue;
          const limit = prev.halfW + extraMargin;
          if (pointToSegmentDistSq2D(px, pz, prev.ax, prev.az, prev.bx, prev.bz) < limit * limit) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const isPointOnAnyRoad = (px, pz, extraMargin = 0.65) => {
    if (isPointInPlaza(px, pz, extraMargin)) return true;
    const gx = Math.floor(px / cellSize);
    const gz = Math.floor(pz / cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = allSegGrid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const segIdx of bucket) {
          const prev = segInfos[segIdx];
          const limit = prev.halfW + extraMargin;
          if (pointToSegmentDistSq2D(px, pz, prev.ax, prev.az, prev.bx, prev.bz) < limit * limit) {
            return true;
          }
        }
      }
    }
    return false;
  };

  const centerLineMask = new Uint8Array(segCount);
  const junctionPads = [];
  for (const jp of junctionPoints) {
    if (junctionPads.some((p) => Math.hypot(jp.x - p.centerX, jp.z - p.centerZ) < 14.0)) {
      continue;
    }
    const jpRefIdx = Math.max(0, Math.min(segCount - 1, keepSegment[jp.segIdx] ? jp.segIdx : jp.segIdx - 1));
    const jpRef = segInfos[jpRefIdx];
    let bestOther = null;
    let bestOtherDist = 16.0;
    for (let j = 0; j < segCount; j++) {
      if (!keepSegment[j]) continue;
      const other = segInfos[j];
      if (Math.abs(other.sMid - jp.s) < 18.0) continue;
      const d = Math.hypot(other.mx - jp.x, other.mz - jp.z);
      if (d < bestOtherDist) {
        bestOtherDist = d;
        bestOther = other;
      }
    }
    if (!bestOther || Math.abs(jpRef.tx * bestOther.tx + jpRef.tz * bestOther.tz) >= 0.88) {
      continue;
    }

    const jcx = (jp.x + bestOther.mx) * 0.5;
    const jcz = (jp.z + bestOther.mz) * 0.5;
    const rawPts = [];
    let ySum = 0;
    let yCount = 0;
    for (let j = 0; j < segCount; j++) {
      if (!keepSegment[j]) continue;
      const info = segInfos[j];
      if (Math.hypot(info.mx - jcx, info.mz - jcz) > 12.5) continue;
      const a = waypoints[j];
      const b = waypoints[j + 1];
      for (const wp of [a, b]) {
        const hw = (wp.width || 10.0) * 0.5;
        const wy = wp.y ?? 0;
        rawPts.push({ x: wp.x - wp.rx * hw, z: wp.z - wp.rz * hw, y: wy });
        rawPts.push({ x: wp.x + wp.rx * hw, z: wp.z + wp.rz * hw, y: wy });
        ySum += wy;
        yCount++;
      }
    }
    const hull = computeConvexHull2D(rawPts);
    if (hull.length >= 3) {
      let maxR = 0;
      for (const hp of hull) {
        const d = Math.hypot(hp.x - jcx, hp.z - jcz);
        if (d > maxR) maxR = d;
      }
      junctionPads.push({
        hull,
        centerX: jcx,
        centerZ: jcz,
        avgY: yCount > 0 ? ySum / yCount : 0,
        radius: maxR,
      });
    }
  }

  for (const pz of plazaZones) {
    if (!pz) continue;
    const r = pz.radius ?? 18.0;
    const yVal = pz.y ?? 0;
    const ringPts = [];
    for (let k = 0; k < 24; k++) {
      const ang = (k / 24) * Math.PI * 2;
      ringPts.push({
        x: pz.x + r * Math.cos(ang),
        z: pz.z + r * Math.sin(ang),
        y: yVal,
      });
    }
    const hull = computeConvexHull2D(ringPts);
    if (hull.length >= 3) {
      junctionPads.push({
        hull,
        centerX: pz.x,
        centerZ: pz.z,
        avgY: yVal,
        radius: r,
        isPlazaZone: true,
        name: pz.name || '広場',
      });
    }
  }

  const isEdgePointInAnyPad = (px, pz) =>
    junctionPads.some((pad) => pointInConvexPolygon2D(px, pz, pad.hull, 0.35));

  for (let i = 0; i < segCount; i++) {
    if (!keepSegment[i]) continue;
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (a.isExpressway || b.isExpressway) {
      leftSidewalkMask[i] = 0;
      rightSidewalkMask[i] = 0;
      centerLineMask[i] = 0;
      continue;
    }
    if (a.isBridge || b.isBridge) {
      leftSidewalkMask[i] = 0;
      rightSidewalkMask[i] = 0;
      centerLineMask[i] = 1;
      continue;
    }
    let leftBlocked = false;
    let rightBlocked = false;
    let centerBlocked = false;

    for (const t of [0.0, 0.5, 1.0]) {
      const px = a.x + (b.x - a.x) * t;
      const pz = a.z + (b.z - a.z) * t;
      const rLen = Math.hypot(a.rx + (b.rx - a.rx) * t, a.rz + (b.rz - a.rz) * t) || 1;
      const rx = (a.rx + (b.rx - a.rx) * t) / rLen;
      const rz = (a.rz + (b.rz - a.rz) * t) / rLen;
      const halfW = ((a.width || 10.0) + ((b.width || 10.0) - (a.width || 10.0)) * t) * 0.5;
      const sAt = (a.s || 0) + ((b.s || 0) - (a.s || 0)) * t;

      // 歩道中心(halfW+1.3m)・縁石際(halfW+0.25m)・合流部舗装凸包内部の3段階で交差口の縁石/歩道/白線を自動開口
      const lxMid = px - rx * (halfW + 1.3);
      const lzMid = pz - rz * (halfW + 1.3);
      const lxCurb = px - rx * (halfW + 0.25);
      const lzCurb = pz - rz * (halfW + 0.25);
      const lxEdge = px - rx * halfW;
      const lzEdge = pz - rz * halfW;

      const rxMid = px + rx * (halfW + 1.3);
      const rzMid = pz + rz * (halfW + 1.3);
      const rxCurb = px + rx * (halfW + 0.25);
      const rzCurb = pz + rz * (halfW + 0.25);
      const rxEdge = px + rx * halfW;
      const rzEdge = pz + rz * halfW;

      if (
        isPointOnOtherRoad(lxMid, lzMid, sAt, 0.9) ||
        isPointOnOtherRoad(lxCurb, lzCurb, sAt, 0.45) ||
        isEdgePointInAnyPad(lxEdge, lzEdge) ||
        isPointInPlaza(lxEdge, lzEdge, 0.5)
      ) {
        leftBlocked = true;
      }
      if (
        isPointOnOtherRoad(rxMid, rzMid, sAt, 0.9) ||
        isPointOnOtherRoad(rxCurb, rzCurb, sAt, 0.45) ||
        isEdgePointInAnyPad(rxEdge, rzEdge) ||
        isPointInPlaza(rxEdge, rzEdge, 0.5)
      ) {
        rightBlocked = true;
      }
      if (
        isPointOnOtherRoad(px, pz, sAt, 0.8) ||
        (t === 0.5 && isEdgePointInAnyPad(px, pz)) ||
        isPointInPlaza(px, pz, 0.5)
      ) {
        centerBlocked = true;
      }
    }

    leftSidewalkMask[i] = leftBlocked ? 0 : 1;
    rightSidewalkMask[i] = rightBlocked ? 0 : 1;
    centerLineMask[i] = centerBlocked ? 0 : 1;
  }

  return {
    keepSegment,
    keepVertex,
    leftSidewalkMask,
    rightSidewalkMask,
    centerLineMask,
    junctionPoints,
    junctionPads,
    skippedCount,
    totalSegments: segCount,
    isPointOnOtherRoad,
    isPointOnAnyRoad,
  };
}

/**
 * 本線ウェイポイントから水平距離 maxDistM (既定 12m) 以内に並行・近接する側道・重複Wayを
 * 線分単位で自動的に間引き、片倉町入口〜峰沢団地前などの二重路面・歩道めり込みを防止する
 */
export function filterOverlappingSideRoads(sideRoads, waypoints, options = {}) {
  if (!Array.isArray(sideRoads) || sideRoads.length === 0) return [];
  if (!Array.isArray(waypoints) || waypoints.length < 2) return sideRoads;

  const maxDistM = options.maxDistM ?? 12.0;
  const parallelDotMin = options.parallelDotMin ?? 0.50;
  const wideParallelDistM = options.wideParallelDistM ?? 14.5;
  const wideParallelDotMin = options.wideParallelDotMin ?? 0.72;
  const cellSize = 40.0;

  const mainSegs = [];
  const grid = new Map();
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.hypot(dx, dz) || 1;
    const seg = {
      ax: a.x,
      az: a.z,
      bx: b.x,
      bz: b.z,
      tx: dx / len,
      tz: dz / len,
    };
    const idx = mainSegs.length;
    mainSegs.push(seg);
    const gx0 = Math.floor((Math.min(a.x, b.x) - 20) / cellSize);
    const gx1 = Math.floor((Math.max(a.x, b.x) + 20) / cellSize);
    const gz0 = Math.floor((Math.min(a.z, b.z) - 20) / cellSize);
    const gz1 = Math.floor((Math.max(a.z, b.z) + 20) / cellSize);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const k = `${gx},${gz}`;
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(idx);
      }
    }
  }

  const distPointToMain = (px, pz, stx, stz) => {
    const gx = Math.floor(px / cellSize);
    const gz = Math.floor(pz / cellSize);
    let minD = Infinity;
    let maxDotWithin12 = 0;
    let maxDotWithinWide = 0;
    const checked = new Set();
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = grid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const sIdx of bucket) {
          if (checked.has(sIdx)) continue;
          checked.add(sIdx);
          const s = mainSegs[sIdx];
          const d = Math.sqrt(pointToSegmentDistSq2D(px, pz, s.ax, s.az, s.bx, s.bz));
          if (d < minD) minD = d;
          if (stx !== null) {
            const absDot = Math.abs(stx * s.tx + stz * s.tz);
            if (d <= maxDistM && absDot > maxDotWithin12) maxDotWithin12 = absDot;
            if (d <= wideParallelDistM && absDot > maxDotWithinWide) maxDotWithinWide = absDot;
          }
        }
      }
    }
    return { minD, maxDotWithin12, maxDotWithinWide };
  };

  const out = [];
  for (const sr of sideRoads) {
    const pts = sr?.points;
    if (!pts || pts.length < 2) continue;
    if (sr.preserve === true) {
      out.push(sr);
      continue;
    }

    let currentRun = [];
    const flushRun = () => {
      if (currentRun.length >= 2) {
        let totalLen = 0;
        for (let k = 1; k < currentRun.length; k++) {
          totalLen += Math.hypot(currentRun[k].x - currentRun[k - 1].x, currentRun[k].z - currentRun[k - 1].z);
        }
        const dStart = distPointToMain(currentRun[0].x, currentRun[0].z, null, null).minD;
        const dEnd = distPointToMain(currentRun[currentRun.length - 1].x, currentRun[currentRun.length - 1].z, null, null).minD;
        // 本線内に完全に埋没した極短端切れを除外
        if (!(totalLen < 6.0 && Math.max(dStart, dEnd) <= maxDistM)) {
          out.push({ ...sr, points: currentRun });
        }
      }
      currentRun = [];
    };

    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k];
      const b = pts[k + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const len = Math.hypot(dx, dz) || 1;
      const stx = dx / len;
      const stz = dz / len;
      const mx = (a.x + b.x) * 0.5;
      const mz = (a.z + b.z) * 0.5;

      const infoMid = distPointToMain(mx, mz, stx, stz);
      const infoA = distPointToMain(a.x, a.z, stx, stz);
      const infoB = distPointToMain(b.x, b.z, stx, stz);

      const isOverlappingParallel =
        infoMid.maxDotWithin12 >= parallelDotMin ||
        infoMid.maxDotWithinWide >= wideParallelDotMin ||
        ((infoA.maxDotWithin12 >= parallelDotMin || infoA.maxDotWithinWide >= wideParallelDotMin) && infoMid.minD <= wideParallelDistM) ||
        ((infoB.maxDotWithin12 >= parallelDotMin || infoB.maxDotWithinWide >= wideParallelDotMin) && infoMid.minD <= wideParallelDistM);
      const isFullyInsideCorridor =
        infoA.minD <= maxDistM && infoB.minD <= maxDistM && infoMid.minD <= maxDistM;

      if (isOverlappingParallel || isFullyInsideCorridor) {
        flushRun();
      } else {
        if (currentRun.length === 0) currentRun.push(a);
        currentRun.push(b);
      }
    }
    flushRun();
  }

  return out;
}

function pointToSegDistAndY(px, pz, seg) {
  const vx = seg.bx - seg.ax;
  const vz = seg.bz - seg.az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - seg.ax) * vx + (pz - seg.az) * vz) / len2)) : 0;
  const cx = seg.ax + vx * t;
  const cz = seg.az + vz * t;
  const dist = Math.hypot(px - cx, pz - cz);
  const roadY = seg.ay + (seg.by - seg.ay) * t;
  return { dist, roadY };
}

export function buildClampedTerrainData(polylines, sideRoads = [], cellPitch = 6.0, corridorRadius = 105) {
  const segments = [];
  for (const pts of polylines) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (a.isBridge && b.isBridge) continue;
      segments.push({
        ax: a.x,
        az: a.z,
        ay: a.y ?? 0,
        bx: b.x,
        bz: b.z,
        by: b.y ?? 0,
        halfW: (a.width || 10) * 0.5,
      });
    }
  }
  for (const sr of sideRoads) {
    const pts = sr.points || [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      segments.push({
        ax: a.x,
        az: a.z,
        ay: a.y ?? 0,
        bx: b.x,
        bz: b.z,
        by: b.y ?? 0,
        halfW: (sr.width || 7.5) * 0.5,
      });
    }
  }

  if (segments.length === 0) return { positions: [], normals: [], uvs: [], indices: [], segments };

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of segments) {
    minX = Math.min(minX, s.ax, s.bx);
    maxX = Math.max(maxX, s.ax, s.bx);
    minZ = Math.min(minZ, s.az, s.bz);
    maxZ = Math.max(maxZ, s.az, s.bz);
  }
  minX = Math.floor((minX - corridorRadius) / cellPitch) * cellPitch;
  minZ = Math.floor((minZ - corridorRadius) / cellPitch) * cellPitch;
  maxX = Math.ceil((maxX + corridorRadius) / cellPitch) * cellPitch;
  maxZ = Math.ceil((maxZ + corridorRadius) / cellPitch) * cellPitch;

  const cols = Math.ceil((maxX - minX) / cellPitch) + 1;
  const rows = Math.ceil((maxZ - minZ) / cellPitch) + 1;

  // 40m空間グリッドへ線分登録
  const bucketSize = 40;
  const grid = new Map();
  segments.forEach((s, idx) => {
    const gx0 = Math.floor((Math.min(s.ax, s.bx) - corridorRadius) / bucketSize);
    const gx1 = Math.floor((Math.max(s.ax, s.bx) + corridorRadius) / bucketSize);
    const gz0 = Math.floor((Math.min(s.az, s.bz) - corridorRadius) / bucketSize);
    const gz1 = Math.floor((Math.max(s.az, s.bz) + corridorRadius) / bucketSize);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const key = `${gx},${gz}`;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(idx);
      }
    }
  });

  const vertIndexMap = new Int32Array(cols * rows).fill(-1);
  const positions = [];
  const uvs = [];
  const indices = [];

  const evalVertex = (ix, iz) => {
    const flatIdx = iz * cols + ix;
    const existing = vertIndexMap[flatIdx];
    if (existing >= 0) return existing;

    const px = minX + ix * cellPitch;
    const pz = minZ + iz * cellPitch;
    const bx = Math.floor(px / bucketSize);
    const bz = Math.floor(pz / bucketSize);
    const bucket = grid.get(`${bx},${bz}`);
    if (!bucket || bucket.length === 0) return -1;

    let minDist = Infinity;
    let wSum = 0;
    let wY = 0;
    let clampY = Infinity;

    for (const sIdx of bucket) {
      const seg = segments[sIdx];
      const { dist, roadY } = pointToSegDistAndY(px, pz, seg);
      if (dist < minDist) minDist = dist;
      if (dist <= corridorRadius + 10) {
        const w = 1 / (dist * dist + 6);
        wSum += w;
        wY += w * (roadY - 0.35);
      }
      // 道路幅員/2 + 歩道2.6m + 2.0m 以内は必ず roadY - 0.35 以下へ強制クランプ
      const strictLimit = seg.halfW + 2.6 + 2.0;
      if (dist <= strictLimit) {
        clampY = Math.min(clampY, roadY - 0.35);
      } else if (dist <= strictLimit + cellPitch * 1.25) {
        // セル対角線が歩道・道路へ斜めに刺さらないよう周辺1セルも緩やかに上限制限
        clampY = Math.min(clampY, roadY - 0.35 + (dist - strictLimit) * 0.04);
      }
    }

    if (minDist > corridorRadius || wSum <= 0) return -1;

    let y = wY / wSum;
    if (clampY < Infinity) {
      y = Math.min(y, clampY);
    }

    const vIdx = positions.length / 3;
    positions.push(px, y, pz);
    uvs.push(px * 0.02, pz * 0.02);
    vertIndexMap[flatIdx] = vIdx;
    return vIdx;
  };

  for (let iz = 0; iz < rows - 1; iz++) {
    for (let ix = 0; ix < cols - 1; ix++) {
      const cx = minX + (ix + 0.5) * cellPitch;
      const cz = minZ + (iz + 0.5) * cellPitch;
      const bucket = grid.get(`${Math.floor(cx / bucketSize)},${Math.floor(cz / bucketSize)}`);
      if (!bucket || bucket.length === 0) continue;

      let nearCell = false;
      for (const sIdx of bucket) {
        if (pointToSegDistAndY(cx, cz, segments[sIdx]).dist <= corridorRadius - cellPitch) {
          nearCell = true;
          break;
        }
      }
      if (!nearCell) continue;

      const v00 = evalVertex(ix, iz);
      const v10 = evalVertex(ix + 1, iz);
      const v01 = evalVertex(ix, iz + 1);
      const v11 = evalVertex(ix + 1, iz + 1);
      if (v00 >= 0 && v10 >= 0 && v01 >= 0 && v11 >= 0) {
        // 上向き (+Y) ワインディング (XZ平面で反時計回り: (0,0)->(0,1)->(1,0))
        indices.push(v00, v01, v10, v10, v01, v11);
      }
    }
  }

  return { positions, uvs, indices, segments };
}

export const TERRAIN_MARGIN_M = 500;

/**
 * 全路線ウェイポイントのバウンディングボックス＋周囲 marginM (既定 500m) の余白を
 * 隙間なく覆う広域ベース地形データを生成する（遠方・末端区間のマップ消失防止用）
 */
export function buildWideTerrainData(polylines, sideRoads = [], cellPitch = 40.0, marginM = TERRAIN_MARGIN_M) {
  const segments = [];
  for (const pts of polylines) {
    if (!pts || pts.length < 2) continue;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      if (a.isBridge && b.isBridge) continue;
      segments.push({
        ax: a.x,
        az: a.z,
        ay: a.y ?? 0,
        bx: b.x,
        bz: b.z,
        by: b.y ?? 0,
        halfW: (a.width || 10) * 0.5,
      });
    }
  }
  for (const sr of sideRoads) {
    const pts = sr.points || [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      segments.push({
        ax: a.x,
        az: a.z,
        ay: a.y ?? 0,
        bx: b.x,
        bz: b.z,
        by: b.y ?? 0,
        halfW: (sr.width || 7.5) * 0.5,
      });
    }
  }

  if (segments.length === 0) {
    return { positions: [], uvs: [], indices: [], bounds: null };
  }

  let rawMinX = Infinity;
  let rawMaxX = -Infinity;
  let rawMinZ = Infinity;
  let rawMaxZ = -Infinity;
  for (const s of segments) {
    rawMinX = Math.min(rawMinX, s.ax, s.bx);
    rawMaxX = Math.max(rawMaxX, s.ax, s.bx);
    rawMinZ = Math.min(rawMinZ, s.az, s.bz);
    rawMaxZ = Math.max(rawMaxZ, s.az, s.bz);
  }

  const minX = Math.floor((rawMinX - marginM) / cellPitch) * cellPitch;
  const minZ = Math.floor((rawMinZ - marginM) / cellPitch) * cellPitch;
  const maxX = Math.ceil((rawMaxX + marginM) / cellPitch) * cellPitch;
  const maxZ = Math.ceil((rawMaxZ + marginM) / cellPitch) * cellPitch;

  const cols = Math.ceil((maxX - minX) / cellPitch) + 1;
  const rows = Math.ceil((maxZ - minZ) / cellPitch) + 1;

  // 粗グリッド上の高さを最寄り道路群の逆距離加重で高速算出（道路・歩道下へは必ずクランプ）
  const sampleStride = Math.max(1, Math.floor(segments.length / 450));
  const coarseSegs = [];
  for (let i = 0; i < segments.length; i += sampleStride) {
    coarseSegs.push(segments[i]);
  }
  const bucketSize = 80;
  const nearGrid = new Map();
  const nearPad = cellPitch + 40;
  segments.forEach((s, idx) => {
    const gx0 = Math.floor((Math.min(s.ax, s.bx) - nearPad) / bucketSize);
    const gx1 = Math.floor((Math.max(s.ax, s.bx) + nearPad) / bucketSize);
    const gz0 = Math.floor((Math.min(s.az, s.bz) - nearPad) / bucketSize);
    const gz1 = Math.floor((Math.max(s.az, s.bz) + nearPad) / bucketSize);
    for (let gx = gx0; gx <= gx1; gx++) {
      for (let gz = gz0; gz <= gz1; gz++) {
        const key = `${gx},${gz}`;
        if (!nearGrid.has(key)) nearGrid.set(key, []);
        nearGrid.get(key).push(idx);
      }
    }
  });

  const positions = new Array(cols * rows * 3);
  const uvs = new Array(cols * rows * 2);

  for (let iz = 0; iz < rows; iz++) {
    const pz = minZ + iz * cellPitch;
    const bz = Math.floor(pz / bucketSize);
    for (let ix = 0; ix < cols; ix++) {
      const px = minX + ix * cellPitch;
      const bx = Math.floor(px / bucketSize);

      let wSum = 0;
      let wY = 0;
      let clampY = Infinity;

      const localBucket = nearGrid.get(`${bx},${bz}`);
      if (localBucket) {
        for (const sIdx of localBucket) {
          const seg = segments[sIdx];
          const { dist, roadY } = pointToSegDistAndY(px, pz, seg);
          const w = 1 / (dist * dist + 220);
          wSum += w;
          wY += w * (roadY - 0.85);
          if (dist <= seg.halfW + cellPitch * 1.4 + 4.0) {
            clampY = Math.min(clampY, roadY - 0.85);
          }
        }
      }

      if (wSum <= 0) {
        for (let si = 0; si < coarseSegs.length; si++) {
          const seg = coarseSegs[si];
          const mx = (seg.ax + seg.bx) * 0.5;
          const mz = (seg.az + seg.bz) * 0.5;
          const d2 = (px - mx) * (px - mx) + (pz - mz) * (pz - mz);
          const w = 1 / (d2 + 1200);
          wSum += w;
          wY += w * (((seg.ay + seg.by) * 0.5) - 1.2);
        }
      }

      let y = wSum > 0 ? wY / wSum : -1.2;
      if (clampY < Infinity) y = Math.min(y, clampY);

      const vIdx = iz * cols + ix;
      positions[vIdx * 3] = px;
      positions[vIdx * 3 + 1] = y;
      positions[vIdx * 3 + 2] = pz;
      uvs[vIdx * 2] = px * 0.01;
      uvs[vIdx * 2 + 1] = pz * 0.01;
    }
  }

  const indices = [];
  for (let iz = 0; iz < rows - 1; iz++) {
    for (let ix = 0; ix < cols - 1; ix++) {
      const v00 = iz * cols + ix;
      const v10 = v00 + 1;
      const v01 = (iz + 1) * cols + ix;
      const v11 = v01 + 1;
      indices.push(v00, v01, v10, v10, v01, v11);
    }
  }

  return {
    positions,
    uvs,
    indices,
    bounds: { minX, maxX, minZ, maxZ },
  };
}

export const SIGNAL_CYCLE = { green: 20.0, yellow: 3.0, red: 18.0, total: 41.0 };
export const EXCLUSIVE_SIGNAL_CYCLE = { green: 17.0, yellow: 3.0, allRed: 0.5, total: 41.0 };
export const STOP_LINE_OFFSET_M = 3.5;
export const SIGNAL_SYNC_RADIUS_M = 25.0;

export function evaluateSignalCycle(elapsedSec, phaseOffset = 0, cycle = SIGNAL_CYCLE) {
  const shifted = elapsedSec + phaseOffset;
  const cycleIndex = Math.floor(shifted / cycle.total);
  const t = ((shifted % cycle.total) + cycle.total) % cycle.total;
  const state = t < cycle.green ? 'green' : t < cycle.green + cycle.yellow ? 'yellow' : 'red';
  return { state, cycleIndex, t };
}

export function evaluateExclusiveSignalPhase(elapsedSec, phaseOffset = 0, phaseRole = 'main', cycle = EXCLUSIVE_SIGNAL_CYCLE) {
  const shifted = elapsedSec + phaseOffset;
  const cycleIndex = Math.floor(shifted / cycle.total);
  const t = ((shifted % cycle.total) + cycle.total) % cycle.total;
  const half = cycle.green + cycle.yellow + cycle.allRed;
  const localT = phaseRole === 'cross' ? t - half : t;
  let state = 'red';
  if (localT >= 0 && localT < cycle.green) state = 'green';
  else if (localT >= cycle.green && localT < cycle.green + cycle.yellow) state = 'yellow';
  return { state, cycleIndex, t };
}

export function buildStopLineGeometry(routeLoader, stopLineS, lineThickness = 0.45, fullWidth = false) {
  const spBack = routeLoader.sampleRoadAtS(stopLineS - lineThickness * 0.5);
  const spFront = routeLoader.sampleRoadAtS(stopLineS + lineThickness * 0.5);

  const offsetLBack = spBack.roadHalfWidth - 0.30;
  const offsetRBack = fullWidth ? -(spBack.roadHalfWidth - 0.30) : 0.14;
  const offsetLFront = spFront.roadHalfWidth - 0.30;
  const offsetRFront = fullWidth ? -(spFront.roadHalfWidth - 0.30) : 0.14;

  const yBack = spBack.y + 0.024;
  const yFront = spFront.y + 0.024;

  const positions = new Float32Array([
    spBack.x + spBack.lx * offsetLBack, yBack, spBack.z + spBack.lz * offsetLBack,
    spBack.x + spBack.lx * offsetRBack, yBack, spBack.z + spBack.lz * offsetRBack,
    spFront.x + spFront.lx * offsetLFront, yFront, spFront.z + spFront.lz * offsetLFront,
    spFront.x + spFront.lx * offsetRFront, yFront, spFront.z + spFront.lz * offsetRFront,
  ]);
  const uvs = new Float32Array([
    0, 0,
    1, 0,
    0, 1,
    1, 1,
  ]);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex([0, 1, 2, 1, 3, 2]);
  geo.computeVertexNormals();
  return geo;
}

export function buildTrafficSignalDefinitions(routeLoader) {
  const ints = routeLoader.raw.intersections || [];
  const defs = [];
  const controllers = [];
  let signalIdx = 0;

  for (let idx = 0; idx < ints.length; idx++) {
    const item = ints[idx];
    if (!item.hasSignal) continue;

    const hintIdx = Number.isInteger(item.waypointIndex) ? item.waypointIndex : -1;
    const proj = routeLoader.projectClosestPointOnCurve(item.x, item.z, hintIdx, 40);
    const signalS = proj.s;
    const stopOffset = Number.isFinite(item.stopLineOffsetM) ? item.stopLineOffsetM : STOP_LINE_OFFSET_M;
    const stopLineS = Math.max(0.5, signalS - stopOffset);
    const stopSp = routeLoader.sampleRoadAtS(stopLineS);

    let ctrl = null;
    for (const c of controllers) {
      if (Math.hypot(proj.x - c.anchorX, proj.z - c.anchorZ) <= SIGNAL_SYNC_RADIUS_M) {
        ctrl = c;
        break;
      }
    }

    let phaseRole = item.phaseRole === 'main' || item.phaseRole === 'cross' ? item.phaseRole : 'main';
    let phaseOffset;
    if (ctrl) {
      if (item.phaseRole !== 'main' && item.phaseRole !== 'cross') {
        const absDot = Math.abs(proj.tx * ctrl.mainTx + proj.tz * ctrl.mainTz);
        phaseRole = absDot >= 0.45 ? 'main' : 'cross';
      }
      ctrl.roles.add(phaseRole);
      phaseOffset =
        phaseRole === 'main'
          ? ctrl.phaseOffset
          : (ctrl.phaseOffset + SIGNAL_CYCLE.green + SIGNAL_CYCLE.yellow) % SIGNAL_CYCLE.total;
    } else {
      const ctrlIdx = controllers.length;
      const baseOffset = (ctrlIdx * 13.0) % SIGNAL_CYCLE.total;
      ctrl = {
        id: `controller_${ctrlIdx}`,
        index: ctrlIdx,
        anchorX: proj.x,
        anchorZ: proj.z,
        mainTx: proj.tx,
        mainTz: proj.tz,
        phaseOffset: baseOffset,
        roles: new Set([phaseRole]),
      };
      controllers.push(ctrl);
      phaseOffset = baseOffset;
    }

    defs.push({
      id: `signal_${signalIdx}`,
      controllerId: ctrl.id,
      controllerPhaseOffset: ctrl.phaseOffset,
      phaseRole,
      isExclusiveTwoPhase: false,
      fullStopLine: Boolean(item.fullStopLine),
      signalVisualForwardOffsetM: Number(item.signalVisualForwardOffsetM || 0),
      signalVisualHeadingRad: Number.isFinite(item.signalVisualHeadingRad) ? Number(item.signalVisualHeadingRad) : null,
      signalArmSide: item.signalArmSide === 'right' ? 'right' : 'left',
      index: signalIdx,
      intersectionIndex: idx,
      intersectionGroupId: item.intersectionGroupId ?? null,
      crossRoadName: item.crossRoadName || '交差点',
      landmarkName: item.name || '',
      landmarkNameEn: item.nameEn || '',
      overheadSign: item.overheadSign || '',
      pedestrianBridge: Boolean(item.pedestrianBridge),
      wideIntersection: Boolean(item.wideIntersection),
      signalS,
      stopLineS,
      signalSample: proj,
      stopLinePos: { x: stopSp.x, y: stopSp.y, z: stopSp.z },
      tx: stopSp.tx,
      tz: stopSp.tz,
      lx: stopSp.lx,
      lz: stopSp.lz,
      roadHalfWidth: stopSp.roadHalfWidth,
      phaseOffset,
      cycleDuration: SIGNAL_CYCLE.total,
      state: 'green',
      cycleIndex: 0,
      triggeredCycleIndex: -1,
    });
    signalIdx++;
  }

  const twoPhaseCtrlIds = new Set(
    controllers.filter((c) => c.roles.has('main') && c.roles.has('cross')).map((c) => c.id)
  );
  for (const def of defs) {
    if (twoPhaseCtrlIds.has(def.controllerId)) {
      def.isExclusiveTwoPhase = true;
    }
  }

  return defs;
}

export function isStreetLightOverlappingSignal(wpS, side, trafficLights, minGapM = 12.0) {
  return side === -1 && trafficLights.some((tl) => Math.abs(wpS - tl.signalS) < minGapM);
}

function createSignalGlowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.55)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const SUN_SHADOW_CONFIG = {
  mapSize: 2048,
  frustumHalfSize: 60,
  bias: -0.0005,
  normalBias: 0.04,
  near: 20,
  far: 500,
  offset: { x: 145, y: 135, z: 110 },
};

export class WorldBuilder {
  constructor(scene, routeLoader, quality = 'standard', allRoutePolylines = []) {
    this.scene = scene;
    this.route = routeLoader;
    this.quality = quality;
    this.allRoutePolylines = allRoutePolylines;
    this.trafficLights = [];
    this.placedCrosswalks = [];
    this.placedColoredPavements = [];
    this.intersectionLandmarks = {
      nameplates: [],
      overheadSigns: [],
      pedestrianBridges: [],
      wideIntersections: [],
    };
    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);
  }

  build() {
    this._buildSkyAndLighting();
    this._buildTerrainBase();
    this._buildMainRoad();
    this._buildSlopeRetainingWalls();
    this._buildSideRoads();
    this._buildExpresswayStructures();
    this._buildOverpassBridges();
    this._buildColoredPavements();
    this._buildIntersections();
    this._buildBuildings();
    this._buildYokohamaDepot();
    this._buildTreesAndPoles();
  }

  _buildSkyAndLighting() {
    this.scene.background = new THREE.Color('#9ec5e8');
    this.scene.fog = new THREE.FogExp2('#b8d4ec', this.quality === 'low' ? 0.0024 : 0.0016);

    const hemi = new THREE.HemisphereLight('#dff0ff', '#4b5548', 0.78);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff7e8', 1.65);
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

  _buildTerrainBase() {
    const pts = this.route.waypoints;
    if (pts.length === 0) return;

    const polylines = this.allRoutePolylines.length > 0 ? this.allRoutePolylines : [pts];
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    let minY = Infinity;
    for (const line of polylines) {
      for (const p of line) {
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
        if ((p.y ?? 0) < minY) minY = p.y ?? 0;
      }
    }
    const midX = (minX + maxX) * 0.5;
    const midZ = (minZ + maxZ) * 0.5;
    const planeW = Math.max(12000, (maxX - minX) + TERRAIN_MARGIN_M * 4);
    const planeD = Math.max(12000, (maxZ - minZ) + TERRAIN_MARGIN_M * 4);
    const groundGeo = new THREE.PlaneGeometry(planeW, planeD);
    const groundMat = new THREE.MeshLambertMaterial({ color: '#6b7b63' });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(midX, minY - 10.0, midZ);
    this.rootGroup.add(ground);

    // 全ルート全ウェイポイント＋周囲500m余白を完全に覆う広域ベース地形
    const widePitch = this.quality === 'low' ? 50.0 : 40.0;
    const wideData = buildWideTerrainData(polylines, this.route.raw.sideRoads || [], widePitch, TERRAIN_MARGIN_M);
    if (wideData.indices.length > 0) {
      const wideGeo = new THREE.BufferGeometry();
      wideGeo.setAttribute('position', new THREE.Float32BufferAttribute(wideData.positions, 3));
      wideGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wideData.uvs, 2));
      wideGeo.setIndex(wideData.indices);
      wideGeo.computeVertexNormals();
      const wideMat = new THREE.MeshLambertMaterial({ color: '#6b7b63' });
      const wideMesh = new THREE.Mesh(wideGeo, wideMat);
      wideMesh.receiveShadow = true;
      this.rootGroup.add(wideMesh);
    }

    // 往路・復路すべての道路線分からクランプされた内側高精細2Dグリッド地形を生成
    const pitch = this.quality === 'low' ? 8.0 : 6.0;
    const terrainData = buildClampedTerrainData(polylines, this.route.raw.sideRoads || [], pitch, 120);

    if (terrainData.indices.length > 0) {
      const terrainGeo = new THREE.BufferGeometry();
      terrainGeo.setAttribute('position', new THREE.Float32BufferAttribute(terrainData.positions, 3));
      terrainGeo.setAttribute('uv', new THREE.Float32BufferAttribute(terrainData.uvs, 2));
      terrainGeo.setIndex(terrainData.indices);
      terrainGeo.computeVertexNormals();

      const terrainMat = new THREE.MeshLambertMaterial({ color: '#64745c' });
      const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
      terrainMesh.receiveShadow = true;
      this.rootGroup.add(terrainMesh);
    }
  }

  _buildMainRoad() {
    const pts = this.route.waypoints;
    if (pts.length < 2) return;

    const roadMask = computeUniqueRoadSegmentMask(pts, {
      plazaZones: this.route.raw?.plazaZones || [],
    });
    this.roadMask = roadMask;
    this.route.setDrivablePolygons(roadMask.junctionPads);

    const asphaltTex = createAsphaltTexture();
    const roadMat = new THREE.MeshLambertMaterial({
      map: asphaltTex,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const roadGeo = buildRibbonGeometry(
      pts,
      (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0)),
      (wp) => wp.width * 0.5,
      0.0,
      1,
      0.12,
      roadMask.keepSegment
    );
    const roadMesh = new THREE.Mesh(roadGeo, roadMat);
    roadMesh.receiveShadow = true;
    this.rootGroup.add(roadMesh);
    this._mainRoadMask = roadMask;

    // Y字・T字合流口の三角形・隙間を覆う舗装パッドメッシュ
    if (roadMask.junctionPads.length > 0) {
      const padGeos = [];
      for (const pad of roadMask.junctionPads) {
        const hull = pad.hull;
        if (!hull || hull.length < 3) continue;
        const pos = [pad.centerX, pad.avgY - 0.006, pad.centerZ];
        const norm = [0, 1, 0];
        const uv = [pad.centerX * 0.12, pad.centerZ * 0.12];
        const idx = [];
        for (const v of hull) {
          pos.push(v.x, (v.y ?? pad.avgY) - 0.006, v.z);
          norm.push(0, 1, 0);
          uv.push(v.x * 0.12, v.z * 0.12);
        }
        const m = hull.length;
        for (let k = 0; k < m; k++) {
          const iA = 1 + k;
          const iB = 1 + ((k + 1) % m);
          // CCW (x, z) 上で +Y 法線となる (center, iB, iA) 順
          idx.push(0, iB, iA);
        }
        const pg = new THREE.BufferGeometry();
        pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        pg.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
        pg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        pg.setIndex(idx);
        padGeos.push(pg);
      }
      if (padGeos.length > 0) {
        const padMesh = new THREE.Mesh(mergeGeometries(padGeos), roadMat);
        padMesh.receiveShadow = true;
        this.rootGroup.add(padMesh);
      }
    }

    // 歩道（可変幅員・段差 +0.15~0.16m、重複・並走侵入区間はマスクで除外）
    const sidewalkTex = createSidewalkTexture();
    const sidewalkMat = new THREE.MeshLambertMaterial({ map: sidewalkTex });
    const leftSidewalkGeo = buildRibbonGeometry(
      pts,
      (wp) => -(wp.width * 0.5 + (wp.leftSidewalkWidth ?? 2.6)),
      (wp) => -wp.width * 0.5 - 0.04,
      (wp) => wp.curbHeight ?? 0.16,
      1,
      0.2,
      roadMask.leftSidewalkMask
    );
    const rightSidewalkGeo = buildRibbonGeometry(
      pts,
      (wp) => wp.width * 0.5 + 0.04,
      (wp) => wp.width * 0.5 + (wp.rightSidewalkWidth ?? 2.6),
      (wp) => wp.curbHeight ?? 0.16,
      1,
      0.2,
      roadMask.rightSidewalkMask
    );
    const swParts = [leftSidewalkGeo, rightSidewalkGeo].filter((g) => g.getIndex()?.count > 0);
    if (swParts.length > 0) {
      const mergedSW = mergeGeometries(swParts);
      const swMesh = new THREE.Mesh(mergedSW, sidewalkMat);
      swMesh.receiveShadow = true;
      this.rootGroup.add(swMesh);
    }

    // 縁石立ち上がり（アスファルトと歩道間の実寸高 0.15~0.16m 垂直壁）
    const curbMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1', side: THREE.DoubleSide });
    const curbParts = [];
    for (const side of [-1, 1]) {
      const curbMask = side < 0 ? roadMask.leftSidewalkMask : roadMask.rightSidewalkMask;
      const pos = [];
      const norm = [];
      const uv = [];
      const idx = [];
      for (let i = 0; i < pts.length; i++) {
        const wp = pts[i];
        const curbH = wp.curbHeight ?? 0.16;
        const off = side * (wp.width * 0.5 + 0.02);
        const cx = wp.x + wp.rx * off;
        const cz = wp.z + wp.rz * off;
        pos.push(cx, wp.y, cz, cx, wp.y + curbH, cz);
        norm.push(-wp.rx * side, 0, -wp.rz * side, -wp.rx * side, 0, -wp.rz * side);
        uv.push(0, wp.s * 0.2, 1, wp.s * 0.2);
        if (i < pts.length - 1 && curbMask[i]) {
          const b = i * 2;
          if (side < 0) idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
          else idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3);
        }
      }
      if (idx.length > 0) {
        const cg = new THREE.BufferGeometry();
        cg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        cg.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
        cg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        cg.setIndex(idx);
        curbParts.push(cg);
      }
    }
    if (curbParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(curbParts), curbMat));
    }

    // 中央線（オレンジ/黄線）と外側白線（勾配視認性向上のため高コントラスト＋太幅化）
    const whiteMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const yellowMat = new THREE.MeshBasicMaterial({
      color: '#facc15',
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const leftEdgeLine = buildRibbonGeometry(
      pts,
      (wp) => -(wp.width * 0.5 - 0.22),
      (wp) => -(wp.width * 0.5 - 0.40),
      0.016,
      1,
      0.1,
      roadMask.leftSidewalkMask
    );
    const rightEdgeLine = buildRibbonGeometry(
      pts,
      (wp) => wp.width * 0.5 - 0.40,
      (wp) => wp.width * 0.5 - 0.22,
      0.016,
      1,
      0.1,
      roadMask.rightSidewalkMask
    );
    const edgeParts = [leftEdgeLine, rightEdgeLine].filter((g) => g.getIndex()?.count > 0);
    if (edgeParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(edgeParts), whiteMat));
    }

    const centerLine = buildRibbonGeometry(pts, () => -0.095, () => 0.095, 0.017, 1, 0.1, roadMask.centerLineMask);
    this.rootGroup.add(new THREE.Mesh(centerLine, yellowMat));
  }

  /**
   * 縦断勾配区間（|grade| >= 3%）の沿道外側に、鉛直目地を持つコンクリート擁壁を生成し
   * ワールド鉛直方向と路面傾斜の視覚的対比を強調する
   */
  _buildSlopeRetainingWalls() {
    const pts = this.route?.waypoints || [];
    if (pts.length < 3) return;
    const roadMask = this._mainRoadMask;
    const wallGeos = [];

    for (const side of [-1, 1]) {
      const mask = side < 0 ? roadMask?.leftSidewalkMask : roadMask?.rightSidewalkMask;
      const pos = [];
      const norm = [];
      const uv = [];
      const idx = [];
      let vCursor = 0;

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        if (mask && mask[i] === false) continue;
        if (a.isOverpass || b.isOverpass || a.isDepot || b.isDepot) continue;
        const maxAbsGrade = Math.max(Math.abs(a.grade || 0), Math.abs(b.grade || 0));
        if (maxAbsGrade < 0.03) continue;

        const offA = side < 0
          ? -(a.width * 0.5 + (a.leftSidewalkWidth ?? 2.6) + (a.busBayExtraLeft || 0) + 0.08)
          : (a.width * 0.5 + (a.rightSidewalkWidth ?? 2.6) + 0.08);
        const offB = side < 0
          ? -(b.width * 0.5 + (b.leftSidewalkWidth ?? 2.6) + (b.busBayExtraLeft || 0) + 0.08)
          : (b.width * 0.5 + (b.rightSidewalkWidth ?? 2.6) + 0.08);

        const ax = a.x + a.rx * offA;
        const az = a.z + a.rz * offA;
        const bx = b.x + b.rx * offB;
        const bz = b.z + b.rz * offB;

        const botAY = a.y - 3.2;
        const topAY = a.y + 1.05;
        const botBY = b.y - 3.2;
        const topBY = b.y + 1.05;

        const nx = side < 0 ? a.rx : -a.rx;
        const nz = side < 0 ? a.rz : -a.rz;
        const uA = (a.s ?? i * 4) * 0.25;
        const uB = (b.s ?? (i + 1) * 4) * 0.25;

        pos.push(
          ax, botAY, az,
          ax, topAY, az,
          bx, botBY, bz,
          bx, topBY, bz
        );
        norm.push(nx, 0, nz, nx, 0, nz, nx, 0, nz, nx, 0, nz);
        uv.push(
          uA, botAY * 0.25,
          uA, topAY * 0.25,
          uB, botBY * 0.25,
          uB, topBY * 0.25
        );
        if (side < 0) idx.push(vCursor, vCursor + 1, vCursor + 2, vCursor + 2, vCursor + 1, vCursor + 3);
        else idx.push(vCursor, vCursor + 2, vCursor + 1, vCursor + 1, vCursor + 2, vCursor + 3);
        vCursor += 4;
      }

      if (idx.length > 0) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        wallGeos.push(g);
      }
    }

    if (wallGeos.length > 0) {
      const wallTex = createRetainingWallTexture();
      const wallMat = new THREE.MeshLambertMaterial({
        color: '#a3adb8',
        map: wallTex || null,
        side: THREE.DoubleSide,
      });
      const wallMesh = new THREE.Mesh(mergeGeometries(wallGeos), wallMat);
      wallMesh.name = 'slopeRetainingWalls';
      wallMesh.receiveShadow = true;
      wallMesh.castShadow = true;
      this.rootGroup.add(wallMesh);
      this.slopeRetainingWallMesh = wallMesh;
    }
  }

  _buildSideRoads() {
    const rawSideRoads = this.route.raw.sideRoads || [];
    const sideRoads = filterOverlappingSideRoads(rawSideRoads, this.route.waypoints);
    this.filteredSideRoads = sideRoads;
    if (sideRoads.length === 0) return;

    const geos = [];
    for (const sr of sideRoads) {
      const pts = sr.points;
      if (!pts || pts.length < 2) continue;
      const halfW = (sr.width || 7.0) * 0.5;
      const pos = [];
      const norm = [];
      const uv = [];
      const idx = [];
      for (let i = 0; i < pts.length; i++) {
        const i0 = Math.max(0, i - 1);
        const i1 = Math.min(pts.length - 1, i + 1);
        const dx = pts[i1].x - pts[i0].x;
        const dz = pts[i1].z - pts[i0].z;
        const len = Math.max(1e-4, Math.hypot(dx, dz));
        const rx = -dz / len;
        const rz = dx / len;
        const p = pts[i];
        pos.push(p.x - rx * halfW, p.y - 0.025, p.z - rz * halfW, p.x + rx * halfW, p.y - 0.025, p.z + rz * halfW);
        norm.push(0, 1, 0, 0, 1, 0);
        uv.push(0, i, 1, i);
        if (i < pts.length - 1) {
          const b = i * 2;
          idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      geos.push(g);
    }

    if (geos.length > 0) {
      const merged = mergeGeometries(geos);
      const mat = new THREE.MeshLambertMaterial({
        color: '#3b414a',
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
      this.rootGroup.add(new THREE.Mesh(merged, mat));
    }
  }

  _buildExpresswayStructures() {
    const pts = this.route.waypoints;
    if (!pts || pts.length < 2 || !pts.some((p) => p.isExpressway)) {
      this.expresswayStats = null;
      return;
    }

    const n = pts.length;
    const segCount = n - 1;
    const busBays = this.route.raw?.busBays || [];

    const isInBayPlatform = (sVal) =>
      busBays.some((b) => sVal >= b.pocketStartS - 3.0 && sVal <= b.pocketEndS + 3.0);

    const expMask = new Uint8Array(segCount);
    const mainlineMask = new Uint8Array(segCount);
    const laneDashMask = new Uint8Array(segCount);
    const bayPlatformMask = new Uint8Array(segCount);
    const bayThroatMask = new Uint8Array(segCount);

    let expSegs = 0;
    let mainlineSegs = 0;
    let bayPlatformSegs = 0;

    for (let i = 0; i < segCount; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const exp = Boolean(a.isExpressway && b.isExpressway);
      if (!exp) continue;
      expMask[i] = 1;
      expSegs++;

      const isMain = !a.isRamp && !b.isRamp;
      if (isMain) {
        mainlineMask[i] = 1;
        mainlineSegs++;
      }

      const midS = ((a.s || 0) + (b.s || 0)) * 0.5;
      if (isMain && a.oneWay && Math.floor(midS / 6.0) % 2 === 0) {
        laneDashMask[i] = 1;
      }

      if ((a.busBayExtraLeft || 0) > 0.1 || (b.busBayExtraLeft || 0) > 0.1) {
        if (Math.floor(midS / 3.0) % 2 === 0) {
          bayThroatMask[i] = 1;
        }
      }

      if (isInBayPlatform(a.s) || isInBayPlatform(b.s) || isInBayPlatform(midS)) {
        bayPlatformMask[i] = 1;
        bayPlatformSegs++;
      }
    }

    // 1) 横浜新道 白線（左右外側実線＋車線境界破線＋バスベイ開口部破線）
    const whiteLineMat = new THREE.MeshBasicMaterial({
      color: '#f8fafc',
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const lineGeos = [];
    const pushLineGeo = (geo) => {
      if (geo.getIndex()?.count > 0) lineGeos.push(geo);
    };
    pushLineGeo(
      buildRibbonGeometry(
        pts,
        (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0) - 0.24),
        (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0) - 0.42),
        0.017,
        1,
        0.1,
        expMask
      )
    );
    pushLineGeo(
      buildRibbonGeometry(
        pts,
        (wp) => wp.width * 0.5 - 0.42,
        (wp) => wp.width * 0.5 - 0.24,
        0.017,
        1,
        0.1,
        expMask
      )
    );
    pushLineGeo(buildRibbonGeometry(pts, () => -0.09, () => 0.09, 0.017, 1, 0.1, laneDashMask));
    pushLineGeo(
      buildRibbonGeometry(
        pts,
        (wp) => -(wp.width * 0.5 + 0.06),
        (wp) => -(wp.width * 0.5 - 0.12),
        0.018,
        1,
        0.1,
        bayThroatMask
      )
    );
    if (lineGeos.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(lineGeos), whiteLineMat));
    }

    // 2) 専用バスベイ待合ホーム（幅2.4m・縁石高0.16m）
    if (bayPlatformSegs > 0) {
      const platTex = createSidewalkTexture();
      const platMat = new THREE.MeshLambertMaterial({ map: platTex });
      const platGeo = buildRibbonGeometry(
        pts,
        (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0) + 2.4),
        (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0) + 0.02),
        0.16,
        1,
        0.2,
        bayPlatformMask
      );
      if (platGeo.getIndex()?.count > 0) {
        const platMesh = new THREE.Mesh(platGeo, platMat);
        platMesh.receiveShadow = true;
        this.rootGroup.add(platMesh);
      }

      const bayCurbWall = this._buildVerticalBarrierRibbon(
        pts,
        (wp) => -(wp.width * 0.5 + (wp.busBayExtraLeft || 0) + 0.02),
        0.0,
        0.16,
        bayPlatformMask
      );
      if (bayCurbWall) {
        this.rootGroup.add(new THREE.Mesh(bayCurbWall, new THREE.MeshLambertMaterial({ color: '#cbd5e1', side: THREE.DoubleSide })));
      }
    }

    // 3) ガードレール（全自動車専用道路区間の左右外縁、バスベイ箇所は待合ホーム外周に沿って配置）
    const leftOuterGuardOffset = (wp) => {
      const bayOff = wp.busBayExtraLeft || 0;
      const platPad = isInBayPlatform(wp.s) ? 2.52 : 0.40;
      return -(wp.width * 0.5 + bayOff + platPad);
    };
    const rightOuterGuardOffset = (wp) => wp.width * 0.5 + 0.40;

    const railMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1', side: THREE.DoubleSide });
    const railPostMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
    const railParts = [];
    const leftRail = this._buildVerticalBarrierRibbon(pts, leftOuterGuardOffset, 0.50, 0.80, expMask);
    if (leftRail) railParts.push(leftRail);
    const rightRail = this._buildVerticalBarrierRibbon(pts, rightOuterGuardOffset, 0.48, 0.78, expMask);
    if (rightRail) railParts.push(rightRail);
    if (railParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(railParts), railMat));
    }

    const railPostTransforms = [];
    for (let i = 0; i < n; i += 2) {
      if (i >= segCount || !expMask[i]) continue;
      const wp = pts[i];
      for (const off of [leftOuterGuardOffset(wp), rightOuterGuardOffset(wp)]) {
        railPostTransforms.push({
          x: wp.x + wp.rx * off,
          y: wp.y,
          z: wp.z + wp.rz * off,
        });
      }
    }
    if (railPostTransforms.length > 0) {
      const postGeo = new THREE.CylinderGeometry(0.055, 0.06, 0.85, 6);
      postGeo.translate(0, 0.425, 0);
      const postInst = new THREE.InstancedMesh(postGeo, railPostMat, railPostTransforms.length);
      const dummy = new THREE.Object3D();
      railPostTransforms.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        postInst.setMatrixAt(idx, dummy.matrix);
      });
      this.rootGroup.add(postInst);
    }

    // 4) 防音壁（横浜新道本線の左外側：下部コンクリート 0..1.0m + 上部防音パネル 1.0..2.85m）
    if (mainlineSegs > 0) {
      const wallOffset = (wp) => {
        const bayOff = wp.busBayExtraLeft || 0;
        const platPad = isInBayPlatform(wp.s) ? 2.75 : 0.72;
        return -(wp.width * 0.5 + bayOff + platPad);
      };
      const lowerWall = this._buildVerticalBarrierRibbon(pts, wallOffset, 0.0, 1.0, mainlineMask);
      if (lowerWall) {
        this.rootGroup.add(
          new THREE.Mesh(lowerWall, new THREE.MeshLambertMaterial({ color: '#94a3b8', side: THREE.DoubleSide }))
        );
      }
      const upperWall = this._buildVerticalBarrierRibbon(pts, wallOffset, 1.0, 2.85, mainlineMask);
      if (upperWall) {
        this.rootGroup.add(
          new THREE.Mesh(upperWall, new THREE.MeshLambertMaterial({ color: '#64748b', side: THREE.DoubleSide }))
        );
      }

      // 5) 中央分離帯（横浜新道本線の上り・下り間：右外側 +0.62m 位置にコンクリート連続壁）
      const medianCenter = (wp) => wp.width * 0.5 + 0.62;
      const medMat = new THREE.MeshLambertMaterial({ color: '#94a3b8', side: THREE.DoubleSide });
      const medParts = [];
      const medLeft = this._buildVerticalBarrierRibbon(pts, (wp) => medianCenter(wp) - 0.30, 0.0, 0.95, mainlineMask);
      const medRight = this._buildVerticalBarrierRibbon(pts, (wp) => medianCenter(wp) + 0.30, 0.0, 0.95, mainlineMask);
      const medTop = buildRibbonGeometry(
        pts,
        (wp) => medianCenter(wp) - 0.30,
        (wp) => medianCenter(wp) + 0.30,
        0.95,
        1,
        0.1,
        mainlineMask
      );
      if (medLeft) medParts.push(medLeft);
      if (medRight) medParts.push(medRight);
      if (medTop.getIndex()?.count > 0) medParts.push(medTop);
      if (medParts.length > 0) {
        this.rootGroup.add(new THREE.Mesh(mergeGeometries(medParts), medMat));
      }
    }

    this.expresswayStats = {
      expSegs,
      mainlineSegs,
      bayPlatformSegs,
      busBayCount: busBays.length,
    };
  }

  _buildOverpassBridges() {
    const pts = this.route.waypoints;
    if (!pts || pts.length < 2 || !pts.some((p) => p.isBridge)) {
      this.bridgeStats = null;
      return;
    }

    const n = pts.length;
    const segCount = n - 1;
    const bridgeMask = new Uint8Array(segCount);
    let bridgeSegs = 0;
    for (let i = 0; i < segCount; i++) {
      if (pts[i].isBridge && pts[i + 1].isBridge) {
        bridgeMask[i] = 1;
        bridgeSegs++;
      }
    }
    if (bridgeSegs === 0) {
      this.bridgeStats = null;
      return;
    }

    // 橋上歩道（左右 1.4m）＋縁石立ち上がり
    const swMat = new THREE.MeshLambertMaterial({ map: createSidewalkTexture() });
    const leftSw = buildRibbonGeometry(pts, (wp) => -(wp.width * 0.5 + 1.4), (wp) => -wp.width * 0.5 - 0.02, 0.16, 1, 0.2, bridgeMask);
    const rightSw = buildRibbonGeometry(pts, (wp) => wp.width * 0.5 + 0.02, (wp) => wp.width * 0.5 + 1.4, 0.16, 1, 0.2, bridgeMask);
    const swParts = [leftSw, rightSw].filter((g) => g.getIndex()?.count > 0);
    if (swParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(swParts), swMat));
    }

    // 橋上白線（左右外側）
    const whiteMat = new THREE.MeshBasicMaterial({
      color: '#eef2f6',
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const edgeParts = [
      buildRibbonGeometry(pts, (wp) => -(wp.width * 0.5 - 0.24), (wp) => -(wp.width * 0.5 - 0.39), 0.015, 1, 0.1, bridgeMask),
      buildRibbonGeometry(pts, (wp) => wp.width * 0.5 - 0.39, (wp) => wp.width * 0.5 - 0.24, 0.015, 1, 0.1, bridgeMask),
    ].filter((g) => g.getIndex()?.count > 0);
    if (edgeParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(edgeParts), whiteMat));
    }

    // 橋桁側面・下面スラブ＋高欄側壁
    const concreteMat = new THREE.MeshLambertMaterial({ color: '#94a3b8', side: THREE.DoubleSide });
    const girderParts = [];
    const soffit = buildRibbonGeometry(
      pts,
      (wp) => -(wp.width * 0.5 + 1.45),
      (wp) => wp.width * 0.5 + 1.45,
      -1.15,
      1,
      0.1,
      bridgeMask
    );
    if (soffit.getIndex()?.count > 0) girderParts.push(soffit);
    for (const side of [-1, 1]) {
      const girderWall = this._buildVerticalBarrierRibbon(
        pts,
        (wp) => side * (wp.width * 0.5 + 1.45),
        -1.15,
        0.16,
        bridgeMask
      );
      if (girderWall) girderParts.push(girderWall);
      const parapet = this._buildVerticalBarrierRibbon(
        pts,
        (wp) => side * (wp.width * 0.5 + 1.40),
        0.16,
        1.25,
        bridgeMask
      );
      if (parapet) girderParts.push(parapet);
    }
    if (girderParts.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(girderParts), concreteMat));
    }

    // 高欄上部鋼製ガードバー
    const railMat = new THREE.MeshLambertMaterial({ color: '#cbd5e1', side: THREE.DoubleSide });
    const topRails = [];
    for (const side of [-1, 1]) {
      const bar = this._buildVerticalBarrierRibbon(pts, (wp) => side * (wp.width * 0.5 + 1.38), 1.32, 1.48, bridgeMask);
      if (bar) topRails.push(bar);
    }
    if (topRails.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(topRails), railMat));
    }

    // 橋脚（ピア）：直下の横浜新道車道（isExpressway）に絶対に侵入しない外側位置へ配置
    const expSegs = [];
    for (let i = 0; i < segCount; i++) {
      if (pts[i].isExpressway || pts[i + 1].isExpressway) {
        expSegs.push({
          ax: pts[i].x,
          az: pts[i].z,
          bx: pts[i + 1].x,
          bz: pts[i + 1].z,
          halfW: Math.max(pts[i].width || 8.8, pts[i + 1].width || 8.8) * 0.5,
        });
      }
    }
    const isClearOfExpressway = (px, pz) => {
      for (const es of expSegs) {
        if (pointToSegmentDistSq2D(px, pz, es.ax, es.az, es.bx, es.bz) < (es.halfW + 1.8) ** 2) {
          return false;
        }
      }
      return true;
    };

    const piers = [];
    const pierGeos = [];
    const pierMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
    for (let i = 0; i < n; i += 4) {
      const wp = pts[i];
      if (!wp.isBridge) continue;
      // 橋下面 (wp.y - 1.15) から地下基盤 (-3.0m 付近まで) を支える橋脚柱
      const topY = wp.y - 1.10;
      const bottomY = -3.0;
      const h = Math.max(2.0, topY - bottomY);
      for (const side of [-1, 1]) {
        const off = side * (wp.width * 0.5 + 0.6);
        const px = wp.x + wp.rx * off;
        const pz = wp.z + wp.rz * off;
        if (!isClearOfExpressway(px, pz)) continue;
        const col = new THREE.CylinderGeometry(0.65, 0.78, h, 8);
        col.translate(px, bottomY + h * 0.5, pz);
        pierGeos.push(col);
        piers.push({ x: px, z: pz, s: wp.s, side });
      }
    }
    if (pierGeos.length > 0) {
      this.rootGroup.add(new THREE.Mesh(mergeGeometries(pierGeos), pierMat));
    }

    this.bridgeStats = {
      bridgeSegs,
      pierCount: piers.length,
      piers,
    };
  }

  _buildVerticalBarrierRibbon(points, offsetFn, yBottom, yTop, segmentMask) {
    const count = points.length;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i < count; i++) {
      const wp = points[i];
      const off = offsetFn(wp, i);
      const px = wp.x + wp.rx * off;
      const pz = wp.z + wp.rz * off;
      positions.push(px, wp.y + yBottom, pz, px, wp.y + yTop, pz);
      uvs.push(wp.s * 0.1, 0, wp.s * 0.1, 1);
      if (i < count - 1 && (!segmentMask || segmentMask[i])) {
        const b = i * 2;
        indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }

    if (indices.length === 0) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  _buildColoredPavements() {
    const entries = this.route.raw?.coloredPavements || [];
    this.placedColoredPavements = [];
    if (entries.length === 0) return;

    const stripeMat = new THREE.MeshBasicMaterial({
      color: '#f8fafc',
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });

    for (const cp of entries) {
      const startS = Math.max(0, Number(cp.startS || 0));
      const endS = Math.min(this.route.totalLength, Number(cp.endS || 0));
      if (endS <= startS + 1.0) continue;

      const colorHex = cp.color || '#b83c32';
      const widthRatio = cp.widthRatio ?? 0.88;
      const steps = Math.max(2, Math.ceil((endS - startS) / 1.5));
      const pos = [];
      const norm = [];
      const uv = [];
      const idx = [];

      for (let k = 0; k <= steps; k++) {
        const sVal = startS + ((endS - startS) * k) / steps;
        const sp = this.route.sampleRoadAtS(sVal);
        const halfW = sp.roadHalfWidth * widthRatio;
        const yVal = sp.y + 0.022;
        pos.push(
          sp.x + sp.lx * halfW, yVal, sp.z + sp.lz * halfW,
          sp.x - sp.lx * halfW, yVal, sp.z - sp.lz * halfW
        );
        norm.push(0, 1, 0, 0, 1, 0);
        uv.push(0, sVal * 0.2, 1, sVal * 0.2);
        if (k < steps) {
          const b = k * 2;
          idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      const mat = new THREE.MeshLambertMaterial({
        color: colorHex,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.receiveShadow = true;
      mesh.renderOrder = 1;
      this.rootGroup.add(mesh);

      let stripeCount = 0;
      const interval = cp.stripeIntervalM ?? 2.6;
      if (interval > 0.5) {
        for (let sVal = startS + 1.2; sVal <= endS - 0.8; sVal += interval) {
          const sp = this.route.sampleRoadAtS(sVal);
          const barGeo = new THREE.PlaneGeometry(sp.width * 0.70, 0.30);
          barGeo.rotateX(-Math.PI / 2);
          const barMesh = new THREE.Mesh(barGeo, stripeMat);
          barMesh.position.set(sp.x, sp.y + 0.025, sp.z);
          barMesh.rotation.y = sp.heading;
          barMesh.renderOrder = 2;
          this.rootGroup.add(barMesh);
          stripeCount++;
        }
      }

      this.placedColoredPavements.push({
        name: cp.name || 'カラー舗装',
        startS,
        endS,
        color: colorHex,
        widthRatio,
        stripeCount,
      });
    }
  }

  _addCrosswalkMesh(x, y, z, heading, width, length, name, whiteMat, isCustom = false) {
    const cwGroup = new THREE.Group();
    cwGroup.name = `crosswalk_${name}`;
    const cwY = (y ?? 0) + 0.03;
    cwGroup.position.set(x, cwY, z);
    cwGroup.rotation.y = heading;

    const stripeCount = Math.max(5, Math.round(width / 0.95));
    const stripeGeo = new THREE.PlaneGeometry(0.46, length);
    stripeGeo.rotateX(-Math.PI / 2);
    for (let s = 0; s < stripeCount; s++) {
      const off = -width * 0.44 + (s / Math.max(1, stripeCount - 1)) * (width * 0.88);
      const stripe = new THREE.Mesh(stripeGeo, whiteMat);
      stripe.position.set(off, 0, 0);
      stripe.renderOrder = 2;
      cwGroup.add(stripe);
    }
    this.rootGroup.add(cwGroup);
    this.placedCrosswalks.push({
      name,
      x,
      y: cwY,
      baseY: y ?? 0,
      z,
      heading,
      width,
      length,
      isCustom,
      group: cwGroup,
    });
  }

  _buildIntersections() {
    const ints = this.route.raw.intersections || [];
    const customCrosswalks = this.route.raw.customCrosswalks || [];
    this.placedCrosswalks = [];
    if (ints.length === 0 && customCrosswalks.length === 0) return;

    const poleMat = new THREE.MeshLambertMaterial({ color: '#475569' });
    const boxMat = new THREE.MeshLambertMaterial({ color: '#1f2d28' });
    const whiteMat = new THREE.MeshBasicMaterial({
      color: '#f8fafc',
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });
    const stopLineMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
    });

    const poleGeo = new THREE.CylinderGeometry(0.11, 0.14, 5.0, 8);
    const armGeo = new THREE.BoxGeometry(3.4, 0.14, 0.14);
    const housingGeo = new THREE.BoxGeometry(1.32, 0.46, 0.30);
    const lensGeo = new THREE.CircleGeometry(0.135, 16);
    const glowPlaneGeo = new THREE.PlaneGeometry(0.95, 0.95);
    const glowTex = createSignalGlowTexture();

    const seenCrosswalkPos = [];
    for (let idx = 0; idx < ints.length; idx++) {
      const item = ints[idx];
      if (item.skipAutoCrosswalk) continue;
      const hintIdx = Number.isInteger(item.waypointIndex) ? item.waypointIndex : -1;
      const sp = this.route.projectClosestPointOnCurve(item.x, item.z, hintIdx, 40);

      if (seenCrosswalkPos.some((p) => Math.hypot(p.x - sp.x, p.z - sp.z) < 10.0)) {
        continue;
      }
      seenCrosswalkPos.push({ x: sp.x, z: sp.z });

      this._addCrosswalkMesh(
        sp.x,
        sp.y,
        sp.z,
        sp.heading,
        sp.width,
        3.2,
        item.crossRoadName || '交差点',
        whiteMat,
        false
      );
    }

    for (const cw of customCrosswalks) {
      this._addCrosswalkMesh(
        cw.x,
        cw.y ?? 0,
        cw.z,
        cw.heading,
        cw.width || 10.0,
        cw.length || 3.6,
        cw.name || '横断歩道',
        whiteMat,
        true
      );
    }

    this.intersectionLandmarks = {
      nameplates: [],
      overheadSigns: [],
      pedestrianBridges: [],
      wideIntersections: [],
    };
    const seenBridgePos = [];
    const signalDefs = buildTrafficSignalDefinitions(this.route);
    for (const def of signalDefs) {
      const sp = def.signalSample;

      // 信号機手前の白い停止線（fullStopLine 指定時は道路全幅描画）
      const stopLineGeo = buildStopLineGeometry(this.route, def.stopLineS, 0.45, Boolean(def.fullStopLine));
      const stopLineMesh = new THREE.Mesh(stopLineGeo, stopLineMat);
      this.rootGroup.add(stopLineMesh);

      // 進行方向左側の歩道端に信号柱を配置（signalVisualForwardOffsetM で正面奥へ配置可）
      const poleOff = -(sp.roadHalfWidth + 0.8);
      const fwdOff = def.signalVisualForwardOffsetM || 0;
      const visualHeadingRad = Number.isFinite(def.signalVisualHeadingRad) ? def.signalVisualHeadingRad : sp.heading;
      const armSign = def.signalArmSide === 'right' ? 1 : -1;
      const housingX = 2.5 * armSign;
      const sg = new THREE.Group();
      sg.position.set(
        sp.x + sp.rx * poleOff + sp.tx * fwdOff,
        sp.y + 0.16,
        sp.z + sp.rz * poleOff + sp.tz * fwdOff
      );
      sg.rotation.y = visualHeadingRad;

      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 2.5;
      sg.add(pole);

      const arm = new THREE.Mesh(armGeo, poleMat);
      if (def.landmarkName) {
        arm.scale.x = 1.56;
        arm.position.set(2.55 * armSign, 4.48, 0);
      } else {
        arm.position.set(1.6 * armSign, 4.48, 0);
      }
      sg.add(arm);

      const housing = new THREE.Mesh(housingGeo, boxMat);
      housing.position.set(housingX, 4.44, 0);
      sg.add(housing);

      if (def.landmarkName) {
        const plate = buildIntersectionNameplateGroup(def.landmarkName, def.landmarkNameEn);
        // 信号アーム中心(z=0)より進行方向手前側(-0.18m)へオフセットし貫通を防止
        plate.group.position.set(4.18 * armSign, 4.44, -0.18);
        sg.add(plate.group);
        this.intersectionLandmarks.nameplates.push(plate);
      }

      if (def.overheadSign) {
        const gantry = buildOverheadSignGantry(
          this.route,
          def.stopLineS,
          def.overheadSign,
          def.landmarkName || def.crossRoadName
        );
        this.rootGroup.add(gantry.group);
        this.intersectionLandmarks.overheadSigns.push(gantry);
      }

      if (def.pedestrianBridge && !seenBridgePos.some((b) => Math.hypot(b.x - sp.x, b.z - sp.z) < 35.0)) {
        seenBridgePos.push({ x: sp.x, z: sp.z });
        const bridge = buildPedestrianBridge(
          this.route,
          def.signalS,
          def.landmarkName || def.crossRoadName
        );
        this.rootGroup.add(bridge.group);
        this.intersectionLandmarks.pedestrianBridges.push(bridge);
      }

      if (def.wideIntersection) {
        const wideMarkings = buildWideIntersectionMarkings(
          this.route,
          def.signalS,
          def.stopLineS,
          def.landmarkName || def.crossRoadName
        );
        this.rootGroup.add(wideMarkings.group);
        this.intersectionLandmarks.wideIntersections.push(wideMarkings);
      }

      const createLensMat = () =>
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          emissive: 0x000000,
          emissiveIntensity: 0,
          roughness: 0.25,
          metalness: 0.05,
          fog: false,
          toneMapped: false,
          side: THREE.FrontSide,
        });

      const greenMat = createLensMat();
      const yellowMat = createLensMat();
      const redMat = createLensMat();

      // 片面灯器（進行方向に対面する正面 -Z 側のみにレンズ配置、裏面は筐体ボディのみ）
      const gLens = new THREE.Mesh(lensGeo, greenMat);
      gLens.name = 'lens_green_front';
      gLens.position.set(housingX + 0.38, 4.44, -0.16);
      gLens.rotation.y = Math.PI;
      const yLens = new THREE.Mesh(lensGeo, yellowMat);
      yLens.name = 'lens_yellow_front';
      yLens.position.set(housingX, 4.44, -0.16);
      yLens.rotation.y = Math.PI;
      const rLens = new THREE.Mesh(lensGeo, redMat);
      rLens.name = 'lens_red_front';
      rLens.position.set(housingX - 0.38, 4.44, -0.16);
      rLens.rotation.y = Math.PI;
      sg.add(gLens, yLens, rLens);

      // 遠距離視認性向上のための加算グロー（片面メッシュ：裏面からは見えない）
      const createGlowMesh = (hexColor, xPos, name) => {
        const glowMat = new THREE.MeshBasicMaterial({
          map: glowTex,
          color: hexColor,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
          opacity: 0.85,
          side: THREE.FrontSide,
        });
        const mesh = new THREE.Mesh(glowPlaneGeo, glowMat);
        mesh.name = name;
        mesh.position.set(xPos, 4.44, -0.175);
        mesh.rotation.y = Math.PI;
        mesh.visible = false;
        return mesh;
      };

      const greenGlow = createGlowMesh(0x00ff99, housingX + 0.38, 'glow_green_front');
      const yellowGlow = createGlowMesh(0xffca28, housingX, 'glow_yellow_front');
      const redGlow = createGlowMesh(0xff2a2a, housingX - 0.38, 'glow_red_front');
      sg.add(greenGlow, yellowGlow, redGlow);

      this.trafficLights.push({
        ...def,
        visualHeadingRad,
        group: sg,
        frontLenses: [gLens, yLens, rLens],
        greenMat,
        yellowMat,
        redMat,
        greenGlow,
        yellowGlow,
        redGlow,
      });
      this.rootGroup.add(sg);
    }

    this.update(0);
  }

  _isBuildingClearOfRoads(b) {
    const hw = (b.w || 6) * 0.5;
    const hd = (b.d || 6) * 0.5;
    const rot = b.rot || 0;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const localPts = [
      [0, 0],
      [-hw, -hd],
      [hw, -hd],
      [hw, hd],
      [-hw, hd],
      [0, -hd],
      [0, hd],
      [-hw, 0],
      [hw, 0],
    ];
    for (const [lx, lz] of localPts) {
      const px = b.x + lx * cosR + lz * sinR;
      const pz = b.z - lx * sinR + lz * cosR;
      const sample = this.route.sampleRoad(px, pz);
      if (sample.isExpressway) {
        const expClearance = (sample.leftRoadHalfWidth || sample.roadHalfWidth) + 28.0;
        if (sample.distToCenter < expClearance) {
          return false;
        }
      }
      // 道路全幅/2 + 歩道2.6m + 建物マージン3.0m
      const requiredClearance = (sample.leftRoadHalfWidth || sample.roadHalfWidth) + 2.6 + 3.0;
      if (sample.distToCenter < requiredClearance) {
        return false;
      }
    }
    return true;
  }

  _buildBuildings() {
    const buildings = this.route.raw.buildings || [];
    if (buildings.length === 0) return;

    const buckets = [[], [], [], [], [], []];
    const step = this.quality === 'low' ? 2 : 1;

    for (let i = 0; i < buildings.length; i += step) {
      const b = buildings[i];
      if (!this._isBuildingClearOfRoads(b)) continue;
      const box = new THREE.BoxGeometry(b.w, b.h, b.d);
      box.translate(0, b.h * 0.5, 0);
      box.rotateY(b.rot || 0);
      box.translate(b.x, b.y - 0.1, b.z);
      const style = Math.max(0, Math.min(5, b.style ?? 3));
      buckets[style].push(box);
    }

    for (let s = 0; s < 6; s++) {
      if (buckets[s].length === 0) continue;
      const merged = mergeGeometries(buckets[s]);
      const tex = createBuildingFacadeTexture(s);
      const mat = new THREE.MeshLambertMaterial({ map: tex });
      const mesh = new THREE.Mesh(merged, mat);
      if (this.quality === 'high') mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.rootGroup.add(mesh);
    }
  }

  _buildYokohamaDepot() {
    // 横浜車庫（相鉄バス横浜営業所）のランドマーク建屋・看板・駐車枠
    const shakoStop = this.route.stops.find((s) => s.id === 'yokohama_shako');
    if (!shakoStop) return;

    const g = new THREE.Group();
    const depotOffset = -(shakoStop.roadHalfWidth + 12.0);
    g.position.set(
      shakoStop.centerX + shakoStop.rx * depotOffset,
      shakoStop.y,
      shakoStop.centerZ + shakoStop.rz * depotOffset
    );
    g.rotation.y = shakoStop.heading;

    const yard = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 34),
      new THREE.MeshLambertMaterial({ color: '#424952' })
    );
    yard.rotation.x = -Math.PI / 2;
    yard.position.y = 0.04;
    g.add(yard);

    const office = new THREE.Mesh(
      new THREE.BoxGeometry(11, 7.5, 18),
      new THREE.MeshLambertMaterial({ color: '#e2e8f0' })
    );
    office.position.set(-4, 3.75, 0);
    g.add(office);

    // 相鉄バス横浜営業所看板
    const signCanvas = document.createElement('canvas');
    signCanvas.width = 512;
    signCanvas.height = 128;
    const ctx = signCanvas.getContext('2d');
    ctx.fillStyle = '#0b6b46';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('相鉄バス 横浜営業所', 256, 56);
    ctx.fillStyle = '#a7f3d0';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('横浜車庫（浜7系統 起終点）', 256, 102);

    const signTex = new THREE.CanvasTexture(signCanvas);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const signBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 2.2, 11),
      new THREE.MeshBasicMaterial({ map: signTex })
    );
    signBoard.position.set(1.7, 5.4, 0);
    g.add(signBoard);

    this.rootGroup.add(g);
  }

  _buildTreesAndPoles() {
    const pts = this.route.waypoints;
    if (pts.length < 4) return;

    const mask = this.roadMask || computeUniqueRoadSegmentMask(pts);

    // 街灯ポール（InstancedMeshで超軽量描画）
    const lightPositions = [];
    const treePositions = [];
    const lightStride = this.quality === 'low' ? 12 : 8;
    const treeStride = this.quality === 'low' ? 10 : 6;

    for (let i = 3; i < pts.length - 3; i++) {
      if (!mask.keepVertex[i]) continue;
      const wp = pts[i];
      if (wp.isExpressway || wp.isBridge) continue;
      if (i % lightStride === 0) {
        const side = (i / lightStride) % 2 === 0 ? -1 : 1;
        if (!isStreetLightOverlappingSignal(wp.s, side, this.trafficLights, 12.0)) {
          const off = side * (wp.width * 0.5 + 1.1);
          const lx = wp.x + wp.rx * off;
          const lz = wp.z + wp.rz * off;
          if (
            !mask.isPointOnAnyRoad(lx, lz, 0.65) &&
            !lightPositions.some((p) => (p.x - lx) * (p.x - lx) + (p.z - lz) * (p.z - lz) < 49.0)
          ) {
            lightPositions.push({
              x: lx,
              y: wp.y + 0.16,
              z: lz,
              rot: wp.heading + (side > 0 ? Math.PI : 0),
            });
          }
        }
      }
      // 三ツ沢公園・北軽井沢エリアを中心に街路樹を多めに配置
      const inParkZone = wp.s > 1100 && wp.s < 2800;
      if (i % (inParkZone ? Math.max(3, treeStride - 2) : treeStride) === 0) {
        const side = i % 2 === 0 ? -1 : 1;
        const off = side * (wp.width * 0.5 + 2.1);
        const tx = wp.x + wp.rx * off;
        const tz = wp.z + wp.rz * off;
        if (
          !mask.isPointOnAnyRoad(tx, tz, 0.65) &&
          !treePositions.some((p) => (p.x - tx) * (p.x - tx) + (p.z - tz) * (p.z - tz) < 25.0)
        ) {
          treePositions.push({
            x: tx,
            y: wp.y + 0.16,
            z: tz,
            scale: 0.8 + ((i * 37) % 10) * 0.05,
          });
        }
      }
    }

    this._placedLightPositions = lightPositions;
    this._placedTreePositions = treePositions;

    const dummy = new THREE.Object3D();

    if (lightPositions.length > 0) {
      const poleGeo = new THREE.CylinderGeometry(0.08, 0.11, 5.4, 6);
      poleGeo.translate(0, 2.7, 0);
      const poleMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
      const inst = new THREE.InstancedMesh(poleGeo, poleMat, lightPositions.length);
      lightPositions.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, p.rot, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(idx, dummy.matrix);
      });
      this.rootGroup.add(inst);
    }

    if (treePositions.length > 0) {
      const trunkGeo = new THREE.CylinderGeometry(0.14, 0.2, 2.2, 6);
      trunkGeo.translate(0, 1.1, 0);
      const crownGeo = new THREE.DodecahedronGeometry(1.45, 0);
      crownGeo.translate(0, 3.2, 0);

      const trunkInst = new THREE.InstancedMesh(
        trunkGeo,
        new THREE.MeshLambertMaterial({ color: '#6b4f3a' }),
        treePositions.length
      );
      const crownInst = new THREE.InstancedMesh(
        crownGeo,
        new THREE.MeshLambertMaterial({ color: '#2f6f44' }),
        treePositions.length
      );
      treePositions.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(0, idx * 1.1, 0);
        dummy.scale.setScalar(p.scale);
        dummy.updateMatrix();
        trunkInst.setMatrixAt(idx, dummy.matrix);
        crownInst.setMatrixAt(idx, dummy.matrix);
      });
      this.rootGroup.add(trunkInst, crownInst);
    }
  }

  update(elapsedSec, focusPos = null) {
    if (focusPos && this.sunLight) {
      this.sunLight.target.position.set(focusPos.x, focusPos.y, focusPos.z);
      this.sunLight.position.set(
        focusPos.x + SUN_SHADOW_CONFIG.offset.x,
        focusPos.y + SUN_SHADOW_CONFIG.offset.y,
        focusPos.z + SUN_SHADOW_CONFIG.offset.z
      );
      this.sunLight.target.updateMatrixWorld();
    }

    // 信号機サイクル（青20s / 黄3s / 赤18s = 41s、同一交差点コントローラーで同期／排他2相制御）
    const controllerStates = new Map();
    for (const tl of this.trafficLights) {
      const ctrlKey = `${tl.controllerId || tl.id}:${tl.phaseRole || 'main'}`;
      let evalRes = controllerStates.get(ctrlKey);
      if (!evalRes) {
        evalRes = tl.isExclusiveTwoPhase
          ? evaluateExclusiveSignalPhase(elapsedSec, tl.controllerPhaseOffset ?? tl.phaseOffset, tl.phaseRole || 'main')
          : evaluateSignalCycle(elapsedSec, tl.phaseOffset);
        controllerStates.set(ctrlKey, evalRes);
      }
      const { state, cycleIndex } = evalRes;
      tl.state = state;
      tl.cycleIndex = cycleIndex;

      if (state === 'green') {
        tl.greenMat.color.setHex(0x10ff9c);
        tl.greenMat.emissive.setHex(0x00ff88);
        tl.greenMat.emissiveIntensity = 3.2;

        tl.yellowMat.color.setHex(0x1e293b);
        tl.yellowMat.emissive.setHex(0x000000);
        tl.yellowMat.emissiveIntensity = 0;

        tl.redMat.color.setHex(0x1e293b);
        tl.redMat.emissive.setHex(0x000000);
        tl.redMat.emissiveIntensity = 0;
      } else if (state === 'yellow') {
        tl.greenMat.color.setHex(0x1e293b);
        tl.greenMat.emissive.setHex(0x000000);
        tl.greenMat.emissiveIntensity = 0;

        tl.yellowMat.color.setHex(0xffd400);
        tl.yellowMat.emissive.setHex(0xffb800);
        tl.yellowMat.emissiveIntensity = 3.4;

        tl.redMat.color.setHex(0x1e293b);
        tl.redMat.emissive.setHex(0x000000);
        tl.redMat.emissiveIntensity = 0;
      } else {
        tl.greenMat.color.setHex(0x1e293b);
        tl.greenMat.emissive.setHex(0x000000);
        tl.greenMat.emissiveIntensity = 0;

        tl.yellowMat.color.setHex(0x1e293b);
        tl.yellowMat.emissive.setHex(0x000000);
        tl.yellowMat.emissiveIntensity = 0;

        tl.redMat.color.setHex(0xff2d2d);
        tl.redMat.emissive.setHex(0xff1a1a);
        tl.redMat.emissiveIntensity = 3.6;
      }

      if (tl.greenGlow) tl.greenGlow.visible = state === 'green';
      if (tl.yellowGlow) tl.yellowGlow.visible = state === 'yellow';
      if (tl.redGlow) tl.redGlow.visible = state === 'red';
    }
  }
}
