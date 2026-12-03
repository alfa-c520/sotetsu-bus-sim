import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const CACHE_GLB = path.join(__dirname, '.cache', 'japanese_bus_toei_bus_tokyo.glb');
const DOWNLOADS_GLB = '/home/alfa-c/Downloads/japanese_bus_toei_bus_tokyo.glb';
const OUT_GLB = path.join(PROJECT_ROOT, 'public', 'models', 'sotetsu_bus.glb');
const TEX_DIR = path.join(PROJECT_ROOT, 'public', 'textures');

const SIZE = 2048;

const LED_PATTERNS = [
  { key: 'outbound', route: '浜7', dest: '横浜車庫', sub: '三ツ沢公園経由' },
  { key: 'inbound', route: '浜7', dest: '横浜駅西口', sub: '浅間下・岡野町' },
  { key: 'kaisou', route: '回送', dest: '回　送', sub: 'Out of Service' },
  { key: 'sotetsu', route: '相鉄', dest: '相鉄バス', sub: 'SOTETSU BUS' },
];

function parseGlb(buf) {
  const magic = buf.toString('ascii', 0, 4);
  if (magic !== 'glTF') throw new Error('Invalid GLB header');
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen));
  const binChunkStart = 20 + jsonLen;
  const binLen = buf.readUInt32LE(binChunkStart);
  const binBuf = buf.subarray(binChunkStart + 8, binChunkStart + 8 + binLen);
  return { gltf, binBuf };
}

function packGlb(gltf, binChunks) {
  const totalBinLen = binChunks.reduce((acc, c) => acc + c.length, 0);
  const binPad = (4 - (totalBinLen % 4)) % 4;
  const paddedBin = Buffer.concat([...binChunks, Buffer.alloc(binPad, 0)]);

  const jsonStr = JSON.stringify(gltf);
  const jsonBufRaw = Buffer.from(jsonStr, 'utf8');
  const jsonPad = (4 - (jsonBufRaw.length % 4)) % 4;
  const paddedJson = Buffer.concat([jsonBufRaw, Buffer.alloc(jsonPad, 0x20)]);

  const totalLen = 12 + 8 + paddedJson.length + 8 + paddedBin.length;
  const out = Buffer.alloc(totalLen);
  out.write('glTF', 0, 4, 'ascii');
  out.writeUInt32LE(2, 4);
  out.writeUInt32LE(totalLen, 8);
  out.writeUInt32LE(paddedJson.length, 12);
  out.write('JSON', 16, 4, 'ascii');
  paddedJson.copy(out, 20);
  const binOff = 20 + paddedJson.length;
  out.writeUInt32LE(paddedBin.length, binOff);
  out.write('BIN\0', binOff + 4, 4, 'ascii');
  paddedBin.copy(out, binOff + 8);
  return out;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Y反転テキストヘルパー: cx, cy を中心に正立（3D上向き）させる
function svgText(x, y, text, opts = {}) {
  const size = opts.size || 24;
  const fill = opts.fill || '#ffffff';
  const anchor = opts.anchor || 'middle';
  const weight = opts.weight || 'bold';
  const spacing = opts.spacing ? `letter-spacing="${opts.spacing}"` : '';
  const textLen = opts.textLength ? `textLength="${opts.textLength}" lengthAdjust="spacingAndGlyphs"` : '';
  const family = opts.family || 'Noto Sans CJK JP, sans-serif';
  return `<g transform="translate(${x}, ${y}) scale(1, -1)"><text x="0" y="0" text-anchor="${anchor}" dominant-baseline="central" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" ${spacing} ${textLen}>${escapeXml(text)}</text></g>`;
}

function svgSotetsuLogo(x, y, scale = 1, text = 'SOTETSU') {
  return `
    <g transform="translate(${x}, ${y}) scale(${scale}, ${-scale})">
      <path d="M-22,-11 C-33,-16 -43,-10 -39,-2 C-35,4 -21,1 -20,8 C-19,15 -31,17 -41,12" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <text x="-8" y="2" text-anchor="start" dominant-baseline="central" font-family="Noto Sans CJK JP, sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="2">${escapeXml(text)}</text>
    </g>
  `;
}

function svgPlate(x, y, w, h, line1, line2) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#0d5c34" stroke="#f8fafc" stroke-width="2"/>
    ${svgText(x + w * 0.5, y + h * 0.72, line1, { size: Math.round(h * 0.25), fill: '#f8fafc' })}
    ${svgText(x + w * 0.5, y + h * 0.30, line2, { size: Math.round(h * 0.40), fill: '#ffffff' })}
  `;
}

function svgLedSign(x, y, w, h, pattern, includeBadges = false) {
  const pad = includeBadges ? Math.round(h * 0.78) : 4;
  const innerX = x + pad;
  const innerW = w - pad * 2;
  const routeW = Math.round(innerW * 0.26);
  const destMaxW = Math.round((innerW - routeW) * 0.88);
  const fontSize = Math.min(Math.round(h * 0.48), Math.round(destMaxW / Math.max(2, pattern.dest.length * 0.9)));
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0a0c0e" rx="3"/>
    ${
      includeBadges
        ? `
      <rect x="${x + 4}" y="${y + 4}" width="${pad - 8}" height="${h - 8}" fill="#1d4ed8" rx="3"/>
      ${svgText(x + pad * 0.5, y + h * 0.5, '♿', { size: Math.round(h * 0.5), fill: '#ffffff' })}
      <rect x="${x + w - pad + 4}" y="${y + 4}" width="${pad - 8}" height="${h - 8}" fill="#1d4ed8" rx="3"/>
      ${svgText(x + w - pad * 0.5, y + h * 0.5, '🚌', { size: Math.round(h * 0.46), fill: '#ffffff' })}
    `
        : ''
    }
    <rect x="${innerX + 2}" y="${y + 6}" width="${routeW}" height="${h - 12}" fill="#f59e0b" rx="2"/>
    ${svgText(innerX + 2 + routeW * 0.5, y + h * 0.5, pattern.route, { size: Math.round(h * 0.42), fill: '#09090b' })}
    ${svgText(innerX + routeW + (innerW - routeW) * 0.5, y + h * 0.5, pattern.dest, {
      size: fontSize,
      fill: '#ffffff',
      textLength: pattern.dest.length >= 4 ? destMaxW : undefined,
    })}
  `;
}

function svgSideLedSign(x, y, w, h, pattern) {
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0a0c0e" rx="3"/>
    <rect x="${x + 6}" y="${y + h - 30}" width="${w - 12}" height="24" fill="#f59e0b" rx="2"/>
    ${svgText(x + w * 0.5, y + h - 18, pattern.route, { size: 17, fill: '#09090b' })}
    ${svgText(x + w * 0.5, y + 36, pattern.dest, { size: 22, fill: '#ffffff', textLength: w - 14 })}
    ${svgText(x + w * 0.5, y + 14, pattern.sub, { size: 12, fill: '#fbbf24', textLength: w - 16 })}
  `;
}

function recolorToIvoryBase(rgbaBuffer) {
  const IV_R = 244;
  const IV_G = 242;
  const IV_B = 234;

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (x >= 1200 && x <= 2040 && y >= 1120 && y <= 1650) continue; // タイヤ・ホイール島保護
      const i = (y * SIZE + x) * 4;
      const r = rgbaBuffer[i];
      const g = rgbaBuffer[i + 1];
      const b = rgbaBuffer[i + 2];

      // 白色レンズ・黒樹脂・赤/橙テールランプレンズ自体は保護し、緑・オレンジ塗装とクリームを置換
      const isRearRedAmberLens = x >= 746 && x <= 1152 && y >= 1258 && y <= 1318 && (x <= 804 || x >= 1094) && !(g > r + 10 && g > b + 10);
      if (isRearRedAmberLens) continue;

      const isToeiGreen = g > r + 14 && g > b + 12 && g > 65;
      const isToeiOrange = r > 155 && g > 65 && g < 185 && b < 90 && r - b > 70;
      const isToeiCream = r > 180 && g > 175 && b > 155 && Math.abs(r - g) < 28;
      const isPinkSticker = r > 175 && b > 105 && g < 130;
      const isBlueSign = b > r + 28 && b > 105;

      const inSidePanelPaint =
        (y < 268 || (y > 475 && y < 588) || (y >= 588 && y < 796) || (y > 1012 && y < 1118)) && x < 1965;
      const inFrontLower = x >= 90 && x <= 675 && y >= 1135 && y <= 1272;
      const inRearLower = x >= 686 && x <= 1202 && y >= 1135 && y <= 1438;
      const inRoofArea = x < 1140 && y >= 1650;

      if (
        isToeiGreen ||
        isToeiOrange ||
        isToeiCream ||
        ((inSidePanelPaint || inFrontLower || inRearLower || inRoofArea) && (isPinkSticker || isBlueSign))
      ) {
        rgbaBuffer[i] = IV_R;
        rgbaBuffer[i + 1] = IV_G;
        rgbaBuffer[i + 2] = IV_B;
      }
    }
  }
}

function buildBaseColorSvg(pattern) {
  const NAVY = '#132238';
  const ORANGE = '#E85D1A';
  const IVORY = '#F4F2EA';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
    <!-- === 1. 右側面 (運転席側 y: 40..580) === -->
    <rect x="92" y="64" width="1815" height="58" fill="${IVORY}"/>
    <rect x="92" y="122" width="600" height="146" fill="${NAVY}"/>
    <rect x="692" y="122" width="760" height="146" fill="${ORANGE}"/>
    <rect x="1452" y="122" width="455" height="146" fill="${IVORY}"/>
    ${svgSotetsuLogo(240, 195, 1.35, 'SOTETSU')}
    ${svgText(530, 195, '2609', { size: 30, fill: '#f8fafc', weight: '700' })}
    ${svgText(260, 92, '相鉄バス', { size: 28, fill: NAVY })}
    <rect x="92" y="484" width="1815" height="82" fill="${IVORY}"/>
    <rect x="92" y="484" width="600" height="20" fill="${ORANGE}"/>
    ${svgText(1040, 526, 'Non Step Bus', { size: 32, fill: NAVY, weight: '800' })}

    <!-- === 2. 左側面 (乗降ドア側 y: 600..1110) === -->
    <rect x="330" y="626" width="1576" height="56" fill="${IVORY}"/>
    <!-- 窓下帯 (y: 682..798 で旧都営緑帯を完全被覆) -->
    <rect x="330" y="682" width="380" height="116" fill="${IVORY}"/>
    <rect x="710" y="682" width="580" height="116" fill="${ORANGE}"/>
    <rect x="1290" y="682" width="616" height="116" fill="${NAVY}"/>
    ${svgSotetsuLogo(1445, 742, 1.25, 'SOTETSU')}
    ${svgText(1710, 742, '2609', { size: 28, fill: '#f8fafc' })}
    ${svgText(1730, 654, '相鉄バス', { size: 26, fill: NAVY })}
    <rect x="355" y="704" width="84" height="58" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
    ${svgText(397, 742, '出口', { size: 20, fill: ORANGE })}
    ${svgText(397, 718, '前扉', { size: 16, fill: NAVY })}
    <rect x="1195" y="704" width="84" height="58" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
    ${svgText(1237, 742, '入口', { size: 20, fill: '#0b6b46' })}
    ${svgText(1237, 718, '中扉', { size: 16, fill: NAVY })}
    <rect x="160" y="1018" width="1746" height="80" fill="${IVORY}"/>
    <rect x="1290" y="1018" width="616" height="20" fill="${ORANGE}"/>
    ${svgText(920, 1058, 'Non Step Bus', { size: 32, fill: NAVY, weight: '800' })}
    <!-- 左側面LED表示器下地 (x: 684..812, y: 904..996) ※文字は動的emissiveMapで描画 -->
    <rect x="684" y="904" width="128" height="92" fill="#0a0c0e" rx="3"/>

    <!-- === 3. フロントマスク (x: 110..650, y: 1138..1635) === -->
    <rect x="200" y="1142" width="356" height="62" fill="${IVORY}"/>
    <rect x="115" y="1204" width="235" height="62" fill="${ORANGE}"/>
    <rect x="350" y="1204" width="292" height="62" fill="${NAVY}"/>
    ${svgSotetsuLogo(445, 1235, 0.92, 'SOTETSU')}
    ${svgText(335, 1172, 'Non Step Bus', { size: 21, fill: NAVY, weight: '800' })}
    ${svgText(510, 1184, '速度60キロ制限車', { size: 12, fill: NAVY, weight: '700' })}
    <rect x="202" y="1178" width="70" height="17" fill="#facc15" rx="2"/>
    ${svgText(237, 1186, 'ドラレコ車', { size: 10, fill: '#111827' })}
    <rect x="574" y="1212" width="30" height="22" fill="#ffffff" stroke="#dc2626" stroke-width="2" rx="2"/>
    ${svgText(589, 1223, 'IC', { size: 12, fill: '#111827' })}
    <!-- === 3.5 前後バンパーUV島 (x: 1435..1835, y: 1930..2044) アイボリーホワイト化 === -->
    <rect x="1435" y="1930" width="400" height="114" fill="${IVORY}"/>
    <!-- リアバンパー表面 (x: 1500..1800, y: 1958..1980) -->
    <!-- 左右端の小さな赤い反射板 -->
    <rect x="1514" y="1963" width="12" height="11" rx="1" fill="#dc2626" stroke="#1e293b" stroke-width="1"/>
    <rect x="1772" y="1963" width="12" height="11" rx="1" fill="#dc2626" stroke="#1e293b" stroke-width="1"/>
    <!-- 左右バックランプレンズ（白） -->
    <rect x="1532" y="1962" width="26" height="14" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <rect x="1740" y="1962" width="26" height="14" rx="2" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <!-- 中央センサー／ステップ細部 -->
    <rect x="1624" y="1967" width="48" height="5" rx="1" fill="#1e293b"/>
    <!-- フロントバンパー表面 (x: 1488..1808, y: 1993..2024) 緑ナンバープレート -->
    ${svgPlate(1608, 1995, 78, 27, '横浜230', 'あ26-09')}
    <!-- フロント上部LED下地 (x: 140..606, y: 1524..1632, 青色ピクトのみ保持) -->
    <rect x="140" y="1524" width="466" height="106" fill="#0a0c0e" rx="3"/>
    <rect x="144" y="1528" width="75" height="98" fill="#1d4ed8" rx="3"/>
    ${svgText(181, 1577, '♿', { size: 53, fill: '#ffffff' })}
    <rect x="527" y="1528" width="75" height="98" fill="#1d4ed8" rx="3"/>
    ${svgText(565, 1577, '🚌', { size: 49, fill: '#ffffff' })}

    <!-- === 4. リア背面 (x: 696..1190, y: 1138..1615, Y反転: 下=地面側, 上=屋根側) === -->
    <!-- リア下部〜窓下全体をアイボリーホワイトでクリーン化（右下旧ナンバー・旧要素を完全消去） -->
    <rect x="698" y="1142" width="490" height="292" fill="${IVORY}"/>
    <!-- 窓下ツートン帯 (y: 1330..1430) -->
    <rect x="752" y="1330" width="150" height="100" fill="${ORANGE}"/>
    <rect x="902" y="1330" width="268" height="100" fill="${NAVY}"/>
    ${svgSotetsuLogo(992, 1380, 1.05, 'SOTETSU')}
    <!-- 中段左右の純正角型コンビネーションランプ (外側=ウインカー橙, 内側=テール/ブレーキ赤, 下段白なし) -->
    <g>
      <!-- 左ユニット (x: 746..804, y: 1266..1314): 左=橙, 右=赤 -->
      <rect x="746" y="1266" width="58" height="48" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <rect x="750" y="1270" width="24" height="40" rx="2" fill="#d97706"/>
      <rect x="776" y="1270" width="24" height="40" rx="2" fill="#b91c1c"/>
      <!-- 右ユニット (x: 1092..1150, y: 1266..1314): 左=赤, 右=橙 -->
      <rect x="1092" y="1266" width="58" height="48" rx="3" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
      <rect x="1096" y="1270" width="24" height="40" rx="2" fill="#b91c1c"/>
      <rect x="1122" y="1270" width="24" height="40" rx="2" fill="#d97706"/>
    </g>
    <!-- 左端下部: 縦型「乗降中」表示灯（ベースは消灯暗緑、ドア開時のみThree.jsで点灯） -->
    <rect x="716" y="1172" width="32" height="80" fill="#102a20" stroke="#94a3b8" stroke-width="2" rx="3"/>
    ${svgText(732, 1234, '乗', { size: 19, fill: '#3b6e58' })}
    ${svgText(732, 1212, '降', { size: 19, fill: '#3b6e58' })}
    ${svgText(732, 1190, '中', { size: 19, fill: '#3b6e58' })}
    <!-- 黄色「一時停止」ステッカー (x: 756..832, y: 1188..1238) -->
    <rect x="756" y="1188" width="76" height="50" fill="#facc15" stroke="#ca8a04" stroke-width="2" rx="2"/>
    ${svgText(794, 1226, '左折時', { size: 11, fill: '#111827' })}
    ${svgText(794, 1208, '一時停止', { size: 15, fill: '#b91c1c', weight: '800' })}
    <!-- リア車番 (2609) -->
    ${svgText(862, 1212, '2609', { size: 20, fill: NAVY, weight: '800' })}
    <!-- リアナンバープレート（リアバンパー直上の中央センター配置） -->
    ${svgPlate(898, 1168, 108, 60, '横浜230', 'あ26-09')}
    <!-- リアLED表示器下地（窓枠内にぴったり収め、左に車椅子マーク、文字は動的emissiveMap） -->
    <rect x="738" y="1508" width="414" height="72" fill="#111827" rx="3"/>
    <rect x="744" y="1514" width="54" height="56" fill="#1d4ed8" rx="3"/>
    ${svgText(771, 1542, '♿', { size: 32, fill: '#ffffff' })}
    <rect x="818" y="1516" width="270" height="56" fill="#0a0c0e" rx="3"/>

    <!-- === 5. 屋根の都営マーク・番号を完全消去 === -->
    <rect x="520" y="1685" width="340" height="290" fill="${IVORY}"/>
  </svg>`;
}

function buildEmissiveOverlaySvg(pattern) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}">
    <!-- 旧都営LED＆旧テール発光部を黒で完全マスク（乗降中も常時点灯させないため黒マスク） -->
    <rect x="136" y="1516" width="474" height="120" fill="#000000"/>
    <rect x="678" y="900" width="140" height="100" fill="#000000"/>
    <rect x="700" y="1140" width="480" height="450" fill="#000000"/>
    <!-- 新LED発光描画 -->
    ${svgLedSign(206, 1528, 334, 96, pattern, false)}
    ${svgSideLedSign(684, 904, 128, 92, pattern)}
    ${svgLedSign(818, 1516, 270, 56, pattern, false)}
    <!-- 純正コンビランプ内側尾灯赤（控えめな常時点灯赤） -->
    <rect x="776" y="1270" width="24" height="40" rx="2" fill="#7f1d1d"/>
    <rect x="1096" y="1270" width="24" height="40" rx="2" fill="#7f1d1d"/>
  </svg>`;
}

async function main() {
  await fs.mkdir(path.dirname(OUT_GLB), { recursive: true });
  await fs.mkdir(TEX_DIR, { recursive: true });

  let srcPath = CACHE_GLB;
  try {
    await fs.access(srcPath);
  } catch {
    srcPath = DOWNLOADS_GLB;
  }
  const glbBuf = await fs.readFile(srcPath);
  const { gltf, binBuf } = parseGlb(glbBuf);

  const extractImg = (imgIdx) => {
    const bv = gltf.bufferViews[gltf.images[imgIdx].bufferView];
    const off = bv.byteOffset || 0;
    return binBuf.subarray(off, off + bv.byteLength);
  };

  const baseRawPng = extractImg(0);
  const mrRawPng = extractImg(1);
  const emisRawPng = extractImg(2);

  const { data: baseRgba } = await sharp(baseRawPng)
    .resize(SIZE, SIZE, { kernel: 'lanczos3' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  recolorToIvoryBase(baseRgba);

  const outboundPattern = LED_PATTERNS[0];
  const basePngBuf = await sharp(baseRgba, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .composite([{ input: Buffer.from(buildBaseColorSvg(outboundPattern)), top: 0, left: 0 }])
    .png({ compressionLevel: 9 })
    .toBuffer();

  const outBasePath = path.join(TEX_DIR, 'sotetsu_baseColor.png');
  await fs.writeFile(outBasePath, basePngBuf);
  console.log(`[Repaint] Wrote ${outBasePath} (${(basePngBuf.length / 1024).toFixed(1)} KB)`);

  const mrPngBuf = await sharp(mrRawPng)
    .resize(SIZE, SIZE, { kernel: 'lanczos3' })
    .png({ compressionLevel: 9 })
    .toBuffer();

  const emisBaseBuf = await sharp(emisRawPng)
    .resize(SIZE, SIZE, { kernel: 'lanczos3' })
    .ensureAlpha()
    .png()
    .toBuffer();

  let outboundEmisBuf = null;
  for (const pat of LED_PATTERNS) {
    const emisPng = await sharp(emisBaseBuf)
      .composite([{ input: Buffer.from(buildEmissiveOverlaySvg(pat)), top: 0, left: 0 }])
      .png({ compressionLevel: 9 })
      .toBuffer();
    const outEmisPath = path.join(TEX_DIR, `sotetsu_emissive_${pat.key}.png`);
    await fs.writeFile(outEmisPath, emisPng);
    if (pat.key === 'outbound') outboundEmisBuf = emisPng;
    console.log(`[Repaint] Wrote ${outEmisPath} (${(emisPng.length / 1024).toFixed(1)} KB)`);
  }

  const replacementByBv = new Map([
    [gltf.images[0].bufferView, basePngBuf],
    [gltf.images[1].bufferView, mrPngBuf],
    [gltf.images[2].bufferView, outboundEmisBuf],
  ]);

  const newChunks = [];
  let cursor = 0;
  for (let i = 0; i < gltf.bufferViews.length; i++) {
    const bv = gltf.bufferViews[i];
    const data = replacementByBv.has(i)
      ? replacementByBv.get(i)
      : binBuf.subarray(bv.byteOffset || 0, (bv.byteOffset || 0) + bv.byteLength);
    const pad = (4 - (cursor % 4)) % 4;
    if (pad > 0) {
      newChunks.push(Buffer.alloc(pad, 0));
      cursor += pad;
    }
    bv.byteOffset = cursor;
    bv.byteLength = data.length;
    newChunks.push(data);
    cursor += data.length;
  }
  gltf.buffers[0].byteLength = cursor;

  const outGlbBuf = packGlb(gltf, newChunks);
  await fs.writeFile(OUT_GLB, outGlbBuf);
  console.log(`[Repaint] Packed ${OUT_GLB} (${(outGlbBuf.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error('[Repaint Error]', err);
  process.exit(1);
});
