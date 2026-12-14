import * as THREE from 'three';

function makeCanvasTexture(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  tex.anisotropy = 4;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/**
 * 交差点名標識（地名板）：白地・黒枠・上段日本語・下段ローマ字表記 (1.8m x 0.55m 相当)
 * ※ 検証モック互換のため clearRect/roundRect/save/restore/measureText 等は使わない
 */
export function createIntersectionNameplateTexture(nameJa, nameEn = '') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  // 白地 + 外側/内側黒枠
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 152);
  ctx.lineWidth = 3;
  ctx.strokeRect(12, 12, 488, 136);

  const labelJa = String(nameJa || '交差点');
  const labelEn = String(nameEn || '');
  const lenJa = labelJa.length;
  let fontJa = 56;
  if (lenJa >= 9) fontJa = 38;
  else if (lenJa >= 7) fontJa = 44;
  else if (lenJa >= 6) fontJa = 50;

  ctx.fillStyle = '#111827';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `bold ${fontJa}px "Noto Sans JP", sans-serif`;
  ctx.fillText(labelJa, 256, labelEn ? 60 : 80, 464);

  if (labelEn) {
    const lenEn = labelEn.length;
    const fontEn = lenEn >= 26 ? 20 : lenEn >= 20 ? 23 : 26;
    ctx.fillStyle = '#1f2937';
    ctx.font = `bold ${fontEn}px sans-serif`;
    ctx.fillText(labelEn, 256, 118, 464);
  }

  return makeCanvasTexture(canvas);
}

/**
 * 信号アーム横に取り付ける交差点名標識グループ (幅 1.80m × 高さ 0.55m)
 */
export function buildIntersectionNameplateGroup(nameJa, nameEn = '') {
  const width = 1.80;
  const height = 0.55;
  const group = new THREE.Group();
  group.name = 'landmark_nameplate_group';

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.06),
    new THREE.MeshLambertMaterial({ color: '#e2e8f0' })
  );
  body.name = 'landmark_nameplate_body';
  group.add(body);

  const tex = createIntersectionNameplateTexture(nameJa, nameEn);
  const frontMat = new THREE.MeshBasicMaterial({
    map: tex,
    color: tex ? 0xffffff : 0xf8fafc,
    side: THREE.FrontSide,
    fog: false,
  });
  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.04, height - 0.04), frontMat);
  frontFace.name = 'landmark_nameplate_front';
  frontFace.position.set(0, 0, -0.033);
  frontFace.rotation.y = Math.PI;
  group.add(frontFace);

  // 背面取付金具（信号アーム中心 z=0 から手前側 -0.18m へオフセットしたプレートを支持）
  const bracketGeo = new THREE.BoxGeometry(0.10, 0.24, 0.16);
  const bracketMat = new THREE.MeshLambertMaterial({ color: '#475569' });
  for (const bx of [-0.52, 0.52]) {
    const bracket = new THREE.Mesh(bracketGeo, bracketMat);
    bracket.name = 'landmark_nameplate_bracket';
    bracket.position.set(bx, 0.04, 0.10);
    group.add(bracket);
  }

  return { group, width, height, nameJa, nameEn };
}

/**
 * 方面案内青看板テクスチャ (512 × 256)
 */
export function createOverheadSignTexture(signText, landmarkName = '') {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // 国交省標準 青看板背景 + 内側白枠
  ctx.fillStyle = '#0054a6';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 236);

  // 左側上向き進行矢印
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(74, 48);
  ctx.lineTo(108, 92);
  ctx.lineTo(88, 92);
  ctx.lineTo(88, 178);
  ctx.lineTo(60, 178);
  ctx.lineTo(60, 92);
  ctx.lineTo(40, 92);
  ctx.fill();

  const rawText = String(signText || '');
  const hasE83 = rawText.includes('E83');
  let mainText = rawText.replace('E83', '').trim();
  if (!mainText) mainText = rawText;

  if (hasE83) {
    // E83 高速道路ナンバリング緑バッジ
    ctx.fillStyle = '#007a4d';
    ctx.fillRect(142, 42, 92, 48);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.strokeRect(142, 42, 92, 48);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('E83', 188, 66);

    ctx.textAlign = 'left';
    ctx.font = `bold ${mainText.length > 9 ? 34 : 42}px "Noto Sans JP", sans-serif`;
    ctx.fillText(mainText, 248, 68, 242);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const fontSz = mainText.length >= 11 ? 34 : mainText.length >= 8 ? 40 : 48;
    ctx.font = `bold ${fontSz}px "Noto Sans JP", sans-serif`;
    ctx.fillText(mainText, 304, 100, 356);
  }

  // 下部：交差点名（サブ表示）
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(136, 148, 344, 3);
  if (landmarkName) {
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 24px "Noto Sans JP", sans-serif';
    ctx.fillText(`${landmarkName} 交差点 65m先`, 308, 192, 344);
  }

  return makeCanvasTexture(canvas);
}

/**
 * 停止線手前約65mに道路を跨ぐ門型/片持ちの青い方面案内標識ガントリーを構築する
 * （看板下端 5.20m >= 信号灯器 4.60m とし、接近時の視線被りを防止）
 */
export function buildOverheadSignGantry(routeLoader, stopLineS, signText, landmarkName = '') {
  const totalLen = routeLoader.totalLength || 0;
  const targetS = Math.max(12, Math.min(totalLen > 12 ? totalLen - 4 : stopLineS, stopLineS - 65.0));
  const sp = routeLoader.sampleRoadAtS(targetS);
  const leftEdge = sp.leftRoadHalfWidth ?? sp.roadHalfWidth;
  const rightEdge = sp.roadHalfWidth;
  const spanW = leftEdge + rightEdge + 1.8;
  const centerLatOff = (rightEdge - leftEdge) * 0.5;

  const group = new THREE.Group();
  group.name = 'landmark_overhead_sign_gantry';
  group.position.set(sp.x, sp.y, sp.z);
  group.rotation.y = sp.heading;

  const steelMat = new THREE.MeshLambertMaterial({ color: '#64748b' });
  const pillarGeo = new THREE.CylinderGeometry(0.14, 0.16, 7.2, 8);

  const leftPillar = new THREE.Mesh(pillarGeo, steelMat);
  leftPillar.position.set(leftEdge + 0.75, 3.6, 0);
  const rightPillar = new THREE.Mesh(pillarGeo, steelMat);
  rightPillar.position.set(-(rightEdge + 0.75), 3.6, 0);
  group.add(leftPillar, rightPillar);

  const beamTop = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.20, 0.20), steelMat);
  beamTop.position.set(-centerLatOff, 6.50, 0);
  const beamBot = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.14, 0.16), steelMat);
  beamBot.position.set(-centerLatOff, 5.65, 0);
  group.add(beamTop, beamBot);

  // 進行左側車線上空へ青看板パネル配置（正面 -Z 向き、下端 5.20m）
  const boardW = 3.8;
  const boardH = 1.65;
  const boardBottomY = 5.20;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardX = Math.max(0.8, leftEdge * 0.45);
  const boardBody = new THREE.Mesh(
    new THREE.BoxGeometry(boardW, boardH, 0.08),
    new THREE.MeshLambertMaterial({ color: '#003e7e' })
  );
  boardBody.name = 'landmark_overhead_board_body';
  boardBody.position.set(boardX, boardCenterY, -0.08);
  group.add(boardBody);

  const signTex = createOverheadSignTexture(signText, landmarkName);
  const signFront = new THREE.Mesh(
    new THREE.PlaneGeometry(boardW - 0.06, boardH - 0.06),
    new THREE.MeshBasicMaterial({
      map: signTex,
      color: signTex ? 0xffffff : 0x0054a6,
      side: THREE.FrontSide,
      fog: false,
    })
  );
  signFront.name = 'landmark_overhead_board_front';
  signFront.position.set(boardX, boardCenterY, -0.125);
  signFront.rotation.y = Math.PI;
  group.add(signFront);

  return {
    group,
    s: targetS,
    x: sp.x,
    z: sp.z,
    signText,
    landmarkName,
    boardWidth: boardW,
    boardHeight: boardH,
    boardBottomY,
    boardCenterY,
  };
}

/**
 * 交差点直前・直上のグレー鉄骨横断歩道橋を構築する（桁下空間 >= 5.2m）
 */
export function buildPedestrianBridge(routeLoader, signalS, landmarkName = '') {
  const totalLen = routeLoader.totalLength || 0;
  const targetS = Math.max(8, Math.min(totalLen > 8 ? totalLen - 4 : signalS, signalS - 10.0));
  const sp = routeLoader.sampleRoadAtS(targetS);
  const leftEdge = sp.leftRoadHalfWidth ?? sp.roadHalfWidth;
  const rightEdge = sp.roadHalfWidth;
  const clearanceM = 5.2;
  const bridgeWidth = 2.6;
  const spanW = leftEdge + rightEdge + 3.6;
  const centerLatOff = (rightEdge - leftEdge) * 0.5;

  const group = new THREE.Group();
  group.name = 'landmark_pedestrian_bridge';
  group.position.set(sp.x, sp.y, sp.z);
  group.rotation.y = sp.heading;

  const steelMat = new THREE.MeshLambertMaterial({ color: '#788494' });
  const darkSteelMat = new THREE.MeshLambertMaterial({ color: '#475569' });

  // 主桁デッキ（底面が clearanceM = 5.2m になるよう配置）
  const deckThickness = 0.36;
  const deckY = clearanceM + deckThickness * 0.5;
  const deck = new THREE.Mesh(new THREE.BoxGeometry(spanW, deckThickness, bridgeWidth), steelMat);
  deck.position.set(-centerLatOff, deckY, 0);
  group.add(deck);

  // 両側の転落防止欄干（上弦・下弦＋一定間隔の縦格子）
  const deckTopY = clearanceM + deckThickness;
  const railH = 1.15;
  for (const zSign of [-1, 1]) {
    const zRail = zSign * (bridgeWidth * 0.5 - 0.06);
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.08, 0.08), darkSteelMat);
    topRail.position.set(-centerLatOff, deckTopY + railH, zRail);
    const midRail = new THREE.Mesh(new THREE.BoxGeometry(spanW, 0.06, 0.06), darkSteelMat);
    midRail.position.set(-centerLatOff, deckTopY + railH * 0.55, zRail);
    group.add(topRail, midRail);

    const postCount = Math.max(6, Math.floor(spanW / 1.4));
    for (let i = 0; i <= postCount; i++) {
      const px = -centerLatOff - spanW * 0.5 + (spanW * i) / postCount;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, railH, 0.05), darkSteelMat);
      post.position.set(px, deckTopY + railH * 0.5, zRail);
      group.add(post);
    }
  }

  // 左右歩道側の橋脚＋昇降階段スロープ
  const pierGeo = new THREE.CylinderGeometry(0.24, 0.28, clearanceM + 0.1, 10);
  const stairLen = 10.5;
  const stairRise = deckTopY - 0.15;
  const stairHypot = Math.hypot(stairLen, stairRise);
  const stairPitch = Math.atan2(stairRise, stairLen);

  for (const sideX of [leftEdge + 1.25, -(rightEdge + 1.25)]) {
    for (const zOff of [-0.9, 0.9]) {
      const pier = new THREE.Mesh(pierGeo, darkSteelMat);
      pier.position.set(sideX, (clearanceM + 0.1) * 0.5, zOff);
      group.add(pier);
    }
    const landing = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.32, 2.8), steelMat);
    landing.position.set(sideX, deckY, 0);
    group.add(landing);

    const stairSlope = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.28, stairHypot), steelMat);
    stairSlope.position.set(sideX, stairRise * 0.5, -(bridgeWidth * 0.5 + stairLen * 0.5));
    stairSlope.rotation.x = -stairPitch;
    group.add(stairSlope);

    const stairRail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, stairHypot), darkSteelMat);
    stairRail.position.set(sideX, stairRise * 0.5 + 1.0, -(bridgeWidth * 0.5 + stairLen * 0.5));
    stairRail.rotation.x = -stairPitch;
    group.add(stairRail);
  }

  return {
    group,
    s: targetS,
    x: sp.x,
    z: sp.z,
    clearanceM,
    landmarkName,
  };
}

/**
 * 路面用 右折矢印白ペイントテクスチャ
 */
export function createRightTurnArrowTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffffff';
  // 直進幹
  ctx.fillRect(48, 128, 22, 114);
  // 右折曲線斜めヘッド部（Canvas上で右向き＝道路右折方向）
  ctx.beginPath();
  ctx.moveTo(48, 134);
  ctx.lineTo(48, 92);
  ctx.lineTo(86, 56);
  ctx.lineTo(74, 38);
  ctx.lineTo(118, 44);
  ctx.lineTo(106, 90);
  ctx.lineTo(96, 74);
  ctx.lineTo(70, 108);
  ctx.lineTo(70, 134);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * 幹線大交差点の右折専用レーン（ゼブラ導流帯＋車線区画線＋右折矢印ペイント）を生成する
 */
export function buildWideIntersectionMarkings(routeLoader, signalS, stopLineS, landmarkName = '') {
  const startS = Math.max(4, stopLineS - 34.0);
  const endS = Math.max(startS + 6.0, stopLineS - 2.0);
  const group = new THREE.Group();
  group.name = 'landmark_wide_intersection_markings';

  const whiteMat = new THREE.MeshBasicMaterial({
    color: '#f8fafc',
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });

  // 1) 右折レーン区分白線（stopLine手前 20m）
  const laneStartS = Math.max(startS, endS - 20.0);
  const laneGeo = new THREE.BoxGeometry(0.16, 0.02, 2.2);
  for (let s = laneStartS; s <= endS - 1.0; s += 2.2) {
    const sp = routeLoader.sampleRoadAtS(s);
    const laneLine = new THREE.Mesh(laneGeo, whiteMat);
    const offX = Math.min(sp.roadHalfWidth - 2.6, 2.05);
    laneLine.position.set(sp.x + sp.lx * offX, sp.y + 0.032, sp.z + sp.lz * offX);
    laneLine.rotation.y = sp.heading;
    group.add(laneLine);
  }

  // 2) ゼブラ導流帯（右折レーン手前の斜め白線、約14m区間）
  const zebraEndS = laneStartS;
  const zebraStartS = Math.max(2, zebraEndS - 14.0);
  const zebraBarGeo = new THREE.BoxGeometry(1.25, 0.02, 0.34);
  for (let s = zebraStartS; s <= zebraEndS; s += 1.2) {
    const sp = routeLoader.sampleRoadAtS(s);
    const bar = new THREE.Mesh(zebraBarGeo, whiteMat);
    bar.position.set(sp.x + sp.lx * 0.95, sp.y + 0.032, sp.z + sp.lz * 0.95);
    bar.rotation.y = sp.heading + Math.PI / 5;
    group.add(bar);
  }

  // 3) 右折矢印ペイント (2箇所)
  const arrowTex = createRightTurnArrowTexture();
  const arrowMat = new THREE.MeshBasicMaterial({
    map: arrowTex,
    color: arrowTex ? 0xffffff : 0xf8fafc,
    transparent: Boolean(arrowTex),
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  const arrowGeo = new THREE.PlaneGeometry(1.35, 3.2);
  arrowGeo.rotateX(-Math.PI / 2);

  for (const offsetBack of [6.5, 14.5]) {
    const as = Math.max(laneStartS + 1.0, endS - offsetBack);
    const sp = routeLoader.sampleRoadAtS(as);
    const arrow = new THREE.Mesh(arrowGeo, arrowMat);
    arrow.name = 'landmark_right_turn_arrow';
    arrow.position.set(sp.x + sp.lx * 0.95, sp.y + 0.035, sp.z + sp.lz * 0.95);
    arrow.rotation.y = sp.heading + Math.PI;
    group.add(arrow);
  }

  return { group, startS, endS, stopLineS, landmarkName };
}
