import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const tool = path.join(root, 'scripts/site-tool.mjs');

async function fixture() {
  const parent = path.join(root, 'generated-artifacts/site-tool-tests');
  await mkdir(parent, { recursive: true });
  const cwd = await mkdtemp(path.join(parent, 'site-'));
  await mkdir(path.join(cwd, 'src'));
  await mkdir(path.join(cwd, 'public'));
  await writeFile(path.join(cwd, 'package.json'), '{"type":"module"}');
  await writeFile(path.join(cwd, 'index.html'), '<!doctype html><head></head><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body>');
  await writeFile(path.join(cwd, 'src/main.tsx'), 'import "./style.css"; document.body.dataset.base = import.meta.env.BASE_URL; console.log("initial-content");');
  await writeFile(path.join(cwd, 'src/style.css'), 'body { color: blue; }');
  await writeFile(path.join(cwd, 'public/file.txt'), 'public-file');
  return cwd;
}

test('site build preserves base paths, styles and public files without embedding the environment', async () => {
  const cwd = await fixture();
  try {
    const result = spawnSync(process.execPath, [tool, 'build'], {
      cwd, encoding: 'utf8',
      env: { ...process.env, BASE_PATH: '/example/', SITE_TEST_NOT_PUBLIC: 'must-not-ship' },
    });
    assert.equal(result.status, 0, result.stderr);
    const html = await readFile(path.join(cwd, 'dist/index.html'), 'utf8');
    assert.match(html, /src="\/example\/assets\/main-[\w]+.js"/);
    assert.match(html, /href="\/example\/assets\/main-[\w]+.css"/);
    assert.doesNotMatch(html, /\/src\/main.tsx/);
    const js = await readFile(path.join(cwd, 'dist', html.match(/src="\/example\/([^"]+)"/)[1]), 'utf8');
    assert.match(js, /\/example\//);
    assert.doesNotMatch(js, /must-not-ship/);
    assert.match(await readFile(path.join(cwd, 'dist', html.match(/href="\/example\/([^"]+)"/)[1]), 'utf8'), /color:#00f/);
    assert.equal(await readFile(path.join(cwd, 'dist/file.txt'), 'utf8'), 'public-file');
  } finally { await rm(cwd, { recursive: true, force: true }); }
});

test('site server supports deep links and rebuilds changed source', async () => {
  const cwd = await fixture();
  const reservation = createServer();
  await new Promise(resolve => reservation.listen(0, '127.0.0.1', resolve));
  const port = reservation.address().port;
  await new Promise(resolve => reservation.close(resolve));
  const child = spawn(process.execPath, [tool, 'dev'], {
    cwd, env: { ...process.env, PORT: String(port), BASE_PATH: '/example' },
    stdio: 'pipe',
  });
  let output = '';
  child.stderr.on('data', chunk => { output += chunk; });
  try {
    const base = `http://127.0.0.1:${port}`;
    let ready = false;
    for (let attempt = 0; attempt < 100; attempt++) {
      if (child.exitCode !== null) throw new Error(output);
      try { ready = (await fetch(`${base}/example/`)).ok; } catch { /* starting */ }
      if (ready) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.ok(ready, output);
    const deep = await fetch(`${base}/example/work/details`);
    assert.equal(deep.status, 200);
    assert.match(await deep.text(), /\/example\/assets\/main.js/);
    assert.equal(await (await fetch(`${base}/example/file.txt`)).text(), 'public-file');
    const script = `${base}/example/assets/main.js`;
    assert.match(await (await fetch(script)).text(), /initial-content/);
    await writeFile(path.join(cwd, 'src/main.tsx'), 'import "./style.css"; console.log("updated-content");');
    let updated = false;
    for (let attempt = 0; attempt < 30; attempt++) {
      updated = (await (await fetch(script)).text()).includes('updated-content');
      if (updated) break;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.ok(updated, 'Changed source must be rebuilt before it is served');
  } finally {
    child.kill('SIGTERM');
    if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
    await rm(cwd, { recursive: true, force: true });
  }
});
