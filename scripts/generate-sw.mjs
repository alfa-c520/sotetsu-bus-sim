import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(PROJECT_ROOT, 'dist');
const SW_TEMPLATE_PATH = path.join(PROJECT_ROOT, 'public', 'sw.js');
const DIST_SW_PATH = path.join(DIST_DIR, 'sw.js');

const EXCLUDED_NAMES = new Set(['sw.js', '.DS_Store']);

async function collectDistFiles(dir, baseDir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (EXCLUDED_NAMES.has(entry.name) || entry.name.endsWith('.map')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectDistFiles(fullPath, baseDir)));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, fullPath).split(path.sep).join('/');
      files.push({ rel: `./${rel}`, fullPath });
    }
  }
  return files;
}

function formatTimestamp(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-` +
    `${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
  );
}

async function main() {
  const files = await collectDistFiles(DIST_DIR, DIST_DIR);
  files.sort((a, b) => a.rel.localeCompare(b.rel));

  const hash = crypto.createHash('sha256');
  for (const f of files) {
    const stat = await fs.stat(f.fullPath);
    hash.update(`${f.rel}:${stat.size}:`);
    if (
      f.rel.endsWith('.html') ||
      f.rel.endsWith('.js') ||
      f.rel.endsWith('.css') ||
      f.rel.endsWith('.json') ||
      f.rel.endsWith('.webmanifest')
    ) {
      const content = await fs.readFile(f.fullPath);
      hash.update(content);
    } else {
      hash.update(String(Math.floor(stat.mtimeMs)));
    }
  }

  const shortHash = hash.digest('hex').slice(0, 8);
  const stamp = formatTimestamp(new Date());
  const cacheName = `sotetsu-bus-sim-${stamp}-${shortHash}`;
  const precacheUrls = ['./', ...files.map((f) => f.rel)];

  // 完全オフライン動作に必要なアセットが漏れなく含まれているか検証
  const requiredExact = [
    './index.html',
    './manifest.webmanifest',
    './icon-512.png',
    './models/sotetsu_bus.glb',
    './textures/sotetsu_baseColor.png',
    './textures/sotetsu_emissive_outbound.png',
    './textures/sotetsu_emissive_inbound.png',
    './textures/sotetsu_emissive_kaisou.png',
    './textures/sotetsu_emissive_sotetsu.png',
    './data/route-hama7.json',
    './data/route_inbound.json',
    './routes/hama1_outbound.json',
    './routes/hama1_inbound.json',
    './routes/hama1_kozukue_outbound.json',
    './routes/hama1_kozukue_inbound.json',
    './routes/hama1_shinyokohama_outbound.json',
    './routes/hama1_shinyokohama_inbound.json',
    './routes/hama10_outbound.json',
    './routes/hama10_inbound.json',
    './routes/hama11_outbound.json',
    './routes/hama11_inbound.json',
    './routes/hama11_kamadai3_outbound.json',
    './routes/hama11_kamadai3_inbound.json',
    './routes/hama13_outbound.json',
    './routes/hama13_inbound.json',
    './routes/hama83_outbound.json',
    './routes/hama83_inbound.json',
    './routes/hama17.json',
  ];
  const urlSet = new Set(precacheUrls);
  for (const reqUrl of requiredExact) {
    if (!urlSet.has(reqUrl)) {
      throw new Error(`Missing required offline precache asset: ${reqUrl}`);
    }
  }
  const jsCount = precacheUrls.filter((u) => u.startsWith('./assets/') && u.endsWith('.js')).length;
  const cssCount = precacheUrls.filter((u) => u.startsWith('./assets/') && u.endsWith('.css')).length;
  const modelCount = precacheUrls.filter((u) => u.startsWith('./models/') && u.endsWith('.glb')).length;
  const texCount = precacheUrls.filter((u) => u.startsWith('./textures/') && u.endsWith('.png')).length;
  const dataCount = precacheUrls.filter((u) => u.startsWith('./data/') && u.endsWith('.json')).length;
  if (jsCount < 1 || cssCount < 1) {
    throw new Error(`Expected JS and CSS bundles in dist/assets (js=${jsCount}, css=${cssCount})`);
  }

  const template = await fs.readFile(SW_TEMPLATE_PATH, 'utf-8');
  if (!template.includes('__SW_CACHE_NAME__') || !template.includes('__SW_PRECACHE_URLS__')) {
    throw new Error('public/sw.js is missing expected template placeholders.');
  }

  const urlsBlock = JSON.stringify(precacheUrls, null, 2);
  let output = template.replace("'__SW_CACHE_NAME__'", JSON.stringify(cacheName));
  output = output.replace(
    /const PRECACHE_URLS\s*=\s*\/\* __SW_PRECACHE_URLS__ \*\/\s*\[[\s\S]*?\];/,
    `const PRECACHE_URLS = ${urlsBlock};`
  );

  await fs.writeFile(DIST_SW_PATH, output, 'utf-8');
  console.log(
    `[SW] Generated ${DIST_SW_PATH} (cache: ${cacheName}, precache entries: ${precacheUrls.length}, js:${jsCount}, css:${cssCount}, glb:${modelCount}, textures:${texCount}, data:${dataCount})`
  );
}

main().catch((err) => {
  console.error('[SW Error]', err);
  process.exit(1);
});
