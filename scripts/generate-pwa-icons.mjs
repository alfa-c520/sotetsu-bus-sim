import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const ICONS_DIR = path.join(PUBLIC_DIR, 'icons');

function buildIconSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="ivoryBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F7F5EE"/>
      <stop offset="100%" stop-color="#ECE8DC"/>
    </linearGradient>
    <clipPath id="cardClip">
      <rect x="0" y="0" width="512" height="512" rx="64" ry="64"/>
    </clipPath>
  </defs>

  <g clip-path="url(#cardClip)">
    <!-- 相鉄バス新塗装ベース：アイボリー -->
    <rect x="0" y="0" width="512" height="512" fill="url(#ivoryBg)"/>

    <!-- 上部アクセントライン（濃紺＋オレンジ） -->
    <rect x="0" y="0" width="160" height="26" fill="#E85D1A"/>
    <rect x="160" y="0" width="352" height="26" fill="#132238"/>

    <!-- 「浜7」メインロゴ（アイボリー背景に視認性の高い濃紺文字） -->
    <rect x="52" y="54" width="18" height="196" rx="6" fill="#E85D1A"/>
    <text
      x="266"
      y="206"
      text-anchor="middle"
      font-family="'Noto Sans CJK JP', 'Noto Sans JP', sans-serif"
      font-weight="900"
      font-size="168"
      letter-spacing="-4"
      fill="#132238"
    >浜7</text>

    <!-- サブキャプション -->
    <text
      x="256"
      y="272"
      text-anchor="middle"
      font-family="'Noto Sans CJK JP', 'Noto Sans JP', sans-serif"
      font-weight="700"
      font-size="24"
      letter-spacing="4"
      fill="#132238"
      opacity="0.82"
    >相鉄バス 横浜車庫⇔横浜駅西口</text>

    <!-- 実車フロント・側面モチーフの濃紺＆オレンジブロックパターンライン -->
    <rect x="0" y="308" width="176" height="114" fill="#E85D1A"/>
    <rect x="176" y="308" width="336" height="114" fill="#132238"/>
    <rect x="0" y="422" width="512" height="14" fill="#E85D1A"/>

    <!-- SOTETSU ワードマーク -->
    <text
      x="344"
      y="381"
      text-anchor="middle"
      font-family="'Inter', 'Noto Sans CJK JP', sans-serif"
      font-weight="800"
      font-size="44"
      letter-spacing="5"
      fill="#F4F2EA"
    >SOTETSU</text>

    <!-- バス前面ライトモチーフ -->
    <rect x="50" y="343" width="76" height="44" rx="10" fill="#F4F2EA"/>
    <rect x="60" y="352" width="56" height="26" rx="6" fill="#FFE082"/>

    <!-- 最下部ラベル -->
    <text
      x="256"
      y="476"
      text-anchor="middle"
      font-family="'Inter', sans-serif"
      font-weight="800"
      font-size="23"
      letter-spacing="4"
      fill="#132238"
    >HAMA-7 BUS SIMULATOR</text>
  </g>
</svg>
`;
}

async function main() {
  await fs.mkdir(ICONS_DIR, { recursive: true });
  const svgBuffer = Buffer.from(buildIconSvg(), 'utf-8');

  const rootIcon512 = path.join(PUBLIC_DIR, 'icon-512.png');
  const iconsDir512 = path.join(ICONS_DIR, 'icon-512.png');
  const iconsDir192 = path.join(ICONS_DIR, 'icon-192.png');

  const png512 = await sharp(svgBuffer, { density: 144 })
    .resize(512, 512)
    .png({ compressionLevel: 9 })
    .toBuffer();

  const png192 = await sharp(png512)
    .resize(192, 192)
    .png({ compressionLevel: 9 })
    .toBuffer();

  await fs.writeFile(rootIcon512, png512);
  await fs.writeFile(iconsDir512, png512);
  await fs.writeFile(iconsDir192, png192);

  console.log(`[Icons] Generated ${rootIcon512} (${png512.length} bytes, 512x512)`);
  console.log(`[Icons] Synced ${iconsDir512} (${png512.length} bytes, 512x512)`);
  console.log(`[Icons] Generated ${iconsDir192} (${png192.length} bytes, 192x192)`);
}

main().catch((err) => {
  console.error('[Icons Error]', err);
  process.exit(1);
});
