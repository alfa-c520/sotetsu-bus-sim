import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ELEVATION_SMOOTH_WINDOW,
  MAX_ROAD_GRADE,
  smoothAndClampWaypointsElevation,
} from '../src/world/RouteLoader.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(PROJECT_ROOT, 'public');

function findClosestWaypointYAndDelta(px, pz, wps, deltas) {
  let bestDistSq = Infinity;
  let bestIdx = 0;
  for (let i = 0; i < wps.length; i++) {
    const dx = px - wps[i].x;
    const dz = pz - wps[i].z;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      bestIdx = i;
    }
  }
  return {
    idx: bestIdx,
    dist: Math.sqrt(bestDistSq),
    y: wps[bestIdx]?.y ?? 0,
    deltaY: deltas[bestIdx] ?? 0,
  };
}

async function processRouteFile(relPath) {
  const fullPath = path.join(PUBLIC_DIR, relPath);
  const json = JSON.parse(await fs.readFile(fullPath, 'utf-8'));
  const wps = json.waypoints || [];
  if (wps.length < 2) return null;

  const oldYs = wps.map((p) => (Number.isFinite(p.y) ? p.y : 0));
  const smoothedYs = smoothAndClampWaypointsElevation(wps, {
    maxGrade: MAX_ROAD_GRADE,
    windowSize: ELEVATION_SMOOTH_WINDOW,
  });

  const deltas = new Array(wps.length);
  let accumS = 0;
  for (let i = 0; i < wps.length; i++) {
    if (i > 0) {
      accumS += Math.hypot(wps[i].x - wps[i - 1].x, wps[i].z - wps[i - 1].z);
    }
    wps[i].s = Number(accumS.toFixed(2));
    const newY = Number(smoothedYs[i].toFixed(3));
    deltas[i] = newY - oldYs[i];
    wps[i].y = newY;
  }

  let maxRawGrade = 0;
  let maxCalcSegGrade = 0;
  for (let i = 0; i < wps.length; i++) {
    const i0 = Math.max(0, i - 1);
    const i1 = Math.min(wps.length - 1, i + 1);
    const ds = Math.max(0.5, wps[i1].s - wps[i0].s);
    const grade = Math.max(-MAX_ROAD_GRADE, Math.min(MAX_ROAD_GRADE, (wps[i1].y - wps[i0].y) / ds));
    wps[i].grade = Number(grade.toFixed(4));
    maxRawGrade = Math.max(maxRawGrade, Math.abs(wps[i].grade));
    if (i > 0) {
      const segDs = Math.hypot(wps[i].x - wps[i - 1].x, wps[i].z - wps[i - 1].z);
      if (segDs > 0.1) {
        const sg = Math.abs(wps[i].y - wps[i - 1].y) / segDs;
        if (sg > maxCalcSegGrade) maxCalcSegGrade = sg;
      }
    }
  }

  for (const st of json.stops || []) {
    if (Number.isInteger(st.waypointIndex) && wps[st.waypointIndex]) {
      st.y = wps[st.waypointIndex].y;
    } else {
      const c = findClosestWaypointYAndDelta(st.x, st.z, wps, deltas);
      st.y = c.y;
    }
  }

  for (const it of json.intersections || []) {
    if (Number.isInteger(it.waypointIndex) && wps[it.waypointIndex]) {
      it.y = wps[it.waypointIndex].y;
    } else {
      const c = findClosestWaypointYAndDelta(it.x, it.z, wps, deltas);
      it.y = c.y;
    }
  }

  for (const sr of json.sideRoads || []) {
    const pts = sr.points;
    if (!Array.isArray(pts) || pts.length === 0) continue;
    for (const pt of pts) {
      const c = findClosestWaypointYAndDelta(pt.x, pt.z, wps, deltas);
      if (c.dist <= 40.0) {
        const weight = c.dist <= 10.0 ? 1.0 : Math.max(0, 1.0 - (c.dist - 10.0) / 30.0);
        pt.y = Number(((pt.y ?? 0) + c.deltaY * weight).toFixed(3));
      }
    }
    if (pts.length >= 2) {
      const srYs = smoothAndClampWaypointsElevation(pts, {
        maxGrade: MAX_ROAD_GRADE,
        windowSize: 5,
      });
      for (let i = 0; i < pts.length; i++) {
        pts[i].y = Number(srYs[i].toFixed(3));
      }
    }
  }

  for (const bldg of json.buildings || []) {
    const c = findClosestWaypointYAndDelta(bldg.x, bldg.z, wps, deltas);
    if (c.dist <= 60.0) {
      const weight = c.dist <= 18.0 ? 1.0 : Math.max(0, 1.0 - (c.dist - 18.0) / 42.0);
      bldg.y = Number(((bldg.y ?? 0) + c.deltaY * weight).toFixed(3));
    }
  }

  json.meta = json.meta || {};
  json.meta.elevationFiltered = true;
  json.meta.maxAllowedGrade = MAX_ROAD_GRADE;
  json.meta.maxGradePct = Number((maxCalcSegGrade * 100).toFixed(2));

  await fs.writeFile(fullPath, JSON.stringify(json, null, 2), 'utf-8');
  return { relPath, maxRawGrade, maxCalcSegGrade };
}

async function main() {
  const routesDir = path.join(PUBLIC_DIR, 'routes');
  const routeFiles = (await fs.readdir(routesDir))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => `routes/${f}`);
  const allFiles = ['data/route-hama7.json', 'data/route_inbound.json', ...routeFiles];

  for (const rel of allFiles) {
    const res = await processRouteFile(rel);
    if (res) {
      console.log(
        `[SMOOTH] ${res.relPath.padEnd(38)} maxSegGrade=${(res.maxCalcSegGrade * 100).toFixed(2)}% maxMetaGrade=${(res.maxRawGrade * 100).toFixed(2)}%`
      );
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
