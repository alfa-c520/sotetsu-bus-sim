import { BUS_SPECS } from '../vehicles/BusSpecs.js';
import {
  computeBusFootprint,
  closestDistBetweenConvexPolygons2D,
  localToWorldXZ,
} from './PassingVerificationManager.js';

export const YOKOHAMA_DEPOT_META = {
  id: 'yokohama_depot_parking',
  name: '相鉄バス 横浜営業所',
  address: '横浜市保土ケ谷区峰沢町112-1',
  lat: 35.4682,
  lon: 139.5858,
  yardBounds: {
    minX: -66,
    maxX: 64,
    minZ: -46,
    maxZ: 46,
  },
  approachBounds: {
    minX: 63.5,
    maxX: 96,
    minZ: -41,
    maxZ: -17,
  },
};

// 北東側進入道路から東側敷地ゲート（x=+64, z∈[-35,-19]）へアプローチする初期位置
export const DEPOT_SPAWN_POSE = {
  x: 74.0,
  y: 0,
  z: -31.2,
  heading: -1.18,
};

export const DEPOT_STALL_SIZE = {
  width: 3.40,
  length: 11.40,
};

function normalizeAngleRad(a) {
  let r = a % (Math.PI * 2);
  if (r > Math.PI) r -= Math.PI * 2;
  if (r <= -Math.PI) r += Math.PI * 2;
  return r;
}

function makeBoxPolygon(cx, cz, width, length, heading = 0) {
  const cosH = Math.cos(heading);
  const sinH = Math.sin(heading);
  const hw = width * 0.5;
  const hl = length * 0.5;
  const local = [
    [-hw, hl],
    [hw, hl],
    [hw, -hl],
    [-hw, -hl],
  ];
  return local.map(([lx, lz]) => ({
    x: cx + lx * cosH + lz * sinH,
    z: cz - lx * sinH + lz * cosH,
  }));
}

function linkNeighborRow(stallsInRow) {
  for (let i = 0; i < stallsInRow.length; i++) {
    const neighbors = [];
    if (i > 0) neighbors.push(stallsInRow[i - 1].id);
    if (i < stallsInRow.length - 1) neighbors.push(stallsInRow[i + 1].id);
    stallsInRow[i].neighborIds = neighbors;
  }
}

/**
 * 横浜営業所の実寸駐車枠（A〜Dブロック 合計26枠）を生成する
 */
export function createYokohamaDepotStalls() {
  const { width, length } = DEPOT_STALL_SIZE;
  const stalls = [];

  const pushStall = (spec) => {
    const corners = makeBoxPolygon(spec.x, spec.z, width, length, spec.heading);
    const stall = {
      width,
      length,
      neighborIds: [],
      corners,
      ...spec,
    };
    stalls.push(stall);
    return stall;
  };

  // A. メイン車庫・中央大型ブロック（南東向き並列＋対向向かい合わせ配置）
  const thetaA = 0.35;
  const pitchA = 3.55;
  const rowCos = Math.cos(thetaA);
  const rowSin = Math.sin(thetaA);

  // A 手前側列（8枠: A-01〜A-08、北西向き・奥側列と向かい合わせ）
  const aFrontRow = [];
  for (let i = 0; i < 8; i++) {
    aFrontRow.push(
      pushStall({
        id: `A-${String(i + 1).padStart(2, '0')}`,
        area: 'A',
        group: 'main',
        areaLabel: 'メイン車庫・中央手前列',
        x: Number((13.0 + i * pitchA * rowCos).toFixed(3)),
        z: Number((37.5 - i * pitchA * rowSin).toFixed(3)),
        heading: Number((thetaA - Math.PI).toFixed(4)),
      })
    );
  }
  linkNeighborRow(aFrontRow);

  // A 奥側列（5枠: A-09〜A-13、南東向き・手前側列と向かい合わせ）
  const aBackRow = [];
  for (let i = 0; i < 5; i++) {
    aBackRow.push(
      pushStall({
        id: `A-${String(9 + i).padStart(2, '0')}`,
        area: 'A',
        group: 'main',
        areaLabel: 'メイン車庫・中央奥列',
        x: Number((8.0 + i * pitchA * rowCos).toFixed(3)),
        z: Number((10.0 - i * pitchA * rowSin).toFixed(3)),
        heading: Number(thetaA.toFixed(4)),
      })
    );
  }
  linkNeighborRow(aBackRow);

  // B. メイン車庫・南西端ブロック（建物南壁沿い斜め並列 3枠: B-01〜B-03）
  const bRow = [];
  for (let i = 0; i < 3; i++) {
    bRow.push(
      pushStall({
        id: `B-${String(i + 1).padStart(2, '0')}`,
        area: 'B',
        group: 'main',
        areaLabel: 'メイン車庫・建物南側',
        x: Number((-34.0 + i * 3.9).toFixed(3)),
        z: 8.2,
        heading: 0.42,
      })
    );
  }
  linkNeighborRow(bRow);

  // C. メイン車庫・南側ブロック（南西フェンス沿い並列 4枠: C-01〜C-04）
  const cRow = [];
  for (let i = 0; i < 4; i++) {
    cRow.push(
      pushStall({
        id: `C-${String(i + 1).padStart(2, '0')}`,
        area: 'C',
        group: 'main',
        areaLabel: 'メイン車庫・南フェンス沿い',
        x: Number((-36.0 + i * 3.8).toFixed(3)),
        z: 37.5,
        heading: Number((-Math.PI + 0.25).toFixed(4)),
      })
    );
  }
  linkNeighborRow(cRow);

  // D. 第2駐車場（敷地北西・左上の奥まったエリア 6枠: D-01〜D-06、背面に実寸フェンス）
  const dRow = [];
  for (let i = 0; i < 6; i++) {
    dRow.push(
      pushStall({
        id: `D-${String(i + 1).padStart(2, '0')}`,
        area: 'D',
        group: 'lot2',
        areaLabel: '第2駐車場（北西奥・背面フェンス）',
        x: Number((-58.5 + i * 3.55).toFixed(3)),
        z: -38.8,
        heading: 0,
      })
    );
  }
  linkNeighborRow(dRow);

  return stalls;
}

/**
 * 横浜営業所敷地内のコリジョン付き障害物・建物・第2駐車場背面フェンス・外周フェンスを生成する
 */
export function createYokohamaDepotObstacles() {
  const specs = [
    {
      id: 'office_building',
      kind: 'building',
      label: '営業所庁舎・整備工場棟',
      isBackFence: false,
      cx: -26.0,
      cz: -8.0,
      width: 24.0,
      depth: 18.0,
      height: 7.6,
      rotationY: 0,
    },
    {
      id: 'staff_carpark',
      kind: 'carpark',
      label: '中央 乗用車駐車場・縁石',
      isBackFence: false,
      cx: 8.0,
      cz: -11.0,
      width: 28.0,
      depth: 12.0,
      height: 1.5,
      rotationY: 0,
    },
    {
      id: 'wash_fuel_island',
      kind: 'facility',
      label: '洗車機・給油所アイランド',
      isBackFence: false,
      cx: 51.5,
      cz: -7.5,
      width: 13.0,
      depth: 7.0,
      height: 4.6,
      rotationY: 0,
    },
    // 第2駐車場背面の実寸フェンス壁コライダー（D-01〜D-06後端 z=-44.5 から 1.0m 後方）
    {
      id: 'lot2_back_fence',
      kind: 'back_fence',
      label: '第2駐車場 背面フェンス',
      isBackFence: true,
      cx: -49.75,
      cz: -45.85,
      width: 31.5,
      depth: 0.7,
      height: 2.4,
      rotationY: 0,
    },
    // 北側フェンス（第2駐車場より東側）
    {
      id: 'north_fence',
      kind: 'fence',
      label: '北側外周フェンス',
      isBackFence: true,
      cx: 15.0,
      cz: -45.85,
      width: 98.0,
      depth: 0.7,
      height: 2.2,
      rotationY: 0,
    },
    // 西側外周フェンス
    {
      id: 'west_fence',
      kind: 'fence',
      label: '西側外周フェンス',
      isBackFence: false,
      cx: -66.35,
      cz: 0,
      width: 0.7,
      depth: 92.4,
      height: 2.2,
      rotationY: 0,
    },
    // 南側外周フェンス
    {
      id: 'south_fence',
      kind: 'fence',
      label: '南側外周フェンス',
      isBackFence: true,
      cx: -1.0,
      cz: 46.35,
      width: 130.0,
      depth: 0.7,
      height: 2.2,
      rotationY: 0,
    },
    // 東側外周フェンス（北半分・ゲートより北）
    {
      id: 'east_fence_north',
      kind: 'fence',
      label: '東側ゲート北フェンス',
      isBackFence: false,
      cx: 64.35,
      cz: -40.5,
      width: 0.7,
      depth: 11.0,
      height: 2.2,
      rotationY: 0,
    },
    // 東側外周フェンス（南半分・ゲートより南）
    {
      id: 'east_fence_south',
      kind: 'fence',
      label: '東側ゲート南フェンス',
      isBackFence: false,
      cx: 64.35,
      cz: 13.5,
      width: 0.7,
      depth: 65.0,
      height: 2.2,
      rotationY: 0,
    },
  ];

  return specs.map((o) => ({
    ...o,
    polygon: makeBoxPolygon(o.cx, o.cz, o.width, o.depth, o.rotationY),
  }));
}

/**
 * BusPhysics / HUDController 互換の横浜営業所構内フラットエリア定義
 */
export class DepotYardRoute {
  constructor() {
    this.isDepotYard = true;
    this.direction = 'outbound';
    this.stops = [];
    this.majorIntersections = [];
    this.totalLength = 120;
    this.raw = {
      meta: {
        routeNo: '横浜車庫',
        routeName: '横浜営業所 車庫入れ',
      },
      waypoints: [],
      stops: [],
      intersections: [],
    };
    this.waypoints = [
      {
        x: 74,
        y: 0,
        z: -31.2,
        s: 0,
        width: 130,
        tx: Math.sin(DEPOT_SPAWN_POSE.heading),
        tz: Math.cos(DEPOT_SPAWN_POSE.heading),
        rx: -Math.cos(DEPOT_SPAWN_POSE.heading),
        rz: Math.sin(DEPOT_SPAWN_POSE.heading),
        heading: DEPOT_SPAWN_POSE.heading,
        grade: 0,
        curbHeight: 0,
        roadName: '相鉄バス 横浜営業所 進入路',
      },
      {
        x: 0,
        y: 0,
        z: 0,
        s: 120,
        width: 130,
        tx: Math.sin(DEPOT_SPAWN_POSE.heading),
        tz: Math.cos(DEPOT_SPAWN_POSE.heading),
        rx: -Math.cos(DEPOT_SPAWN_POSE.heading),
        rz: Math.sin(DEPOT_SPAWN_POSE.heading),
        heading: DEPOT_SPAWN_POSE.heading,
        grade: 0,
        curbHeight: 0,
        roadName: '相鉄バス 横浜営業所 構内',
      },
    ];
  }

  getSpawnTransform() {
    return {
      x: DEPOT_SPAWN_POSE.x,
      y: 0,
      z: DEPOT_SPAWN_POSE.z,
      heading: DEPOT_SPAWN_POSE.heading,
      waypointIndex: 0,
    };
  }

  sampleRoad(x = 0, z = 0) {
    const inApproach = x > 63.5;
    return {
      index: inApproach ? 0 : 1,
      x,
      y: 0,
      z,
      s: inApproach ? 10 : 65,
      tx: Math.sin(DEPOT_SPAWN_POSE.heading),
      tz: Math.cos(DEPOT_SPAWN_POSE.heading),
      rx: 1,
      rz: 0,
      heading: DEPOT_SPAWN_POSE.heading,
      grade: 0,
      width: 130,
      roadHalfWidth: 65,
      leftRoadHalfWidth: 65,
      leftSidewalkWidth: 0,
      rightSidewalkWidth: 0,
      curbHeight: 0,
      curvature: 0,
      isExpressway: false,
      isRamp: false,
      isBridge: false,
      busBayExtraLeft: 0,
      roadName: inApproach ? '横浜営業所 北東進入路' : '横浜営業所 構内',
      latDist: 0,
      signedLatDist: 0,
    };
  }

  sampleRoadAtS() {
    return this.sampleRoad(0, 0);
  }

  isPointOnDrivableRoad(x, z, margin = 0) {
    const yb = YOKOHAMA_DEPOT_META.yardBounds;
    const ab = YOKOHAMA_DEPOT_META.approachBounds;
    const inYard =
      x >= yb.minX - margin &&
      x <= yb.maxX + margin &&
      z >= yb.minZ - margin &&
      z <= yb.maxZ + margin;
    const inApp =
      x >= ab.minX - margin &&
      x <= ab.maxX + margin &&
      z >= ab.minZ - margin &&
      z <= ab.maxZ + margin;
    return inYard || inApp;
  }

  queryDrivableUnion(x, z) {
    const inside = this.isPointOnDrivableRoad(x, z, 0);
    if (inside) {
      return { signedDist: -5.0, pushX: 0, pushZ: 0 };
    }
    const cx = 0;
    const cz = 0;
    const dx = cx - x;
    const dz = cz - z;
    const len = Math.max(1e-4, Math.hypot(dx, dz));
    return {
      signedDist: 1.5,
      pushX: dx / len,
      pushZ: dz / len,
    };
  }
}

/**
 * 駐車枠中心座標へ他車バス（後輪軸基準）を配置するポーズを計算する
 */
export function computeParkedBusPoseForStall(stall, spec, flipped = false) {
  const dim = spec.dimensions;
  const centerLocalZ = (dim.wheelbase + dim.frontOverhang - dim.rearOverhang) * 0.5;
  const heading = flipped ? normalizeAngleRad(stall.heading + Math.PI) : stall.heading;
  return {
    x: stall.x - Math.sin(heading) * centerLocalZ,
    y: 0,
    z: stall.z - Math.cos(heading) * centerLocalZ,
    heading,
    steerAngle: 0,
  };
}

/**
 * 全26枠からランダムに 2〜4枠だけを空き枠とし、残り約85〜92%へエルガ/エアロスターを配置する
 */
export function generateDepotParkingLayout(areaFilter = 'all', rng = Math.random) {
  const filter = areaFilter === 'main' || areaFilter === 'lot2' ? areaFilter : 'all';
  const stalls = createYokohamaDepotStalls();
  const emptyCount = Math.min(4, Math.max(2, 2 + Math.floor(rng() * 3)));

  // 指定入庫枠の候補（可能な限り両隣に他車がある中間枠を優先）
  const areaFiltered = stalls.filter((s) => filter === 'all' || s.group === filter);
  const middleCandidates = areaFiltered.filter((s) => (s.neighborIds?.length || 0) >= 2);
  const targetPool = middleCandidates.length > 0 ? middleCandidates : areaFiltered;
  const targetStall = targetPool[Math.floor(rng() * targetPool.length)];

  // 追加の空き枠は、指定入庫枠の両隣（neighborIds）を避けて選び、歯抜け入庫を保証する
  const forbiddenIds = new Set([targetStall.id, ...(targetStall.neighborIds || [])]);
  const otherPool = stalls.filter((s) => !forbiddenIds.has(s.id));
  for (let i = otherPool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [otherPool[i], otherPool[j]] = [otherPool[j], otherPool[i]];
  }
  const emptyStallIds = [targetStall.id];
  for (let i = 0; i < emptyCount - 1 && i < otherPool.length; i++) {
    emptyStallIds.push(otherPool[i].id);
  }
  const emptySet = new Set(emptyStallIds);

  const parkedBuses = [];
  for (const stall of stalls) {
    if (emptySet.has(stall.id)) continue;
    const busId = rng() < 0.5 ? 'erga' : 'aerostar';
    const spec = BUS_SPECS[busId];
    const flipped = rng() < 0.25;
    const basePose = computeParkedBusPoseForStall(stall, spec, flipped);
    const latJitter = (rng() - 0.5) * 0.14;
    const lonJitter = (rng() - 0.5) * 0.24;
    const yawJitter = (rng() - 0.5) * 0.035;
    const heading = normalizeAngleRad(basePose.heading + yawJitter);
    const cosH = Math.cos(heading);
    const sinH = Math.sin(heading);
    const pose = {
      x: basePose.x + latJitter * cosH + lonJitter * sinH,
      y: 0,
      z: basePose.z - latJitter * sinH + lonJitter * cosH,
      heading,
      steerAngle: 0,
    };
    const footprint = computeBusFootprint(pose, spec);
    parkedBuses.push({
      stallId: stall.id,
      area: stall.area,
      group: stall.group,
      busId,
      spec,
      flipped,
      pose,
      footprint,
    });
  }

  return {
    areaFilter: filter,
    stalls,
    emptyStallIds,
    emptyStalls: stalls.filter((s) => emptySet.has(s.id)),
    targetStallId: targetStall.id,
    targetStall,
    parkedBuses,
  };
}

/**
 * 自車と左右隣接バス（ボディ・ミラー）・第2駐車場背面フェンス・その他施設までの最短水平距離を計算する
 */
export function computeDepotClearances(egoPose, egoSpec, layout, obstacles, mirrorConfig = null) {
  const egoFoot = computeBusFootprint(egoPose, egoSpec, mirrorConfig);
  const dim = egoSpec.dimensions;
  const halfW = dim.width * 0.5;
  const rearZ = -dim.rearOverhang;
  const frontZ = dim.wheelbase + dim.frontOverhang;

  // 1) 隣接他車バス最短距離（ボディ＆ミラー vs 他車ボディ＆ミラー）
  const egoParts = [
    { poly: egoFoot.bodyCorners, label: '車体' },
    { poly: egoFoot.leftMirrorPoly, label: '左ミラー' },
    { poly: egoFoot.rightMirrorPoly, label: '右ミラー' },
  ];

  let adjBest = {
    distanceM: Infinity,
    distanceCm: 999,
    stallId: '',
    side: 'center',
    partLabel: '隣接バスなし',
    isCollision: false,
    isDanger: false,
    fromPt: null,
    toPt: null,
  };

  const cosE = Math.cos(egoPose.heading);
  const sinE = Math.sin(egoPose.heading);

  for (const pb of layout?.parkedBuses || []) {
    // 粗距離チェックで遠方を除外（計算負荷軽減）
    if (Math.hypot(pb.pose.x - egoPose.x, pb.pose.z - egoPose.z) > 22) continue;
    const pbFoot = pb.footprint;
    const targetPolys = [
      pbFoot.bodyCorners,
      pbFoot.leftMirrorPoly,
      pbFoot.rightMirrorPoly,
    ];
    for (const ep of egoParts) {
      for (const tp of targetPolys) {
        const res = closestDistBetweenConvexPolygons2D(ep.poly, tp);
        if (res.dist < adjBest.distanceM) {
          // 自車ローカル座標から左右どちら側のバスか判定
          const dx = res.ptB.x - egoPose.x;
          const dz = res.ptB.z - egoPose.z;
          const localX = dx * cosE - dz * sinE;
          const localZ = dx * sinE + dz * cosE;
          let side = 'center';
          if (localX > 0.2) side = 'left';
          else if (localX < -0.2) side = 'right';
          else if (localZ > frontZ * 0.5) side = 'front';
          else side = 'rear';

          const sideText =
            side === 'left'
              ? '左側バス'
              : side === 'right'
                ? '右側バス'
                : side === 'front'
                  ? '前方バス'
                  : '後方バス';

          adjBest = {
            distanceM: Number(res.dist.toFixed(3)),
            distanceCm: Math.max(0, Math.round(res.dist * 100)),
            stallId: pb.stallId,
            side,
            partLabel: `${sideText}(${pb.stallId}) / ${ep.label}`,
            isCollision: res.dist <= 0.005,
            isDanger: res.dist < 0.30,
            fromPt: res.ptA,
            toPt: res.ptB,
          };
        }
      }
    }
  }

  // 2) 車体後端（リアバンパー・左右後角）から背面フェンスまでの最短距離
  const rearEdgePoly = [
    localToWorldXZ(egoPose, halfW, rearZ),
    localToWorldXZ(egoPose, -halfW, rearZ),
    localToWorldXZ(egoPose, -halfW, rearZ + 0.35),
    localToWorldXZ(egoPose, halfW, rearZ + 0.35),
  ];

  let backFenceBest = {
    distanceM: Infinity,
    distanceCm: 999,
    targetLabel: '背面フェンスなし',
    busPartLabel: '後端バンパー',
    isCollision: false,
    isDanger: false,
    fromPt: null,
    toPt: null,
  };

  let obsBest = {
    distanceM: Infinity,
    distanceCm: 999,
    targetLabel: '構内施設なし',
    busPartLabel: '車体',
    isCollision: false,
    isDanger: false,
    fromPt: null,
    toPt: null,
  };

  for (const obs of obstacles || []) {
    if (obs.isBackFence) {
      const rearRes = closestDistBetweenConvexPolygons2D(rearEdgePoly, obs.polygon);
      if (rearRes.dist < backFenceBest.distanceM) {
        backFenceBest = {
          distanceM: Number(rearRes.dist.toFixed(3)),
          distanceCm: Math.max(0, Math.round(rearRes.dist * 100)),
          targetLabel: obs.label,
          busPartLabel: '車体後端・尻振り角',
          isCollision: rearRes.dist <= 0.005,
          isDanger: rearRes.dist < 0.35,
          fromPt: rearRes.ptA,
          toPt: rearRes.ptB,
        };
      }
    }

    for (const ep of egoParts) {
      const res = closestDistBetweenConvexPolygons2D(ep.poly, obs.polygon);
      if (res.dist < obsBest.distanceM) {
        obsBest = {
          distanceM: Number(res.dist.toFixed(3)),
          distanceCm: Math.max(0, Math.round(res.dist * 100)),
          targetLabel: obs.label,
          busPartLabel: ep.label,
          isCollision: res.dist <= 0.005,
          isDanger: res.dist < 0.30,
          fromPt: res.ptA,
          toPt: res.ptB,
        };
      }
    }
  }

  // 最接近（警告HUD用）
  const cands = [];
  if (Number.isFinite(adjBest.distanceM)) {
    cands.push({
      distanceM: adjBest.distanceM,
      distanceCm: adjBest.distanceCm,
      targetLabel: `隣接バス ${adjBest.stallId}`,
      busPartLabel: adjBest.partLabel,
      isCollision: adjBest.isCollision,
      isDanger: adjBest.isDanger,
    });
  }
  if (Number.isFinite(backFenceBest.distanceM)) {
    cands.push({
      distanceM: backFenceBest.distanceM,
      distanceCm: backFenceBest.distanceCm,
      targetLabel: backFenceBest.targetLabel,
      busPartLabel: backFenceBest.busPartLabel,
      isCollision: backFenceBest.isCollision,
      isDanger: backFenceBest.isDanger,
    });
  }
  if (Number.isFinite(obsBest.distanceM)) {
    cands.push({
      distanceM: obsBest.distanceM,
      distanceCm: obsBest.distanceCm,
      targetLabel: obsBest.targetLabel,
      busPartLabel: obsBest.busPartLabel,
      isCollision: obsBest.isCollision,
      isDanger: obsBest.isDanger,
    });
  }
  cands.sort((a, b) => a.distanceM - b.distanceM);
  const nearestAny = cands[0] || {
    distanceM: Infinity,
    distanceCm: 999,
    targetLabel: '',
    busPartLabel: '',
    isCollision: false,
    isDanger: false,
  };

  return {
    adjacentBus: adjBest,
    backFence: backFenceBest,
    otherObstacle: obsBest,
    nearestAny,
    hasAnyCollision: adjBest.isCollision || obsBest.isCollision,
  };
}

/**
 * 指定枠（または他の空き枠）への車庫入れ完了判定
 */
export function evaluateDepotParkingCompletion(egoPose, egoSpec, targetStall, emptyStalls = [], state = {}) {
  const egoFoot = computeBusFootprint(egoPose, egoSpec);
  const candidates = [];
  if (targetStall) candidates.push(targetStall);
  for (const st of emptyStalls || []) {
    if (!targetStall || st.id !== targetStall.id) candidates.push(st);
  }

  const checkStallFit = (stall) => {
    const cosS = Math.cos(stall.heading);
    const sinS = Math.sin(stall.heading);
    const halfW = stall.width * 0.5 + 0.06;
    const halfL = stall.length * 0.5 + 0.12;
    let maxLatOver = 0;
    let maxLonOver = 0;
    let insideAll = true;
    for (const c of egoFoot.bodyCorners) {
      const dx = c.x - stall.x;
      const dz = c.z - stall.z;
      const lx = dx * cosS - dz * sinS;
      const lz = dx * sinS + dz * cosS;
      const overX = Math.max(0, Math.abs(lx) - halfW);
      const overZ = Math.max(0, Math.abs(lz) - halfL);
      maxLatOver = Math.max(maxLatOver, overX);
      maxLonOver = Math.max(maxLonOver, overZ);
      if (overX > 0 || overZ > 0) insideAll = false;
    }

    // 向き誤差（頭入れ/ケツ入れ両方許可するため π の整数倍を除いた最小差 <= 3.0°）
    const d1 = Math.abs(normalizeAngleRad(egoPose.heading - stall.heading));
    const d2 = Math.abs(normalizeAngleRad(egoPose.heading - (stall.heading + Math.PI)));
    const angleErrRad = Math.min(d1, d2);
    const angleErrDeg = (angleErrRad * 180) / Math.PI;
    const angleOk = angleErrDeg <= 3.0;

    return {
      stall,
      insideAll,
      angleOk,
      angleErrDeg: Number(angleErrDeg.toFixed(2)),
      maxLatOver,
      maxLonOver,
      aligned: insideAll && angleOk,
    };
  };

  let matchedFit = null;
  let targetFit = targetStall ? checkStallFit(targetStall) : null;
  if (targetFit?.aligned) {
    matchedFit = targetFit;
  } else {
    for (const st of candidates) {
      const fit = checkStallFit(st);
      if (fit.aligned) {
        matchedFit = fit;
        break;
      }
    }
  }

  const absSpeed = Math.abs(egoPose.speedKmh || 0);
  const parkingHold = Boolean(state.parkingBrake) && absSpeed < 0.35;
  const fullStopHold = (state.stopHoldSec || 0) >= 1.2 && absSpeed < 0.15;
  const completed = Boolean(matchedFit && (parkingHold || fullStopHold));

  return {
    completed,
    inTargetStall: Boolean(targetFit?.aligned),
    inAnyEmptyStall: Boolean(matchedFit),
    matchedStall: matchedFit?.stall || null,
    isDesignatedTarget: Boolean(matchedFit && targetStall && matchedFit.stall.id === targetStall.id),
    angleErrDeg: (matchedFit || targetFit)?.angleErrDeg ?? 99,
    insideAll: Boolean((matchedFit || targetFit)?.insideAll),
    angleOk: Boolean((matchedFit || targetFit)?.angleOk),
  };
}
