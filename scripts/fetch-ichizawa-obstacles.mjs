import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createIchizawaVerificationRoutes, latLonToXZ } from '../src/verification/IchizawaCorridor.js';
import { RouteLoader } from '../src/world/RouteLoader.js';
import { DEFAULT_ICHIZAWA_OBSTACLES } from '../src/verification/IchizawaObstacles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(PROJECT_ROOT, 'public', 'data', 'ichizawa_obstacles.json');

const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
];

async function fetchOverpassNodes() {
  // 市沢町〜市沢小学校入口〜環2市沢下町 (35.4622, 139.5597, 35.4642, 139.5644)
  const query = `
[out:json][timeout:10];
(
  node["traffic_sign"](35.4622,139.5597,35.4642,139.5644);
  node["highway"="street_lamp"](35.4622,139.5597,35.4642,139.5644);
  node["highway"="stop"](35.4622,139.5597,35.4642,139.5644);
  node["power"="pole"](35.4622,139.5597,35.4642,139.5644);
  node["man_made"="utility_pole"](35.4622,139.5597,35.4642,139.5644);
);
out body;
`;

  for (const url of OVERPASS_ENDPOINTS) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
        body: `data=${encodeURIComponent(query)}`,
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) continue;
      const json = await res.json();
      if (Array.isArray(json?.elements)) {
        return { ok: true, endpoint: url, elements: json.elements };
      }
    } catch {
      // try next endpoint or fall back
    }
  }
  return { ok: false, endpoint: null, elements: [] };
}

function classifyOsmNode(tags = {}) {
  if (tags.traffic_sign === 'convex_mirror' || tags.traffic_sign === 'mirror') {
    return { type: 'mirror', signKind: 'mirror', label: 'カーブミラー (OSM)' };
  }
  if (tags.highway === 'stop' || String(tags.traffic_sign || '').includes('JP:330')) {
    return { type: 'sign', signKind: 'stop', label: '道路標識: 止まれ (OSM)' };
  }
  if (String(tags.traffic_sign || '').includes('maxspeed') || String(tags.traffic_sign || '').includes('JP:323')) {
    return { type: 'sign', signKind: 'speed30', label: '道路標識: 30km/h (OSM)' };
  }
  if (tags.traffic_sign) {
    return { type: 'sign', signKind: 'no_parking', label: '道路標識: 駐車禁止 (OSM)' };
  }
  if (tags.power === 'pole' || tags.man_made === 'utility_pole') {
    return { type: 'pole', label: '電柱 (OSM)' };
  }
  if (tags.highway === 'street_lamp') {
    return { type: 'sign', signKind: 'narrow', label: '街路支柱・標識 (OSM)' };
  }
  return null;
}

async function main() {
  const routes = createIchizawaVerificationRoutes();
  const baseLoader = new RouteLoader(routes.outbound, 'outbound', { skipElevationFilter: true });
  const osmRes = await fetchOverpassNodes();
  const osmExtra = [];

  if (osmRes.ok && osmRes.elements.length > 0) {
    let osmIdx = 1;
    for (const el of osmRes.elements) {
      if (!Number.isFinite(el.lat) || !Number.isFinite(el.lon)) continue;
      const info = classifyOsmNode(el.tags);
      if (!info) continue;
      const { x, z } = latLonToXZ(el.lat, el.lon);
      const proj = baseLoader.projectClosestPointOnCurve(x, z, -1, 100);
      if (proj.dist > 12.0) continue;

      const sp = baseLoader.sampleRoadAtS(proj.s);
      const latSigned = (x - sp.x) * sp.rx + (z - sp.z) * sp.rz;
      const side = latSigned >= 0 ? 1 : -1;
      const distFromEdge = Math.abs(latSigned) - sp.roadHalfWidth;
      // 縁石から過度に遠い・道路中央を除外し、歩道縁石近傍を抽出
      if (distFromEdge < -0.25 || distFromEdge > 2.2) continue;

      const tooCloseToDefault = DEFAULT_ICHIZAWA_OBSTACLES.some(
        (d) => d.type === info.type && Math.abs(d.s - sp.s) < 12.0 && d.side === side
      );
      if (tooCloseToDefault) continue;

      osmExtra.push({
        id: `osm_${info.type}_${osmIdx++}`,
        type: info.type,
        signKind: info.signKind,
        label: info.label,
        s: Number(sp.s.toFixed(1)),
        sOffsetM: 0,
        side,
        curbOffsetM: Number((-Math.max(0.05, Math.min(0.45, distFromEdge))).toFixed(2)),
        radius: info.type === 'pole' ? 0.16 : 0.04,
        height: info.type === 'pole' ? 12.0 : 2.65,
        headYMin: info.type === 'mirror' ? 2.05 : 2.0,
        headYMax: info.type === 'mirror' ? 2.55 : 2.5,
        headProtrusionM: info.type === 'mirror' ? 0.42 : 0.38,
        osmId: el.id,
      });
    }
  }

  const combined = [...DEFAULT_ICHIZAWA_OBSTACLES, ...osmExtra];
  const output = {
    meta: {
      corridor: 'ichizawa_passing_test',
      generatedAt: new Date().toISOString(),
      overpassSource: osmRes.ok ? osmRes.endpoint : 'offline-baseline-fallback',
      osmNodeCount: osmRes.elements.length,
      osmAddedCount: osmExtra.length,
      poleCount: combined.filter((o) => o.type === 'pole').length,
      mirrorCount: combined.filter((o) => o.type === 'mirror').length,
      signCount: combined.filter((o) => o.type === 'sign').length,
    },
    obstacles: combined,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2), 'utf-8');
  console.log(
    `[Obstacles] Generated ${OUTPUT_PATH}: poles=${output.meta.poleCount}, mirrors=${output.meta.mirrorCount}, signs=${output.meta.signCount}, osmNodes=${output.meta.osmNodeCount} (added=${output.meta.osmAddedCount}, src=${output.meta.overpassSource})`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
