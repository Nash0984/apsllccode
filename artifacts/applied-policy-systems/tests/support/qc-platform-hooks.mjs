// Lets Node run the copied qc_platform modules the way qc_platform runs them. Its TypeScript files import
// each other as ".js" (resolved to ".ts" by tsx there and by Vite here), use parameter properties that Node's
// type stripping refuses, and import the z3-solver package for the second engine, which the site does not
// install. These hooks map the ".js" names, compile the copied files with Rolldown's Oxc transform (the one
// Vite 8 uses for the browser build) and point z3-solver at the same stand-in the browser build uses.
import { createRequire, registerHooks } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const requireFromVite = createRequire(createRequire(import.meta.url).resolve('vite'));
const { transformSync } = await import(requireFromVite.resolve('rolldown/utils'));

const COPY = new URL('../../src/tools/rules-engine/qc-platform/', import.meta.url).href;
const Z3_STAND_IN = new URL('../../src/tools/rules-engine/z3-solver-stand-in.js', import.meta.url).href;

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'z3-solver') return { url: Z3_STAND_IN, shortCircuit: true };
    if (context.parentURL?.startsWith(COPY) && specifier.startsWith('.') && specifier.endsWith('.js')) {
      const asTs = new URL(specifier.replace(/\.js$/, '.ts'), context.parentURL);
      if (existsSync(fileURLToPath(asTs))) return { url: asTs.href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith(COPY) && url.endsWith('.ts')) {
      const { code, errors } = transformSync(fileURLToPath(url), readFileSync(fileURLToPath(url), 'utf8'), { lang: 'ts' });
      if (errors.length > 0) throw new Error(`Could not compile ${url}: ${errors.map((error) => error.message).join('; ')}`);
      return { format: 'module', source: code, shortCircuit: true };
    }
    return nextLoad(url, context);
  },
});
