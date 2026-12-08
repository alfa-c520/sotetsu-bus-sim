const RAW_CACHE_NAME = "sotetsu-bus-sim-20261208-195211-1655a4a8";
const CACHE_NAME = RAW_CACHE_NAME.startsWith('__') ? 'sotetsu-bus-sim-dev' : RAW_CACHE_NAME;

const PRECACHE_URLS = [
  "./",
  "./assets/index-1mTP7Qk9.css",
  "./assets/index-CFcGf2Go.js",
  "./data/hama17.kml",
  "./data/ichizawa_obstacles.json",
  "./data/route_inbound.json",
  "./data/route-hama7.json",
  "./icon-512.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./models/sotetsu_bus.glb",
  "./routes/hama1_inbound.json",
  "./routes/hama1_kozukue_inbound.json",
  "./routes/hama1_kozukue_outbound.json",
  "./routes/hama1_outbound.json",
  "./routes/hama1_shinyokohama_inbound.json",
  "./routes/hama1_shinyokohama_outbound.json",
  "./routes/hama10_inbound.json",
  "./routes/hama10_outbound.json",
  "./routes/hama11_inbound.json",
  "./routes/hama11_kamadai3_inbound.json",
  "./routes/hama11_kamadai3_outbound.json",
  "./routes/hama11_outbound.json",
  "./routes/hama13_inbound.json",
  "./routes/hama13_outbound.json",
  "./routes/hama17.json",
  "./routes/hama83_inbound.json",
  "./routes/hama83_outbound.json",
  "./textures/sotetsu_baseColor.png",
  "./textures/sotetsu_emissive_inbound.png",
  "./textures/sotetsu_emissive_kaisou.png",
  "./textures/sotetsu_emissive_outbound.png",
  "./textures/sotetsu_emissive_sotetsu.png"
];

async function precacheAll(cache, bustHttpCache = true) {
  for (const url of PRECACHE_URLS) {
    const absUrl = new URL(url, self.location.href).href;
    const req = new Request(absUrl, { cache: bustHttpCache ? 'reload' : 'default' });
    try {
      const res = await fetch(req);
      if (!res.ok) {
        console.warn(`[SW] Precache skipped (${res.status}) for ${url}`);
        continue;
      }
      await cache.put(absUrl, res);
    } catch (err) {
      console.warn(`[SW] Precache network error for ${url}:`, err);
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await precacheAll(cache, true);
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('sotetsu-bus-sim-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();

      const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clientList) {
        client.postMessage({
          type: 'SW_ACTIVATED',
          cacheName: CACHE_NAME,
          count: PRECACHE_URLS.length,
        });
      }
    })()
  );
});

function isViteDevPath(pathname) {
  return (
    pathname.startsWith('/@vite') ||
    pathname.startsWith('/@fs') ||
    pathname.startsWith('/@id') ||
    pathname.startsWith('/@react-refresh') ||
    pathname.startsWith('/node_modules/') ||
    pathname.startsWith('/src/')
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.cache === 'only-if-cached' && req.mode !== 'same-origin') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (isViteDevPath(url.pathname)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const networkReq =
        req.mode === 'navigate'
          ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })
          : new Request(req, { cache: 'no-cache' });

      try {
        const res = await fetch(networkReq);
        if (res && res.ok && (res.type === 'basic' || res.type === 'default')) {
          await cache.put(req, res.clone());
        }
        return res;
      } catch (err) {
        const cached =
          (await cache.match(req, { ignoreSearch: true })) ||
          (await caches.match(req, { ignoreSearch: true }));
        if (cached) {
          return cached;
        }

        if (req.mode === 'navigate') {
          const fallback =
            (await cache.match(new URL('./index.html', self.location.href).href)) ||
            (await cache.match(new URL('./', self.location.href).href)) ||
            (await caches.match('./index.html')) ||
            (await caches.match('./'));
          if (fallback) {
            return fallback;
          }
        }
        throw err;
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  const port = event.ports?.[0];

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'GET_STATUS') {
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const keys = await cache.keys();
        port?.postMessage({
          cacheName: CACHE_NAME,
          precacheCount: PRECACHE_URLS.length,
          cachedCount: keys.length,
        });
      })()
    );
    return;
  }

  if (data.type === 'FORCE_REFRESH') {
    event.waitUntil(
      (async () => {
        try {
          const keys = await caches.keys();
          await Promise.all(
            keys
              .filter((key) => key.startsWith('sotetsu-bus-sim-') && key !== CACHE_NAME)
              .map((key) => caches.delete(key))
          );
          const cache = await caches.open(CACHE_NAME);
          await precacheAll(cache, true);
          port?.postMessage({
            ok: true,
            cacheName: CACHE_NAME,
            count: PRECACHE_URLS.length,
          });
        } catch (err) {
          port?.postMessage({
            ok: false,
            cacheName: CACHE_NAME,
            error: err?.message || String(err),
          });
        }
      })()
    );
  }
});
