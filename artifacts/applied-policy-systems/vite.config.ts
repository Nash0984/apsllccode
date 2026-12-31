import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { publicClaimsOnly } from '../../lib/website-claims/vite-public-claims.ts';
import { staticPageMetadata } from '../../lib/website-metadata/vite-page-metadata.ts';
import { APS_METADATA } from './src/content/page-metadata.ts';
import { OFFLINE_FILE } from './src/tools/medical-exemption-form-checker/form-checker.ts';
import { apsOfflinePage } from './src/pages/tools/medical-exemption-form-checker-download.ts';
import { FORM_READER_FILES, FORM_READER_FOLDER } from './src/tools/medical-exemption-form-checker/form-reader-files.ts';

/**
 * The glossary engine (src/tools/plain-language-public-benefits-glossary/lint_engine.js) is a copied script that
 * sets globalThis.GlossaryEngineV3 unless a CommonJS `module` exists. Vite 8's bundler wraps any file that names
 * `module` as CommonJS, so the engine would export to a wrapper and the page would find no engine. Declaring
 * `module` in the file for the build keeps it a plain script, as Vite 7 builds it on grahamoneill.com; the copied
 * file itself stays unchanged.
 */
function glossaryEngineAsScript(): Plugin {
  return {
    name: 'glossary-engine-as-script',
    transform(code, id) {
      if (!id.endsWith('/plain-language-public-benefits-glossary/lint_engine.js')) return null;
      return { code: `var module;\n${code}`, map: null };
    },
  };
}

/** The folder of an npm package, found from this project or, for a package one of them depends on, from tesseract.js. */
function packageFolder(name: string): string {
  const fromHere = createRequire(path.resolve(import.meta.dirname, 'package.json'));
  try {
    return path.dirname(fromHere.resolve(`${name}/package.json`));
  } catch {
    return path.dirname(createRequire(fromHere.resolve('tesseract.js/package.json')).resolve(`${name}/package.json`));
  }
}

/**
 * Serves the form reader's OCR and PDF files from this site, at /form-reader/, in development and in the build, so
 * the form checker loads nothing from another site. The files come from their npm packages, so none is committed.
 */
function formReaderFiles(): Plugin {
  const source = (entry: (typeof FORM_READER_FILES)[number]) => path.join(packageFolder(entry.from), entry.file);
  return {
    name: 'form-reader-files',
    configureServer(server) {
      server.middlewares.use(`/${FORM_READER_FOLDER}/`, (request, response, next) => {
        const entry = FORM_READER_FILES.find((file) => `/${file.served}` === request.url?.split('?')[0]);
        if (!entry) { next(); return; }
        response.setHeader('Content-Type', entry.served.endsWith('.wasm') ? 'application/wasm' : entry.served.endsWith('.gz') ? 'application/gzip' : entry.served.endsWith('.txt') ? 'text/plain; charset=utf-8' : 'text/javascript');
        response.end(readFileSync(source(entry)));
      });
    },
    generateBundle() {
      FORM_READER_FILES.forEach((entry) => {
        this.emitFile({ type: 'asset', fileName: `${FORM_READER_FOLDER}/${entry.served}`, source: readFileSync(source(entry)) });
      });
    },
  };
}

/** Builds the form checker's offline copy, one HTML file, from the same data as its page (as grahamoneill.com does). */
function offlineFormChecker(): Plugin {
  return {
    name: 'offline-form-checker',
    configureServer(server) {
      server.middlewares.use(`/${OFFLINE_FILE}`, (_request, response) => {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(apsOfflinePage());
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: OFFLINE_FILE, source: apsOfflinePage() });
    },
  };
}

/** Preloads the two above-the-fold woff2 fonts emitted by the production build. */
function preloadCriticalFonts(): Plugin {
  const prefixes = ['PublicSans-Regular-', 'Latin-Merriweather-Bold-'];
  let base = '/';
  return {
    name: 'preload-critical-fonts',
    configResolved(config) {
      base = config.base.endsWith('/') ? config.base : `${config.base}/`;
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        const fonts = Object.keys(ctx.bundle)
          .filter((fileName) => fileName.endsWith('.woff2') && prefixes.some((prefix) => path.basename(fileName).startsWith(prefix)))
          .sort();
        return fonts.map((fileName) => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `${base}${fileName}`, as: 'font', type: 'font/woff2', crossorigin: true },
          injectTo: 'head' as const,
        }));
      },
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
  plugins: [react(), publicClaimsOnly(), staticPageMetadata(APS_METADATA), offlineFormChecker(), formReaderFiles(), glossaryEngineAsScript(), preloadCriticalFonts()],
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
  build: {
    outDir: 'dist',
    // Pinned offline-fallback JSON rule packs (snap-worksheet-rules.json ~597 kB, tanf-rules.json ~519 kB)
    // load lazily only when the live Rules API fails; keep the warning threshold just above them.
    chunkSizeWarningLimit: 650,
    rolldownOptions: {
      output: {
        codeSplitting: {
          // The screening results read the shared SNAP worksheet rules and check them with qc_platform's copied rules
          // engine. Each loads beside the results in a chunk of its own, so no chunk holds unrelated program data
          // (Vite 8 chunking strategy: rolldownOptions.output.codeSplitting), as on grahamoneill.com. The glossary's tax
          // and hearing terms and shared vendor libraries load in their own cacheable chunks.
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](?:react|react-dom|react-router|scheduler)[\\/]/ },
            { name: 'uswds-react', test: /node_modules[\\/](?:@trussworks[\\/]react-uswds|focus-trap-react)[\\/]/ },
            { name: 'snap-worksheet-rules', test: /\/src\/tools\/benefit-and-tax-rules\/snap-worksheet-rules\.json$/ },
            { name: 'tanf-rules', test: /\/src\/tools\/benefit-and-tax-rules\/tanf-rules\.json$/ },
            { name: 'medicaid-and-chip-rules', test: /\/src\/tools\/benefit-and-tax-rules\/medicaid-and-chip-rules\.json$/ },
            { name: 'wic-and-liheap-rules', test: /\/src\/tools\/benefit-and-tax-rules\/wic-and-liheap-rules\.json$/ },
            { name: 'state-eitc-rules', test: /\/src\/tools\/benefit-and-tax-rules\/state-eitc-rules\.json$/ },
            { name: 'qc-platform-snap-worksheet', test: /\/src\/tools\/rules-engine\// },
            { name: 'glossary-tax-and-hearing-terms', test: /\/src\/tools\/plain-language-public-benefits-glossary\/schema-extensions\/vita-tax-and-hearings\.json$/ },
            { name: 'glossary-organization-functions', test: /\/src\/tools\/plain-language-public-benefits-glossary\/schema-extensions\/organization-functions\.json$/ },
          ],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT || 5173),
    strictPort: true,
    allowedHosts: true,
    proxy: { '/api': `http://127.0.0.1:${apiPort}` },
  },
  preview: { host: '0.0.0.0', port: Number(process.env.PORT || 5173), allowedHosts: true },
});
