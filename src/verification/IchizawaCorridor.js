const EARTH_RADIUS_M = 6378137;
export const SIM_ORIGIN = { lat: 35.46585, lon: 139.62100 };

export function latLonToXZ(lat, lon) {
  const cosLat = Math.cos((SIM_ORIGIN.lat * Math.PI) / 180);
  const x = (lon - SIM_ORIGIN.lon) * (Math.PI / 180) * EARTH_RADIUS_M * cosLat;
  const z = -(lat - SIM_ORIGIN.lat) * (Math.PI / 180) * EARTH_RADIUS_M;
  return { x, z };
}

export function xzToLatLon(x, z) {
  const cosLat = Math.cos((SIM_ORIGIN.lat * Math.PI) / 180);
  const lat = SIM_ORIGIN.lat - (z / EARTH_RADIUS_M) * (180 / Math.PI);
  const lon = SIM_ORIGIN.lon + (x / (EARTH_RADIUS_M * cosLat)) * (180 / Math.PI);
  return { lat, lon };
}

/**
 * 市沢町 〜 市沢小学校入口交差点 〜 環2市沢下町 実在OSM道路中心線アンカー（下り方向）
 * 市沢小学校入口交差点角 (35.462776, 139.560485) は実在大型車旋回軌跡に合わせ円弧丸めを適用
 */
export const ICHIZAWA_CENTERLINE_GEO = [
  { lat: 35.463886, lon: 139.560233 }, // 市沢町北側（スタート手前）
  { lat: 35.463632, lon: 139.560171 },
  { lat: 35.463480, lon: 139.560148 }, // 市沢町バス停付近
  { lat: 35.463259, lon: 139.560173 },
  { lat: 35.463045, lon: 139.560280 },
  { lat: 35.462865, lon: 139.560430 }, // 市沢小学校入口交差点導入カーブ
  { lat: 35.462798, lon: 139.560545 }, // 交差点隅切り中心
  { lat: 35.462855, lon: 139.560665 }, // 交差点出口カーブ
  { lat: 35.462930, lon: 139.560805 },
  { lat: 35.463045, lon: 139.561030 },
  { lat: 35.463229, lon: 139.561327 }, // 狭隘アプローチ開始
  { lat: 35.463349, lon: 139.561523 },
  { lat: 35.463449, lon: 139.561726 },
  { lat: 35.463526, lon: 139.561936 }, // 最狭部カーブ入口
  { lat: 35.463573, lon: 139.562075 },
  { lat: 35.463612, lon: 139.562245 }, // 最狭部カーブ中腹
  { lat: 35.463638, lon: 139.562420 },
  { lat: 35.463647, lon: 139.562680 },
  { lat: 35.463647, lon: 139.562974 }, // 狭隘区間出口
  { lat: 35.463610, lon: 139.563268 },
  { lat: 35.463577, lon: 139.563529 },
  { lat: 35.463560, lon: 139.563773 }, // 環2市沢下町交差点西側
  { lat: 35.463545, lon: 139.563953 }, // 環2市沢下町交差点合流
];

/**
 * 国土地理院 基盤地図情報・実測幅員プロファイル（距離 s [m] 基準）
 * 最狭部 (s=225..315m) では車道有効幅員 6.10m・左右縁石高 0.15m とし、
 * 理論限界 (縁石+15cm) と通常運行 (縁石+40cm) の離合限界差を実物理で検証できる
 */
export const ICHIZAWA_WIDTH_PROFILE = [
  {
    s: 0,
    carriagewayWidth: 6.80,
    leftSidewalkWidth: 1.90,
    rightSidewalkWidth: 1.90,
    curbHeight: 0.15,
    elevation: 46.5,
    roadName: '川島岩間線（市沢小学校入口手前）',
    sectionTag: 'approach_start',
  },
  {
    s: 95,
    carriagewayWidth: 7.00,
    leftSidewalkWidth: 2.00,
    rightSidewalkWidth: 2.00,
    curbHeight: 0.15,
    elevation: 45.8,
    roadName: '市沢町線（市沢小学校入口手前）',
    sectionTag: 'school_approach',
  },
  {
    s: 135,
    carriagewayWidth: 7.50,
    leftSidewalkWidth: 2.20,
    rightSidewalkWidth: 2.20,
    curbHeight: 0.15,
    elevation: 45.4,
    roadName: '市沢小学校入口交差点',
    sectionTag: 'school_junction',
  },
  {
    s: 175,
    carriagewayWidth: 6.45,
    leftSidewalkWidth: 1.65,
    rightSidewalkWidth: 1.65,
    curbHeight: 0.15,
    elevation: 44.9,
    roadName: '市沢町バス停先・狭隘区間入口',
    sectionTag: 'narrow_entry',
  },
  {
    s: 225,
    carriagewayWidth: 6.10,
    leftSidewalkWidth: 1.35,
    rightSidewalkWidth: 1.35,
    curbHeight: 0.15,
    elevation: 44.1,
    roadName: '市沢小学校前・最狭部カーブ',
    sectionTag: 'pinch_zone',
  },
  {
    s: 315,
    carriagewayWidth: 6.10,
    leftSidewalkWidth: 1.35,
    rightSidewalkWidth: 1.35,
    curbHeight: 0.15,
    elevation: 42.2,
    roadName: '市沢小学校前・最狭部',
    sectionTag: 'pinch_zone',
  },
  {
    s: 365,
    carriagewayWidth: 6.85,
    leftSidewalkWidth: 1.75,
    rightSidewalkWidth: 1.75,
    curbHeight: 0.15,
    elevation: 41.0,
    roadName: '環2市沢下町接近区間',
    sectionTag: 'kan2_approach',
  },
  {
    s: 425,
    carriagewayWidth: 7.90,
    leftSidewalkWidth: 2.20,
    rightSidewalkWidth: 2.20,
    curbHeight: 0.15,
    elevation: 39.7,
    roadName: '環2市沢下町交差点',
    sectionTag: 'kan2_junction',
  },
  {
    s: 480,
    carriagewayWidth: 8.40,
    leftSidewalkWidth: 2.40,
    rightSidewalkWidth: 2.40,
    curbHeight: 0.15,
    elevation: 39.1,
    roadName: '環2市沢下町交差点',
    sectionTag: 'kan2_junction',
  },
];

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function resamplePolylineUniform(rawPts, spacing = 2.0) {
  const dense = [];
  const subSteps = 10;
  for (let i = 0; i < rawPts.length - 1; i++) {
    const p0 = rawPts[Math.max(0, i - 1)];
    const p1 = rawPts[i];
    const p2 = rawPts[i + 1];
    const p3 = rawPts[Math.min(rawPts.length - 1, i + 2)];
    for (let s = 0; s < subSteps; s++) {
      const t = s / subSteps;
      dense.push({
        x: catmullRom(p0.x, p1.x, p2.x, p3.x, t),
        z: catmullRom(p0.z, p1.z, p2.z, p3.z, t),
      });
    }
  }
  dense.push({ ...rawPts[rawPts.length - 1] });

  const cum = [0];
  for (let i = 1; i < dense.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(dense[i].x - dense[i - 1].x, dense[i].z - dense[i - 1].z));
  }
  const totalLen = cum[cum.length - 1];
  const count = Math.max(8, Math.round(totalLen / spacing));
  const out = [];
  let cursor = 0;

  for (let k = 0; k <= count; k++) {
    const targetS = (k / count) * totalLen;
    while (cursor < cum.length - 2 && cum[cursor + 1] < targetS) {
      cursor++;
    }
    const segLen = Math.max(1e-6, cum[cursor + 1] - cum[cursor]);
    const t = Math.max(0, Math.min(1, (targetS - cum[cursor]) / segLen));
    const x = dense[cursor].x + (dense[cursor + 1].x - dense[cursor].x) * t;
    const z = dense[cursor].z + (dense[cursor + 1].z - dense[cursor].z) * t;
    out.push({ x, z, s: targetS });
  }
  return out;
}

function sampleWidthProfile(profile, s) {
  if (!Array.isArray(profile) || profile.length === 0) {
    return {
      carriagewayWidth: 6.5,
      leftSidewalkWidth: 1.6,
      rightSidewalkWidth: 1.6,
      curbHeight: 0.15,
      elevation: 44.0,
      roadName: '市沢町狭隘区間',
      sectionTag: '',
    };
  }
  if (s <= profile[0].s) return { ...profile[0] };
  const last = profile[profile.length - 1];
  if (s >= last.s) return { ...last };

  for (let i = 0; i < profile.length - 1; i++) {
    const a = profile[i];
    const b = profile[i + 1];
    if (s >= a.s && s <= b.s) {
      const span = Math.max(1e-5, b.s - a.s);
      const t = (s - a.s) / span;
      const smoothT = t * t * (3 - 2 * t);
      const lerp = (va, vb) => va + (vb - va) * smoothT;
      return {
        carriagewayWidth: lerp(a.carriagewayWidth, b.carriagewayWidth),
        leftSidewalkWidth: lerp(a.leftSidewalkWidth ?? 1.8, b.leftSidewalkWidth ?? 1.8),
        rightSidewalkWidth: lerp(a.rightSidewalkWidth ?? 1.8, b.rightSidewalkWidth ?? 1.8),
        curbHeight: lerp(a.curbHeight ?? 0.15, b.curbHeight ?? 0.15),
        elevation: lerp(a.elevation ?? 44.0, b.elevation ?? 44.0),
        roadName: t < 0.5 ? a.roadName : b.roadName,
        sectionTag: t < 0.5 ? a.sectionTag || '' : b.sectionTag || '',
      };
    }
  }
  return { ...last };
}

function pointToPolylineDist(px, pz, linePts) {
  let bestDist = Infinity;
  let bestPt = { x: px, z: pz };
  for (let i = 0; i < linePts.length - 1; i++) {
    const a = linePts[i];
    const b = linePts[i + 1];
    const vx = b.x - a.x;
    const vz = b.z - a.z;
    const l2 = vx * vx + vz * vz;
    const t = l2 > 1e-8 ? Math.max(0, Math.min(1, ((px - a.x) * vx + (pz - a.z) * vz) / l2)) : 0;
    const cx = a.x + vx * t;
    const cz = a.z + vz * t;
    const d = Math.hypot(px - cx, pz - cz);
    if (d < bestDist) {
      bestDist = d;
      bestPt = { x: cx, z: cz };
    }
  }
  return { dist: bestDist, pt: bestPt };
}

/**
 * 国土地理院 基盤地図情報（道路縁・歩車道境界線ポリライン群）から
 * 各ウェイポイントの車道有効幅員・左右マージンを実測計算して反映する拡張I/F
 */
export function applyGsiRoadEdgeProfile(waypoints, gsiEdges) {
  if (!Array.isArray(waypoints) || waypoints.length === 0 || !gsiEdges) return waypoints;
  const toXZList = (arr) =>
    (arr || []).map((pt) =>
      Number.isFinite(pt.x) && Number.isFinite(pt.z) ? { x: pt.x, z: pt.z } : latLonToXZ(pt.lat, pt.lon)
    );
  const leftLine = toXZList(gsiEdges.leftEdge);
  const rightLine = toXZList(gsiEdges.rightEdge);
  if (leftLine.length < 2 || rightLine.length < 2) return waypoints;

  return waypoints.map((wp) => {
    const lRes = pointToPolylineDist(wp.x, wp.z, leftLine);
    const rRes = pointToPolylineDist(wp.x, wp.z, rightLine);
    const leftDist = Math.max(2.2, lRes.dist);
    const rightDist = Math.max(2.2, rRes.dist);
    const totalW = Number(Math.max(4.8, Math.min(16.0, leftDist + rightDist)).toFixed(3));
    return {
      ...wp,
      width: totalW,
      leftCarriageWidth: Number(leftDist.toFixed(3)),
      rightCarriageWidth: Number(rightDist.toFixed(3)),
    };
  });
}

function finalizeWaypointsWithMetrics(rawPts, baseElev) {
  const n = rawPts.length;
  let totalS = 0;
  const wps = rawPts.map((p, i) => {
    if (i > 0) {
      totalS += Math.hypot(p.x - rawPts[i - 1].x, p.z - rawPts[i - 1].z);
    }
    const { lat, lon } = xzToLatLon(p.x, p.z);
    const elev = Number.isFinite(p.elevation) ? p.elevation : baseElev + (p.y || 0);
    const y = Number((elev - baseElev).toFixed(3));
    return {
      x: Number(p.x.toFixed(2)),
      y,
      z: Number(p.z.toFixed(2)),
      s: Number(totalS.toFixed(2)),
      elevation: Number(elev.toFixed(2)),
      lat: Number(lat.toFixed(6)),
      lon: Number(lon.toFixed(6)),
      width: Number((p.width || 6.5).toFixed(3)),
      leftSidewalkWidth: Number((p.leftSidewalkWidth ?? 1.8).toFixed(2)),
      rightSidewalkWidth: Number((p.rightSidewalkWidth ?? 1.8).toFixed(2)),
      curbHeight: Number((p.curbHeight ?? 0.15).toFixed(3)),
      lanes: 2,
      roadName: p.roadName || '市沢町狭隘区間',
      highway: p.sectionTag === 'kan2_junction' ? 'primary' : 'tertiary',
      sectionTag: p.sectionTag || '',
      grade: 0,
      curvature: 0,
    };
  });

  for (let i = 0; i < n; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(n - 1, i + 1);
    const ds = Math.max(0.5, wps[i1].s - wps[i0].s);
    wps[i].grade = Number(((wps[i1].y - wps[i0].y) / ds).toFixed(4));
    const dxA = wps[i].x - wps[Math.max(0, i - 1)].x;
    const dzA = wps[i].z - wps[Math.max(0, i - 1)].z;
    const dxB = wps[Math.min(n - 1, i + 1)].x - wps[i].x;
    const dzB = wps[Math.min(n - 1, i + 1)].z - wps[i].z;
    if (i > 0 && i < n - 1) {
      const hA = Math.atan2(dxA, dzA);
      const hB = Math.atan2(dxB, dzB);
      let dh = (hB - hA + Math.PI) % (Math.PI * 2);
      if (dh < 0) dh += Math.PI * 2;
      dh -= Math.PI;
      const segDs = Math.max(0.5, (wps[i + 1].s - wps[i - 1].s) * 0.5);
      wps[i].curvature = Number((dh / segDs).toFixed(5));
    }
  }
  return wps;
}

function buildSideRoadsAndBuildings(wps, baseElev) {
  const n = wps.length;
  // 環状2号線（東端交差点で直交する幹線道路）および市沢小学校入口交差点側の枝道
  const kan2Pt = latLonToXZ(35.463545, 139.563953);
  const kan2North = latLonToXZ(35.464660, 139.564330);
  const kan2South = latLonToXZ(35.462300, 139.563250);
  const sideRoads = [
    {
      name: '環状2号線',
      width: 14.0,
      points: [kan2South, kan2Pt, kan2North].map((p) => ({
        x: Number(p.x.toFixed(2)),
        y: Number((39.1 - baseElev).toFixed(3)),
        z: Number(p.z.toFixed(2)),
      })),
    },
  ];

  // 歩道外側に沿道建物（住宅・市沢小学校校舎イメージ）を安全距離 >= 3.2m で配置
  const buildings = [];
  const seen = [];
  for (let i = 6; i < n - 6; i += 11) {
    const a = wps[i];
    const b = wps[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const len = Math.max(1e-4, Math.hypot(dx, dz));
    const tx = dx / len;
    const tz = dz / len;
    const rx = -tz;
    const rz = tx;
    const heading = Math.atan2(tx, tz);

    for (const side of [-1, 1]) {
      const swW = side < 0 ? a.leftSidewalkWidth : a.rightSidewalkWidth;
      const depth = 9.0 + ((i + (side > 0 ? 3 : 0)) % 4) * 1.4;
      const width = 10.5 + (i % 3) * 2.2;
      const distOut = a.width * 0.5 + swW + depth * 0.5 + 3.4;
      const bx = a.x + rx * side * distOut;
      const bz = a.z + rz * side * distOut;

      // 他区間道路本体・側道と重なる場所はスキップ
      let tooClose = false;
      for (let k = 0; k < n; k += 2) {
        const w = wps[k];
        if (Math.hypot(bx - w.x, bz - w.z) < w.width * 0.5 + swW + depth * 0.45) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose && Math.hypot(bx - kan2Pt.x, bz - kan2Pt.z) < 22) {
        tooClose = true;
      }
      if (!tooClose && seen.some((p) => Math.hypot(p.x - bx, p.z - bz) < 13.5)) {
        tooClose = true;
      }
      if (tooClose) continue;
      seen.push({ x: bx, z: bz });

      const palette = ['#e2e8f0', '#cbd5e1', '#d6d3d1', '#e7e5e4', '#dbeafe'];
      buildings.push({
        x: Number(bx.toFixed(2)),
        y: a.y,
        z: Number(bz.toFixed(2)),
        width: Number(width.toFixed(2)),
        depth: Number(depth.toFixed(2)),
        height: 6.8 + ((i * 7 + (side > 0 ? 5 : 2)) % 9) * 1.2,
        rotationY: heading,
        color: palette[(i + (side > 0 ? 1 : 0)) % palette.length],
        isSchool: a.sectionTag === 'pinch_zone' && side > 0,
      });
    }
  }
  return { sideRoads, buildings };
}

function buildStopsForWaypoints(wps, isInbound) {
  const totalS = wps[wps.length - 1].s;
  const specs = isInbound
    ? [
        { id: 'ichizawa_kan2_in', name: '環2市沢下町', reading: 'かんにしざわしもちょう', sRatio: 0.06 },
        {
          id: 'ichizawacho_in',
          name: '市沢町',
          reading: 'いちざわちょう',
          targetS: Math.max(0, totalS - 154),
          referenceGeo: { lat: 35.46268, lon: 139.56055 },
        },
      ]
    : [
        {
          id: 'ichizawacho_out',
          name: '市沢町',
          reading: 'いちざわちょう',
          targetS: 144,
          referenceGeo: { lat: 35.46268, lon: 139.56055 },
        },
        { id: 'ichizawa_kan2_out', name: '環2市沢下町', reading: 'かんにしざわしもちょう', sRatio: 0.94 },
      ];

  return specs.map((sp) => {
    const targetS = Number.isFinite(sp.targetS) ? sp.targetS : sp.sRatio * totalS;
    let bestIdx = 0;
    let bestDiff = Infinity;
    for (let i = 0; i < wps.length; i++) {
      const diff = Math.abs(wps[i].s - targetS);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    }
    const wp = wps[bestIdx];
    const nextWp = wps[Math.min(wps.length - 1, bestIdx + 1)];
    const prevWp = wps[Math.max(0, bestIdx - 1)];
    const heading = Math.atan2(nextWp.x - prevWp.x, nextWp.z - prevWp.z);
    const out = {
      id: sp.id,
      name: sp.name,
      reading: sp.reading,
      lat: wp.lat,
      lon: wp.lon,
      x: wp.x,
      y: wp.y,
      z: wp.z,
      s: wp.s,
      waypointIndex: bestIdx,
      heading: Number(heading.toFixed(4)),
      roadWidth: wp.width,
      matchedOsm: true,
    };
    if (sp.referenceGeo) {
      out.referenceGeo = sp.referenceGeo;
    }
    return out;
  });
}

function buildIntersections(wps, isInbound = false) {
  const totalS = wps[wps.length - 1].s;
  const targets = isInbound
    ? [
        {
          name: '市沢小学校入口交差点',
          crossRoadName: '市沢小学校入口交差点',
          tag: 'school_junction',
          targetS: Math.max(0, totalS - 136),
        },
      ]
    : [
        {
          name: '市沢小学校入口交差点',
          crossRoadName: '市沢小学校入口交差点',
          tag: 'school_junction',
          targetS: 112,
          referenceGeo: { lat: 35.46250, lon: 139.56025 },
        },
        {
          name: '環2市沢下町交差点',
          crossRoadName: '環2市沢下町交差点',
          tag: 'kan2_junction',
          targetS: 424,
        },
      ];
  return targets.map((t, idx) => {
    const targetS = Number.isFinite(t.targetS) ? t.targetS : t.sRatio * totalS;
    let bestIdx = 0;
    let bestD = Infinity;
    for (let i = 0; i < wps.length; i++) {
      const d = Math.abs(wps[i].s - targetS);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    const wp = wps[bestIdx];
    const out = {
      name: t.name,
      crossRoadName: t.crossRoadName || t.name,
      tag: t.tag,
      s: wp.s,
      x: wp.x,
      y: wp.y,
      z: wp.z,
      waypointIndex: bestIdx,
      hasSignal: true,
      phaseGroup: idx % 2,
    };
    if (t.referenceGeo) {
      out.referenceGeo = t.referenceGeo;
    }
    return out;
  });
}

/**
 * 離合検証モード用（市沢町 〜 市沢小学校入口 〜 環2市沢下町）の上下ルートJSONを生成する
 */
export function createIchizawaVerificationRoutes(options = {}) {
  const profile = options.widthProfile || ICHIZAWA_WIDTH_PROFILE;
  const gsiEdges = options.gsiEdges || null;
  const spacingM = options.spacingM ?? 2.0;

  const anchorXZ = ICHIZAWA_CENTERLINE_GEO.map((g) => latLonToXZ(g.lat, g.lon));
  const resampled = resamplePolylineUniform(anchorXZ, spacingM);
  const rawTotalLen = resampled[resampled.length - 1].s;
  const profileMaxS = profile[profile.length - 1]?.s || rawTotalLen;
  const baseElev = profile[profile.length - 1]?.elevation ?? 39.1;

  let forwardRaw = resampled.map((pt) => {
    const mappedS = (pt.s / Math.max(1, rawTotalLen)) * profileMaxS;
    const sample = sampleWidthProfile(profile, mappedS);
    return {
      x: pt.x,
      z: pt.z,
      width: sample.carriagewayWidth,
      leftSidewalkWidth: sample.leftSidewalkWidth,
      rightSidewalkWidth: sample.rightSidewalkWidth,
      curbHeight: sample.curbHeight,
      elevation: sample.elevation,
      roadName: sample.roadName,
      sectionTag: sample.sectionTag,
    };
  });

  if (gsiEdges) {
    forwardRaw = applyGsiRoadEdgeProfile(forwardRaw, gsiEdges);
  }

  const outboundWps = finalizeWaypointsWithMetrics(forwardRaw, baseElev);
  const reverseRaw = [...forwardRaw].reverse().map((p) => ({
    ...p,
    leftSidewalkWidth: p.rightSidewalkWidth,
    rightSidewalkWidth: p.leftSidewalkWidth,
  }));
  const inboundWps = finalizeWaypointsWithMetrics(reverseRaw, baseElev);

  const envOut = buildSideRoadsAndBuildings(outboundWps, baseElev);
  const envIn = buildSideRoadsAndBuildings(inboundWps, baseElev);

  const buildMeta = (wps, direction, bldgCount) => {
    let minW = Infinity;
    let minWS = 0;
    let pinchStartS = Infinity;
    let pinchEndS = -Infinity;
    for (const w of wps) {
      if (w.width < minW) {
        minW = w.width;
        minWS = w.s;
      }
      if (w.sectionTag === 'pinch_zone') {
        pinchStartS = Math.min(pinchStartS, w.s);
        pinchEndS = Math.max(pinchEndS, w.s);
      }
    }
    return {
      routeId: 'ichizawa_passing_test',
      routeNo: '検証',
      direction,
      baseElevation: baseElev,
      totalLength: wps[wps.length - 1].s,
      buildingCount: bldgCount,
      minCarriagewayWidth: Number(minW.toFixed(2)),
      minWidthS: Number(minWS.toFixed(2)),
      pinchRange: {
        startS: Number((Number.isFinite(pinchStartS) ? pinchStartS : minWS - 35).toFixed(2)),
        endS: Number((Number.isFinite(pinchEndS) ? pinchEndS : minWS + 35).toFixed(2)),
        minWidth: Number(minW.toFixed(2)),
        minWidthS: Number(minWS.toFixed(2)),
      },
      curbHeight: 0.15,
      startPoints:
        direction === 'outbound'
          ? { after_turn: 146, before_signal: 82 }
          : { default: 28 },
    };
  };

  return {
    entry: {
      id: 'ichizawa_passing_test',
      routeNo: '検証',
      title: '狭隘区間 離合テスト（市沢町〜環2市沢下町）',
      outbound: {
        destText: '環2市沢下町',
        viaBadge: '離合検証',
        sub: '市沢小学校入口経由',
        dirTitle: '下り：市沢町 → 環2市沢下町',
        dirSub: '市沢町〜市沢小学校入口交差点〜最狭部カーブ(幅員6.1m)〜環2市沢下町',
      },
      inbound: {
        destText: '市沢町',
        viaBadge: '離合検証',
        sub: '市沢小学校入口経由',
        dirTitle: '上り：環2市沢下町 → 市沢町',
        dirSub: '環2市沢下町〜最狭部カーブ(幅員6.1m)〜市沢小学校入口交差点〜市沢町',
      },
    },
    outbound: {
      meta: buildMeta(outboundWps, 'outbound', envOut.buildings.length),
      waypoints: outboundWps,
      stops: buildStopsForWaypoints(outboundWps, false),
      intersections: buildIntersections(outboundWps, false),
      sideRoads: envOut.sideRoads,
      buildings: envOut.buildings,
    },
    inbound: {
      meta: buildMeta(inboundWps, 'inbound', envIn.buildings.length),
      waypoints: inboundWps,
      stops: buildStopsForWaypoints(inboundWps, true),
      intersections: buildIntersections(inboundWps, true),
      sideRoads: envIn.sideRoads,
      buildings: envIn.buildings,
    },
  };
}
