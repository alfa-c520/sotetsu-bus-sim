import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const CACHE_DIR = path.join(__dirname, '.cache');
const OUT_FILE = path.join(PROJECT_ROOT, 'public', 'data', 'route-hama7.json');
const OUT_INBOUND_FILE = path.join(PROJECT_ROOT, 'public', 'data', 'route_inbound.json');

const EARTH_RADIUS_M = 6378137;
const ORIGIN = { lat: 35.4658, lon: 139.6210 };
const BBOX = { south: 35.458, west: 139.586, north: 35.483, east: 139.626 };

const OVERPASS_ENDPOINTS = [
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://lz4.overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

const GSI_ELEVATION_URL = 'https://cyberjapandata2.gsi.go.jp/general/dem/scripts/getelevation.php';

const HAMA7_ANCHORS = [
  { id: 'yokohama_west', name: '横浜駅西口', reading: 'よこはまえきにしぐち', lat: 35.4658, lon: 139.6210, aliases: ['横浜駅西口'] },
  { id: 'okanomachi', name: '岡野町', reading: 'おかのまち', lat: 35.4648, lon: 139.6152, aliases: ['岡野町'] },
  { id: 'sengenshita', name: '浅間下', reading: 'せんげんした', lat: 35.4657, lon: 139.6111, aliases: ['浅間下'] },
  { id: 'kitakaruizawa', name: '北軽井沢', reading: 'きたかるいざわ', lat: 35.4694, lon: 139.6079, aliases: ['北軽井沢'] },
  { id: 'mitsuzawa_ground', name: '三ツ沢総合グランド入口', reading: 'みつざわそうごうぐらんどいりぐち', lat: 35.4718, lon: 139.6042, aliases: ['三ツ沢総合グランド入口', '三ツ沢総合グラウンド入口'] },
  { id: 'mitsuzawa_park', name: '三ツ沢公園自由広場', reading: 'みつざわこうえんじゆうひろば', lat: 35.4744, lon: 139.6010, aliases: ['三ツ沢公園自由広場', '自由広場'] },
  { id: 'katakuracho', name: '片倉町入口', reading: 'かたくらちょういりぐち', lat: 35.48068, lon: 139.60082, aliases: ['片倉町入口'] },
  { id: 'yokohama_shako', name: '横浜車庫', reading: 'よこはましゃこ', lat: 35.48128, lon: 139.59778, aliases: ['横浜車庫', '横浜営業所'] },
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function latLonToXZ(lat, lon) {
  const rad = Math.PI / 180;
  const x = (lon - ORIGIN.lon) * rad * EARTH_RADIUS_M * Math.cos(ORIGIN.lat * rad);
  const z = -(lat - ORIGIN.lat) * rad * EARTH_RADIUS_M;
  return [x, z];
}

function haversineMeters(lat1, lon1, lat2, lon2) {
  const [x1, z1] = latLonToXZ(lat1, lon1);
  const [x2, z2] = latLonToXZ(lat2, lon2);
  return Math.hypot(x2 - x1, z2 - z1);
}

async function readJsonCache(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeJsonCache(filePath, data) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data), 'utf-8');
}

async function queryOverpass(query, cacheFile, label, options = {}) {
  const cached = await readJsonCache(cacheFile);
  if (cached?.elements?.length > 0) {
    console.log(`[Overpass:${label}] Loaded ${cached.elements.length} elements from cache.`);
    return cached;
  }

  const rounds = options.rounds ?? 1;
  const timeoutMs = options.timeoutMs ?? 15000;
  let lastErr = null;
  for (let round = 0; round < rounds; round++) {
    if (round > 0) await sleep(1500);
    for (let attempt = 0; attempt < OVERPASS_ENDPOINTS.length; attempt++) {
      const endpoint = OVERPASS_ENDPOINTS[attempt];
      try {
        console.log(`[Overpass:${label}] Fetching from ${endpoint}...`);
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
            Accept: 'application/json',
            'User-Agent': 'sotetsu-bus-sim/1.0 (https://localhost)',
          },
          body: `data=${encodeURIComponent(query)}`,
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (!res.ok) {
          throw new Error(`HTTP ${res.status} ${res.statusText}`);
        }
        const json = await res.json();
        if (!Array.isArray(json?.elements)) {
          throw new Error('Invalid Overpass response format');
        }
        await writeJsonCache(cacheFile, json);
        console.log(`[Overpass:${label}] Fetched ${json.elements.length} elements.`);
        return json;
      } catch (err) {
        lastErr = err;
        console.warn(`[Overpass:${label}] Endpoint failed (${endpoint}): ${err.message}`);
        await sleep(500);
      }
    }
  }
  throw new Error(`[Overpass:${label}] All endpoints failed: ${lastErr?.message}`);
}

function parseRoadAttributes(tags = {}) {
  const hw = tags.highway || 'unclassified';
  let lanes = parseInt(tags.lanes, 10);
  if (!Number.isFinite(lanes) || lanes <= 0) {
    if (hw === 'trunk' || hw === 'primary') lanes = 4;
    else if (hw === 'secondary') lanes = 2;
    else if (hw === 'tertiary') lanes = 2;
    else lanes = 2;
  }

  let width = parseFloat(String(tags.width || '').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(width) || width < 4) {
    if (lanes >= 4) width = 14.0;
    else if (lanes === 3) width = 11.5;
    else if (hw === 'trunk' || hw === 'primary') width = 10.5;
    else if (hw === 'secondary') width = 9.2;
    else if (hw === 'tertiary') width = 8.4;
    else width = 7.4;
  }
  width = Math.max(7.2, Math.min(18.0, width));

  const name = tags.name || tags.ref || (hw === 'primary' ? '主要地方道' : '市道');
  const isMajor = hw === 'trunk' || hw === 'primary' || hw === 'secondary' || hw === 'tertiary';
  const isBridge = Boolean(tags.bridge && tags.bridge !== 'no');
  const parsedLayer = parseInt(tags.layer, 10);
  const layer = Number.isFinite(parsedLayer) ? parsedLayer : 0;
  const weightPenalty =
    hw === 'trunk' || hw === 'primary'
      ? 1.0
      : hw === 'secondary'
        ? 1.06
        : hw === 'tertiary'
          ? 1.15
          : hw.endsWith('_link')
            ? 1.35
            : hw === 'unclassified'
              ? 2.2
              : 4.5;

  return { highway: hw, lanes, width, name, isMajor, isBridge, layer, weightPenalty, oneway: tags.oneway === 'yes' };
}

function buildRoadGraph(elements) {
  const nodes = new Map();
  const ways = [];
  const busStops = [];
  const trafficSignals = [];
  const routeRelations = [];

  for (const el of elements) {
    if (el.type === 'node') {
      const [x, z] = latLonToXZ(el.lat, el.lon);
      nodes.set(el.id, { id: el.id, lat: el.lat, lon: el.lon, x, z, tags: el.tags || {} });
      if (el.tags?.highway === 'bus_stop' || el.tags?.public_transport === 'platform') {
        busStops.push({ id: el.id, lat: el.lat, lon: el.lon, x, z, name: el.tags.name || '' });
      }
      if (el.tags?.highway === 'traffic_signals') {
        trafficSignals.push({ id: el.id, lat: el.lat, lon: el.lon, x, z });
      }
    } else if (el.type === 'way' && Array.isArray(el.nodes) && el.nodes.length >= 2) {
      ways.push(el);
    } else if (el.type === 'relation' && el.tags?.route === 'bus') {
      routeRelations.push(el);
    }
  }

  const adj = new Map();
  const majorNodeIds = new Set();
  const nodeWayCounts = new Map();

  for (const way of ways) {
    const attr = parseRoadAttributes(way.tags);
    const wNodes = way.nodes;
    for (let i = 0; i < wNodes.length; i++) {
      const nid = wNodes[i];
      if (!nodes.has(nid)) continue;
      if (attr.isMajor) majorNodeIds.add(nid);
      nodeWayCounts.set(nid, (nodeWayCounts.get(nid) || 0) + 1);
    }

    for (let i = 0; i < wNodes.length - 1; i++) {
      const aId = wNodes[i];
      const bId = wNodes[i + 1];
      const a = nodes.get(aId);
      const b = nodes.get(bId);
      if (!a || !b) continue;
      const dist = Math.hypot(b.x - a.x, b.z - a.z);
      if (dist < 0.05) continue;

      if (!adj.has(aId)) adj.set(aId, []);
      if (!adj.has(bId)) adj.set(bId, []);

      const fwdCost = dist * attr.weightPenalty;
      const revCost = dist * attr.weightPenalty * (attr.oneway ? 2.6 : 1.0);
      adj.get(aId).push({ to: bId, dist, cost: fwdCost, attr, wayId: way.id });
      adj.get(bId).push({ to: aId, dist, cost: revCost, attr, wayId: way.id });
    }
  }

  return { nodes, ways, adj, majorNodeIds, nodeWayCounts, busStops, trafficSignals, routeRelations };
}

function findNearestGraphNode(graph, lat, lon, preferMajor = true) {
  const [tx, tz] = latLonToXZ(lat, lon);
  let bestMajor = null;
  let bestMajorD = Infinity;
  let bestAny = null;
  let bestAnyD = Infinity;

  for (const [nid] of graph.adj) {
    const n = graph.nodes.get(nid);
    if (!n) continue;
    const d = Math.hypot(n.x - tx, n.z - tz);
    if (d < bestAnyD) {
      bestAnyD = d;
      bestAny = nid;
    }
    if (preferMajor && graph.majorNodeIds.has(nid) && d < bestMajorD) {
      bestMajorD = d;
      bestMajor = nid;
    }
  }
  if (preferMajor && bestMajor !== null && bestMajorD < 180) {
    return bestMajor;
  }
  return bestAny;
}

function dijkstra(graph, startId, goalId) {
  const dist = new Map([[startId, 0]]);
  const prev = new Map();
  const heap = [[0, startId]];

  const push = (item) => {
    heap.push(item);
    let idx = heap.length - 1;
    while (idx > 0) {
      const parent = (idx - 1) >> 1;
      if (heap[parent][0] <= heap[idx][0]) break;
      [heap[parent], heap[idx]] = [heap[idx], heap[parent]];
      idx = parent;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      let idx = 0;
      while (true) {
        let smallest = idx;
        const l = idx * 2 + 1;
        const r = idx * 2 + 2;
        if (l < heap.length && heap[l][0] < heap[smallest][0]) smallest = l;
        if (r < heap.length && heap[r][0] < heap[smallest][0]) smallest = r;
        if (smallest === idx) break;
        [heap[idx], heap[smallest]] = [heap[smallest], heap[idx]];
        idx = smallest;
      }
    }
    return top;
  };

  while (heap.length > 0) {
    const [d, u] = pop();
    if (u === goalId) break;
    if (d > (dist.get(u) ?? Infinity)) continue;
    const neighbors = graph.adj.get(u) || [];
    for (const edge of neighbors) {
      const nd = d + edge.cost;
      if (nd < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, nd);
        prev.set(edge.to, { nodeId: u, edge });
        push([nd, edge.to]);
      }
    }
  }

  if (!prev.has(goalId) && startId !== goalId) return null;
  const pathNodes = [];
  let cur = goalId;
  while (cur !== undefined) {
    const p = prev.get(cur);
    pathNodes.push({ nodeId: cur, edge: p ? p.edge : null });
    if (cur === startId) break;
    cur = p?.nodeId;
  }
  pathNodes.reverse();
  return pathNodes;
}

function resolveBusStopCoordinates(graph) {
  return HAMA7_ANCHORS.map((anchor) => {
    let bestStop = null;
    let bestScore = Infinity;
    for (const st of graph.busStops) {
      const dist = haversineMeters(anchor.lat, anchor.lon, st.lat, st.lon);
      if (dist > 320) continue;
      const nameMatch = anchor.aliases.some((a) => st.name && st.name.includes(a));
      const score = nameMatch ? dist * 0.25 : dist + 140;
      if (score < bestScore) {
        bestScore = score;
        bestStop = st;
      }
    }
    return {
      ...anchor,
      lat: bestStop ? bestStop.lat : anchor.lat,
      lon: bestStop ? bestStop.lon : anchor.lon,
      osmStopId: bestStop ? bestStop.id : null,
      osmName: bestStop ? bestStop.name : anchor.name,
      matchedOsm: Boolean(bestStop),
    };
  });
}

function extractRelationRoute(graph, relId, isInbound = false) {
  const rel = graph.routeRelations.find((r) => r.id === relId);
  if (!rel) return null;

  const wayMap = new Map(graph.ways.map((w) => [w.id, w]));
  const wayIds = rel.members.filter((m) => m.type === 'way').map((m) => m.ref);
  const usedWayIds = new Set();
  const routeNodeIds = new Set();
  const rawPts = [];

  let prevEndNodeId = null;
  for (let i = 0; i < wayIds.length; i++) {
    const w = wayMap.get(wayIds[i]);
    if (!w || !Array.isArray(w.nodes) || w.nodes.length < 2) continue;
    usedWayIds.add(w.id);
    for (const rawNid of w.nodes) routeNodeIds.add(rawNid);
    const attr = parseRoadAttributes(w.tags);
    let wn = [...w.nodes];

    if (i === 0) {
      const next = wayMap.get(wayIds[1]);
      if (next && (wn[0] === next.nodes[0] || wn[0] === next.nodes[next.nodes.length - 1])) {
        wn.reverse();
      }
    } else if (prevEndNodeId !== null) {
      if (wn[wn.length - 1] === prevEndNodeId) {
        wn.reverse();
      }
      if (wn[0] === prevEndNodeId) {
        wn = wn.slice(1);
      }
    }
    if (wn.length === 0) continue;
    prevEndNodeId = wn[wn.length - 1];

    for (const nid of wn) {
      const n = graph.nodes.get(nid);
      if (!n) continue;
      rawPts.push({
        x: n.x,
        z: n.z,
        lat: n.lat,
        lon: n.lon,
        width: Math.max(8.5, attr.width),
        lanes: attr.lanes,
        roadName: attr.name,
        highway: attr.highway,
        isBridge: attr.isBridge,
        layer: attr.layer,
      });
    }
  }

  // 公式リレーション内の platform / bus_stop ノードを抽出
  const stopNodes = [];
  for (const m of rel.members) {
    if (m.type !== 'node') continue;
    const n = graph.nodes.get(m.ref);
    if (!n) continue;
    const rawName = n.tags?.name || '';
    const cleanName = rawName.replace(/\(降車専用\)/g, '').trim();
    const anchor = HAMA7_ANCHORS.find((a) => a.aliases.some((al) => cleanName.includes(al) || al.includes(cleanName)));
    stopNodes.push({
      id: anchor ? anchor.id : `stop_${m.ref}`,
      name: anchor ? anchor.name : cleanName,
      reading: anchor ? anchor.reading : '',
      lat: n.lat,
      lon: n.lon,
      osmStopId: n.id,
      osmName: rawName,
      matchedOsm: true,
    });
  }

  // 復路に終点「横浜駅西口」が含まれていない場合はアンカーを追加
  if (isInbound && !stopNodes.some((s) => s.id === 'yokohama_west')) {
    const endAnchor = HAMA7_ANCHORS[0];
    stopNodes.push({
      ...endAnchor,
      lat: 35.46668,
      lon: 139.62134,
      osmStopId: null,
      osmName: endAnchor.name,
      matchedOsm: true,
    });
  }

  return { rawPts, stopNodes, usedWayIds, routeNodeIds };
}

function catmullRomValue(p0, p1, p2, p3, t, t0, t1, t2, t3) {
  const lerp = (a, b, ta, tb, tc) => {
    const denom = Math.max(1e-5, tb - ta);
    return ((tb - tc) / denom) * a + ((tc - ta) / denom) * b;
  };
  const A1 = lerp(p0, p1, t0, t1, t);
  const A2 = lerp(p1, p2, t1, t2, t);
  const A3 = lerp(p2, p3, t2, t3, t);
  const B1 = lerp(A1, A2, t0, t2, t);
  const B2 = lerp(A2, A3, t1, t3, t);
  return lerp(B1, B2, t1, t2, t);
}

function filletSharpCorners(pts, minTurnDeg = 35, targetRadius = 13.0) {
  if (pts.length < 3) return pts;
  const out = [pts[0]];

  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const cur = pts[i];
    const next = pts[i + 1];

    const vInX = prev.x - cur.x;
    const vInZ = prev.z - cur.z;
    const vOutX = next.x - cur.x;
    const vOutZ = next.z - cur.z;
    const lIn = Math.hypot(vInX, vInZ);
    const lOut = Math.hypot(vOutX, vOutZ);

    if (lIn < 1.0 || lOut < 1.0) {
      out.push(cur);
      continue;
    }

    // 進行方向変化角 turnRad (0 = 直進, PI = 180度折り返し)
    const fwdInX = -vInX / lIn;
    const fwdInZ = -vInZ / lIn;
    const fwdOutX = vOutX / lOut;
    const fwdOutZ = vOutZ / lOut;
    const dot = Math.max(-1, Math.min(1, fwdInX * fwdOutX + fwdInZ * fwdOutZ));
    const turnRad = Math.acos(dot);
    const turnDeg = (turnRad * 180) / Math.PI;

    if (turnDeg < minTurnDeg) {
      out.push(cur);
      continue;
    }

    const trim = Math.min(targetRadius * Math.tan(turnRad * 0.5), lIn * 0.44, lOut * 0.44);
    if (trim < 2.2) {
      out.push(cur);
      continue;
    }

    const rIn = trim / lIn;
    const rOut = trim / lOut;
    const pIn = {
      x: cur.x + vInX * rIn,
      z: cur.z + vInZ * rIn,
      lat: cur.lat + (prev.lat - cur.lat) * rIn,
      lon: cur.lon + (prev.lon - cur.lon) * rIn,
    };
    const pOut = {
      x: cur.x + vOutX * rOut,
      z: cur.z + vOutZ * rOut,
      lat: cur.lat + (next.lat - cur.lat) * rOut,
      lon: cur.lon + (next.lon - cur.lon) * rOut,
    };

    const steps = Math.max(6, Math.min(14, Math.ceil((trim * 2) / 2.2)));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      out.push({
        x: omt * omt * pIn.x + 2 * omt * t * cur.x + t * t * pOut.x,
        z: omt * omt * pIn.z + 2 * omt * t * cur.z + t * t * pOut.z,
        lat: omt * omt * pIn.lat + 2 * omt * t * cur.lat + t * t * pOut.lat,
        lon: omt * omt * pIn.lon + 2 * omt * t * cur.lon + t * t * pOut.lon,
        width: cur.width,
        lanes: cur.lanes,
        roadName: cur.roadName,
        highway: cur.highway,
        isBridge: Boolean(cur.isBridge),
        layer: cur.layer || 0,
      });
    }
  }

  out.push(pts[pts.length - 1]);
  return out;
}

function resampleAndSmoothPolyline(rawPts, spacing = 6.0) {
  if (rawPts.length < 2) return rawPts;

  // 1) 近接重複頂点の除去 (3.2m 未満)
  const dedup = [rawPts[0]];
  for (let i = 1; i < rawPts.length; i++) {
    const prev = dedup[dedup.length - 1];
    const isLast = i === rawPts.length - 1;
    const dist = Math.hypot(rawPts[i].x - prev.x, rawPts[i].z - prev.z);
    if (dist >= 3.2 || isLast) {
      if (isLast && dist < 1.5 && dedup.length > 1) {
        dedup[dedup.length - 1] = rawPts[i];
      } else {
        dedup.push(rawPts[i]);
      }
    }
  }

  // 2) 鋭角折り返しスパイク除去 (> 130° で短い折り返し)
  const noSpikes = [dedup[0]];
  for (let i = 1; i < dedup.length - 1; i++) {
    const a = noSpikes[noSpikes.length - 1];
    const b = dedup[i];
    const c = dedup[i + 1];
    const abx = b.x - a.x;
    const abz = b.z - a.z;
    const bcx = c.x - b.x;
    const bcz = c.z - b.z;
    const lab = Math.hypot(abx, abz);
    const lbc = Math.hypot(bcx, bcz);
    if (lab > 0.1 && lbc > 0.1) {
      const dot = Math.max(-1, Math.min(1, (abx * bcx + abz * bcz) / (lab * lbc)));
      const deg = (Math.acos(dot) * 180) / Math.PI;
      if (deg > 130 && Math.min(lab, lbc) < 30) {
        continue;
      }
    }
    noSpikes.push(b);
  }
  noSpikes.push(dedup[dedup.length - 1]);
  if (noSpikes.length < 3) return noSpikes;

  // 2.5) 交差点の急コーナーを曲率半径13mの2次ベジェフィレット曲線で滑らかに接続
  const clean = filletSharpCorners(noSpikes, 35, 13.0);

  // 3) Centripetal Catmull-Rom スプライン補間で細分化
  const splinePts = [];
  const padded = [clean[0], ...clean, clean[clean.length - 1]];
  for (let i = 1; i < padded.length - 2; i++) {
    const p0 = padded[i - 1];
    const p1 = padded[i];
    const p2 = padded[i + 1];
    const p3 = padded[i + 2];

    const segLen = Math.hypot(p2.x - p1.x, p2.z - p1.z);
    const subSteps = Math.max(2, Math.ceil(segLen / 3.0));

    const d01 = Math.pow(Math.max(0.1, Math.hypot(p1.x - p0.x, p1.z - p0.z)), 0.5);
    const d12 = Math.pow(Math.max(0.1, segLen), 0.5);
    const d23 = Math.pow(Math.max(0.1, Math.hypot(p3.x - p2.x, p3.z - p2.z)), 0.5);
    const t0 = 0;
    const t1 = t0 + d01;
    const t2 = t1 + d12;
    const t3 = t2 + d23;

    for (let s = 0; s < subSteps; s++) {
      const u = s / subSteps;
      const t = t1 + u * (t2 - t1);
      splinePts.push({
        x: catmullRomValue(p0.x, p1.x, p2.x, p3.x, t, t0, t1, t2, t3),
        z: catmullRomValue(p0.z, p1.z, p2.z, p3.z, t, t0, t1, t2, t3),
        lat: catmullRomValue(p0.lat, p1.lat, p2.lat, p3.lat, t, t0, t1, t2, t3),
        lon: catmullRomValue(p0.lon, p1.lon, p2.lon, p3.lon, t, t0, t1, t2, t3),
        width: u < 0.5 ? p1.width : p2.width,
        lanes: u < 0.5 ? p1.lanes : p2.lanes,
        roadName: u < 0.5 ? p1.roadName : p2.roadName,
        highway: u < 0.5 ? p1.highway : p2.highway,
        isBridge: u < 0.5 ? Boolean(p1.isBridge) : Boolean(p2.isBridge),
        layer: u < 0.5 ? (p1.layer || 0) : (p2.layer || 0),
      });
    }
  }
  splinePts.push(clean[clean.length - 1]);

  // 4) 距離ベースの均等リサンプリング (spacing = 6.5m)
  const cum = [0];
  for (let i = 1; i < splinePts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(splinePts[i].x - splinePts[i - 1].x, splinePts[i].z - splinePts[i - 1].z));
  }
  const totalLen = cum[cum.length - 1];
  const count = Math.max(2, Math.round(totalLen / spacing));
  const resampled = [];

  let segIdx = 0;
  for (let k = 0; k <= count; k++) {
    const targetS = (k / count) * totalLen;
    while (segIdx < cum.length - 2 && cum[segIdx + 1] < targetS) {
      segIdx++;
    }
    const segLen = Math.max(1e-5, cum[segIdx + 1] - cum[segIdx]);
    const t = Math.max(0, Math.min(1, (targetS - cum[segIdx]) / segLen));
    const a = splinePts[segIdx];
    const b = splinePts[segIdx + 1];
    resampled.push({
      x: a.x + (b.x - a.x) * t,
      z: a.z + (b.z - a.z) * t,
      lat: a.lat + (b.lat - a.lat) * t,
      lon: a.lon + (b.lon - a.lon) * t,
      width: t < 0.5 ? a.width : b.width,
      lanes: t < 0.5 ? a.lanes : b.lanes,
      roadName: t < 0.5 ? a.roadName : b.roadName,
      highway: t < 0.5 ? a.highway : b.highway,
      isBridge: t < 0.5 ? Boolean(a.isBridge) : Boolean(b.isBridge),
      layer: t < 0.5 ? (a.layer || 0) : (b.layer || 0),
    });
  }

  // 5) 急コーナー内側縁石の挟み込みを防ぐ1パス微平滑化（端点は保持）
  const smoothed = resampled.map((p) => ({ ...p }));
  for (let pass = 0; pass < 2; pass++) {
    const src = smoothed.map((p) => ({ x: p.x, z: p.z, lat: p.lat, lon: p.lon }));
    for (let i = 1; i < smoothed.length - 1; i++) {
      smoothed[i].x = src[i - 1].x * 0.22 + src[i].x * 0.56 + src[i + 1].x * 0.22;
      smoothed[i].z = src[i - 1].z * 0.22 + src[i].z * 0.56 + src[i + 1].z * 0.22;
      smoothed[i].lat = src[i - 1].lat * 0.22 + src[i].lat * 0.56 + src[i + 1].lat * 0.22;
      smoothed[i].lon = src[i - 1].lon * 0.22 + src[i].lon * 0.56 + src[i + 1].lon * 0.22;
    }
  }

  return smoothed;
}

async function fetchRouteElevations(points, fixedBaseElevation = null) {
  const cacheFile = path.join(CACHE_DIR, 'elevation.json');
  const cached = (await readJsonCache(cacheFile)) || {};

  // 約45mごとにサンプル
  const sampleIndices = [0];
  let accum = 0;
  for (let i = 1; i < points.length; i++) {
    accum += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    if (accum >= 45 || i === points.length - 1) {
      sampleIndices.push(i);
      accum = 0;
    }
  }

  console.log(`[Elevation] Sampling ${sampleIndices.length} points from GSI DEM API...`);
  const samples = [];
  let fetchedNow = 0;

  for (const idx of sampleIndices) {
    const p = points[idx];
    const key = `${p.lat.toFixed(5)},${p.lon.toFixed(5)}`;
    let elev = cached[key];
    if (elev === undefined || elev === null) {
      try {
        const url = `${GSI_ELEVATION_URL}?lon=${p.lon.toFixed(6)}&lat=${p.lat.toFixed(6)}&outtype=JSON`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          const val = Number(data?.elevation);
          elev = Number.isFinite(val) ? val : null;
        } else {
          elev = null;
        }
      } catch {
        elev = null;
      }
      if (elev !== null) {
        cached[key] = elev;
        fetchedNow++;
      }
      await sleep(100);
    }
    samples.push({ idx, elev });
  }

  if (fetchedNow > 0) {
    await writeJsonCache(cacheFile, cached);
  }

  // 欠損値の線形補間
  let lastValid = -1;
  for (let i = 0; i < samples.length; i++) {
    if (samples[i].elev !== null && Number.isFinite(samples[i].elev)) {
      if (lastValid === -1 && i > 0) {
        for (let j = 0; j < i; j++) samples[j].elev = samples[i].elev;
      } else if (lastValid !== -1 && i - lastValid > 1) {
        const startE = samples[lastValid].elev;
        const endE = samples[i].elev;
        for (let j = lastValid + 1; j < i; j++) {
          const t = (j - lastValid) / (i - lastValid);
          samples[j].elev = startE + (endE - startE) * t;
        }
      }
      lastValid = i;
    }
  }
  if (lastValid >= 0 && lastValid < samples.length - 1) {
    for (let j = lastValid + 1; j < samples.length; j++) {
      samples[j].elev = samples[lastValid].elev;
    }
  }
  if (lastValid === -1) {
    // 万一全て取得失敗時のフォールバック（地形高低差プロファイル）
    samples.forEach((s, i) => {
      s.elev = 4 + 34 * Math.sin((i / Math.max(1, samples.length - 1)) * Math.PI * 0.72);
    });
  }

  // 全ポイントへ線形補間
  const rawElev = new Array(points.length).fill(0);
  for (let k = 0; k < samples.length - 1; k++) {
    const a = samples[k];
    const b = samples[k + 1];
    const span = Math.max(1, b.idx - a.idx);
    for (let i = a.idx; i <= b.idx; i++) {
      const t = (i - a.idx) / span;
      rawElev[i] = a.elev + (b.elev - a.elev) * t;
    }
  }

  // 5点移動平均で滑らかな路面勾配を生成
  const smoothElev = new Array(points.length).fill(0);
  for (let pass = 0; pass < 3; pass++) {
    const src = pass === 0 ? rawElev : [...smoothElev];
    for (let i = 0; i < points.length; i++) {
      let sum = 0;
      let cnt = 0;
      for (let d = -2; d <= 2; d++) {
        const j = Math.max(0, Math.min(points.length - 1, i + d));
        sum += src[j];
        cnt++;
      }
      smoothElev[i] = sum / cnt;
    }
  }

  const baseElevation = fixedBaseElevation !== null ? fixedBaseElevation : smoothElev[0];
  let minE = Infinity;
  let maxE = -Infinity;
  let totalS = 0;

  for (let i = 0; i < points.length; i++) {
    if (i > 0) {
      totalS += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
    }
    const y = smoothElev[i] - baseElevation;
    minE = Math.min(minE, smoothElev[i]);
    maxE = Math.max(maxE, smoothElev[i]);
    points[i].s = Number(totalS.toFixed(2));
    points[i].y = Number(y.toFixed(3));
    points[i].elevation = Number(smoothElev[i].toFixed(2));
  }

  for (let i = 0; i < points.length; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(points.length - 1, i + 1);
    const ds = Math.max(0.5, points[i1].s - points[i0].s);
    points[i].grade = Number(((points[i1].y - points[i0].y) / ds).toFixed(4));
  }

  return { baseElevation: Number(baseElevation.toFixed(2)), minElevation: Number(minE.toFixed(2)), maxElevation: Number(maxE.toFixed(2)), totalLength: Number(totalS.toFixed(1)) };
}

function projectStopsOntoRoute(resolvedStops, points) {
  let searchFrom = 0;
  return resolvedStops.map((stop, idx) => {
    const [sx, sz] = latLonToXZ(stop.lat, stop.lon);
    let bestIdx = searchFrom;
    let bestD = Infinity;
    const endLimit = idx === resolvedStops.length - 1 ? points.length : points.length;
    for (let i = searchFrom; i < endLimit; i++) {
      const d = Math.hypot(points[i].x - sx, points[i].z - sz);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    searchFrom = Math.min(points.length - 2, bestIdx + 2);
    const pt = points[bestIdx];
    const nextPt = points[Math.min(points.length - 1, bestIdx + 1)];
    const prevPt = points[Math.max(0, bestIdx - 1)];
    const tx = nextPt.x - prevPt.x;
    const tz = nextPt.z - prevPt.z;
    const len = Math.max(1e-5, Math.hypot(tx, tz));
    const heading = Math.atan2(tx / len, tz / len);

    return {
      id: stop.id,
      name: stop.name,
      reading: stop.reading,
      lat: Number(pt.lat.toFixed(6)),
      lon: Number(pt.lon.toFixed(6)),
      x: Number(pt.x.toFixed(2)),
      y: pt.y,
      z: Number(pt.z.toFixed(2)),
      s: pt.s,
      waypointIndex: bestIdx,
      heading: Number(heading.toFixed(4)),
      roadWidth: pt.width,
      matchedOsm: stop.matchedOsm,
    };
  });
}

function extractSideRoadsAndIntersections(graph, points, usedWayIds, routeNodeIds = new Set(), options = {}) {
  const sideRoads = [];
  const intersections = [];
  const seenIntPos = [];

  const stops = options.stops || [];
  const parkStop = stops.find((s) => s.id === 'mitsuzawa_park');
  const katakuraStop = stops.find((s) => s.id === 'katakuracho');
  const viaductMinS = parkStop && katakuraStop ? Math.min(parkStop.s, katakuraStop.s) + 80 : null;
  const viaductMaxS = parkStop && katakuraStop ? Math.max(parkStop.s, katakuraStop.s) - 80 : null;

  const findNearestRoutePt = (x, z) => {
    let bestIdx = -1;
    let bestD = Infinity;
    for (let i = 0; i < points.length; i += 2) {
      const d = Math.hypot(points[i].x - x, points[i].z - z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    return { bestIdx, bestD };
  };

  for (const way of graph.ways) {
    if (usedWayIds.has(way.id)) continue;
    const attr = parseRoadAttributes(way.tags);
    if (attr.highway === 'service') continue;

    // ウェイの座標変換とルート交差判定
    const wPts = [];
    for (const nid of way.nodes) {
      const n = graph.nodes.get(nid);
      if (n) wPts.push({ x: n.x, z: n.z, id: nid });
    }
    if (wPts.length < 2) continue;

    let minRouteD = Infinity;
    let nearestRoutePtIdx = 0;
    let anchorWIdx = 0;
    for (let i = 0; i < wPts.length; i++) {
      const { bestIdx, bestD } = findNearestRoutePt(wPts[i].x, wPts[i].z);
      if (bestD < minRouteD) {
        minRouteD = bestD;
        nearestRoutePtIdx = bestIdx;
        anchorWIdx = i;
      }
    }

    if (minRouteD > 26) continue;

    // 交差地点前後 65m 分の頂点だけ抽出
    const clipped = [];
    for (let i = 0; i < wPts.length; i++) {
      const dFromAnchor = Math.hypot(wPts[i].x - wPts[anchorWIdx].x, wPts[i].z - wPts[anchorWIdx].z);
      if (dFromAnchor <= 75) {
        const { bestIdx } = findNearestRoutePt(wPts[i].x, wPts[i].z);
        clipped.push({
          x: Number(wPts[i].x.toFixed(2)),
          y: Number((points[bestIdx]?.y ?? 0).toFixed(3)),
          z: Number(wPts[i].z.toFixed(2)),
        });
      }
    }
    if (clipped.length >= 2 && sideRoads.length < 180) {
      sideRoads.push({
        name: attr.name,
        width: Number(Math.min(13, attr.width).toFixed(1)),
        highway: attr.highway,
        points: clipped,
      });
    }

    // 主要道路または信号機付近なら交差点として登録（高架・立体交差下道路の誤検出を除外）
    if ((attr.isMajor || attr.highway === 'unclassified') && minRouteD <= 14) {
      const rp = points[nearestRoutePtIdx];
      const rpElevated = Boolean(rp.isBridge) || (rp.layer || 0) > 0;
      const waySharesRouteNode = way.nodes.some((nid) => routeNodeIds.has(nid));
      const layerMismatch = (rp.layer || 0) !== (attr.layer || 0);

      // 高架道路(bridge=yes / layer>0)上では地上側交差道路（ノード非共有またはレイヤー違い）を交差点・信号として登録しない
      if (rpElevated && (!waySharesRouteNode || layerMismatch)) {
        continue;
      }
      // 三ツ沢公園自由広場⇔片倉町入口の新横浜通り高架区間は信号機・横断歩道を一切配置しない
      if (
        viaductMinS !== null &&
        rp.s >= viaductMinS &&
        rp.s <= viaductMaxS &&
        (rpElevated || (rp.roadName && rp.roadName.includes('新横浜')))
      ) {
        continue;
      }

      const tooClose = seenIntPos.some((p) => Math.hypot(p.x - rp.x, p.z - rp.z) < 65);
      if (!tooClose && rp.s > 35 && rp.s < points[points.length - 1].s - 35) {
        const hasSignal = graph.trafficSignals.some((sig) => {
          if (Math.hypot(sig.x - rp.x, sig.z - rp.z) >= 38) return false;
          if (rpElevated && !routeNodeIds.has(sig.id)) return false;
          return true;
        });
        if (hasSignal || attr.highway === 'trunk' || attr.highway === 'primary' || attr.highway === 'secondary') {
          seenIntPos.push({ x: rp.x, z: rp.z });
          intersections.push({
            s: rp.s,
            x: Number(rp.x.toFixed(2)),
            y: rp.y,
            z: Number(rp.z.toFixed(2)),
            waypointIndex: nearestRoutePtIdx,
            crossRoadName: attr.name,
            hasSignal,
          });
        }
      }
    }
  }

  intersections.sort((a, b) => a.s - b.s);

  // 往路「横浜駅西口 → 岡野町」手前の大きなカーブ交差点（新横浜通り）の信号を、カーブ進入前の左歩道支柱位置へ移動
  if (!options.isInbound) {
    const okanoStop = stops.find((s) => s.id === 'okanomachi');
    if (okanoStop) {
      const targetInt = intersections.find(
        (it) => it.s < okanoStop.s && it.crossRoadName === '新横浜通り' && it.hasSignal
      );
      if (targetInt) {
        let preCurveIdx = -1;
        for (let i = targetInt.waypointIndex - 2; i >= 8; i--) {
          if (i % 8 === 0 && (i / 8) % 2 === 0) {
            const p0 = points[i - 1], p1 = points[i], p2 = points[i + 1];
            const ax = p1.x - p0.x, az = p1.z - p0.z;
            const bx = p2.x - p1.x, bz = p2.z - p1.z;
            const la = Math.hypot(ax, az) || 1, lb = Math.hypot(bx, bz) || 1;
            const deg = (Math.acos(Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)))) * 180) / Math.PI;
            if (deg < 3.0) {
              preCurveIdx = i;
              break;
            }
          }
        }
        if (preCurveIdx >= 0) {
          const rp = points[preCurveIdx];
          targetInt.waypointIndex = preCurveIdx;
          targetInt.s = rp.s;
          targetInt.x = Number(rp.x.toFixed(2));
          targetInt.y = rp.y;
          targetInt.z = Number(rp.z.toFixed(2));
        }
      }
    }
  }

  return { sideRoads, intersections };
}

function pointToSegmentInfo(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  let t = 0;
  if (len2 > 1e-8) {
    t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2));
  }
  const cx = ax + vx * t;
  const cz = az + vz * t;
  const dx = px - cx;
  const dz = pz - cz;
  return { dist: Math.hypot(dx, dz), dx, dz, cx, cz };
}

function buildRoadSegmentIndex(outboundPts, inboundPts, sideRoads) {
  const segments = [];
  const addPolyline = (pts, defaultWidth) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const w = a.width || defaultWidth;
      segments.push({ ax: a.x, az: a.z, bx: b.x, bz: b.z, halfW: w * 0.5, y: a.y ?? 0 });
    }
  };
  addPolyline(outboundPts, 10.5);
  addPolyline(inboundPts, 10.5);
  for (const sr of sideRoads) {
    if (sr.points?.length >= 2) {
      addPolyline(sr.points.map((p) => ({ ...p, width: sr.width || 7.5 })), sr.width || 7.5);
    }
  }

  const cellSize = 50;
  const grid = new Map();
  segments.forEach((seg, idx) => {
    const minGx = Math.floor((Math.min(seg.ax, seg.bx) - 25) / cellSize);
    const maxGx = Math.floor((Math.max(seg.ax, seg.bx) + 25) / cellSize);
    const minGz = Math.floor((Math.min(seg.az, seg.bz) - 25) / cellSize);
    const maxGz = Math.floor((Math.max(seg.az, seg.bz) + 25) / cellSize);
    for (let gx = minGx; gx <= maxGx; gx++) {
      for (let gz = minGz; gz <= maxGz; gz++) {
        const key = `${gx},${gz}`;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(idx);
      }
    }
  });
  return { segments, grid, cellSize };
}

function getBuildingSamplePoints(cx, cz, w, d, rot) {
  const hw = w * 0.5;
  const hd = d * 0.5;
  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  // Three.js BoxGeometry rotated by Y = rot: x' = x*cosR + z*sinR, z' = -x*sinR + z*cosR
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
  return localPts.map(([lx, lz]) => [cx + lx * cosR + lz * sinR, cz - lx * sinR + lz * cosR]);
}

function checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, marginTotal = 5.8) {
  const pts9 = getBuildingSamplePoints(cx, cz, w, d, rot);
  const tested = new Set();
  const nearbySegs = [];
  for (const [px, pz] of pts9) {
    const gx = Math.floor(px / segIndex.cellSize);
    const gz = Math.floor(pz / segIndex.cellSize);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oz = -1; oz <= 1; oz++) {
        const bucket = segIndex.grid.get(`${gx + ox},${gz + oz}`);
        if (!bucket) continue;
        for (const sIdx of bucket) {
          if (!tested.has(sIdx)) {
            tested.add(sIdx);
            nearbySegs.push(segIndex.segments[sIdx]);
          }
        }
      }
    }
  }

  let worstViolation = null;
  let maxDeficit = 0;
  for (const [px, pz] of pts9) {
    for (const seg of nearbySegs) {
      const info = pointToSegmentInfo(px, pz, seg.ax, seg.az, seg.bx, seg.bz);
      const req = seg.halfW + marginTotal;
      const deficit = req - info.dist;
      if (deficit > maxDeficit) {
        maxDeficit = deficit;
        worstViolation = { info, req, deficit };
      }
    }
  }
  return worstViolation;
}

function estimateBuildingData(way, nodesMap, points, segIndex) {
  const ring = [];
  if (Array.isArray(way.geometry) && way.geometry.length >= 3) {
    for (const pt of way.geometry) {
      if (pt && Number.isFinite(pt.lat) && Number.isFinite(pt.lon)) {
        ring.push(latLonToXZ(pt.lat, pt.lon));
      }
    }
  } else if (Array.isArray(way.nodes)) {
    for (const nid of way.nodes) {
      const n = nodesMap.get(nid);
      if (n) ring.push([n.x, n.z]);
    }
  } else if (way.center && Number.isFinite(way.center.lat) && Number.isFinite(way.center.lon)) {
    const [cx, cz] = latLonToXZ(way.center.lat, way.center.lon);
    ring.push([cx - 6.5, cz - 5.5], [cx + 6.5, cz - 5.5], [cx + 6.5, cz + 5.5], [cx - 6.5, cz + 5.5]);
  }
  if (ring.length < 3) return null;
  if (ring.length > 3 && Math.hypot(ring[0][0] - ring[ring.length - 1][0], ring[0][1] - ring[ring.length - 1][1]) < 0.2) {
    ring.pop();
  }
  if (ring.length < 3) return null;

  let cx = 0;
  let cz = 0;
  for (const [x, z] of ring) {
    cx += x;
    cz += z;
  }
  cx /= ring.length;
  cz /= ring.length;

  let minD = Infinity;
  let nearestIdx = 0;
  for (let i = 0; i < points.length; i += 2) {
    const d = Math.hypot(points[i].x - cx, points[i].z - cz);
    if (d < minD) {
      minD = d;
      nearestIdx = i;
    }
  }
  if (minD > 115) return null;

  const rp = points[nearestIdx];

  // バウンディングボックス & 主軸角度
  const dx = ring[1][0] - ring[0][0];
  const dz = ring[1][1] - ring[0][1];
  const angle = Math.atan2(dz, dx);
  const cosA = Math.cos(-angle);
  const sinA = Math.sin(-angle);
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [x, z] of ring) {
    const rx = x - cx;
    const rz = z - cz;
    const u = rx * cosA - rz * sinA;
    const v = rx * sinA + rz * cosA;
    minU = Math.min(minU, u);
    maxU = Math.max(maxU, u);
    minV = Math.min(minV, v);
    maxV = Math.max(maxV, v);
  }
  const w = Math.max(3.5, Math.min(80, maxU - minU));
  const d = Math.max(3.5, Math.min(80, maxV - minV));
  const rot = Number((-angle).toFixed(4));
  const area = w * d;

  // 厳密 9点クリアランス判定 (道路幅/2 + 歩道2.6m + 建物マージン3.2m = halfW + 5.8m)
  const SIDEWALK_PLUS_MARGIN = 2.6 + 3.2;
  const violation = checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, SIDEWALK_PLUS_MARGIN);
  if (violation) {
    const pushAmt = violation.deficit + 0.6;
    if (pushAmt > 8.0 || violation.info.dist < 0.1) {
      return null;
    }
    const nx = violation.info.dx / violation.info.dist;
    const nz = violation.info.dz / violation.info.dist;
    cx += nx * pushAmt;
    cz += nz * pushAmt;
    // 押し出し後に再度全9点をチェックし、少しでも侵入していればスキップ
    if (checkBuildingRoadClearance(cx, cz, w, d, rot, segIndex, SIDEWALK_PLUS_MARGIN)) {
      return null;
    }
  }

  const tags = way.tags || {};
  const btype = (tags.building || 'yes').toLowerCase();
  const hash01 = ((Math.abs(way.id) * 2654435761) % 1000) / 1000;

  let height = 7.5;
  if (tags.height) {
    const h = parseFloat(String(tags.height));
    if (Number.isFinite(h) && h > 2) height = Math.min(110, h);
  } else if (tags['building:levels']) {
    const lv = parseFloat(String(tags['building:levels']));
    if (Number.isFinite(lv) && lv > 0) height = Math.min(100, lv * 3.3);
  } else if (btype === 'apartments') {
    height = area > 450 ? 18 + hash01 * 8 : 11 + hash01 * 5;
  } else if (btype === 'commercial' || btype === 'retail' || btype === 'office' || btype === 'public' || btype === 'school') {
    height = area > 700 ? 18 + hash01 * 12 : 10 + hash01 * 6;
  } else if (btype === 'house' || btype === 'detached') {
    height = 6.2 + hash01 * 2.2;
  } else {
    height = area > 700 ? 15 + hash01 * 9 : area > 220 ? 10 + hash01 * 4 : 6.8 + hash01 * 2.4;
  }

  let style = 3;
  if (height >= 28) style = 0;
  else if (btype === 'commercial' || btype === 'retail' || btype === 'office') style = 1;
  else if (btype === 'apartments' || height >= 12.5) style = 2;
  else if (btype === 'industrial' || btype === 'warehouse' || btype === 'garage') style = 5;
  else style = way.id % 2 === 0 ? 3 : 4;

  return {
    x: Number(cx.toFixed(2)),
    y: rp.y,
    z: Number(cz.toFixed(2)),
    w: Number(w.toFixed(2)),
    d: Number(d.toFixed(2)),
    h: Number(height.toFixed(2)),
    rot: Number((-angle).toFixed(4)),
    style,
  };
}

async function fetchCorridorBuildings(waypoints) {
  const cacheFile = path.join(CACHE_DIR, 'buildings.json');
  const cached = await readJsonCache(cacheFile);
  if (cached?.elements?.length > 0) {
    console.log(`[Overpass:buildings] Loaded ${cached.elements.length} elements from cache.`);
    return cached;
  }

  // ルート沿いを小さな空間タイルに分割して高速取得（タイムアウト回避）
  const tileSizeLat = 0.0028;
  const tileSizeLon = 0.0034;
  const padLat = 0.0009;
  const padLon = 0.0011;
  const tileMap = new Map();
  for (const p of waypoints) {
    const gy = Math.floor(p.lat / tileSizeLat);
    const gx = Math.floor(p.lon / tileSizeLon);
    const id = `s_${gy}_${gx}`;
    if (!tileMap.has(id)) {
      tileMap.set(id, {
        id,
        south: Number((gy * tileSizeLat - padLat).toFixed(4)),
        west: Number((gx * tileSizeLon - padLon).toFixed(4)),
        north: Number(((gy + 1) * tileSizeLat + padLat).toFixed(4)),
        east: Number(((gx + 1) * tileSizeLon + padLon).toFixed(4)),
      });
    }
  }

  const tiles = Array.from(tileMap.values());
  const merged = new Map();

  // 既存のキャッシュ済みタイルがあれば取り込む
  try {
    const cacheFiles = await fs.readdir(CACHE_DIR);
    for (const f of cacheFiles) {
      if (f.startsWith('buildings_tile_') && f.endsWith('.json')) {
        const d = await readJsonCache(path.join(CACHE_DIR, f));
        for (const el of d?.elements || []) {
          const key = `${el.type}:${el.id}`;
          const prev = merged.get(key);
          if (!prev || (!prev.tags && el.tags)) merged.set(key, el);
        }
      }
    }
  } catch {
    // ignore
  }

  console.log(`[Overpass:buildings] Fetching ${tiles.length} corridor tiles (preloaded ${merged.size} elements)...`);

  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const query = `[out:json][timeout:14];way["building"](${t.south},${t.west},${t.north},${t.east});out geom;`;
    const tileCache = path.join(CACHE_DIR, `buildings_geom_${t.id}.json`);
    try {
      const data = await queryOverpass(query, tileCache, `bldg-${i + 1}/${tiles.length}`, { rounds: 1, timeoutMs: 13000 });
      for (const el of data.elements) {
        const key = `${el.type}:${el.id}`;
        const prev = merged.get(key);
        if (!prev || (!prev.tags && el.tags)) {
          merged.set(key, el);
        }
      }
    } catch {
      // geomが重い場合は軽量な out center; にフォールバック
      try {
        const centerQuery = `[out:json][timeout:12];way["building"](${t.south},${t.west},${t.north},${t.east});out center;`;
        const cData = await queryOverpass(centerQuery, path.join(CACHE_DIR, `buildings_ctr_${t.id}.json`), `bldg-ctr-${i + 1}`, { rounds: 1, timeoutMs: 10000 });
        for (const el of cData.elements) {
          const key = `${el.type}:${el.id}`;
          if (!merged.has(key)) merged.set(key, el);
        }
      } catch (err) {
        console.warn(`[Overpass:buildings] Tile ${i + 1}/${tiles.length} skipped: ${err.message}`);
      }
    }
    await sleep(250);
  }

  const result = { elements: Array.from(merged.values()) };
  await writeJsonCache(cacheFile, result);
  return result;
}

async function main() {
  const roadQuery = `
    [out:json][timeout:60];
    (
      way["highway"~"^(trunk|primary|secondary|tertiary|unclassified|residential|trunk_link|primary_link|secondary_link|service)$"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["highway"="bus_stop"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["public_transport"="platform"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      node["highway"="traffic_signals"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
      relation["route"="bus"]["ref"~"浜7|浜07"](${BBOX.south},${BBOX.west},${BBOX.north},${BBOX.east});
    );
    (._;>;);
    out body;
  `;

  const roadData = await queryOverpass(roadDataQueryFix(roadQuery), path.join(CACHE_DIR, 'roads.json'), 'roads');
  const graph = buildRoadGraph(roadData.elements);
  console.log(
    `[Graph] Nodes: ${graph.nodes.size}, Ways: ${graph.ways.length}, BusStops: ${graph.busStops.length}, Signals: ${graph.trafficSignals.length}, Relations: ${graph.routeRelations.length}`
  );

  // 往路 (rel 11568206) と 復路 (rel 11568205) の正規1本ルートをそれぞれ抽出
  const outExtracted = extractRelationRoute(graph, 11568206, false);
  const inExtracted = extractRelationRoute(graph, 11568205, true);

  const usedWayIds = new Set();

  if (!outExtracted || !inExtracted) {
    throw new Error('Official OSM Hama-7 outbound/inbound relations not found in Overpass cache.');
  }

  const outRawPts = outExtracted.rawPts;
  const outStopNodes = outExtracted.stopNodes;
  const inRawPts = inExtracted.rawPts;
  const inStopNodes = inExtracted.stopNodes;
  outExtracted.usedWayIds.forEach((id) => usedWayIds.add(id));
  inExtracted.usedWayIds.forEach((id) => usedWayIds.add(id));
  console.log(`[Relations] Using official OSM Hama-7 outbound (${outRawPts.length} nodes) & inbound (${inRawPts.length} nodes)`);

  const outWaypoints = resampleAndSmoothPolyline(outRawPts, 6.0);
  const inWaypoints = resampleAndSmoothPolyline(inRawPts, 6.0);

  const outElevMeta = await fetchRouteElevations(outWaypoints);
  const inElevMeta = await fetchRouteElevations(inWaypoints, outElevMeta.baseElevation);

  const outStops = projectStopsOntoRoute(outStopNodes, outWaypoints);
  const inStops = projectStopsOntoRoute(inStopNodes, inWaypoints);

  console.log('[Outbound Stops]');
  outStops.forEach((s, i) => console.log(`  ${i + 1}. ${s.name} (${s.lat.toFixed(5)}, ${s.lon.toFixed(5)}) s=${s.s}m`));
  console.log('[Inbound Stops]');
  inStops.forEach((s, i) => console.log(`  ${i + 1}. ${s.name} (${s.lat.toFixed(5)}, ${s.lon.toFixed(5)}) s=${s.s}m`));

  const outEnv = extractSideRoadsAndIntersections(graph, outWaypoints, usedWayIds, outExtracted.routeNodeIds, {
    isInbound: false,
    stops: outStops,
  });
  const inEnv = extractSideRoadsAndIntersections(graph, inWaypoints, usedWayIds, inExtracted.routeNodeIds, {
    isInbound: true,
    stops: inStops,
  });

  // 沿道建物取得＆厳密9点クリアランスフィルタ（往路・復路・交差道路すべてを統合判定）
  const bldgData = await fetchCorridorBuildings(outWaypoints);
  const bldgNodes = new Map();
  const bldgWays = [];
  for (const el of bldgData.elements) {
    if (el.type === 'node') {
      const [x, z] = latLonToXZ(el.lat, el.lon);
      bldgNodes.set(el.id, { x, z });
    } else if (el.type === 'way' && el.tags?.building && (Array.isArray(el.geometry) || Array.isArray(el.nodes) || el.center)) {
      bldgWays.push(el);
    }
  }

  const allSideRoads = [...outEnv.sideRoads, ...inEnv.sideRoads];
  const segIndex = buildRoadSegmentIndex(outWaypoints, inWaypoints, allSideRoads);
  const buildings = [];
  let skippedBldg = 0;
  for (const bw of bldgWays) {
    const b = estimateBuildingData(bw, bldgNodes, outWaypoints, segIndex);
    if (b) buildings.push(b);
    else skippedBldg++;
  }
  console.log(`[Buildings] Kept ${buildings.length} buildings (filtered/pushed out ${skippedBldg} overlapping/far buildings).`);

  const serializePts = (pts) =>
    pts.map((p) => ({
      x: Number(p.x.toFixed(2)),
      y: p.y,
      z: Number(p.z.toFixed(2)),
      s: p.s,
      grade: p.grade,
      width: Number(p.width.toFixed(1)),
      lanes: p.lanes,
      roadName: p.roadName,
      highway: p.highway,
      isBridge: Boolean(p.isBridge),
      layer: p.layer || 0,
    }));

  const outboundOutput = {
    meta: {
      routeId: 'sotetsu-hama7-outbound',
      direction: 'outbound',
      routeName: '相鉄バス 浜7系統 往路（横浜駅西口 → 横浜車庫）',
      origin: ORIGIN,
      ...outElevMeta,
      stopCount: outStops.length,
      waypointCount: outWaypoints.length,
      buildingCount: buildings.length,
      sideRoadCount: outEnv.sideRoads.length,
      intersectionCount: outEnv.intersections.length,
      generatedAt: new Date().toISOString(),
    },
    stops: outStops,
    waypoints: serializePts(outWaypoints),
    intersections: outEnv.intersections,
    sideRoads: outEnv.sideRoads,
    buildings,
  };

  const inboundOutput = {
    meta: {
      routeId: 'sotetsu-hama7-inbound',
      direction: 'inbound',
      routeName: '相鉄バス 浜7系統 復路（横浜車庫 → 横浜駅西口）',
      origin: ORIGIN,
      ...inElevMeta,
      stopCount: inStops.length,
      waypointCount: inWaypoints.length,
      buildingCount: buildings.length,
      sideRoadCount: inEnv.sideRoads.length,
      intersectionCount: inEnv.intersections.length,
      generatedAt: new Date().toISOString(),
    },
    stops: inStops,
    waypoints: serializePts(inWaypoints),
    intersections: inEnv.intersections,
    sideRoads: inEnv.sideRoads,
    buildings,
  };

  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });
  await fs.writeFile(OUT_FILE, JSON.stringify(outboundOutput), 'utf-8');
  await fs.writeFile(OUT_INBOUND_FILE, JSON.stringify(inboundOutput), 'utf-8');
  console.log(
    `[Done] Wrote ${OUT_FILE} (outbound: ${outStops.length} stops / ${outWaypoints.length} pts, ${outElevMeta.totalLength}m) and ` +
      `${OUT_INBOUND_FILE} (inbound: ${inStops.length} stops / ${inWaypoints.length} pts, ${inElevMeta.totalLength}m), ` +
      `elev ${outElevMeta.minElevation}m..${outElevMeta.maxElevation}m, ${buildings.length} buildings.`
  );
}

function roadDataQueryFix(q) {
  return q;
}

main().catch((err) => {
  console.error('[fetch-route Error]', err);
  process.exit(1);
});
