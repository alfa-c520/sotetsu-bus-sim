export async function registerServiceWorker(onStatusChange) {
  if (!('serviceWorker' in navigator)) {
    onStatusChange?.({ supported: false, state: 'unsupported', text: 'SW非対応ブラウザ' });
    return null;
  }

  try {
    const reg = await navigator.serviceWorker.register('./sw.js', {
      scope: './',
      updateViaCache: 'none',
    });
    if (reg.waiting) {
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    reg.update().catch(() => {});
    const queryStatus = (worker) => {
      if (!worker || typeof MessageChannel === 'undefined') return;
      const ch = new MessageChannel();
      ch.port1.onmessage = (ev) => {
        const info = ev.data;
        if (info?.cachedCount) {
          onStatusChange?.({
            supported: true,
            state: 'ready',
            text: `オフライン動作OK（${info.cachedCount}ファイル）`,
          });
        }
      };
      worker.postMessage({ type: 'GET_STATUS' }, [ch.port2]);
    };

    const updateStatus = () => {
      if (reg.active) {
        onStatusChange?.({
          supported: true,
          state: 'ready',
          text: 'オフライン動作OK（キャッシュ済）',
        });
        queryStatus(reg.active);
      } else if (reg.installing) {
        onStatusChange?.({
          supported: true,
          state: 'installing',
          text: 'オフラインキャッシュ準備中...',
        });
      }
    };

    updateStatus();
    reg.addEventListener('updatefound', () => {
      const worker = reg.installing;
      worker?.addEventListener('statechange', updateStatus);
    });

    navigator.serviceWorker.addEventListener('message', (e) => {
      if (e.data?.type === 'SW_ACTIVATED') {
        onStatusChange?.({
          supported: true,
          state: 'ready',
          text: `オフライン動作OK（${e.data.count}ファイル）`,
        });
      }
    });
    return reg;
  } catch {
    onStatusChange?.({ supported: true, state: 'dev', text: '開発モード（ビルド後SW有効）' });
    return null;
  }
}
