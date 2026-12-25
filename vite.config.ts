import { defineConfig } from 'vitest/config';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json' with { type: 'json' };

const REPO = 'AlibekS/chess-analysis';
const SCRIPT_FILE = 'chess-pro-coach.user.js';
const RAW_URL = `https://raw.githubusercontent.com/${REPO}/main/dist/${SCRIPT_FILE}`;

export default defineConfig(({ mode }) => ({
  build: { outDir: 'dist', emptyOutDir: true },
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
                'explorer.lichess.ovh',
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
