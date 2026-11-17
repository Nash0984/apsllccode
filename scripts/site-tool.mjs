// Shared static-site build and development server. No glob-based file search.
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const requireSite = createRequire(path.join(root, 'package.json'));
const mode = process.argv[2] || 'dev';
if (!['dev', 'build', 'preview'].includes(mode)) throw new Error(`Unknown site command: ${mode}`);
const rawBase = process.env.BASE_PATH || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
if (!/^\/(?:[\w-]+\/)*$/.test(base)) throw new Error('BASE_PATH must be a slash-delimited absolute path');
const port = Number(process.env.PORT || 5173);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535');
const isPortfolio = path.basename(root) === 'personal-portfolio';
const isCanvas = path.basename(root) === 'mockup-sandbox';
const productionDir = path.join(root, isPortfolio ? 'dist/public' : 'dist');
const serveDir = path.join(root, '.site-dev', String(port));
const outdir = mode === 'build' ? productionDir : path.join(serveDir, base);

async function copyPublic(target) {
  try {
    for (const entry of await readdir(path.join(root, 'public'))) {
      await cp(path.join(root, 'public', entry), path.join(target, entry), { recursive: true });
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

function stylesPlugin() {
  let tailwind;
  return {
    name: 'site-styles',
    setup(build) {
      build.onResolve({ filter: /^\// }, args => (
        args.kind === 'url-token' ? { path: args.path, external: true } : undefined
      ));
      build.onResolve({ filter: /\?raw$/ }, args => ({
        path: path.resolve(args.resolveDir, args.path.slice(0, -4)),
        namespace: 'raw-text',
      }));
      build.onLoad({ filter: /.*/, namespace: 'raw-text' }, async args => ({
        contents: await readFile(args.path, 'utf8'), loader: 'text', watchFiles: [args.path],
      }));
      build.onLoad({ filter: /\.(css|scss)$/ }, async ({ path: filename }) => {
        let source;
        const watchFiles = [filename];
        if (filename.endsWith('.scss')) {
          const sass = requireSite('sass');
          const result = await sass.compileAsync(filename, {
            loadPaths: [path.join(root, 'node_modules/@uswds/uswds/packages')],
            quietDeps: true,
            silenceDeprecations: ['global-builtin', 'import'],
          });
          source = result.css;
          watchFiles.push(...result.loadedUrls.filter(url => url.protocol === 'file:').map(fileURLToPath));
        } else {
          source = await readFile(filename, 'utf8');
          // Only the entry stylesheet declares Tailwind. Its native source
          // scanner tracks candidate classes, without a JS glob matcher.
          if (source.includes('@import "tailwindcss"')) {
            tailwind ??= requireSite('@tailwindcss/postcss')();
            const result = await requireSite('postcss')([tailwind]).process(source, { from: filename });
            source = result.css;
            for (const message of result.messages) {
              if (message.type === 'dependency') watchFiles.push(message.file);
            }
          }
        }
        // Keep each lazy canvas design's styles attached to its own module.
        // Extracting all lazy CSS into the entry would mix unrelated themes.
        if (isCanvas && filename.includes(`${path.sep}components${path.sep}mockups${path.sep}`)) {
          return {
            contents: `const style = document.createElement("style"); style.textContent = ${JSON.stringify(source)}; document.head.append(style);`,
            loader: 'js', resolveDir: path.dirname(filename), watchFiles,
          };
        }
        return { contents: source, loader: 'css', resolveDir: path.dirname(filename), watchFiles };
      });
    },
  };
}

async function main() {
  if (mode !== 'preview') {
    await rm(mode === 'build' ? productionDir : serveDir, { recursive: true, force: true });
    await mkdir(outdir, { recursive: true });
    await copyPublic(outdir);
    if (isCanvas) {
      const { generateMockups } = await import('../artifacts/mockup-sandbox/generateMockups.mjs');
      await generateMockups(root);
    }
    const template = (await readFile(path.join(root, 'index.html'), 'utf8'))
      .replace(/<script type="module" src="\/src\/main\.tsx"><\/script>/, '')
      .replace('href="/favicon.svg"', `href="${base}favicon.svg"`);
    await writeFile(path.join(outdir, 'index.html'), template
      .replace('</head>', `<link rel="stylesheet" href="${base}assets/main.css"></head>`)
      .replace('</body>', `<script type="module" src="${base}assets/main.js"></script></body>`));
  } else {
    await rm(serveDir, { recursive: true, force: true });
    await mkdir(outdir, { recursive: true });
    await cp(productionDir, outdir, { recursive: true });
  }
  const options = {
    absWorkingDir: root,
    entryPoints: { 'assets/main': 'src/main.tsx' },
    outdir,
    bundle: true,
    splitting: true,
    format: 'esm',
    target: 'es2022',
    jsx: 'automatic',
    sourcemap: mode === 'dev',
    minify: mode === 'build',
    metafile: mode === 'build',
    entryNames: mode === 'build' ? '[dir]/[name]-[hash]' : '[dir]/[name]',
    publicPath: base,
    assetNames: 'assets/[name]-[hash]',
    chunkNames: 'assets/[name]-[hash]',
    loader: { '.woff': 'file', '.woff2': 'file', '.ttf': 'file', '.eot': 'file', '.svg': 'file', '.png': 'file', '.jpg': 'file', '.gif': 'file', '.webp': 'file' },
    alias: {
      '@': path.join(root, isCanvas || isPortfolio ? 'src' : '.'),
      '@assets': path.resolve(root, '../../attached_assets'),
      '@uswds-dist': path.join(root, 'node_modules/@uswds/uswds/dist'),
    },
    define: {
      'import.meta.env.BASE_URL': JSON.stringify(base),
      'import.meta.env.DEV': JSON.stringify(mode === 'dev'),
      'import.meta.env.PROD': JSON.stringify(mode !== 'dev'),
      'process.env.NODE_ENV': JSON.stringify(mode === 'dev' ? 'development' : 'production'),
    },
    plugins: [stylesPlugin()],
    logLevel: 'info',
  };
  if (mode === 'build') {
    const result = await esbuild.build(options);
    const entry = Object.entries(result.metafile.outputs).find(([filename, output]) =>
      filename.endsWith('.js') && output.entryPoint === 'src/main.tsx');
    if (!entry) throw new Error('The site build did not produce its JavaScript entry');
    const publicUrl = filename => base + path.relative(outdir, path.resolve(root, filename)).split(path.sep).join('/');
    const filename = path.join(outdir, 'index.html');
    let html = await readFile(filename, 'utf8');
    html = html.replace(`${base}assets/main.js`, publicUrl(entry[0]));
    html = entry[1].cssBundle
      ? html.replace(`${base}assets/main.css`, publicUrl(entry[1].cssBundle))
      : html.replace(`<link rel="stylesheet" href="${base}assets/main.css">`, '');
    await writeFile(filename, html);
    return;
  }
  // esbuild's server performs safe path resolution and rebuilds on demand
  // before serving changed source; SPA fallback supports deep links.
  const context = await esbuild.context(mode === 'preview' ? {
    stdin: { contents: '', loader: 'js' }, outdir: path.join(serveDir, '.preview'),
  } : options);
  if (mode === 'dev') await context.watch();
  await context.serve({ host: '0.0.0.0', port, servedir: serveDir, fallback: path.join(outdir, 'index.html') });
  let watcher;
  if (mode === 'dev' && isCanvas) {
    const { generateMockups } = await import('../artifacts/mockup-sandbox/generateMockups.mjs');
    watcher = requireSite('chokidar').watch(path.join(root, 'src/components/mockups'), { ignoreInitial: true });
    watcher.on('add', () => { void generateMockups(root).catch(fail); });
    watcher.on('unlink', () => { void generateMockups(root).catch(fail); });
  }
  async function close() {
    await watcher?.close();
    await context.dispose();
    process.exit(0);
  }
  process.once('SIGTERM', () => { void close(); });
  process.once('SIGINT', () => { void close(); });
}

function fail(error) {
  console.error('Site tooling failed:', error.message);
  process.exit(1);
}
await main().catch(fail);
