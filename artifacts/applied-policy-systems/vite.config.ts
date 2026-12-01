import react from '@vitejs/plugin-react';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { publicClaimsOnly } from '../../lib/website-claims/vite-public-claims.ts';
import { staticPageMetadata } from '../../lib/website-metadata/vite-page-metadata.ts';
import { APS_METADATA, REDIRECTS } from './src/content/page-metadata.ts';
import { OFFLINE_FILE } from './src/tools/snap-medical-exemption-form-checker/form-checker.ts';
import { offlinePage } from './src/tools/snap-medical-exemption-form-checker/offline-page.ts';

/** Builds the form checker's offline copy, one HTML file, from the same data as its page (as grahamoneill.com does). */
function offlineFormChecker(): Plugin {
  return {
    name: 'offline-form-checker',
    configureServer(server) {
      server.middlewares.use(`/${OFFLINE_FILE}`, (_request, response) => {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(offlinePage());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: OFFLINE_FILE, source: offlinePage() });
    },
  };
}

const uswds = path.resolve(import.meta.dirname, 'node_modules/@uswds/uswds');

// Local development: the API gateway (pnpm --filter @workspace/api-server run dev)
// listens on API_PORT, default 5000. Vite forwards /api to it and keeps the
// browser's Host header, so the gateway's same-origin check sees this server.
const apiPort = Number(process.env.API_PORT || 5000);

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), publicClaimsOnly(), staticPageMetadata(APS_METADATA, REDIRECTS), offlineFormChecker()],
  resolve: {
    alias: {
      '@': import.meta.dirname,
      '@uswds-dist': path.join(uswds, 'dist'),
      // The copied qc_platform code imports node:fs, node:crypto and z3-solver; the browser build gets
      // stand-ins (src/tools/rules-engine) that fail loudly if a tool ever calls them.
      'node:fs': path.resolve(import.meta.dirname, 'src/tools/rules-engine/browser-file-system.js'),
      'node:crypto': path.resolve(import.meta.dirname, 'src/tools/rules-engine/browser-crypto.js'),
      'z3-solver': path.resolve(import.meta.dirname, 'src/tools/rules-engine/z3-solver-stand-in.js'),
    },
    dedupe: ['react', 'react-dom'],
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.join(uswds, 'packages')],
        quietDeps: true,
        silenceDeprecations: ['global-builtin', 'import'],
      },
    },
  },
  build: { outDir: 'dist' },
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 5173),
    strictPort: true,
    allowedHosts: true,
    proxy: { '/api': `http://127.0.0.1:${apiPort}` },
  },
  preview: { host: '0.0.0.0', port: Number(process.env.PORT || 5173), allowedHosts: true },
});
