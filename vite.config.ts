import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json' with { type: 'json' };

/**
 * onnxruntime-web ссылается на свой .wasm (15 МБ) через import.meta.url, и сборщик вшил бы его
 * в скрипт. Байты мы передаём сами, а воркер классический, где import.meta недоступен.
 */
const ortInWorker = (): Plugin => ({
  name: 'ort-in-worker',
  enforce: 'pre',
  transform(code, id) {
    if (!id.includes('onnxruntime-web')) return null;
    return code
      .replaceAll('new URL("ort-wasm-simd-threaded.wasm",import.meta.url).href', '""')
      .replaceAll('import.meta.url', 'self.location.href');
  },
});

const REPO = 'AlibekS/chess-analysis';
const SCRIPT_FILE = 'chess-pro-coach.user.js';
const RAW_URL = `https://raw.githubusercontent.com/${REPO}/main/dist/${SCRIPT_FILE}`;

export default defineConfig(({ mode }) => ({
  build: { outDir: 'dist', emptyOutDir: true },
  worker: { format: 'iife', plugins: () => [ortInWorker()] },
  plugins:
    mode === 'test'
      ? []
      : [
          monkey({
            entry: 'src/main.userscript.tsx',
            userscript: {
              name: 'Chess Pro Coach (SF19 + Maia + David RU)',
              namespace: `https://github.com/${REPO}`,
              version: pkg.version,
              description: pkg.description,
              match: ['https://www.chess.com/*'],
              grant: ['GM_xmlhttpRequest', 'GM_getValue', 'GM_setValue', 'unsafeWindow'],
              connect: [
                'github.com',
                // Релизы GitHub перенаправляют на release-assets.githubusercontent.com,
                // а Tampermonkey проверяет @connect и для адреса после редиректа.
                'githubusercontent.com',
                'raw.githubusercontent.com',
                'cdn.jsdelivr.net',
                'explorer.lichess.org',
                // Портреты тренеров
                'chesscomfiles.com',
                // ИИ по личному ключу (необязательно)
                'api.anthropic.com',
                'generativelanguage.googleapis.com',
                'localhost',
                'api.chess.com',
                'lichess.org',
              ],
              'run-at': 'document-idle',
              noframes: true,
              updateURL: RAW_URL,
              downloadURL: RAW_URL,
            },
            build: { fileName: SCRIPT_FILE, autoGrant: false },
          }),
        ],
  test: { environment: 'happy-dom', include: ['tests/**/*.test.{ts,tsx}'] },
}));
