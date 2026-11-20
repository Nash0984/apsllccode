import test from 'node:test';
import assert from 'node:assert';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { PAGE_PATHS } from '../../../scripts/sync-gitbook.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const docsDir = `${root}docs/`;
const docs = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
const read = (f: string) => readFileSync(docsDir + f, 'utf8');
const scripts = (pkg: string): Record<string, string> => JSON.parse(readFileSync(`${root}${pkg}/package.json`, 'utf8')).scripts ?? {};

test('docs/', async (t) => {
  await t.test('SUMMARY.md lists every public page and only public pages', () => {
    const listed = [...read('SUMMARY.md').matchAll(/\]\(([\w-]+\.md)\)/g)].map((m) => m[1]).sort();
    assert.deepStrictEqual(listed, Object.keys(PAGE_PATHS).sort());
    for (const page of listed) assert.ok(docs.includes(page), `${page} is missing from docs/`);
  });

  await t.test('every endpoint in api.md has a function that handles its method', () => {
    const endpoints = [...read('api.md').matchAll(/^## `(GET|POST) (\/api\/[\w/-]+)`/gm)];
    assert.ok(endpoints.length >= 7);
    for (const [, method, path] of endpoints) {
      const file = `${root}artifacts/applied-policy-systems/functions${path}.ts`;
      assert.ok(existsSync(file), `${path} has no file at ${file}`);
      const source = readFileSync(file, 'utf8');
      assert.match(source, method === 'POST' ? /export async function onRequest(Post)?\b/ : /export async function onRequest(Get)?\b/, `${path} has no ${method} handler`);
    }
  });

  await t.test('every repository path the docs name exists', () => {
    // Paths the docs tell the reader to create or build; git ignores them, so they are not in a checkout.
    const created = /(^|\/)(dist|tmp|\.dev\.vars)(\/|$)/;
    const missing: string[] = [];
    for (const f of docs) {
      for (const [, path] of read(f).matchAll(/`((?:apps|artifacts|packages|docs|\.codacy)\/[\w./-]*)`/g)) {
        const clean = path.replace(/\*+$/, '').replace(/\/$/, '');
        if (!created.test(clean) && !existsSync(root + clean)) missing.push(`${f}: ${path}`);
      }
    }
    assert.deepStrictEqual(missing, []);
  });

  await t.test('every npm script the docs name exists', () => {
    const rootScripts = scripts('.');
    const workspace: Record<string, string> = { '@aps/mailer': 'apps/mailer', '@aps/static-gfo': 'apps/staticGFO' };
    for (const f of docs) {
      for (const [, name, ws] of read(f).matchAll(/npm run ([\w:-]+)(?: -w (@aps\/[\w-]+))?/g)) {
        const available = ws ? scripts(workspace[ws]) : rootScripts;
        assert.ok(name in available, `${f} runs "npm run ${name}${ws ? ` -w ${ws}` : ''}", which is not a script`);
      }
    }
  });
});
