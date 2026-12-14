export const MAX_ROAD_GRADE = 0.08;
export const ELEVATION_SMOOTH_WINDOW = 7;

function clampSegmentGrades(ys, segDist, maxGrade) {
  const n = ys.length;
  if (n < 2) return;
  const effMax = Math.max(1e-4, maxGrade - 1e-5);
  const maxIter = Math.min(2000, Math.max(400, n));

  // 対称緩和クランプ（前進・後退を均等に歩み寄らせて端点バイアスを防ぐ）
  for (let iter = 0; iter < maxIter; iter++) {
    let maxAdjust = 0;
    for (let i = 0; i < n - 1; i++) {
      const ds = segDist[i];
      if (ds <= 1e-5) continue;
      const maxDiff = effMax * ds;
      const diff = ys[i + 1] - ys[i];
      if (Math.abs(diff) > maxDiff) {
        const excess = diff - Math.sign(diff) * maxDiff;
        ys[i] += excess * 0.5;
        ys[i + 1] -= excess * 0.5;
        maxAdjust = Math.max(maxAdjust, Math.abs(excess) * 0.5);
      }
    }
    for (let i = n - 2; i >= 0; i--) {
      const ds = segDist[i];
      if (ds <= 1e-5) continue;
      const maxDiff = effMax * ds;
      const diff = ys[i + 1] - ys[i];
      if (Math.abs(diff) > maxDiff) {
        const excess = diff - Math.sign(diff) * maxDiff;
        ys[i] += excess * 0.5;
        ys[i + 1] -= excess * 0.5;
        maxAdjust = Math.max(maxAdjust, Math.abs(excess) * 0.5);
      }
    }
    if (maxAdjust < 1e-6) break;
  }

  // 最終厳密保証パス（toFixed(3)丸め後も確実に maxGrade 以下へ収める）
  const strictMax = Math.max(1e-4, maxGrade - 0.0004);
  for (let i = 0; i < n - 1; i++) {
    const ds = segDist[i];
    if (ds <= 1e-5) {
      ys[i + 1] = ys[i];
      continue;
    }
    const maxDiff = strictMax * ds;
    const diff = ys[i + 1] - ys[i];
    if (diff > maxDiff) ys[i + 1] = ys[i] + maxDiff;
    else if (diff < -maxDiff) ys[i + 1] = ys[i] - maxDiff;
  }
}

function applyMovingAveragePass(ys, windowSize) {
  const n = ys.length;
  const half = Math.max(1, Math.floor(windowSize / 2));
  const out = new Array(n);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let k = -half; k <= half; k++) {
      const idx = Math.max(0, Math.min(n - 1, i + k));
      sum += ys[idx];
    }
    out[i] = sum / (half * 2 + 1);
  }
  return out;
}

/**
 * 道路ウェイポイントの標高Y座標に対し、移動平均ローパスフィルタ（7点平滑化）と
 * 最大縦断勾配クランプ（±8.0%）を適用して急勾配スパイク・断崖を除去する。
 */
export function smoothAndClampWaypointsElevation(points, options = {}) {
  if (!Array.isArray(points) || points.length === 0) return [];
  const maxGrade = options.maxGrade ?? MAX_ROAD_GRADE;
  const windowSize = options.windowSize ?? ELEVATION_SMOOTH_WINDOW;
  const clampOnly = Boolean(options.clampOnly);

  const n = points.length;
  const segDist = new Array(Math.max(0, n - 1));
  for (let i = 0; i < n - 1; i++) {
    segDist[i] = Math.hypot((points[i + 1].x ?? 0) - (points[i].x ?? 0), (points[i + 1].z ?? 0) - (points[i].z ?? 0));
  }

  let ys = points.map((p) => (Number.isFinite(p.y) ? p.y : 0));

  if (!clampOnly && n >= 3) {
    // 1. 急勾配スパイク除去（7点移動平均 × 2パス）
    ys = applyMovingAveragePass(ys, windowSize);
    ys = applyMovingAveragePass(ys, windowSize);
    // 2. 双方向対称クランプ（±8.0%）
    clampSegmentGrades(ys, segDist, maxGrade);
    // 3. クランプ境界の角を取る仕上げ移動平均（5点 × 1パス）
    ys = applyMovingAveragePass(ys, Math.max(5, windowSize - 2));
  }

  // 4. 最終厳密クランプ
  clampSegmentGrades(ys, segDist, maxGrade);
  return ys;
}

/**
 * 点 P(px, pz) から線分 AB への最近接点と距離を求める
 */
export function pointToSegmentClosest2D(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  const t = l2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2)) : 0;
  const cx = ax + vx * t;
  const cz = az + vz * t;
  const dx = px - cx;
  const dz = pz - cz;
  const distSq = dx * dx + dz * dz;
  return { cx, cz, distSq, dist: Math.sqrt(distSq) };
}

/**
 * 2D点群 ({ x, z, y? }) の凸包を Andrew's monotone chain (CCW順) で構築する
 */
export function computeConvexHull2D(points) {
  if (!Array.isArray(points) || points.length < 3) return points ? [...points] : [];
  const sorted = [...points].sort((a, b) => (a.x !== b.x ? a.x - b.x : a.z - b.z));
  const unique = [];
  for (const p of sorted) {
    if (unique.length === 0) {
      unique.push(p);
    } else {
      const prev = unique[unique.length - 1];
      if (Math.hypot(p.x - prev.x, p.z - prev.z) > 1e-3) {
        unique.push(p);
      }
    }
  }
  if (unique.length < 3) return unique;

  const cross = (o, a, b) => (a.x - o.x) * (b.z - o.z) - (a.z - o.z) * (b.x - o.x);
  const lower = [];
  for (const p of unique) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = unique.length - 1; i >= 0; i--) {
    const p = unique[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

/**
 * 点 (px, pz) が CCW 順の凸多角形 hull の内側（insetMargin 分だけ内側）にあるか判定する
 */
export function pointInConvexPolygon2D(px, pz, hull, insetMargin = 0) {
  const m = hull?.length || 0;
  if (m < 3) return false;
  for (let i = 0; i < m; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % m];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const edgeLen = Math.hypot(ex, ez);
    if (edgeLen < 1e-6) continue;
    const crossVal = ex * (pz - a.z) - ez * (px - a.x);
    if (crossVal < insetMargin * edgeLen) return false;
  }
  return true;
}

/**
 * 凸多角形 hull に対する最短外側距離と最近接境界点を返す
 */
export function distOutsideConvexPolygon2D(px, pz, hull) {
  const m = hull?.length || 0;
  if (m < 3) return { inside: false, dist: Infinity, cx: px, cz: pz };
  if (pointInConvexPolygon2D(px, pz, hull, 0)) {
    return { inside: true, dist: 0, cx: px, cz: pz };
  }
  let best = { distSq: Infinity, dist: Infinity, cx: px, cz: pz };
  for (let i = 0; i < m; i++) {
    const a = hull[i];
    const b = hull[(i + 1) % m];
    const res = pointToSegmentClosest2D(px, pz, a.x, a.z, b.x, b.z);
    if (res.distSq < best.distSq) {
      best = res;
    }
  }
  return { inside: false, dist: best.dist, cx: best.cx, cz: best.cz };
}

export class RouteLoader {
  constructor(rawData, direction = 'outbound', options = {}) {
    this.raw = rawData;
    this.direction = direction; // 'outbound' (横浜駅西口→横浜車庫) | 'inbound' (横浜車庫→横浜駅西口)
    this.options = options;
    this.waypoints = [];
    this.stops = [];
    this.totalLength = 0;
    this.grid = new Map();
    this.cellSize = 40;
    this.drivableSegments = [];
    this.drivableGrid = new Map();
    this.drivableCellSize = 25;
    this.drivablePolygons = [];
    this._buildDirectionData();
  }

  _buildDirectionData() {
    // 往路・復路それぞれの専用JSON（route-hama7.json / route_inbound.json）をそのまま順方向で読み込む（単純反転は完全廃止）
    const srcPts = (this.raw.waypoints || []).map((p) => ({ ...p }));
    if (!this.options?.skipElevationFilter && srcPts.length >= 2) {
      const alreadyFiltered = Boolean(this.raw.meta?.elevationFiltered);
      const filteredYs = smoothAndClampWaypointsElevation(srcPts, {
        maxGrade: MAX_ROAD_GRADE,
        windowSize: ELEVATION_SMOOTH_WINDOW,
        clampOnly: alreadyFiltered,
      });
      for (let i = 0; i < srcPts.length; i++) {
        srcPts[i].y = Number(filteredYs[i].toFixed(3));
      }
    }

    let accumS = 0;
    this.waypoints = srcPts.map((p, i) => {
      if (i > 0) {
        accumS += Math.hypot(p.x - srcPts[i - 1].x, p.z - srcPts[i - 1].z);
      }
      return {
        x: p.x,
        y: p.y,
        z: p.z,
        s: accumS,
        grade: 0,
        width: p.width || 10.0,
        leftSidewalkWidth: p.leftSidewalkWidth ?? 2.6,
        rightSidewalkWidth: p.rightSidewalkWidth ?? 2.6,
        curbHeight: p.curbHeight ?? 0.16,
        curvature: p.curvature ?? 0,
        sectionTag: p.sectionTag || '',
        lanes: p.lanes || 2,
        roadName: p.roadName || '相鉄バスルート',
        highway: p.highway || 'secondary',
        isExpressway: Boolean(p.isExpressway),
        isRamp: Boolean(p.isRamp),
        isBridge: Boolean(p.isBridge),
        oneWay: Boolean(p.oneWay),
        carriageway: p.carriageway || '',
        busBayExtraLeft: Number(p.busBayExtraLeft || 0),
        tx: 0,
        tz: 1,
        rx: -1,
        rz: 0,
        heading: 0,
      };
    });

    const n = this.waypoints.length;
    this.totalLength = n > 0 ? this.waypoints[n - 1].s : 0;

    for (let i = 0; i < n; i++) {
      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(n - 1, i + 1);
      const dx = this.waypoints[i1].x - this.waypoints[i0].x;
      const dz = this.waypoints[i1].z - this.waypoints[i0].z;
      const len = Math.max(1e-5, Math.hypot(dx, dz));
      const tx = dx / len;
      const tz = dz / len;
      // Three.js座標系 (+X=右, +Z=前=south, 進行方向が(tx,tz)のとき右法線 = (-tz, tx))
      // 検証: 前方が(0, 1)(+Z)なら左は(+1,0)で右は(-1,0)! (-tz, tx) = (-1, 0) ✓
      const rx = -tz;
      const rz = tx;
      const ds = Math.max(0.5, this.waypoints[i1].s - this.waypoints[i0].s);
      const grade = (this.waypoints[i1].y - this.waypoints[i0].y) / ds;

      this.waypoints[i].tx = tx;
      this.waypoints[i].tz = tz;
      this.waypoints[i].rx = rx;
      this.waypoints[i].rz = rz;
      this.waypoints[i].grade = grade;
      this.waypoints[i].heading = Math.atan2(tx, tz);

      // 空間グリッド登録
      const gx = Math.floor(this.waypoints[i].x / this.cellSize);
      const gz = Math.floor(this.waypoints[i].z / this.cellSize);
      const key = `${gx},${gz}`;
      if (!this.grid.has(key)) this.grid.set(key, []);
      this.grid.get(key).push(i);
    }

    for (let i = 1; i < n - 1; i++) {
      let dh = (this.waypoints[i + 1].heading - this.waypoints[i - 1].heading + Math.PI) % (Math.PI * 2);
      if (dh < 0) dh += Math.PI * 2;
      dh -= Math.PI;
      const span = Math.max(0.5, this.waypoints[i + 1].s - this.waypoints[i - 1].s);
      this.waypoints[i].curvature = dh / span;
    }

    // バス停一覧を進行方向に沿って道路中心線スプライン上に正確投影
    const orderedStops = this.raw.stops || [];
    const totalLen = this.totalLength || (this.waypoints[this.waypoints.length - 1]?.s ?? 0);
    const minStopS = Math.min(6.5, totalLen * 0.5);
    const maxStopS = Math.max(minStopS, totalLen - 6.5);

    const measureSpanTurnDeg = (centerS) => {
      const a = this.sampleRoadAtS(centerS - 8);
      const b = this.sampleRoadAtS(centerS + 8);
      const dot = Math.max(-1, Math.min(1, a.tx * b.tx + a.tz * b.tz));
      return Math.acos(dot) * (180 / Math.PI);
    };

    let prevStopS = -Infinity;
    this.stops = orderedStops.map((st, idx) => {
      const hintIdx = Number.isInteger(st.waypointIndex) ? st.waypointIndex : -1;
      const proj = this.projectClosestPointOnCurve(st.x, st.z, hintIdx, 45);
      const lowerS =
        idx > 0 && Number.isFinite(prevStopS)
          ? Math.min(maxStopS, Math.max(minStopS, prevStopS + 4.0))
          : minStopS;
      let bestS = Math.max(lowerS, Math.min(maxStopS, proj.s));

      // カーブ上の停車のねじれを軽減するため、前後14m以内のより緩やかな区間を探索（専用バスベイを除く）
      let bestTurn = measureSpanTurnDeg(bestS);
      if (!st.isBusBay && bestTurn > 12) {
        const baseS = bestS;
        for (let delta = -14; delta <= 14; delta += 1) {
          const candS = Math.max(lowerS, Math.min(maxStopS, baseS + delta));
          const candTurn = measureSpanTurnDeg(candS);
          if (
            candTurn < bestTurn - 0.5 ||
            (Math.abs(candTurn - bestTurn) <= 0.5 && Math.abs(candS - baseS) < Math.abs(bestS - baseS))
          ) {
            bestTurn = candTurn;
            bestS = candS;
          }
        }
      }

      const sp = this.sampleRoadAtS(bestS);
      prevStopS = sp.s;
      const halfW = sp.leftRoadHalfWidth ?? (sp.roadHalfWidth + (sp.busBayExtraLeft || 0));
      // 停車枠幅 2.60m + 縁石クリアランス 0.15m -> 中心は左へ (halfW - 1.45m)
      const centerOffsetFromCenterline = Math.max(0.6, halfW - 1.45);
      const stopX = sp.x + sp.lx * centerOffsetFromCenterline;
      const stopZ = sp.z + sp.lz * centerOffsetFromCenterline;

      return {
        index: idx,
        id: st.id,
        name: st.name,
        reading: st.reading,
        centerX: sp.x,
        centerZ: sp.z,
        x: stopX,
        y: sp.y,
        z: stopZ,
        s: sp.s,
        waypointIndex: sp.index,
        heading: sp.heading,
        tx: sp.tx,
        tz: sp.tz,
        rx: sp.rx,
        rz: sp.rz,
        lx: sp.lx,
        lz: sp.lz,
        curbOffset: -halfW, // 縁石位置 (右法線基準でマイナスが左)
        roadHalfWidth: sp.roadHalfWidth,
        leftRoadHalfWidth: halfW,
        busBayExtraLeft: sp.busBayExtraLeft || 0,
        isBusBay: Boolean(st.isBusBay),
        isExpressway: Boolean(sp.isExpressway),
        isOrigin: idx === 0,
        isTerminal: idx === orderedStops.length - 1,
      };
    });

    this._buildDrivableUnionIndex();
    this.majorIntersections = this._buildMajorIntersections();
  }

  _buildMajorIntersections() {
    const rawInts = this.raw.intersections || [];
    const list = [];
    for (const item of rawInts) {
      if (!item) continue;
      const explicitName = item.name && String(item.name).trim();
      const fallbackCross =
        item.crossRoadName && !['市道', '交差点', '県道'].includes(String(item.crossRoadName).trim())
          ? String(item.crossRoadName).trim()
          : '';
      const label = explicitName || fallbackCross;
      if (!label) continue;

      const proj = this.projectClosestPointOnCurve(
        item.x,
        item.z,
        Number.isInteger(item.waypointIndex) ? item.waypointIndex : -1,
        40
      );
      const existing = list.find(
        (m) =>
          (item.intersectionGroupId != null && m.groupId === item.intersectionGroupId) ||
          Math.hypot(m.x - proj.x, m.z - proj.z) <= 30.0
      );
      if (existing) {
        if (!existing.nameEn && item.nameEn) existing.nameEn = item.nameEn;
        if (!existing.overheadSign && item.overheadSign) existing.overheadSign = item.overheadSign;
        if (item.pedestrianBridge) existing.pedestrianBridge = true;
        if (item.wideIntersection) existing.wideIntersection = true;
        continue;
      }

      list.push({
        name: label,
        nameEn: item.nameEn || '',
        groupId: item.intersectionGroupId ?? null,
        x: proj.x,
        z: proj.z,
        s: proj.s,
        lat: item.lat ?? null,
        lon: item.lon ?? null,
        overheadSign: item.overheadSign || '',
        pedestrianBridge: Boolean(item.pedestrianBridge),
        wideIntersection: Boolean(item.wideIntersection),
      });
    }
    return list;
  }

  _buildDrivableUnionIndex() {
    this.drivableSegments = [];
    this.drivableGrid = new Map();
    const cell = this.drivableCellSize;

    const registerSeg = (ax, az, bx, bz, halfW) => {
      if (Math.hypot(bx - ax, bz - az) < 1e-4) return;
      const segIdx = this.drivableSegments.length;
      this.drivableSegments.push({ ax, az, bx, bz, halfW });
      const pad = halfW + 3.0;
      const minGx = Math.floor((Math.min(ax, bx) - pad) / cell);
      const maxGx = Math.floor((Math.max(ax, bx) + pad) / cell);
      const minGz = Math.floor((Math.min(az, bz) - pad) / cell);
      const maxGz = Math.floor((Math.max(az, bz) + pad) / cell);
      for (let gx = minGx; gx <= maxGx; gx++) {
        for (let gz = minGz; gz <= maxGz; gz++) {
          const key = `${gx},${gz}`;
          if (!this.drivableGrid.has(key)) this.drivableGrid.set(key, []);
          this.drivableGrid.get(key).push(segIdx);
        }
      }
    };

    for (let i = 0; i < this.waypoints.length - 1; i++) {
      const a = this.waypoints[i];
      const b = this.waypoints[i + 1];
      const baseHalfW = ((a.width || 10.0) + (b.width || 10.0)) * 0.25;
      const extraL = ((a.busBayExtraLeft || 0) + (b.busBayExtraLeft || 0)) * 0.5;
      if (extraL > 0.01) {
        const rx = ((a.rx || 0) + (b.rx || 0)) * 0.5;
        const rz = ((a.rz || 0) + (b.rz || 0)) * 0.5;
        const rLen = Math.hypot(rx, rz) || 1;
        const shiftL = extraL * 0.5;
        registerSeg(
          a.x - (rx / rLen) * shiftL,
          a.z - (rz / rLen) * shiftL,
          b.x - (rx / rLen) * shiftL,
          b.z - (rz / rLen) * shiftL,
          baseHalfW + shiftL
        );
      } else {
        registerSeg(a.x, a.z, b.x, b.z, baseHalfW);
      }
    }

    for (const sr of this.raw.sideRoads || []) {
      const pts = sr.points;
      if (!pts || pts.length < 2) continue;
      const halfW = (sr.width || 7.0) * 0.5;
      for (let i = 0; i < pts.length - 1; i++) {
        registerSeg(pts[i].x, pts[i].z, pts[i + 1].x, pts[i + 1].z, halfW);
      }
    }

    if (Array.isArray(this.raw.plazaZones) && this.raw.plazaZones.length > 0) {
      const initialPolys = [];
      for (const pz of this.raw.plazaZones) {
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
          initialPolys.push({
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
      if (initialPolys.length > 0) {
        this.drivablePolygons = initialPolys;
      }
    }
  }

  setDrivablePolygons(polygons) {
    this.drivablePolygons = Array.isArray(polygons) ? polygons : [];
  }

  /**
   * 本線＋側道＋交差点合流ポリゴンの和集合(Union)に対する符号付き距離と最近接路面方向を返す
   */
  queryDrivableUnion(px, pz) {
    let minSignedDist = Infinity;
    let pushDx = 0;
    let pushDz = 0;
    const cell = this.drivableCellSize;
    const gx = Math.floor(px / cell);
    const gz = Math.floor(pz / cell);
    const seen = new Set();

    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = this.drivableGrid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const segIdx of bucket) {
          if (seen.has(segIdx)) continue;
          seen.add(segIdx);
          const seg = this.drivableSegments[segIdx];
          const res = pointToSegmentClosest2D(px, pz, seg.ax, seg.az, seg.bx, seg.bz);
          const signedDist = res.dist - seg.halfW;
          if (signedDist < minSignedDist) {
            minSignedDist = signedDist;
            pushDx = res.cx - px;
            pushDz = res.cz - pz;
          }
        }
      }
    }

    for (const poly of this.drivablePolygons) {
      if (!poly || !poly.hull || poly.hull.length < 3) continue;
      const rPad = (poly.radius || 20) + 15;
      if (Math.hypot(px - poly.centerX, pz - poly.centerZ) > rPad) continue;
      const polyRes = distOutsideConvexPolygon2D(px, pz, poly.hull);
      const signedDist = polyRes.inside ? -0.5 : polyRes.dist;
      if (signedDist < minSignedDist) {
        minSignedDist = signedDist;
        pushDx = polyRes.cx - px;
        pushDz = polyRes.cz - pz;
      }
    }

    const pushLen = Math.hypot(pushDx, pushDz);
    const pushX = pushLen > 1e-6 ? pushDx / pushLen : 0;
    const pushZ = pushLen > 1e-6 ? pushDz / pushLen : 0;
    return {
      inside: minSignedDist <= 0,
      signedDist: minSignedDist,
      pushX,
      pushZ,
    };
  }

  isPointOnDrivableRoad(px, pz, margin = 0) {
    return this.queryDrivableUnion(px, pz).signedDist <= margin;
  }

  /**
   * 距離 s [m] に基づき連続道路中心線スプラインを補間サンプリングする
   */
  sampleRoadAtS(s) {
    const wps = this.waypoints;
    if (!wps || wps.length === 0) {
      return {
        s: 0,
        x: 0,
        y: 0,
        z: 0,
        width: 10.0,
        roadHalfWidth: 5.0,
        grade: 0,
        tx: 0,
        tz: 1,
        rx: -1,
        rz: 0,
        lx: 1,
        lz: 0,
        heading: 0,
        index: 0,
      };
    }
    if (wps.length === 1) {
      const wp = wps[0];
      const width = wp.width || 10.0;
      const lx = -wp.rx;
      const lz = -wp.rz;
      return {
        s: wp.s,
        x: wp.x,
        y: wp.y,
        z: wp.z,
        width,
        roadHalfWidth: width * 0.5,
        grade: wp.grade || 0,
        tx: wp.tx,
        tz: wp.tz,
        rx: wp.rx,
        rz: wp.rz,
        lx,
        lz,
        heading: wp.heading,
        index: 0,
      };
    }

    const totalLen = this.totalLength > 0 ? this.totalLength : wps[wps.length - 1].s;
    const clampedS = Math.max(0, Math.min(totalLen, s));

    let lo = 0;
    let hi = wps.length - 2;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (wps[mid].s <= clampedS) lo = mid;
      else hi = mid - 1;
    }

    const a = wps[lo];
    const b = wps[lo + 1];
    const segLen = Math.max(1e-6, b.s - a.s);
    const t = Math.max(0, Math.min(1, (clampedS - a.s) / segLen));

    const x = a.x + (b.x - a.x) * t;
    const y = a.y + (b.y - a.y) * t;
    const z = a.z + (b.z - a.z) * t;
    const width = (a.width || 10.0) + ((b.width || 10.0) - (a.width || 10.0)) * t;
    const busBayExtraLeft = (a.busBayExtraLeft || 0) + ((b.busBayExtraLeft || 0) - (a.busBayExtraLeft || 0)) * t;
    const roadHalfWidth = width * 0.5;
    const leftRoadHalfWidth = roadHalfWidth + busBayExtraLeft;
    const grade = (a.grade || 0) + ((b.grade || 0) - (a.grade || 0)) * t;
    const curbHeight = (a.curbHeight ?? 0.16) + ((b.curbHeight ?? 0.16) - (a.curbHeight ?? 0.16)) * t;
    const curvature = (a.curvature || 0) + ((b.curvature || 0) - (a.curvature || 0)) * t;

    // 接線ベクトルを連続補間（頂点跨ぎで法線・オフセット線分が不連続にならないようにする）
    let tx = a.tx + (b.tx - a.tx) * t;
    let tz = a.tz + (b.tz - a.tz) * t;
    let tLen = Math.hypot(tx, tz);
    if (tLen < 1e-5) {
      tx = b.x - a.x;
      tz = b.z - a.z;
      tLen = Math.hypot(tx, tz);
    }
    if (tLen > 1e-6) {
      tx /= tLen;
      tz /= tLen;
    } else {
      tx = a.tx;
      tz = a.tz;
    }

    const rx = -tz;
    const rz = tx;
    const lx = -rx;
    const lz = -rz;
    const heading = Math.atan2(tx, tz);

    return {
      s: clampedS,
      x,
      y,
      z,
      width,
      roadHalfWidth,
      leftRoadHalfWidth,
      busBayExtraLeft,
      isExpressway: t < 0.5 ? Boolean(a.isExpressway) : Boolean(b.isExpressway),
      isBridge: t < 0.5 ? Boolean(a.isBridge) : Boolean(b.isBridge),
      curbHeight,
      curvature,
      grade,
      tx,
      tz,
      rx,
      rz,
      lx,
      lz,
      heading,
      index: t < 0.5 ? lo : lo + 1,
    };
  }

  /**
   * 任意座標 (px, pz) を道路中心線スプライン上の最近接点へ投影する
   */
  projectClosestPointOnCurve(px, pz, hintWaypointIdx = -1, windowPts = 60) {
    const wps = this.waypoints;
    if (!wps || wps.length === 0) {
      return { ...this.sampleRoadAtS(0), dist: 0 };
    }
    if (wps.length === 1) {
      const sp = this.sampleRoadAtS(wps[0].s);
      return { ...sp, dist: Math.hypot(px - sp.x, pz - sp.z) };
    }

    let bestDistSq = Infinity;
    let bestS = 0;

    const useHint = hintWaypointIdx >= 0 && hintWaypointIdx < wps.length;
    const startI = useHint ? Math.max(0, hintWaypointIdx - windowPts) : 0;
    const endI = useHint ? Math.min(wps.length - 2, hintWaypointIdx + windowPts) : wps.length - 2;

    for (let i = startI; i <= endI; i++) {
      const a = wps[i];
      const b = wps[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const lenSq = dx * dx + dz * dz;
      let t = 0;
      if (lenSq > 1e-8) {
        t = ((px - a.x) * dx + (pz - a.z) * dz) / lenSq;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;
      }
      const cx = a.x + dx * t;
      const cz = a.z + dz * t;
      const dSq = (px - cx) * (px - cx) + (pz - cz) * (pz - cz);
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestS = a.s + (b.s - a.s) * t;
      }
    }

    const sp = this.sampleRoadAtS(bestS);
    return {
      ...sp,
      dist: Math.sqrt(bestDistSq),
    };
  }

  getSpawnTransform() {
    const first = this.stops[0];
    const wp = this.waypoints[first?.waypointIndex || 0] || {
      x: 0,
      y: 0,
      z: 0,
      rx: -1,
      rz: 0,
      heading: 0,
      width: 10,
    };
    const halfW = (wp.width || 10) * 0.5;
    const leftLaneOffset = -(halfW - 1.75);
    return {
      x: wp.x + wp.rx * leftLaneOffset,
      y: wp.y,
      z: wp.z + wp.rz * leftLaneOffset,
      heading: wp.heading,
      s: wp.s,
      waypointIndex: first?.waypointIndex || 0,
    };
  }

  sampleRoad(x, z, hintIdx = -1, heading = null) {
    const n = this.waypoints.length;
    if (n === 0) {
      return {
        index: 0,
        s: 0,
        y: 0,
        grade: 0,
        lateralOffset: 0,
        curbDistanceLeft: 3,
        roadHalfWidth: 5,
        heading: 0,
        tx: 0,
        tz: 1,
        rx: -1,
        rz: 0,
        roadName: '',
        distToCenter: 0,
      };
    }

    const hasHeading = Number.isFinite(heading);
    const hx = hasHeading ? Math.sin(heading) : 0;
    const hz = hasHeading ? Math.cos(heading) : 1;

    const evalWaypointScore = (i, allowContPenalty) => {
      const wp = this.waypoints[i];
      const dx = x - wp.x;
      const dz = z - wp.z;
      const d2 = dx * dx + dz * dz;
      let penalty = 0;
      if (hasHeading) {
        const dot = hx * wp.tx + hz * wp.tz;
        if (dot < -0.25) penalty += 400.0;
        else if (dot < 0.25) penalty += 36.0 * (0.25 - dot);
      }
      if (allowContPenalty && hintIdx >= 0) {
        penalty += Math.abs(i - hintIdx) * 0.12;
      }
      return { d2, score: d2 + penalty };
    };

    let bestIdx = 0;
    let bestD2 = Infinity;
    let bestScore = Infinity;

    if (hintIdx >= 0 && hintIdx < n) {
      const start = Math.max(0, hintIdx - 12);
      const end = Math.min(n - 1, hintIdx + 24);
      for (let i = start; i <= end; i++) {
        const { d2, score } = evalWaypointScore(i, true);
        if (score < bestScore) {
          bestScore = score;
          bestD2 = d2;
          bestIdx = i;
        }
      }
    }

    if (bestD2 > 900 || bestScore > 300) {
      bestD2 = Infinity;
      bestScore = Infinity;
      const gx = Math.floor(x / this.cellSize);
      const gz = Math.floor(z / this.cellSize);
      let foundGrid = false;
      for (let ox = -2; ox <= 2; ox++) {
        for (let oz = -2; oz <= 2; oz++) {
          const bucket = this.grid.get(`${gx + ox},${gz + oz}`);
          if (!bucket) continue;
          foundGrid = true;
          for (const i of bucket) {
            const { d2, score } = evalWaypointScore(i, false);
            if (score < bestScore) {
              bestScore = score;
              bestD2 = d2;
              bestIdx = i;
            }
          }
        }
      }

      if (!foundGrid || bestD2 > 1600) {
        for (let i = 0; i < n; i++) {
          const { d2, score } = evalWaypointScore(i, false);
          if (score < bestScore) {
            bestScore = score;
            bestD2 = d2;
            bestIdx = i;
          }
        }
      }
    }

    // 隣接セグメント補間で滑らかな高さ・進行距離を算出
    const wp = this.waypoints[bestIdx];
    const nextIdx = Math.min(n - 1, bestIdx + 1);
    const prevIdx = Math.max(0, bestIdx - 1);
    const dx = x - wp.x;
    const dz = z - wp.z;
    const along = dx * wp.tx + dz * wp.tz;
    const lateralOffset = dx * wp.rx + dz * wp.rz; // プラス=道路中心より右, マイナス=道路中心より左

    let y = wp.y;
    let grade = wp.grade;
    let width = wp.width || 10.0;
    let busBayExtraLeft = wp.busBayExtraLeft || 0;
    let curbHeight = wp.curbHeight ?? 0.16;
    let curvature = wp.curvature || 0;
    if (along > 0 && nextIdx !== bestIdx) {
      const segLen = Math.max(0.5, this.waypoints[nextIdx].s - wp.s);
      const t = Math.min(1, along / segLen);
      y = wp.y + (this.waypoints[nextIdx].y - wp.y) * t;
      grade = wp.grade + (this.waypoints[nextIdx].grade - wp.grade) * t;
      width = (wp.width || 10.0) + ((this.waypoints[nextIdx].width || 10.0) - (wp.width || 10.0)) * t;
      busBayExtraLeft = (wp.busBayExtraLeft || 0) + ((this.waypoints[nextIdx].busBayExtraLeft || 0) - (wp.busBayExtraLeft || 0)) * t;
      curbHeight = (wp.curbHeight ?? 0.16) + ((this.waypoints[nextIdx].curbHeight ?? 0.16) - (wp.curbHeight ?? 0.16)) * t;
      curvature = (wp.curvature || 0) + ((this.waypoints[nextIdx].curvature || 0) - (wp.curvature || 0)) * t;
    } else if (along < 0 && prevIdx !== bestIdx) {
      const segLen = Math.max(0.5, wp.s - this.waypoints[prevIdx].s);
      const t = Math.min(1, -along / segLen);
      y = wp.y + (this.waypoints[prevIdx].y - wp.y) * t;
      grade = wp.grade + (this.waypoints[prevIdx].grade - wp.grade) * t;
      width = (wp.width || 10.0) + ((this.waypoints[prevIdx].width || 10.0) - (wp.width || 10.0)) * t;
      busBayExtraLeft = (wp.busBayExtraLeft || 0) + ((this.waypoints[prevIdx].busBayExtraLeft || 0) - (wp.busBayExtraLeft || 0)) * t;
      curbHeight = (wp.curbHeight ?? 0.16) + ((this.waypoints[prevIdx].curbHeight ?? 0.16) - (wp.curbHeight ?? 0.16)) * t;
      curvature = (wp.curvature || 0) + ((this.waypoints[prevIdx].curvature || 0) - (wp.curvature || 0)) * t;
    }

    const roadHalfWidth = width * 0.5;
    const leftRoadHalfWidth = roadHalfWidth + busBayExtraLeft;
    // 左側縁石までの距離: 道路左端は -leftRoadHalfWidth
    const curbDistanceLeft = lateralOffset - -leftRoadHalfWidth;

    return {
      index: bestIdx,
      s: wp.s + along,
      y,
      grade,
      lateralOffset,
      curbDistanceLeft,
      roadHalfWidth,
      leftRoadHalfWidth,
      busBayExtraLeft,
      isExpressway: Boolean(wp.isExpressway),
      isBridge: Boolean(wp.isBridge),
      curbHeight,
      curvature,
      heading: wp.heading,
      tx: wp.tx,
      tz: wp.tz,
      rx: wp.rx,
      rz: wp.rz,
      roadName: wp.roadName,
      distToCenter: Math.sqrt(bestD2),
    };
  }
}
