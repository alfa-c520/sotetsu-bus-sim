import { defineConfig } from 'vite';

function formatBuildVersion(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `v${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}-` +
    `${pad(date.getHours())}${pad(date.getMinutes())}`
  );
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(formatBuildVersion()),
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
