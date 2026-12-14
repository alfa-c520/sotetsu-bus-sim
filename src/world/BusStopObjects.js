import * as THREE from 'three';
import { computeUniqueRoadSegmentMask, filterOverlappingSideRoads } from './WorldBuilder.js';

function segDist2D(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2)) : 0;
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}

export function buildActiveRoadSegmentsForStopCheck(routeLoader, roadMask = null, filteredSideRoads = null) {
  const wps = routeLoader?.waypoints || [];
  const mask = roadMask || computeUniqueRoadSegmentMask(wps);
  const sideRoads =
    filteredSideRoads ?? filterOverlappingSideRoads(routeLoader?.raw?.sideRoads || [], wps);

  const segs = [];
  for (let i = 0; i < wps.length - 1; i++) {
    if (mask.keepSegment && !mask.keepSegment[i]) continue;
    const a = wps[i];
    const b = wps[i + 1];
    const baseHalfW = (a.width || 10.0) * 0.5;
    const extraL = ((a.busBayExtraLeft || 0) + (b.busBayExtraLeft || 0)) * 0.5;
    if (extraL > 0.01) {
      const rx = ((a.rx || 0) + (b.rx || 0)) * 0.5;
      const rz = ((a.rz || 0) + (b.rz || 0)) * 0.5;
      const rLen = Math.hypot(rx, rz) || 1;
      const shiftL = extraL * 0.5;
      segs.push({
        ax: a.x - (rx / rLen) * shiftL,
        az: a.z - (rz / rLen) * shiftL,
        bx: b.x - (rx / rLen) * shiftL,
        bz: b.z - (rz / rLen) * shiftL,
        halfW: baseHalfW + shiftL,
        isMain: true,
      });
    } else {
      segs.push({
        ax: a.x,
        az: a.z,
        bx: b.x,
        bz: b.z,
        halfW: baseHalfW,
        isMain: true,
      });
    }
  }
  for (const sr of sideRoads) {
    const pts = sr?.points;
    if (!pts || pts.length < 2) continue;
    const halfW = (sr.width || 7.0) * 0.5;
    for (let i = 0; i < pts.length - 1; i++) {
      segs.push({
        ax: pts[i].x,
        az: pts[i].z,
        bx: pts[i + 1].x,
        bz: pts[i + 1].z,
        halfW,
        isMain: false,
      });
    }
  }
  return segs;
}

export function minRoadClearanceAt(px, pz, activeRoadSegs) {
  let minC = Infinity;
  for (let i = 0; i < activeRoadSegs.length; i++) {
    const s = activeRoadSegs[i];
    if (Math.abs(px - (s.ax + s.bx) * 0.5) > 95 || Math.abs(pz - (s.az + s.bz) * 0.5) > 95) continue;
    const c = segDist2D(px, pz, s.ax, s.az, s.bx, s.bz) - s.halfW;
    if (c < minC) minC = c;
  }
  return minC;
}

/**
 * バス停ポールおよび簡易上屋シェルターが必ず「生成済み全道路メッシュの外側（歩道上）」に配置され、
 * 道路同士の分岐三角地帯や車道内にめり込まない座標を決定する
 */
export function resolveSafeBusStopPlacement(
  routeLoader,
  stop,
  roadMask = null,
  filteredSideRoads = null,
  prebuiltSegs = null
) {
  const activeSegs = prebuiltSegs || buildActiveRoadSegmentsForStopCheck(routeLoader, roadMask, filteredSideRoads);
  const wps = routeLoader?.waypoints || [];
  const totalLen =
    routeLoader.totalLength > 0 ? routeLoader.totalLength : (wps[wps.length - 1]?.s ?? 0);

  const dzCandidates = [4.6, 3.2, 1.8, 0.0, -1.8, -3.6, -5.4, 6.2];
  const outCandidates = [0.70, 1.05, 1.45, 1.95, 2.50];

  const evalCandidate = (dz, extraOut) => {
    const sCand = Math.max(0, Math.min(totalLen, (stop.s ?? 0) + dz));
    const sp = routeLoader.sampleRoadAtS(sCand);
    const leftEdge = sp.leftRoadHalfWidth ?? (sp.roadHalfWidth + (sp.busBayExtraLeft || 0));
    const offsetLeft = leftEdge + extraOut;
    const x = sp.x + sp.lx * offsetLeft;
    const z = sp.z + sp.lz * offsetLeft;
    const backX = x + sp.lx * 1.4;
    const backZ = z + sp.lz * 1.4;
    const minClearance = activeSegs.length > 0 ? minRoadClearanceAt(x, z, activeSegs) : extraOut;
    const backClearance = activeSegs.length > 0 ? minRoadClearanceAt(backX, backZ, activeSegs) : extraOut + 1.4;
    const penalty = Math.abs(dz - 4.6) * 0.25 + (extraOut - 0.70) * 2.0;
    return {
      x,
      y: sp.y + 0.16,
      z,
      heading: sp.heading,
      tx: sp.tx,
      tz: sp.tz,
      lx: sp.lx,
      lz: sp.lz,
      s: sCand,
      extraOut,
      minClearance,
      backClearance,
      penalty,
    };
  };

  let bestBoth = null;
  let bestPoleOnly = null;
  let bestFallback = null;

  for (const out of outCandidates) {
    for (const dz of dzCandidates) {
      const c = evalCandidate(dz, out);
      if (c.minClearance >= 0.45 && c.backClearance >= 0.35) {
        if (!bestBoth || c.penalty < bestBoth.penalty) bestBoth = c;
      }
      if (c.minClearance >= 0.42) {
        if (!bestPoleOnly || c.penalty < bestPoleOnly.penalty) bestPoleOnly = c;
      }
      const score = c.minClearance + Math.min(c.backClearance, 1.5) * 0.35;
      if (!bestFallback || score > bestFallback.score) {
        bestFallback = { ...c, score };
      }
    }
  }

  const pole = bestBoth || bestPoleOnly || bestFallback || evalCandidate(4.6, 0.70);

  // シェルターは歩道外側4隅すべてが全道路から 0.35m 以上離れている場合のみ配置
  let shelter = null;
  for (const dz of [-5.1, -3.2, -6.8, 3.5]) {
    const sSh = Math.max(0, Math.min(totalLen, pole.s + dz));
    const sp = routeLoader.sampleRoadAtS(sSh);
    const leftEdge = sp.leftRoadHalfWidth ?? (sp.roadHalfWidth + (sp.busBayExtraLeft || 0));
    const outDist = leftEdge + Math.max(pole.extraOut, 0.75) + 0.62;
    const sx = sp.x + sp.lx * outDist;
    const sz = sp.z + sp.lz * outDist;
    const corners = [
      [sx, sz],
      [sx - sp.lx * 0.65 - sp.tx * 2.0, sz - sp.lz * 0.65 - sp.tz * 2.0],
      [sx + sp.lx * 0.65 - sp.tx * 2.0, sz + sp.lz * 0.65 - sp.tz * 2.0],
      [sx - sp.lx * 0.65 + sp.tx * 2.0, sz - sp.lz * 0.65 + sp.tz * 2.0],
      [sx + sp.lx * 0.65 + sp.tx * 2.0, sz + sp.lz * 0.65 + sp.tz * 2.0],
    ];
    const ok =
      activeSegs.length === 0 ||
      corners.every(([cx, cz]) => minRoadClearanceAt(cx, cz, activeSegs) >= 0.35);
    if (ok) {
      shelter = { x: sx, y: sp.y + 0.16, z: sz, heading: sp.heading };
      break;
    }
  }

  return { pole, shelter };
}

function configureUprightCanvasTexture(canvas, { repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  tex.rotation = 0;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  return tex;
}

/**
 * 上部看板テクスチャ（「相鉄バス」＋青・赤橙帯＋停留所名＋系統表示）
 */
export function createTopSignTexture(stopName, routeNo = '相鉄', index = 0, total = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // 白地ベース＋アルミ縁取り
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 640);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 632);

  // 相鉄ブランド 上部濃紺帯＋赤橙アクセント帯
  ctx.fillStyle = '#0f2a5c';
  ctx.fillRect(16, 16, 480, 120);
  ctx.fillStyle = '#e85d1a';
  ctx.fillRect(16, 120, 168, 22);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(184, 120, 312, 22);

  // 左側簡易相鉄Sマーク風シンボル
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(72, 70, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0f2a5c';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('S', 72, 72);

  // 「相鉄バス」タイトル（正立・白抜き）
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 56px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('相鉄バス', 284, 70);

  // 停留所名（文字数に応じたサイズ調整・はみ出し防止）
  ctx.fillStyle = '#0f172a';
  const nameText = String(stopName || '');
  const len = nameText.length;
  let fontSize = 72;
  if (len >= 10) fontSize = 40;
  else if (len >= 8) fontSize = 48;
  else if (len >= 6) fontSize = 58;

  if (len >= 9) {
    const mid = Math.ceil(len / 2);
    ctx.font = `bold ${fontSize}px "Noto Sans JP", sans-serif`;
    ctx.fillText(nameText.slice(0, mid), 256, 286, 456);
    ctx.fillText(nameText.slice(mid), 256, 356, 456);
  } else {
    ctx.font = `bold ${fontSize}px "Noto Sans JP", sans-serif`;
    ctx.fillText(nameText, 256, 316, 456);
  }

  // 下部 青・赤ライン＋系統番号＋案内表記
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(28, 458, 456, 8);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(28, 470, 148, 6);

  const routeLabel = routeNo && routeNo !== '相鉄' ? `${routeNo}系統` : 'SOTETSU BUS';
  ctx.fillStyle = '#0f2a5c';
  ctx.font = 'bold 38px "Noto Sans JP", sans-serif';
  ctx.fillText(routeLabel, 256, 526, 440);

  ctx.fillStyle = '#64748b';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(`SOTETSU BUS  (${index + 1}/${Math.max(1, total)})`, 256, 582, 440);

  return configureUprightCanvasTexture(canvas);
}

/**
 * 中央アクリル枠テクスチャ（青いラインの「運行時刻表」「路線図」「お知らせ」）
 */
export function createTimetablePanelTexture(routeNo = '相鉄') {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // 白アクリル背景
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 384, 768);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 378, 762);

  // 1) 運行時刻表セクション
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(14, 16, 356, 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('運行時刻表', 192, 34);

  // 時刻表ヘッダー（平日・土曜・休日）
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(14, 56, 356, 24);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 14px "Noto Sans JP", sans-serif';
  ctx.fillText('時', 34, 68);
  ctx.fillStyle = '#1e3a8a';
  ctx.fillText('平 日', 112, 68);
  ctx.fillStyle = '#0369a1';
  ctx.fillText('土 曜', 224, 68);
  ctx.fillStyle = '#dc2626';
  ctx.fillText('休 日', 324, 68);

  // 時刻表行（6〜22時）
  ctx.textAlign = 'left';
  for (let r = 0; r < 11; r++) {
    const y = 82 + r * 24;
    ctx.fillStyle = r % 2 === 0 ? '#ffffff' : '#f1f5f9';
    ctx.fillRect(14, y, 356, 24);
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 14px monospace';
    const hr = String(6 + r * 1 + (r > 4 ? 1 : 0)).padStart(2, ' ');
    ctx.fillText(hr, 22, y + 12);
    ctx.fillStyle = '#1e293b';
    ctx.font = '13px monospace';
    ctx.fillText('05 22 40 55', 62, y + 12);
    ctx.fillStyle = '#0369a1';
    ctx.fillText('12 35 52', 180, y + 12);
    ctx.fillStyle = '#dc2626';
    ctx.fillText('15 45', 292, y + 12);
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1;
    ctx.strokeRect(14, y, 356, 24);
  }

  // 2) 路線図セクション
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(14, 362, 356, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('路 線 図', 192, 379);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 398, 356, 174);
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 398, 356, 174);

  // 路線図ラインと停留所丸印
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(46, 472, 292, 10);
  ctx.fillStyle = '#e85d1a';
  ctx.fillRect(140, 488, 176, 6);

  const stopsX = [56, 114, 174, 234, 292, 332];
  stopsX.forEach((sx, i) => {
    ctx.fillStyle = i === 1 ? '#dc2626' : '#ffffff';
    ctx.beginPath();
    ctx.arc(sx, 477, i === 1 ? 11 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f2a5c';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  ctx.fillStyle = '#0f2a5c';
  ctx.font = 'bold 18px "Noto Sans JP", sans-serif';
  ctx.fillText(`${routeNo && routeNo !== '相鉄' ? routeNo + '系統 ' : ''}横浜駅西口方面`, 192, 434);
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 16px "Noto Sans JP", sans-serif';
  ctx.fillText('▲ 現在地', 114, 514);
  ctx.fillStyle = '#475569';
  ctx.font = '14px "Noto Sans JP", sans-serif';
  ctx.fillText('主要幹線・各停留所停車', 192, 548);

  // 3) お知らせセクション
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(14, 588, 356, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px "Noto Sans JP", sans-serif';
  ctx.fillText('お知らせ', 192, 605);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(14, 624, 356, 126);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 624, 356, 126);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px "Noto Sans JP", sans-serif';
  ctx.fillText('前乗り・中降り方式のご案内', 192, 656);
  ctx.fillStyle = '#334155';
  ctx.font = '15px "Noto Sans JP", sans-serif';
  ctx.fillText('ご乗車は前のドアから ICカード等を', 192, 690);
  ctx.fillText('タッチしてご乗車ください。', 192, 718);

  return configureUprightCanvasTexture(canvas);
}

/**
 * 下部注意板テクスチャ（「禁煙マーク」「ポイ捨て禁止」注意書き）
 */
export function createBottomNoticeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 384, 256);
  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 372, 244);

  // 左側：禁煙マーク（赤円＋斜線＋タバコ）
  const cx = 86;
  const cy = 114;
  ctx.fillStyle = '#334155';
  ctx.fillRect(cx - 28, cy - 5, 42, 10);
  ctx.fillStyle = '#e85d1a';
  ctx.fillRect(cx + 16, cy - 5, 12, 10);

  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, 46, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 32, cy - 32);
  ctx.lineTo(cx + 32, cy + 32);
  ctx.stroke();

  // 右側・下部：注意書きテキスト
  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 28px "Noto Sans JP", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('バス停付近禁煙', 150, 74);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px "Noto Sans JP", sans-serif';
  ctx.fillText('ポイ捨て禁止', 150, 122);

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 17px "Noto Sans JP", sans-serif';
  ctx.fillText('きれいな街づくりにご協力を', 150, 166);

  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(18, 200, 348, 36);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = 'bold 19px "Noto Sans JP", sans-serif';
  ctx.fillText('神奈川県乗合バス協会・相鉄バス', 192, 218);

  return configureUprightCanvasTexture(canvas);
}

/**
 * 側面用 黄と黒の斜めストライプ（安全警戒柄）テクスチャ
 */
export function createCautionStripeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, 64, 512);

  ctx.fillStyle = '#111827';
  const step = 48;
  for (let y = -64; y < 576; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(64, y + 36);
    ctx.lineTo(64, y + 58);
    ctx.lineTo(0, y + 22);
    ctx.closePath();
    ctx.fill();
  }

  return configureUprightCanvasTexture(canvas, { repeat: true });
}

/**
 * 相鉄バス最新「アルミスリム角型バス停ポール」3Dグループを生成する（足元 y=0 接地）
 * - group.rotation.y = stop.heading の子要素として配置する設計
 * - 表側（運転席に対面）: local -Z (rotation.y = Math.PI)
 * - 裏側（進行方向に背向）: local +Z (rotation.y = 0)
 * - すべてのテキスト面は PlaneGeometry + flipY=true + rotation=0 で上下正立・非鏡像を保証
 */
export function buildAluminumBusStopPole({
  stopName,
  routeNo = '相鉄',
  index = 0,
  total = 1,
  sharedAssets = null,
}) {
  const assets = sharedAssets || {};
  const frameMat =
    assets.frameMat || new THREE.MeshLambertMaterial({ color: '#d8e0e8' });
  const whiteBoardMat =
    assets.whiteBoardMat || new THREE.MeshLambertMaterial({ color: '#f8fafc' });
  const baseConcreteMat =
    assets.baseConcreteMat || new THREE.MeshLambertMaterial({ color: '#64748b' });
  const basePlateMat =
    assets.basePlateMat || new THREE.MeshLambertMaterial({ color: '#94a3b8' });
  const cautionTex = assets.cautionTex || createCautionStripeTexture();
  const noticeTex = assets.noticeTex || createBottomNoticeTexture();
  const timetableTex = assets.timetableTex || createTimetablePanelTexture(routeNo);
  const topSignTex = createTopSignTexture(stopName, routeNo, index, total);

  const potMat =
    assets.potMat || new THREE.MeshLambertMaterial({ color: '#b45309' });
  const soilMat =
    assets.soilMat || new THREE.MeshLambertMaterial({ color: '#451a03' });
  const leafMat =
    assets.leafMat || new THREE.MeshLambertMaterial({ color: '#15803d' });
  const flowerMat =
    assets.flowerMat || new THREE.MeshLambertMaterial({ color: '#facc15' });
  const flowerCenterMat =
    assets.flowerCenterMat || new THREE.MeshLambertMaterial({ color: '#ea580c' });

  const poleGroup = new THREE.Group();
  poleGroup.name = 'aluminumBusStopPole';

  // 1) コンクリート／金属製の四角い重り（土台）
  const baseGroup = new THREE.Group();
  baseGroup.name = 'poleBase';
  const weightBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.16, 0.34),
    baseConcreteMat
  );
  weightBlock.position.set(0, 0.08, 0);
  const metalCollar = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.03, 0.12),
    basePlateMat
  );
  metalCollar.position.set(0, 0.175, 0);
  baseGroup.add(weightBlock, metalCollar);
  poleGroup.add(baseGroup);

  // 2) シルバー（アルミサッシ風）細長角型Hフレーム
  const frameGroup = new THREE.Group();
  frameGroup.name = 'aluminumFrame';
  const sideRailGeo = new THREE.BoxGeometry(0.045, 2.40, 0.075);
  const railLeft = new THREE.Mesh(sideRailGeo, frameMat);
  railLeft.position.set(-0.205, 1.36, 0);
  const railRight = new THREE.Mesh(sideRailGeo, frameMat);
  railRight.position.set(0.205, 1.36, 0);

  const topCap = new THREE.Mesh(
    new THREE.BoxGeometry(0.47, 0.045, 0.085),
    frameMat
  );
  topCap.position.set(0, 2.57, 0);

  const barGeo = new THREE.BoxGeometry(0.38, 0.035, 0.070);
  for (const barY of [2.02, 0.90, 0.34]) {
    const bar = new THREE.Mesh(barGeo, frameMat);
    bar.position.set(0, barY, 0);
    frameGroup.add(bar);
  }
  frameGroup.add(railLeft, railRight, topCap);
  poleGroup.add(frameGroup);

  // 3) 上部看板（「相鉄バス」「停留所名」白＋青・赤帯）
  const topSignCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.37, 0.48, 0.044),
    whiteBoardMat
  );
  topSignCore.position.set(0, 2.29, 0);
  poleGroup.add(topSignCore);

  const topSignMat = new THREE.MeshBasicMaterial({
    map: topSignTex,
    side: THREE.FrontSide,
  });
  const topSignPlaneGeo = new THREE.PlaneGeometry(0.365, 0.47);
  const frontSignMesh = new THREE.Mesh(topSignPlaneGeo, topSignMat);
  frontSignMesh.name = 'topSignFront';
  frontSignMesh.position.set(0, 2.29, -0.024);
  frontSignMesh.rotation.set(0, Math.PI, 0);

  const backSignMesh = new THREE.Mesh(topSignPlaneGeo, topSignMat);
  backSignMesh.name = 'topSignBack';
  backSignMesh.position.set(0, 2.29, 0.024);
  backSignMesh.rotation.set(0, 0, 0);
  poleGroup.add(frontSignMesh, backSignMesh);

  // 4) 中央部（白アクリル枠＋青いラインの時刻表・路線図・お知らせ両面）
  const ttCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.37, 1.06, 0.052),
    whiteBoardMat
  );
  ttCore.position.set(0, 1.46, 0);
  poleGroup.add(ttCore);

  const ttPanelMat = new THREE.MeshBasicMaterial({
    map: timetableTex,
    side: THREE.FrontSide,
  });
  const ttPlaneGeo = new THREE.PlaneGeometry(0.35, 1.02);
  const timetableFrontMesh = new THREE.Mesh(ttPlaneGeo, ttPanelMat);
  timetableFrontMesh.name = 'timetableFront';
  timetableFrontMesh.position.set(0, 1.46, -0.028);
  timetableFrontMesh.rotation.set(0, Math.PI, 0);

  const timetableBackMesh = new THREE.Mesh(ttPlaneGeo, ttPanelMat);
  timetableBackMesh.name = 'timetableBack';
  timetableBackMesh.position.set(0, 1.46, 0.028);
  timetableBackMesh.rotation.set(0, 0, 0);
  poleGroup.add(timetableFrontMesh, timetableBackMesh);

  // 5) 下部（禁煙マーク＋ポイ捨て禁止注意板）
  const noticeCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.37, 0.50, 0.040),
    whiteBoardMat
  );
  noticeCore.position.set(0, 0.62, 0);
  poleGroup.add(noticeCore);

  const noticePanelMat = new THREE.MeshBasicMaterial({
    map: noticeTex,
    side: THREE.FrontSide,
  });
  const noticePlaneGeo = new THREE.PlaneGeometry(0.35, 0.48);
  const noticeFrontMesh = new THREE.Mesh(noticePlaneGeo, noticePanelMat);
  noticeFrontMesh.name = 'noticeFront';
  noticeFrontMesh.position.set(0, 0.62, -0.022);
  noticeFrontMesh.rotation.set(0, Math.PI, 0);

  const noticeBackMesh = new THREE.Mesh(noticePlaneGeo, noticePanelMat);
  noticeBackMesh.name = 'noticeBack';
  noticeBackMesh.position.set(0, 0.62, 0.022);
  noticeBackMesh.rotation.set(0, 0, 0);
  poleGroup.add(noticeFrontMesh, noticeBackMesh);

  // 6) 側面の黄・黒斜めストライプ（安全警戒柄）
  const cautionMat = new THREE.MeshBasicMaterial({
    map: cautionTex,
    side: THREE.FrontSide,
  });
  const cautionMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.068, 1.72),
    cautionMat
  );
  cautionMesh.name = 'cautionStripe';
  cautionMesh.position.set(-0.230, 1.08, 0);
  cautionMesh.rotation.set(0, -Math.PI / 2, 0);

  // 接近運転席側（-Z）からも車道側の安全警戒帯が視認できる細縦帯
  const cautionFrontTrim = new THREE.Mesh(
    new THREE.PlaneGeometry(0.042, 1.72),
    cautionMat
  );
  cautionFrontTrim.name = 'cautionStripeFrontTrim';
  cautionFrontTrim.position.set(-0.205, 1.08, -0.040);
  cautionFrontTrim.rotation.set(0, Math.PI, 0);
  poleGroup.add(cautionMesh, cautionFrontTrim);

  // 7) 足元の黄色い花の鉢植え（プランター）を歩道側(+X)の土台横に設置
  const planterGroup = new THREE.Group();
  planterGroup.name = 'flowerPlanter';
  planterGroup.position.set(0.36, 0, 0.06);

  const potBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.24), potMat);
  potBody.position.set(0, 0.075, 0);
  const potRim = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.03, 0.27), potMat);
  potRim.position.set(0, 0.165, 0);
  const soilTop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.22), soilMat);
  soilTop.position.set(0, 0.172, 0);
  planterGroup.add(potBody, potRim, soilTop);

  const leafOffsets = [
    [-0.06, 0.22, -0.05],
    [0.06, 0.22, -0.04],
    [-0.05, 0.23, 0.05],
    [0.05, 0.22, 0.06],
    [0.0, 0.24, 0.0],
  ];
  const leafGeo = new THREE.DodecahedronGeometry(0.055, 0);
  for (const [lx, ly, lz] of leafOffsets) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(lx, ly, lz);
    leaf.scale.set(1.2, 0.85, 1.2);
    planterGroup.add(leaf);
  }

  const flowerOffsets = [
    [-0.07, 0.28, -0.05],
    [0.06, 0.29, -0.05],
    [0.0, 0.30, -0.02],
    [-0.05, 0.28, 0.06],
    [0.07, 0.28, 0.05],
    [0.01, 0.29, 0.07],
    [-0.01, 0.32, 0.02],
  ];
  const flowerGeo = new THREE.SphereGeometry(0.030, 7, 5);
  const centerGeo = new THREE.SphereGeometry(0.013, 5, 4);
  for (const [fx, fy, fz] of flowerOffsets) {
    const blossom = new THREE.Mesh(flowerGeo, flowerMat);
    blossom.name = 'yellowFlower';
    blossom.position.set(fx, fy, fz);
    blossom.scale.set(1.15, 0.72, 1.15);
    const pistil = new THREE.Mesh(centerGeo, flowerCenterMat);
    pistil.position.set(fx, fy + 0.014, fz);
    planterGroup.add(blossom, pistil);
  }
  poleGroup.add(planterGroup);

  return {
    poleGroup,
    frontSignMesh,
    backSignMesh,
    timetableFrontMesh,
    timetableBackMesh,
    noticeFrontMesh,
    noticeBackMesh,
    cautionMesh,
    planterGroup,
  };
}

export const STOP_BOX_WIDTH = 2.60;
export const STOP_BOX_CURB_MARGIN = 0.15;
export const STOP_BOX_LENGTH = 12.2;

/**
 * 道路中心線スプライン（距離 s）に沿ってカーブ・勾配に追従する停車枠リボンメッシュを生成する
 * - u=0: 左縁石側 (halfW - curbMargin), u=1: 車道中央寄り (halfW - curbMargin - width)
 * - v=0: 手前側（入口・開放端）, v=1: 奥側（停止目標・閉鎖端）
 */
export function buildConformingStopBoxGeometry(
  routeLoader,
  stop,
  length = STOP_BOX_LENGTH,
  width = STOP_BOX_WIDTH,
  curbMargin = STOP_BOX_CURB_MARGIN,
  segments = 12,
) {
  const totalLen =
    routeLoader.totalLength > 0
      ? routeLoader.totalLength
      : (routeLoader.waypoints[routeLoader.waypoints.length - 1]?.s ?? 0);
  const halfLen = length * 0.5;
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const uvs = new Float32Array((segments + 1) * 2 * 2);
  const indices = [];

  for (let k = 0; k <= segments; k++) {
    const v = k / segments;
    const rawS = stop.s - halfLen + v * length;
    const s = Math.max(0, Math.min(totalLen, rawS));
    const sp = routeLoader.sampleRoadAtS(s);
    const halfW = sp.leftRoadHalfWidth ?? (sp.roadHalfWidth + (sp.busBayExtraLeft || 0));
    const effectiveWidth = Math.min(width, Math.max(1.2, halfW - curbMargin - 0.1));
    const offsetL = halfW - curbMargin;
    const offsetR = halfW - curbMargin - effectiveWidth;
    const y = sp.y + 0.025;

    const baseVert = k * 2;
    const pIdx = baseVert * 3;
    positions[pIdx] = sp.x + sp.lx * offsetL;
    positions[pIdx + 1] = y;
    positions[pIdx + 2] = sp.z + sp.lz * offsetL;

    positions[pIdx + 3] = sp.x + sp.lx * offsetR;
    positions[pIdx + 4] = y;
    positions[pIdx + 5] = sp.z + sp.lz * offsetR;

    const uvIdx = baseVert * 2;
    uvs[uvIdx] = 0;
    uvs[uvIdx + 1] = v;
    uvs[uvIdx + 2] = 1;
    uvs[uvIdx + 3] = v;

    if (k < segments) {
      const base = k * 2;
      indices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createRoadStopPaintTexture(stopName = '') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);

  // コの字型白枠（奥・上側 v=1 が停止目標で閉鎖、手前・下側 v=0 が入口で開放）
  ctx.fillStyle = 'rgba(248, 250, 252, 0.94)';
  ctx.fillRect(8, 8, 240, 14); // 奥側（進行方向先頭）閉鎖ライン
  ctx.fillRect(8, 8, 14, 504); // 左側（縁石側）ライン
  ctx.fillRect(234, 8, 14, 504); // 右側（車線側）ライン

  // 前端・中扉ターゲットライン（黄帯）
  ctx.fillStyle = 'rgba(250, 204, 21, 0.94)';
  ctx.fillRect(24, 30, 208, 18); // 先頭目標ライン
  ctx.fillRect(24, 246, 208, 14); // 中扉目標ライン

  // 「バ ス 停」＋バス停名文字（運転席から正立で読める向き）
  ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 52px "Noto Sans JP", sans-serif';
  ctx.fillText('バ', 128, 118);
  ctx.fillText('ス', 128, 192);
  ctx.fillText('停', 128, 332);

  if (stopName) {
    ctx.fillStyle = 'rgba(248, 250, 252, 0.88)';
    ctx.font = 'bold 24px "Noto Sans JP", sans-serif';
    ctx.fillText(stopName, 128, 434, 196);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const TRANSFER_PASSENGER_COLORS = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed'];

/**
 * 乗車（前扉）/ 降車（中扉）のスポーン位置と多段ウェイポイント経路を計算する（DOM非依存）
 */
export function computePassengerTransferPath(type, busPoints, heading, busY = 0, seq = 0, options = {}) {
  const fwdX = Math.sin(heading);
  const fwdZ = Math.cos(heading);
  // Three.js ローカル +X（車体左側面・歩道側）
  const leftX = Math.cos(heading);
  const leftZ = -Math.sin(heading);

  const kneelClamp = Math.max(0, Math.min(1, Number(options.kneelingAmount || 0)));
  const kneelDrop = Number.isFinite(options.kneelingDrop) ? options.kneelingDrop : 0.095;
  const kneelRoll = Number.isFinite(options.kneelingRoll) ? options.kneelingRoll : 0.042;
  const halfWidth = Number.isFinite(options.halfWidth) ? options.halfWidth : 1.24;
  const kneelStepDrop = kneelClamp * (kneelDrop + halfWidth * kneelRoll);
  const cabinY = Math.max(busY + 0.17, busY + 0.34 - kneelStepDrop);
  const curbY = busY + 0.16;
  const speedScale = 1 - kneelClamp * 0.18;
  const stepHeightDiff = Math.max(0, cabinY - curbY);

  if (type === 'board') {
    // 乗車（前扉開時のみ）：歩道待機位置 → 前扉手前 → ステップ → 車内入口
    const front = busPoints.frontDoorWorld;
    const outM = 2.35 + ((seq % 3) - 1) * 0.15;
    const fwdM = 0.85 + (seq % 3) * 0.25;
    let start = {
      x: front.x + leftX * outM + fwdX * fwdM,
      y: curbY,
      z: front.z + leftZ * outM + fwdZ * fwdM,
    };
    if (
      options.startPos &&
      Number.isFinite(options.startPos.x) &&
      Number.isFinite(options.startPos.z) &&
      Math.hypot(options.startPos.x - front.x, options.startPos.z - front.z) <= 10.0
    ) {
      start = {
        x: options.startPos.x,
        y: Number.isFinite(options.startPos.y) ? options.startPos.y : curbY,
        z: options.startPos.z,
      };
    }
    const wp1 = {
      x: front.x + leftX * 0.72 + fwdX * 0.18,
      y: curbY,
      z: front.z + leftZ * 0.72 + fwdZ * 0.18,
    };
    const wp2 = {
      x: front.x + leftX * 0.05,
      y: (curbY + cabinY) * 0.5,
      z: front.z + leftZ * 0.05,
    };
    const end = {
      x: front.x - leftX * 0.22,
      y: cabinY,
      z: front.z - leftZ * 0.22,
    };
    return {
      type: 'board',
      start,
      end,
      waypoints: [start, wp1, wp2, end],
      duration: 1.05 * speedScale,
      kneelingAmount: kneelClamp,
      stepHeightDiff,
    };
  }

  // 降車（中扉開時のみ）：車内通路奥 → 中扉開口部 → ステップ降下 → 歩道外側
  const mid = busPoints.midDoorWorld;
  const outM = 2.5 + (seq % 5) * 0.25;
  const fwdSpread = ((seq % 5) - 2) * 0.28;
  const aisleOffset = ((seq % 3) - 1) * 0.35;
  const start = {
    x: mid.x - leftX * 1.08 + fwdX * aisleOffset,
    y: cabinY,
    z: mid.z - leftZ * 1.08 + fwdZ * aisleOffset,
  };
  const wp1 = {
    x: mid.x - leftX * 0.12,
    y: cabinY,
    z: mid.z - leftZ * 0.12,
  };
  const wp2 = {
    x: mid.x + leftX * 0.60,
    y: curbY,
    z: mid.z + leftZ * 0.60,
  };
  const end = {
    x: mid.x + leftX * outM + fwdX * fwdSpread,
    y: curbY,
    z: mid.z + leftZ * outM + fwdZ * fwdSpread,
  };
  return {
    type: 'alight',
    start,
    end,
    waypoints: [start, wp1, wp2, end],
    duration: 1.25 * speedScale,
    kneelingAmount: kneelClamp,
    stepHeightDiff,
  };
}

function createPassengerMesh(colorHex, variantIdx = 0) {
  const g = new THREE.Group();
  const coatMat = new THREE.MeshLambertMaterial({ color: colorHex, transparent: true, opacity: 1 });
  const skinMat = new THREE.MeshLambertMaterial({ color: '#f1c2a0', transparent: true, opacity: 1 });
  const pantsMat = new THREE.MeshLambertMaterial({ color: '#1e293b', transparent: true, opacity: 1 });
  const hairMat = new THREE.MeshLambertMaterial({
    color: variantIdx % 2 === 0 ? '#1f2937' : '#3f2e21',
    transparent: true,
    opacity: 1,
  });
  const bagMat = new THREE.MeshLambertMaterial({ color: '#334155', transparent: true, opacity: 1 });

  // 胴体（上着）
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.62, 8), coatMat);
  torso.position.y = 0.96;
  g.add(torso);

  // 頭部＋髪
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 8, 8), skinMat);
  head.position.y = 1.44;
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hair.position.y = 1.46;
  g.add(head, hair);

  // 左右脚ピボット
  const legGeo = new THREE.CylinderGeometry(0.065, 0.055, 0.64, 6);
  legGeo.translate(0, -0.32, 0);
  const leftLeg = new THREE.Group();
  leftLeg.position.set(0.085, 0.65, 0);
  leftLeg.add(new THREE.Mesh(legGeo, pantsMat));
  const rightLeg = new THREE.Group();
  rightLeg.position.set(-0.085, 0.65, 0);
  rightLeg.add(new THREE.Mesh(legGeo, pantsMat));
  g.add(leftLeg, rightLeg);

  // 左右腕ピボット
  const armGeo = new THREE.CylinderGeometry(0.05, 0.045, 0.50, 6);
  armGeo.translate(0, -0.25, 0);
  const leftArm = new THREE.Group();
  leftArm.position.set(0.21, 1.22, 0);
  leftArm.add(new THREE.Mesh(armGeo, coatMat));
  const rightArm = new THREE.Group();
  rightArm.position.set(-0.21, 1.22, 0);
  rightArm.add(new THREE.Mesh(armGeo, coatMat));
  g.add(leftArm, rightArm);

  // バッグ類のバリエーション
  const v = ((variantIdx % 3) + 3) % 3;
  if (v === 1) {
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.14), bagMat);
    backpack.position.set(0, 0.98, -0.18);
    g.add(backpack);
  } else if (v === 2) {
    const shoulderBag = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.22, 0.24), bagMat);
    shoulderBag.position.set(-0.22, 0.76, 0.03);
    g.add(shoulderBag);
  }

  g.traverse((obj) => {
    obj.layers.enable(0);
    obj.frustumCulled = false;
  });
  g.userData.colorHex = colorHex;
  g.userData.materials = [coatMat, skinMat, pantsMat, hairMat, bagMat];
  g.userData.limbs = { leftLeg, rightLeg, leftArm, rightArm };
  return g;
}

function buildPolylineMetrics(waypoints) {
  const cumLen = [0];
  let totalLen = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    totalLen += Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
    cumLen.push(totalLen);
  }
  return { cumLen, totalLen: Math.max(1e-4, totalLen) };
}

function samplePolylineAtT(waypoints, metrics, tNorm) {
  const targetDist = Math.max(0, Math.min(1, tNorm)) * metrics.totalLen;
  const { cumLen } = metrics;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const d0 = cumLen[i];
    const d1 = cumLen[i + 1];
    if (targetDist <= d1 || i === waypoints.length - 2) {
      const segLen = Math.max(1e-4, d1 - d0);
      const u = Math.max(0, Math.min(1, (targetDist - d0) / segLen));
      const a = waypoints[i];
      const b = waypoints[i + 1];
      return {
        x: a.x + (b.x - a.x) * u,
        y: a.y + (b.y - a.y) * u,
        z: a.z + (b.z - a.z) * u,
        dx: b.x - a.x,
        dz: b.z - a.z,
      };
    }
  }
  const last = waypoints[waypoints.length - 1];
  return { x: last.x, y: last.y, z: last.z, dx: 0, dz: 1 };
}

/**
 * 1名ずつの独立した乗車（歩道→前扉） / 降車（車内中扉→歩道）アニメーション管理クラス
 */
export class PassengerTransferAnimator {
  constructor(scene, createMeshFn = createPassengerMesh) {
    this.scene = scene;
    this.createMeshFn = createMeshFn;
    this.activeTransfers = [];
    this._seq = 0;
  }

  spawnBoardingPassenger(busPoints, heading, busY = 0, onArrive = null, onConsumeWaiting = null, options = {}) {
    const seq = this._seq++;
    const consumedInfo = onConsumeWaiting?.() || null;
    const pathOpts = {
      ...options,
      startPos: options.startPos || consumedInfo?.startPos || null,
    };
    const path = computePassengerTransferPath('board', busPoints, heading, busY, seq, pathOpts);
    const waypoints = path.waypoints || [path.start, path.end];
    const metrics = buildPolylineMetrics(waypoints);

    const color = options.color || consumedInfo?.color || TRANSFER_PASSENGER_COLORS[seq % TRANSFER_PASSENGER_COLORS.length];
    const mesh = this.createMeshFn(color, seq);
    mesh.position.set(path.start.x, path.start.y, path.start.z);
    const first = waypoints[1] || path.end;
    mesh.rotation.y = Math.atan2(first.x - path.start.x, first.z - path.start.z);
    this.scene.add(mesh);

    this.activeTransfers.push({
      type: 'board',
      mesh,
      start: path.start,
      end: path.end,
      waypoints,
      metrics,
      duration: path.duration,
      timer: 0,
      walkPhase: seq * 1.1,
      onComplete: onArrive,
    });
  }

  spawnAlightingPassenger(busPoints, heading, busY = 0, onComplete = null, options = {}) {
    const seq = this._seq++;
    const path = computePassengerTransferPath('alight', busPoints, heading, busY, seq, options);
    const waypoints = path.waypoints || [path.start, path.end];
    const metrics = buildPolylineMetrics(waypoints);

    const color = options.color || TRANSFER_PASSENGER_COLORS[seq % TRANSFER_PASSENGER_COLORS.length];
    const mesh = this.createMeshFn(color, seq + 1);
    mesh.position.set(path.start.x, path.start.y, path.start.z);
    const first = waypoints[1] || path.end;
    mesh.rotation.y = Math.atan2(first.x - path.start.x, first.z - path.start.z);
    this.scene.add(mesh);

    this.activeTransfers.push({
      type: 'alight',
      mesh,
      start: path.start,
      end: path.end,
      waypoints,
      metrics,
      duration: path.duration,
      timer: 0,
      walkPhase: seq * 1.3,
      onComplete,
    });
  }

  cancelAll() {
    for (const item of this.activeTransfers) {
      item.mesh.visible = false;
      this.scene.remove(item.mesh);
    }
    this.activeTransfers = [];
  }

  update(dt) {
    if (this.activeTransfers.length === 0) return;

    const remaining = [];
    for (const item of this.activeTransfers) {
      item.timer += dt;
      const t = Math.min(1, item.timer / item.duration);

      if (t >= 1) {
        item.mesh.visible = false;
        this.scene.remove(item.mesh);
        item.onComplete?.();
        continue;
      }

      const pos = samplePolylineAtT(item.waypoints, item.metrics, t);
      const horizLen = Math.hypot(pos.dx, pos.dz);
      if (horizLen > 1e-4) {
        const targetYaw = Math.atan2(pos.dx, pos.dz);
        let diff = ((targetYaw - item.mesh.rotation.y + Math.PI) % (Math.PI * 2));
        if (diff < 0) diff += Math.PI * 2;
        diff -= Math.PI;
        item.mesh.rotation.y += diff * Math.min(1, 14 * dt);
      }

      const swingFreq = 11.5;
      const stride = Math.sin(item.walkPhase + item.timer * swingFreq);
      const limbs = item.mesh.userData?.limbs;
      if (limbs) {
        limbs.leftLeg.rotation.x = stride * 0.52;
        limbs.rightLeg.rotation.x = -stride * 0.52;
        limbs.leftArm.rotation.x = -stride * 0.38;
        limbs.rightArm.rotation.x = stride * 0.38;
      }

      if (item.mesh.userData?.materials) {
        let alpha = 1;
        if (item.type === 'alight' && t > 0.84) {
          alpha = Math.max(0, 1 - (t - 0.84) / 0.16);
        } else if (item.type === 'board' && t > 0.86) {
          alpha = Math.max(0, 1 - (t - 0.86) / 0.14);
        }
        for (const m of item.mesh.userData.materials) m.opacity = alpha;
      }

      const bounce = Math.abs(Math.sin(t * Math.PI * 5)) * 0.045;
      item.mesh.position.set(pos.x, pos.y + bounce, pos.z);
      remaining.push(item);
    }

    this.activeTransfers = remaining;
  }
}

export class BusStopObjects {
  constructor(scene, routeLoader, roadMask = null, filteredSideRoads = null, options = {}) {
    this.scene = scene;
    this.route = routeLoader;
    this.roadMask = roadMask || computeUniqueRoadSegmentMask(routeLoader?.waypoints || []);
    this.filteredSideRoads =
      filteredSideRoads ??
      filterOverlappingSideRoads(routeLoader?.raw?.sideRoads || [], routeLoader?.waypoints || []);
    this.disablePassengers = Boolean(options.disablePassengers);
    this.stopGroups = [];
    this._activeSegs = [];
    this._idleTime = 0;
    this.transferAnimator = new PassengerTransferAnimator(scene, createPassengerMesh);
    this._build();
  }

  _computeWaitingSlotPosition(placement, slotIdx) {
    const backDist = 0.55 + slotIdx * 0.65;
    let px = placement.pole.x + placement.pole.lx * 0.22 - placement.pole.tx * backDist;
    let pz = placement.pole.z + placement.pole.lz * 0.22 - placement.pole.tz * backDist;
    if (this._activeSegs.length > 0 && minRoadClearanceAt(px, pz, this._activeSegs) < 0.35) {
      px += placement.pole.lx * 0.65;
      pz += placement.pole.lz * 0.65;
    }
    return { x: px, y: placement.pole.y, z: pz };
  }

  _createWaitingPassenger(entry, slotIdx, colorIdx) {
    const color = TRANSFER_PASSENGER_COLORS[colorIdx % TRANSFER_PASSENGER_COLORS.length];
    const pax = createPassengerMesh(color, colorIdx);
    const pos = this._computeWaitingSlotPosition(entry.placement, slotIdx);
    pax.position.set(pos.x, pos.y, pos.z);
    pax.rotation.y = entry.placement.pole.heading;
    pax.userData = {
      ...pax.userData,
      initX: pos.x,
      initZ: pos.z,
      targetX: pos.x,
      targetY: pos.y,
      targetZ: pos.z,
      boarded: false,
      idleOffset: (slotIdx + colorIdx) * 0.9,
    };
    entry.group.add(pax);
    entry.passengers.push(pax);
    return pax;
  }

  _build() {
    const shelterRoofMat = new THREE.MeshLambertMaterial({ color: '#0b6b46' });
    const glassMat = new THREE.MeshLambertMaterial({ color: '#bae6fd', transparent: true, opacity: 0.42 });

    const routeNo = this.route.raw?.meta?.routeNo || '相鉄';
    const sharedAssets = {
      frameMat: new THREE.MeshLambertMaterial({ color: '#d8e0e8' }),
      whiteBoardMat: new THREE.MeshLambertMaterial({ color: '#f8fafc' }),
      baseConcreteMat: new THREE.MeshLambertMaterial({ color: '#64748b' }),
      basePlateMat: new THREE.MeshLambertMaterial({ color: '#94a3b8' }),
      cautionTex: createCautionStripeTexture(),
      noticeTex: createBottomNoticeTexture(),
      timetableTex: createTimetablePanelTexture(routeNo),
      potMat: new THREE.MeshLambertMaterial({ color: '#b45309' }),
      soilMat: new THREE.MeshLambertMaterial({ color: '#451a03' }),
      leafMat: new THREE.MeshLambertMaterial({ color: '#15803d' }),
      flowerMat: new THREE.MeshLambertMaterial({ color: '#facc15' }),
      flowerCenterMat: new THREE.MeshLambertMaterial({ color: '#ea580c' }),
    };

    const activeSegs = buildActiveRoadSegmentsForStopCheck(
      this.route,
      this.roadMask,
      this.filteredSideRoads
    );
    this._activeSegs = activeSegs;

    this.route.stops.forEach((stop, idx) => {
      // 道路カーブ・勾配に追従する路面停車枠メッシュ（バス停名入り）
      const paintTex = createRoadStopPaintTexture(stop.name);
      const paintMat = new THREE.MeshBasicMaterial({
        map: paintTex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3,
        polygonOffsetUnits: -3,
      });
      const boxGeo = buildConformingStopBoxGeometry(this.route, stop);
      const boxMesh = new THREE.Mesh(boxGeo, paintMat);
      this.scene.add(boxMesh);

      const placement = resolveSafeBusStopPlacement(
        this.route,
        stop,
        this.roadMask,
        this.filteredSideRoads,
        activeSegs
      );

      const group = new THREE.Group();

      // 全描画済み道路メッシュの外側（歩道上）へ確実にスナップしたバス停ポール配置
      const { poleGroup, frontSignMesh, backSignMesh } = buildAluminumBusStopPole({
        stopName: stop.name,
        routeNo,
        index: idx,
        total: this.route.stops.length,
        sharedAssets,
      });
      poleGroup.position.set(placement.pole.x, placement.pole.y, placement.pole.z);
      poleGroup.rotation.y = placement.pole.heading;
      group.add(poleGroup);

      // 簡易上屋シェルター＋ベンチ（道路干渉のない歩道スペースがある箇所のみ）
      if (placement.shelter) {
        const shelter = new THREE.Group();
        shelter.position.set(placement.shelter.x, placement.shelter.y, placement.shelter.z);
        shelter.rotation.y = placement.shelter.heading;
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.1, 4.2), shelterRoofMat);
        roof.position.y = 2.45;
        const backGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.2, 4.0), glassMat);
        backGlass.position.set(0.6, 1.25, 0);
        const bench = new THREE.Mesh(
          new THREE.BoxGeometry(0.45, 0.45, 2.2),
          new THREE.MeshLambertMaterial({ color: '#475569' })
        );
        bench.position.set(0.2, 0.25, 0);
        shelter.add(roof, backGlass, bench);
        group.add(shelter);
      }

      // 待機乗客（ポールの歩道側・後方列に整列、全道路から安全クリアランス確保）
      const entry = {
        stop,
        group,
        passengers: [],
        poleGroup,
        placement,
        signDisk: frontSignMesh,
        frontSignMesh,
        backSignMesh,
      };
      const count = this.disablePassengers || stop.isTerminal ? 0 : 3 + (idx % 3);
      for (let p = 0; p < count; p++) {
        this._createWaitingPassenger(entry, p, idx + p);
      }

      this.scene.add(group);
      this.stopGroups.push(entry);
    });
  }

  /**
   * バス停の待機乗客数を予定乗車人数に合わせる（狭隘路検証モードでは常に0）
   */
  prepareStopPassengers(stopIndex, desiredCount) {
    if (this.disablePassengers) return;
    const entry = this.stopGroups[stopIndex];
    if (!entry) return;
    const target = Math.max(0, Math.round(desiredCount || 0));
    const active = entry.passengers.filter((p) => !p.userData.boarded);

    if (active.length > target) {
      for (let i = target; i < active.length; i++) {
        active[i].visible = false;
        active[i].userData.boarded = true;
      }
    } else if (active.length < target) {
      for (let i = active.length; i < target; i++) {
        const pax = this._createWaitingPassenger(entry, i, stopIndex + entry.passengers.length);
        active.push(pax);
      }
    }

    const finalActive = entry.passengers.filter((p) => !p.userData.boarded);
    finalActive.forEach((p, slot) => {
      const slotPos = this._computeWaitingSlotPosition(entry.placement, slot);
      p.visible = true;
      p.userData.targetX = slotPos.x;
      p.userData.targetY = slotPos.y;
      p.userData.targetZ = slotPos.z;
    });
  }

  /**
   * 乗車アニメーション（前扉開時のみ呼び出し）：歩道待機列 → 前扉ステップ
   */
  spawnBoardingPassenger(stopIndex, busPoints, physics, onArrive) {
    if (this.disablePassengers) return;
    const entry = this.stopGroups[stopIndex];
    const consumeWaiting = () => {
      if (!entry) return null;
      const waiting = entry.passengers.find((p) => !p.userData.boarded);
      if (!waiting) return null;
      const info = {
        startPos: {
          x: waiting.position.x,
          y: waiting.position.y,
          z: waiting.position.z,
        },
        color: waiting.userData.colorHex,
      };
      waiting.visible = false;
      waiting.userData.boarded = true;

      // 後続の待機客を1スロットずつ前へ詰める
      let slot = 0;
      for (const pax of entry.passengers) {
        if (pax.userData.boarded) continue;
        const pos = this._computeWaitingSlotPosition(entry.placement, slot++);
        pax.userData.targetX = pos.x;
        pax.userData.targetY = pos.y;
        pax.userData.targetZ = pos.z;
      }
      return info;
    };

    const kneelSpec = physics?.spec?.physics;
    const dim = physics?.spec?.dimensions;
    this.transferAnimator.spawnBoardingPassenger(
      busPoints,
      physics.heading,
      physics.y,
      onArrive,
      consumeWaiting,
      {
        kneelingAmount: physics?.kneelingAmount ?? 0,
        kneelingDrop: kneelSpec?.kneelingDrop,
        kneelingRoll: kneelSpec?.kneelingRoll,
        halfWidth: dim ? dim.width * 0.5 : 1.24,
      }
    );
  }

  /**
   * 降車アニメーション（中扉開時のみ呼び出し）：車内中扉内側 → 歩道外側
   */
  spawnAlightingPassenger(_stopIndex, busPoints, physics, onComplete) {
    if (this.disablePassengers) return;
    const kneelSpec = physics?.spec?.physics;
    const dim = physics?.spec?.dimensions;
    this.transferAnimator.spawnAlightingPassenger(
      busPoints,
      physics.heading,
      physics.y,
      onComplete,
      {
        kneelingAmount: physics?.kneelingAmount ?? 0,
        kneelingDrop: kneelSpec?.kneelingDrop,
        kneelingRoll: kneelSpec?.kneelingRoll,
        halfWidth: dim ? dim.width * 0.5 : 1.24,
      }
    );
  }

  cancelActiveTransfers() {
    this.transferAnimator.cancelAll();
  }

  startBoardingAnimation() {
    // 旧共通アニメーションの誤発動防止のため no-op
  }

  update(dt) {
    this._idleTime += dt;
    this.transferAnimator.update(dt);
    if (this.disablePassengers || this.stopGroups.length === 0) return;

    const lerpStep = Math.min(1, 5.5 * dt);
    for (const entry of this.stopGroups) {
      for (const pax of entry.passengers) {
        if (pax.userData.boarded || !pax.visible) continue;
        const tx = pax.userData.targetX ?? pax.position.x;
        const ty = pax.userData.targetY ?? pax.position.y;
        const tz = pax.userData.targetZ ?? pax.position.z;
        const dx = tx - pax.position.x;
        const dz = tz - pax.position.z;
        if (dx * dx + dz * dz > 1e-4) {
          pax.position.x += dx * lerpStep;
          pax.position.z += dz * lerpStep;
        }
        const idleBob = Math.max(0, Math.sin(this._idleTime * 2.1 + (pax.userData.idleOffset || 0))) * 0.012;
        pax.position.y = ty + idleBob;
      }
    }
  }
}
