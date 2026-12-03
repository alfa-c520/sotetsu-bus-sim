import * as THREE from 'three';

const MIRROR_DEFAULT = {
  leftProtrusion: 0.23,
  rightProtrusion: 0.28,
  minProtrusion: 0.15,
  maxProtrusion: 0.35,
};

/**
 * 市沢町〜市沢小学校入口〜環2市沢下町 基準障害物セット
 * side: -1 = 下り左側歩道, +1 = 下り右側歩道
 * curbOffsetM: 縁石基準の車道側張り出し量 (+ = 車道側へ出る, - = 歩道側へ下がる)
 */
export const DEFAULT_ICHIZAWA_OBSTACLES = [
  // === 電柱 (約30m間隔 12本: 直径0.32m [r=0.16m], 高さ12m) ===
  { id: 'pole_01', type: 'pole', label: '電柱 #01 (市沢町南)', s: 98, sOffsetM: 0, side: -1, curbOffsetM: -0.06, radius: 0.16, height: 12.0 },
  { id: 'pole_02', type: 'pole', label: '電柱 #02 (市沢小入口角)', s: 128, sOffsetM: 0, side: 1, curbOffsetM: 0.06, radius: 0.16, height: 12.0 },
  { id: 'pole_03', type: 'pole', label: '電柱 #03 (交差点出口)', s: 158, sOffsetM: 0, side: -1, curbOffsetM: 0.04, radius: 0.16, height: 12.0 },
  { id: 'pole_04', type: 'pole', label: '電柱 #04 (狭隘アプローチ)', s: 186, sOffsetM: 0, side: 1, curbOffsetM: 0.05, radius: 0.16, height: 12.0 },
  { id: 'pole_05', type: 'pole', label: '電柱 #05 (最狭S字左カーブ)', s: 214, sOffsetM: 0, side: -1, curbOffsetM: 0.08, radius: 0.16, height: 12.0 },
  { id: 'pole_06', type: 'pole', label: '電柱 #06 (最狭S字右内側)', s: 242, sOffsetM: 0, side: 1, curbOffsetM: 0.06, radius: 0.16, height: 12.0 },
  { id: 'pole_07', type: 'pole', label: '電柱 #07 (最狭ボトルネック左)', s: 270, sOffsetM: 0, side: -1, curbOffsetM: 0.08, radius: 0.16, height: 12.0 },
  { id: 'pole_08', type: 'pole', label: '電柱 #08 (最狭出口カーブ右)', s: 298, sOffsetM: 0, side: 1, curbOffsetM: 0.06, radius: 0.16, height: 12.0 },
  { id: 'pole_09', type: 'pole', label: '電柱 #09 (最狭抜口左)', s: 326, sOffsetM: 0, side: -1, curbOffsetM: 0.04, radius: 0.16, height: 12.0 },
  { id: 'pole_10', type: 'pole', label: '電柱 #10 (環2接近右)', s: 356, sOffsetM: 0, side: 1, curbOffsetM: -0.02, radius: 0.16, height: 12.0 },
  { id: 'pole_11', type: 'pole', label: '電柱 #11 (環2手前左)', s: 386, sOffsetM: 0, side: -1, curbOffsetM: -0.06, radius: 0.16, height: 12.0 },
  { id: 'pole_12', type: 'pole', label: '電柱 #12 (環2下町角右)', s: 414, sOffsetM: 0, side: 1, curbOffsetM: -0.08, radius: 0.16, height: 12.0 },

  // === カーブミラー (交差点隅切り・最狭S字見通し点: 支柱+上部鏡面 2.05m〜2.55m) ===
  { id: 'mirror_01', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (市沢小入口南角)', s: 136, sOffsetM: 0, side: 1, curbOffsetM: -0.18, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.42 },
  { id: 'mirror_02', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (市沢小入口北角)', s: 152, sOffsetM: 0, side: -1, curbOffsetM: -0.18, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.42 },
  { id: 'mirror_03', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (最狭部S字右)', s: 228, sOffsetM: 0, side: 1, curbOffsetM: -0.16, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.44 },
  { id: 'mirror_04', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (最狭部S字左)', s: 286, sOffsetM: 0, side: -1, curbOffsetM: -0.16, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.44 },
  { id: 'mirror_05', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (環2下町北角)', s: 416, sOffsetM: 0, side: -1, curbOffsetM: -0.20, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.42 },
  { id: 'mirror_06', type: 'mirror', signKind: 'mirror', label: 'カーブミラー (環2下町南角)', s: 432, sOffsetM: 0, side: 1, curbOffsetM: -0.20, radius: 0.04, height: 2.65, headYMin: 2.05, headYMax: 2.55, headProtrusionM: 0.42 },

  // === 道路標識 (支柱+上部標識板 2.00m〜2.50m) ===
  { id: 'sign_01', type: 'sign', signKind: 'speed30', label: '道路標識: 速度制限30', s: 108, sOffsetM: 0, side: -1, curbOffsetM: -0.18, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.38 },
  { id: 'sign_02', type: 'sign', signKind: 'stop', label: '道路標識: 止まれ (市沢小角)', s: 140, sOffsetM: 0, side: -1, curbOffsetM: -0.18, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.38 },
  { id: 'sign_03', type: 'sign', signKind: 'no_parking', label: '道路標識: 駐車禁止 (狭隘西)', s: 198, sOffsetM: 0, side: -1, curbOffsetM: -0.16, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.40 },
  { id: 'sign_04', type: 'sign', signKind: 'no_parking', label: '道路標識: 駐車禁止 (狭隘東)', s: 320, sOffsetM: 0, side: 1, curbOffsetM: -0.16, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.40 },
  { id: 'sign_05', type: 'sign', signKind: 'narrow', label: '道路標識: 幅員減少 (上り入口)', s: 368, sOffsetM: 0, side: 1, curbOffsetM: -0.18, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.38 },
  { id: 'sign_06', type: 'sign', signKind: 'stop', label: '道路標識: 止まれ (環2合流)', s: 419, sOffsetM: 0, side: -1, curbOffsetM: -0.20, radius: 0.038, height: 2.65, headYMin: 2.0, headYMax: 2.5, headProtrusionM: 0.38 },
];

function cloneObstacleSpec(o) {
  return { ...o };
}

function pointToSegClosest2D(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  const t = l2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2)) : 0;
  const cx = ax + vx * t;
  const cz = az + vz * t;
  return { cx, cz, dist: Math.hypot(px - cx, pz - cz) };
}

function pointInConvexPoly2D(px, pz, poly) {
  const n = poly.length;
  let pos = 0;
  let neg = 0;
  for (let i = 0; i < n; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % n];
    const cr = (b.x - a.x) * (pz - a.z) - (b.z - a.z) * (px - a.x);
    if (cr > 1e-8) pos++;
    else if (cr < -1e-8) neg++;
    if (pos > 0 && neg > 0) return false;
  }
  return true;
}

export function closestDistPolygons2D(polyA, polyB) {
  for (const pt of polyA) {
    if (pointInConvexPoly2D(pt.x, pt.z, polyB)) return { dist: 0, ptA: pt, ptB: pt };
  }
  for (const pt of polyB) {
    if (pointInConvexPoly2D(pt.x, pt.z, polyA)) return { dist: 0, ptA: pt, ptB: pt };
  }
  let bestDist = Infinity;
  let bestA = polyA[0];
  let bestB = polyB[0];
  const scan = (verts, edges, swap) => {
    for (const v of verts) {
      for (let i = 0; i < edges.length; i++) {
        const e0 = edges[i];
        const e1 = edges[(i + 1) % edges.length];
        const res = pointToSegClosest2D(v.x, v.z, e0.x, e0.z, e1.x, e1.z);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          if (!swap) {
            bestA = v;
            bestB = { x: res.cx, z: res.cz };
          } else {
            bestA = { x: res.cx, z: res.cz };
            bestB = v;
          }
        }
      }
    }
  };
  scan(polyA, polyB, false);
  scan(polyB, polyA, true);
  return { dist: bestDist, ptA: bestA, ptB: bestB };
}

export function closestDistPolygonToCircle2D(poly, cx, cz, radius) {
  if (pointInConvexPoly2D(cx, cz, poly)) {
    return { dist: 0, ptPoly: { x: cx, z: cz }, ptCircle: { x: cx, z: cz } };
  }
  let minCenterDist = Infinity;
  let bestOnPoly = poly[0];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const res = pointToSegClosest2D(cx, cz, a.x, a.z, b.x, b.z);
    if (res.dist < minCenterDist) {
      minCenterDist = res.dist;
      bestOnPoly = { x: res.cx, z: res.cz };
    }
  }
  const dirX = bestOnPoly.x - cx;
  const dirZ = bestOnPoly.z - cz;
  const dLen = Math.hypot(dirX, dirZ);
  const ptCircle =
    dLen > 1e-6
      ? { x: cx + (dirX / dLen) * Math.min(radius, dLen), z: cz + (dirZ / dLen) * Math.min(radius, dLen) }
      : { x: cx, z: cz };
  return {
    dist: Math.max(0, minCenterDist - radius),
    ptPoly: bestOnPoly,
    ptCircle,
  };
}

/**
 * 基準道路 (下り outbound RouteLoader) 上で各障害物の3Dワールド座標と2段コライダーを構築する
 */
export function resolveObstaclesOnRoute(obstacleSpecs, baseRouteLoader) {
  const list = Array.isArray(obstacleSpecs) ? obstacleSpecs : DEFAULT_ICHIZAWA_OBSTACLES;
  if (!baseRouteLoader) return [];
  const totalLen = Math.max(10, baseRouteLoader.totalLength || 470);

  return list.map((rawSpec) => {
    const spec = cloneObstacleSpec(rawSpec);
    const sEff = Math.max(2, Math.min(totalLen - 2, (spec.s || 0) + (spec.sOffsetM || 0)));
    const sp = baseRouteLoader.sampleRoadAtS(sEff);
    const side = spec.side >= 0 ? 1 : -1;
    // outVec = 歩道外側, inVec = 車道内側
    const outX = sp.rx * side;
    const outZ = sp.rz * side;
    const inX = -outX;
    const inZ = -outZ;

    const curbX = sp.x + outX * sp.roadHalfWidth;
    const curbZ = sp.z + outZ * sp.roadHalfWidth;
    const curbOffsetM = Number(spec.curbOffsetM ?? (spec.type === 'pole' ? 0.0 : -0.18));
    // curbOffsetM > 0 は車道内側へ張り出し、< 0 は歩道奥側へ後退
    const px = curbX + inX * curbOffsetM;
    const pz = curbZ + inZ * curbOffsetM;
    const py = sp.y;

    const radius = spec.radius ?? (spec.type === 'pole' ? 0.16 : 0.04);
    const height = spec.height ?? (spec.type === 'pole' ? 12.0 : 2.65);

    const colliders = [];
    if (spec.type === 'pole') {
      colliders.push({
        part: 'pole',
        kind: 'cylinder',
        cx: px,
        cz: pz,
        radius,
        yMin: 0,
        yMax: height,
      });
    } else {
      // 下段: 細い支柱円柱
      colliders.push({
        part: 'post',
        kind: 'cylinder',
        cx: px,
        cz: pz,
        radius,
        yMin: 0,
        yMax: height,
      });

      // 上段: 地上 2.0m〜2.55m 付近で車道側へ張り出す標識板・カーブミラー筐体 OBB
      const headProtrusionM = spec.headProtrusionM ?? (spec.type === 'mirror' ? 0.42 : 0.38);
      const headWidthAlongIn = spec.type === 'mirror' ? 0.42 : 0.56;
      const headThickAlongTangent = spec.type === 'mirror' ? 0.24 : 0.12;
      const centerOffsetFromPost = Math.max(0.05, headProtrusionM - headWidthAlongIn * 0.5);
      const hx = px + inX * centerOffsetFromPost;
      const hz = pz + inZ * centerOffsetFromPost;
      const hwIn = headWidthAlongIn * 0.5;
      const htTan = headThickAlongTangent * 0.5;

      const headPoly = [
        { x: hx + inX * hwIn + sp.tx * htTan, z: hz + inZ * hwIn + sp.tz * htTan },
        { x: hx - inX * hwIn + sp.tx * htTan, z: hz - inZ * hwIn + sp.tz * htTan },
        { x: hx - inX * hwIn - sp.tx * htTan, z: hz - inZ * hwIn - sp.tz * htTan },
        { x: hx + inX * hwIn - sp.tx * htTan, z: hz + inZ * hwIn - sp.tz * htTan },
      ];
      colliders.push({
        part: 'head',
        kind: 'polygon',
        poly: headPoly,
        cx: hx,
        cz: hz,
        headWidthAlongIn,
        headThickAlongTangent,
        headProtrusionM,
        yMin: spec.headYMin ?? (spec.type === 'mirror' ? 2.05 : 2.0),
        yMax: spec.headYMax ?? (spec.type === 'mirror' ? 2.55 : 2.5),
      });
    }

    return {
      ...spec,
      sEff,
      x: px,
      y: py,
      z: pz,
      tx: sp.tx,
      tz: sp.tz,
      inX,
      inZ,
      outX,
      outZ,
      heading: sp.heading,
      radius,
      height,
      colliders,
    };
  });
}

function localBoxCorners(pose, minX, maxX, minZ, maxZ) {
  const cosH = Math.cos(pose.heading);
  const sinH = Math.sin(pose.heading);
  const toW = (lx, lz) => ({
    x: pose.x + lx * cosH + lz * sinH,
    z: pose.z - lx * sinH + lz * cosH,
  });
  return [toW(minX, maxZ), toW(maxX, maxZ), toW(maxX, minZ), toW(minX, minZ)];
}

function clampMirrorVal(v, fb) {
  const n = Number.isFinite(v) ? v : fb;
  return Math.max(MIRROR_DEFAULT.minProtrusion, Math.min(MIRROR_DEFAULT.maxProtrusion, n));
}

function buildFallbackVehiclePolys(pose, spec, mirrorConfig) {
  const dim = spec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;
  const leftP = clampMirrorVal(mirrorConfig?.leftProtrusion ?? spec?.mirrors?.leftProtrusion, MIRROR_DEFAULT.leftProtrusion);
  const rightP = clampMirrorVal(mirrorConfig?.rightProtrusion ?? spec?.mirrors?.rightProtrusion, MIRROR_DEFAULT.rightProtrusion);
  return {
    bodyCorners: localBoxCorners(pose, -halfW, halfW, rearZ, frontZ),
    leftMirrorPoly: localBoxCorners(
      pose,
      halfW + Math.min(0.08, leftP * 0.5),
      halfW + leftP,
      frontZ + 0.28,
      frontZ + 0.48
    ),
    rightMirrorPoly: localBoxCorners(
      pose,
      -(halfW + rightP),
      -(halfW + Math.min(0.08, rightP * 0.5)),
      frontZ + 0.04,
      frontZ + 0.22
    ),
  };
}

function formatContactLabel(obsType, obsPart, vehiclePart) {
  if (obsType === 'pole') {
    return vehiclePart === 'body' ? '電柱接触' : 'ミラー接触(電柱)';
  }
  if (obsType === 'mirror') {
    if (vehiclePart !== 'body') return 'ミラー接触(カーブミラー)';
    return obsPart === 'head' ? 'カーブミラー接触(ルーフ肩口)' : 'カーブミラー支柱接触';
  }
  if (vehiclePart !== 'body') return 'ミラー接触(道路標識)';
  return obsPart === 'head' ? '標識接触(ルーフ肩口)' : '標識支柱接触';
}

/**
 * 車両各部位（ボディ・ルーフ肩口・左右サイドミラー先端）と全障害物コライダー間の
 * 高さ帯別 最短距離・接触判定を算出する
 */
export function computeVehicleObstacleClearance(
  pose,
  spec,
  resolvedObstacles,
  mirrorConfig = null,
  precomputedFootprint = null
) {
  if (!Array.isArray(resolvedObstacles) || resolvedObstacles.length === 0) {
    return {
      enabled: true,
      distanceM: Infinity,
      distanceCm: 999,
      isWarn: false,
      isCollision: false,
      obstacleId: null,
      obstacleType: null,
      obstacleLabel: '',
      obstaclePart: null,
      vehiclePart: null,
      contactLabel: '障害物なし',
      fromPt: { x: pose.x, z: pose.z },
      toPt: { x: pose.x, z: pose.z },
    };
  }

  const dim = spec.dimensions;
  const foot = precomputedFootprint || buildFallbackVehiclePolys(pose, spec, mirrorConfig);
  const vehParts = [
    {
      name: 'body',
      poly: foot.bodyCorners,
      yMin: dim.floorHeight ?? 0.34,
      yMax: dim.height ?? 3.04,
    },
    {
      name: 'leftMirror',
      poly: foot.leftMirrorPoly,
      yMin: 2.02,
      yMax: 2.52,
    },
    {
      name: 'rightMirror',
      poly: foot.rightMirrorPoly,
      yMin: 2.02,
      yMax: 2.52,
    },
  ];

  let best = {
    dist: Infinity,
    obs: null,
    col: null,
    vehPart: 'body',
    ptA: { x: pose.x, z: pose.z },
    ptB: { x: pose.x, z: pose.z },
  };

  for (const obs of resolvedObstacles) {
    // 簡易バウンディング距離で遠方を足切り
    if (Math.hypot(obs.x - pose.x, obs.z - pose.z) > 25.0) continue;

    for (const col of obs.colliders) {
      for (const vp of vehParts) {
        // 高さ帯オーバーラップチェック（例：地上 2.0m〜2.55m の標識板/ミラーとルーフ肩口・サイドミラー）
        if (Math.max(vp.yMin, col.yMin) > Math.min(vp.yMax, col.yMax)) continue;

        let res;
        if (col.kind === 'cylinder') {
          const cRes = closestDistPolygonToCircle2D(vp.poly, col.cx, col.cz, col.radius);
          res = { dist: cRes.dist, ptA: cRes.ptPoly, ptB: cRes.ptCircle };
        } else {
          res = closestDistPolygons2D(vp.poly, col.poly);
        }

        if (res.dist < best.dist) {
          best = {
            dist: res.dist,
            obs,
            col,
            vehPart: vp.name,
            ptA: res.ptA,
            ptB: res.ptB,
          };
        }
      }
    }
  }

  if (!best.obs) {
    return {
      enabled: true,
      distanceM: 9.99,
      distanceCm: 999,
      isWarn: false,
      isCollision: false,
      obstacleId: null,
      obstacleType: null,
      obstacleLabel: '周辺クリア',
      obstaclePart: null,
      vehiclePart: null,
      contactLabel: '周辺クリア',
      fromPt: { x: pose.x, z: pose.z },
      toPt: { x: pose.x, z: pose.z },
    };
  }

  const distM = best.dist;
  const distCm = Math.round(distM * 100);
  const isCollision = distM <= 0.015;
  const isWarn = distM < 0.30;
  return {
    enabled: true,
    distanceM: Number(distM.toFixed(3)),
    distanceCm: distCm,
    isWarn,
    isCollision,
    obstacleId: best.obs.id,
    obstacleType: best.obs.type,
    obstacleLabel: best.obs.label || best.obs.id,
    obstaclePart: best.col.part,
    vehiclePart: best.vehPart,
    contactLabel: formatContactLabel(best.obs.type, best.col.part, best.vehPart),
    fromPt: best.ptA,
    toPt: best.ptB,
  };
}

function createConcreteTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(0, 0, 64, 128);
  for (let i = 0; i < 400; i++) {
    const shade = 135 + Math.floor((i * 37) % 40);
    ctx.fillStyle = `rgb(${shade},${shade},${shade - 4})`;
    ctx.fillRect((i * 19) % 64, (i * 41) % 128, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  return tex;
}

function createSignFaceTexture(signKind) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);

  if (signKind === 'speed30') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#dc2626';
    ctx.stroke();
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('30', 64, 68);
  } else if (signKind === 'no_parking') {
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.arc(64, 64, 58, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 14;
    ctx.strokeStyle = '#dc2626';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(26, 26);
    ctx.lineTo(102, 102);
    ctx.lineWidth = 14;
    ctx.stroke();
  } else if (signKind === 'stop') {
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(10, 22);
    ctx.lineTo(118, 22);
    ctx.lineTo(64, 114);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('止まれ', 64, 58);
  } else {
    // narrow
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(64, 6);
    ctx.lineTo(122, 64);
    ctx.lineTo(64, 122);
    ctx.lineTo(6, 64);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#111827';
    ctx.stroke();
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('狭路', 64, 70);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 離合検証区間の電柱・道路標識・カーブミラーの3Dモデルと俯瞰赤丸＋張り出し枠を管理する
 */
export class IchizawaObstacleManager {
  constructor(scene, baseOutboundRouteLoader, initialObstacles = null) {
    this.scene = scene;
    this.baseRoute = baseOutboundRouteLoader;
    this.specs = (Array.isArray(initialObstacles) && initialObstacles.length > 0
      ? initialObstacles
      : DEFAULT_ICHIZAWA_OBSTACLES
    ).map(cloneObstacleSpec);
    this.baseSpecs = this.specs.map(cloneObstacleSpec);

    this.enabled = true;
    this.selectedPoleId = this.specs.find((o) => o.type === 'pole')?.id || null;

    this.rootGroup = new THREE.Group();
    this.meshGroup = new THREE.Group();
    this.overheadGroup = new THREE.Group();
    this.overheadGroup.visible = false;
    this.rootGroup.add(this.meshGroup, this.overheadGroup);
    this.scene?.add(this.rootGroup);

    const concreteTex = createConcreteTexture();
    this.materials = {
      concrete: new THREE.MeshLambertMaterial({ color: '#a8afb8', map: concreteTex }),
      steel: new THREE.MeshLambertMaterial({ color: '#475569' }),
      insulator: new THREE.MeshLambertMaterial({ color: '#f8fafc' }),
      transformer: new THREE.MeshLambertMaterial({ color: '#64748b' }),
      guyYellow: new THREE.MeshLambertMaterial({ color: '#facc15' }),
      mirrorOrange: new THREE.MeshLambertMaterial({ color: '#ea580c' }),
      mirrorGlass: new THREE.MeshLambertMaterial({ color: '#e2e8f0', emissive: '#334155', emissiveIntensity: 0.25 }),
      signFaces: new Map(),
      overheadRedFill: new THREE.MeshBasicMaterial({
        color: '#ef4444',
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthTest: false,
      }),
      overheadHeadFill: new THREE.MeshBasicMaterial({
        color: '#fb923c',
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthTest: false,
      }),
      overheadSelectedRing: new THREE.MeshBasicMaterial({
        color: '#facc15',
        side: THREE.DoubleSide,
        depthTest: false,
      }),
      overheadFrameLine: new THREE.LineBasicMaterial({
        color: '#ef4444',
        depthTest: false,
      }),
    };

    this.resolved = [];
    this.rebuild();
  }

  _getSignMaterial(signKind) {
    const k = signKind || 'speed30';
    if (!this.materials.signFaces.has(k)) {
      const tex = createSignFaceTexture(k);
      this.materials.signFaces.set(
        k,
        new THREE.MeshBasicMaterial({
          color: '#ffffff',
          map: tex,
          transparent: true,
          side: THREE.DoubleSide,
        })
      );
    }
    return this.materials.signFaces.get(k);
  }

  _clearGroup(grp) {
    while (grp.children.length > 0) {
      const child = grp.children[grp.children.length - 1];
      grp.remove(child);
      child.traverse?.((obj) => {
        if (obj.geometry) obj.geometry.dispose();
      });
    }
  }

  rebuild() {
    this._clearGroup(this.meshGroup);
    this._clearGroup(this.overheadGroup);
    this.resolved = resolveObstaclesOnRoute(this.specs, this.baseRoute);

    for (const obs of this.resolved) {
      if (obs.type === 'pole') {
        this._buildPole3D(obs);
        this._buildPoleOverheadMarker(obs);
      } else if (obs.type === 'mirror') {
        this._buildMirror3D(obs);
        this._buildHeadOverheadMarker(obs);
      } else {
        this._buildSign3D(obs);
        this._buildHeadOverheadMarker(obs);
      }
    }
  }

  _buildPole3D(obs) {
    const g = new THREE.Group();
    g.position.set(obs.x, obs.y, obs.z);

    // 実寸直径 0.32m (半径 0.16m), 高さ 12m のテーパーコンクリート電柱
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(obs.radius * 0.82, obs.radius, obs.height, 14),
      this.materials.concrete
    );
    shaft.position.y = obs.height * 0.5;
    shaft.castShadow = true;
    g.add(shaft);

    // 腕金2段 + 碍子
    for (const armY of [9.3, 10.6]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, 1.5), this.materials.steel);
      arm.position.set(0, armY, 0);
      arm.rotation.y = Math.atan2(obs.inX, obs.inZ);
      g.add(arm);
      for (const off of [-0.55, 0, 0.55]) {
        const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.14, 8), this.materials.insulator);
        ins.position.set(obs.tx * off, armY + 0.10, obs.tz * off);
        g.add(ins);
      }
    }

    // 柱上変圧器（歩道側に懸架）
    const trans = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.92, 12), this.materials.transformer);
    trans.position.set(obs.outX * 0.38, 7.35, obs.outZ * 0.38);
    g.add(trans);

    // 支線 + 黄色支線カバー（歩道側へ斜め張り）
    const guyTop = new THREE.Vector3(0, 6.2, 0);
    const guyBot = new THREE.Vector3(obs.outX * 1.15, 0.05, obs.outZ * 1.15);
    const guyLen = guyTop.distanceTo(guyBot);
    const guyMid = guyTop.clone().add(guyBot).multiplyScalar(0.5);
    const guyDir = guyBot.clone().sub(guyTop).normalize();
    const guyQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), guyDir);
    const guyCable = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, guyLen, 6), this.materials.steel);
    guyCable.position.copy(guyMid);
    guyCable.quaternion.copy(guyQuat);
    g.add(guyCable);

    const guardLen = 2.1;
    const guardMid = guyBot.clone().addScaledVector(guyDir, -guardLen * 0.5);
    const guyGuard = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, guardLen, 8), this.materials.guyYellow);
    guyGuard.position.copy(guardMid);
    guyGuard.quaternion.copy(guyQuat);
    g.add(guyGuard);

    this.meshGroup.add(g);
  }

  _buildMirror3D(obs) {
    const g = new THREE.Group();
    g.position.set(obs.x, obs.y, obs.z);

    // 支柱 (高さ 2.65m)
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(obs.radius, obs.radius, obs.height, 10),
      this.materials.mirrorOrange
    );
    post.position.y = obs.height * 0.5;
    post.castShadow = true;
    g.add(post);

    // 上部張り出しアーム & カーブミラー頭 (地上 2.05m〜2.55m)
    const headCol = obs.colliders.find((c) => c.part === 'head');
    const headY = ((headCol?.yMin ?? 2.05) + (headCol?.yMax ?? 2.55)) * 0.5;
    const armLen = (headCol?.headProtrusionM ?? 0.42);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, armLen), this.materials.steel);
    arm.position.set(obs.inX * (armLen * 0.45), headY, obs.inZ * (armLen * 0.45));
    arm.rotation.y = Math.atan2(obs.inX, obs.inZ);
    g.add(arm);

    const mirrorGroup = new THREE.Group();
    mirrorGroup.position.set(
      (headCol?.cx ?? obs.x) - obs.x,
      headY,
      (headCol?.cz ?? obs.z) - obs.z
    );
    mirrorGroup.rotation.y = obs.heading;
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.14, 16), this.materials.mirrorOrange);
    hood.rotation.x = Math.PI / 2;
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.16, 16), this.materials.mirrorGlass);
    face.rotation.x = Math.PI / 2;
    mirrorGroup.add(hood, face);
    g.add(mirrorGroup);

    this.meshGroup.add(g);
  }

  _buildSign3D(obs) {
    const g = new THREE.Group();
    g.position.set(obs.x, obs.y, obs.z);

    // 細径支柱
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(obs.radius, obs.radius, obs.height, 10),
      this.materials.steel
    );
    post.position.y = obs.height * 0.5;
    post.castShadow = true;
    g.add(post);

    // 上部標識板 (地上 2.00m〜2.50m, 車道側へ張り出し)
    const headCol = obs.colliders.find((c) => c.part === 'head');
    const headY = ((headCol?.yMin ?? 2.0) + (headCol?.yMax ?? 2.5)) * 0.5;
    const armLen = headCol?.headProtrusionM ?? 0.38;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, armLen), this.materials.steel);
    arm.position.set(obs.inX * (armLen * 0.45), headY, obs.inZ * (armLen * 0.45));
    arm.rotation.y = Math.atan2(obs.inX, obs.inZ);
    g.add(arm);

    const plateMat = this._getSignMaterial(obs.signKind);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.54), plateMat);
    board.position.set(
      (headCol?.cx ?? obs.x) - obs.x,
      headY,
      (headCol?.cz ?? obs.z) - obs.z
    );
    // 進行方向・対向方向の両面へ視認できるように向ける
    board.rotation.y = obs.heading;
    g.add(board);

    this.meshGroup.add(g);
  }

  _buildPoleOverheadMarker(obs) {
    const y = obs.y + 0.16;
    const redDotGeo = new THREE.CircleGeometry(0.28, 18);
    redDotGeo.rotateX(-Math.PI / 2);
    const dot = new THREE.Mesh(redDotGeo, this.materials.overheadRedFill);
    dot.position.set(obs.x, y, obs.z);
    dot.renderOrder = 950;
    this.overheadGroup.add(dot);

    if (obs.id === this.selectedPoleId) {
      const ringGeo = new THREE.RingGeometry(0.32, 0.44, 22);
      ringGeo.rotateX(-Math.PI / 2);
      const ring = new THREE.Mesh(ringGeo, this.materials.overheadSelectedRing);
      ring.position.set(obs.x, y + 0.01, obs.z);
      ring.renderOrder = 955;
      this.overheadGroup.add(ring);
    }
  }

  _buildHeadOverheadMarker(obs) {
    const y = obs.y + 0.15;
    // 支柱赤丸
    const postGeo = new THREE.CircleGeometry(0.16, 14);
    postGeo.rotateX(-Math.PI / 2);
    const postDot = new THREE.Mesh(postGeo, this.materials.overheadRedFill);
    postDot.position.set(obs.x, y, obs.z);
    postDot.renderOrder = 950;
    this.overheadGroup.add(postDot);

    // 上部張り出しボックスの地上投影枠
    const headCol = obs.colliders.find((c) => c.part === 'head');
    if (headCol?.poly?.length === 4) {
      const pts = headCol.poly;
      const fillGeo = new THREE.BufferGeometry();
      const fillPos = new Float32Array([
        pts[0].x, y, pts[0].z,
        pts[1].x, y, pts[1].z,
        pts[2].x, y, pts[2].z,
        pts[3].x, y, pts[3].z,
      ]);
      fillGeo.setAttribute('position', new THREE.BufferAttribute(fillPos, 3));
      fillGeo.setIndex([0, 1, 2, 0, 2, 3]);
      const fillMesh = new THREE.Mesh(fillGeo, this.materials.overheadHeadFill);
      fillMesh.renderOrder = 951;
      this.overheadGroup.add(fillMesh);

      const lineGeo = new THREE.BufferGeometry();
      const linePos = new Float32Array(8 * 3);
      for (let i = 0; i < 4; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % 4];
        linePos[i * 6] = a.x;
        linePos[i * 6 + 1] = y + 0.01;
        linePos[i * 6 + 2] = a.z;
        linePos[i * 6 + 3] = b.x;
        linePos[i * 6 + 4] = y + 0.01;
        linePos[i * 6 + 5] = b.z;
      }
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      const frame = new THREE.LineSegments(lineGeo, this.materials.overheadFrameLine);
      frame.renderOrder = 952;
      this.overheadGroup.add(frame);
    }
  }

  getPoles() {
    return this.specs.filter((o) => o.type === 'pole').map(cloneObstacleSpec);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    this.rootGroup.visible = this.enabled;
  }

  setSelectedPoleId(poleId) {
    if (this.selectedPoleId !== poleId) {
      this.selectedPoleId = poleId;
      this.rebuild();
    }
  }

  updatePoleConfig(poleId, patch = {}) {
    const idx = this.specs.findIndex((o) => o.id === poleId);
    if (idx < 0) return null;
    if (Number.isFinite(patch.curbOffsetM)) {
      this.specs[idx].curbOffsetM = Math.max(-0.35, Math.min(0.80, Number(patch.curbOffsetM)));
    }
    if (Number.isFinite(patch.sOffsetM)) {
      this.specs[idx].sOffsetM = Math.max(-15.0, Math.min(15.0, Number(patch.sOffsetM)));
    }
    this.selectedPoleId = poleId;
    this.rebuild();
    return this.resolved[idx];
  }

  resetConfigs() {
    this.specs = this.baseSpecs.map(cloneObstacleSpec);
    this.rebuild();
  }

  exportConfigJson() {
    return JSON.stringify({ obstacles: this.specs }, null, 2);
  }

  updateVisuals(isTopDown = false, masterOverlayVisible = true) {
    this.rootGroup.visible = this.enabled;
    this.overheadGroup.visible = Boolean(this.enabled && isTopDown && masterOverlayVisible);
  }

  dispose() {
    this._clearGroup(this.meshGroup);
    this._clearGroup(this.overheadGroup);
    this.scene?.remove(this.rootGroup);
    for (const [key, val] of Object.entries(this.materials)) {
      if (key === 'signFaces') {
        for (const m of val.values()) {
          m.map?.dispose?.();
          m.dispose?.();
        }
      } else {
        val?.map?.dispose?.();
        val?.dispose?.();
      }
    }
  }
}
