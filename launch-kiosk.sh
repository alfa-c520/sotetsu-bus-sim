#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

export PATH="$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin:${PATH:-}"

SERVER_PID=""
cleanup() {
  if [[ -n "$SERVER_PID" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    for _ in 1 2 3 4 5 6 7 8 9 10; do
      if ! kill -0 "$SERVER_PID" 2>/dev/null; then
        break
      fi
      sleep 0.1
    done
    if kill -0 "$SERVER_PID" 2>/dev/null; then
      kill -9 "$SERVER_PID" 2>/dev/null || true
    fi
  fi
}
trap cleanup EXIT INT TERM

# 1. dist/ が未ビルド、またはソース・アセットより古い場合は自動でビルドを実行
NEEDS_BUILD=0
if [[ ! -f "dist/index.html" ]] || [[ ! -f "dist/sw.js" ]]; then
  NEEDS_BUILD=1
elif find src public index.html package.json vite.config.js scripts/generate-sw.mjs -newer dist/index.html 2>/dev/null | grep -q .; then
  NEEDS_BUILD=1
fi

if [[ "$NEEDS_BUILD" -eq 1 ]]; then
  echo "[launch-kiosk] Building production bundle..."
  npm run build
fi

# 2. 空きポート探索（既定 4173）
PORT="$(node -e '
const net = require("net");
function check(p) {
  if (p > 4250) process.exit(1);
  const srv = net.createServer();
  srv.unref();
  srv.on("error", () => check(p + 1));
  srv.listen(p, "127.0.0.1", () => {
    srv.close(() => console.log(p));
  });
}
check(4173);
')"

URL="http://127.0.0.1:${PORT}"

# 3. vite preview をバックグラウンド起動
echo "[launch-kiosk] Starting preview server at ${URL} ..."
if [[ -x "./node_modules/.bin/vite" ]]; then
  ./node_modules/.bin/vite preview --host 127.0.0.1 --port "$PORT" --strictPort >/tmp/sotetsu-bus-sim-preview.log 2>&1 &
else
  npm run preview -- --host 127.0.0.1 --port "$PORT" --strictPort >/tmp/sotetsu-bus-sim-preview.log 2>&1 &
fi
SERVER_PID=$!

# サーバー応答待機
READY=0
for _ in $(seq 1 60); do
  if ! kill -0 "$SERVER_PID" 2>/dev/null; then
    echo "[launch-kiosk] Preview server exited unexpectedly. Check /tmp/sotetsu-bus-sim-preview.log" >&2
    exit 1
  fi
  if node -e "fetch('${URL}').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))" 2>/dev/null; then
    READY=1
    break
  fi
  sleep 0.25
done

if [[ "$READY" -ne 1 ]]; then
  echo "[launch-kiosk] Timed out waiting for preview server at ${URL}" >&2
  exit 1
fi

# 4. Chrome/Chromium キオスクモード起動（ウィンドウ終了まで待機し、cleanup でサーバーも終了）
CHROME_BIN=""
for cand in google-chrome google-chrome-stable chromium chromium-browser; do
  if command -v "$cand" >/dev/null 2>&1; then
    CHROME_BIN="$cand"
    break
  fi
done

if [[ -z "$CHROME_BIN" ]]; then
  echo "[launch-kiosk] Error: google-chrome / chromium not found in PATH." >&2
  exit 1
fi

mkdir -p "$HOME/.config/chrome-sotetsu-bus"

echo "[launch-kiosk] Launching ${CHROME_BIN} in kiosk mode (${URL})..."
"$CHROME_BIN" \
  --kiosk \
  --app="${URL}" \
  --user-data-dir="$HOME/.config/chrome-sotetsu-bus" \
  --no-first-run \
  --no-default-browser-check \
  || true
