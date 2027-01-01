import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { publicClaimsOnly } from '../../lib/website-claims/vite-public-claims.ts';
import { staticPageMetadata } from '../../lib/website-metadata/vite-page-metadata.ts';
import { APS_METADATA } from './src/content/page-metadata.ts';
import { OFFLINE_FILE } from './src/tools/medical-exemption-form-checker/form-checker.ts';
import { apsOfflinePage } from './src/pages/tools/medical-exemption-form-checker-download.ts';
import { FORM_READER_FILES, FORM_READER_FOLDER } from './src/tools/medical-exemption-form-checker/form-reader-files.ts';
import { onRequest as handleHealth } from './functions/api/health.ts';
import { onRequest as handleToolLinks } from './functions/api/tool-links.ts';
import { createContactHandler } from './functions/api/contact.ts';
import { onRequestPost as handleAiRoute } from './functions/api/ai/route.ts';
import { onRequestPost as handleAiEvaluate } from './functions/api/ai/evaluate.ts';
import { onRequestPost as handleAiAnalyzeAudit } from './functions/api/ai/analyze-audit.ts';
import { onRequestPost as handleAiChatDetailed } from './functions/api/ai/chat-detailed.ts';
import { onRequestPost as handleAiExtractLogic } from './functions/api/ai/extract-logic.ts';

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

/** Handles /api/* routes locally inside Vite dev and preview servers so everything runs on port 3000. */
function localApiRoutes(): Plugin {
  const devContactPost = createContactHandler(Date.now, async () => ({
    ok: true,
    tokenHash: '0'.repeat(64),
  }));
  const mockMailer = {
    fetch: async () => new Response(null, { status: 204 }),
  };

  async function readNodeBody(req: IncomingMessage): Promise<Buffer> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    return Buffer.concat(chunks);
  }

  async function handleApi(req: IncomingMessage, res: ServerResponse, next: (err?: unknown) => void) {
    const rawUrl = req.url ?? '/';
    const url = new URL(rawUrl, `http://${req.headers.host || 'localhost:3000'}`);
    if (!url.pathname.startsWith('/api/')) {
      next();
      return;
    }

    try {
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) {
        if (v !== undefined) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
      }
      const method = (req.method || 'GET').toUpperCase();
      const hasBody = method !== 'GET' && method !== 'HEAD';
      const body = hasBody ? await readNodeBody(req) : undefined;
      const webReq = new Request(url.href, {
        method,
        headers,
        ...(hasBody ? { body: new Uint8Array(body ?? []) } : {}),
      });
      const env = { ...process.env, MAILER: mockMailer };

      let webRes: Response;
      if (url.pathname === '/api/health') {
        webRes = await handleHealth({ request: webReq });
      } else if (url.pathname === '/api/tool-links') {
        webRes = await handleToolLinks({ request: webReq, env });
      } else if (url.pathname === '/api/contact') {
        if (method === 'GET' || method === 'HEAD') {
          webRes = new Response(method === 'HEAD' ? null : JSON.stringify({ mode: 'development' }), {
            status: 200,
            headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
          });
        } else if (method === 'POST') {
          webRes = await devContactPost({ request: webReq, env });
        } else {
          webRes = new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
        }
      } else if (url.pathname === '/api/ai/route' && method === 'POST') {
        webRes = await handleAiRoute({ request: webReq, env });
      } else if (url.pathname === '/api/ai/evaluate' && method === 'POST') {
        webRes = await handleAiEvaluate({ request: webReq, env });
      } else if (url.pathname === '/api/ai/analyze-audit' && method === 'POST') {
        webRes = await handleAiAnalyzeAudit({ request: webReq, env });
      } else if (url.pathname === '/api/ai/chat-detailed' && method === 'POST') {
        webRes = await handleAiChatDetailed({ request: webReq, env });
      } else if (url.pathname === '/api/ai/extract-logic' && method === 'POST') {
        webRes = await handleAiExtractLogic({ request: webReq, env });
      } else {
        webRes = new Response(JSON.stringify({ error: 'Not found' }), {
          status: 404,
          headers: { 'content-type': 'application/json' },
        });
      }

      res.statusCode = webRes.status;
      webRes.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      const buf = Buffer.from(await webRes.arrayBuffer());
      res.end(method === 'HEAD' ? undefined : buf);
    } catch (error) {
      next(error);
    }
  }

  return {
    name: 'local-api-routes',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void handleApi(req, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void handleApi(req, res, next);
      });
    },
  };
}

const uswds = path.resolve(import.meta.dirname, 'node_modules/@uswds/uswds');

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), publicClaimsOnly(), staticPageMetadata(APS_METADATA), offlineFormChecker(), formReaderFiles(), glossaryEngineAsScript(), preloadCriticalFonts(), localApiRoutes()],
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
    rolldownOptions: {
      output: {
        codeSplitting: {
          // The screening results read the shared SNAP worksheet rules and check them with qc_platform's copied rules
          // engine. Each loads beside the results in a chunk of its own, so no chunk passes the 500 kB warning
          // (Vite 8 chunking strategy: rolldownOptions.output.codeSplitting), as on grahamoneill.com. The glossary's tax
          // and hearing terms load beside the glossary in a chunk of their own for the same reason.
          groups: [
            { name: 'snap-worksheet-rules', test: /\/src\/tools\/benefit-and-tax-rules\/snap-worksheet-rules\.json$/ },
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
    port: Number(process.env.PORT || 3000),
    strictPort: true,
    allowedHosts: true,
  },
  preview: { host: '0.0.0.0', port: Number(process.env.PORT || 3000), allowedHosts: true },
});
