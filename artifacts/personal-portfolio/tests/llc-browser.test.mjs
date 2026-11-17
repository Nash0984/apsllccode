import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { chromiumExecutablePath } from './chromium-path.mjs';

// Keep browser tooling in the existing workspace that already owns Playwright.
// Exercise the other site's real app, not a copied or mocked component.
const llcRoot = fileURLToPath(new URL('../../applied-policy-systems/', import.meta.url));

test('LLC pages reflow and session logs really download without runtime errors', async () => {
  const reservation = createServer();
  await new Promise((resolve, reject) => {
    reservation.once('error', reject);
    reservation.listen(0, '127.0.0.1', resolve);
  });
  const { port } = reservation.address();
  await new Promise((resolve) => reservation.close(resolve));
  const child = spawn(process.execPath, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--strictPort'], {
    cwd: llcRoot,
    env: { ...process.env, PORT: String(port), BASE_PATH: '/' },
    stdio: 'ignore',
  });
  let spawnError;
  child.on('error', (error) => { spawnError = error; });
  let browser;
  try {
    const base = `http://127.0.0.1:${port}`;
    let ready = false;
    const deadline = Date.now() + 30_000;
    while (Date.now() < deadline) {
      if (spawnError) throw spawnError;
      if (child.exitCode !== null) throw new Error(`LLC test server exited: ${child.exitCode}`);
      try {
        if ((await fetch(base)).ok) { ready = true; break; }
      } catch {
        // Wait for Vite, without hiding startup failure or timing out indefinitely.
      }
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    assert.ok(ready, 'LLC test server must start');
    browser = await chromium.launch({
      ...(chromiumExecutablePath ? { executablePath: chromiumExecutablePath } : {}),
      headless: true,
      args: ['--no-sandbox'],
    });
    for (const width of [390, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      try {
        for (const route of ['/', '/services', '/about', '/demos', '/contact', '/privacy', '/terms']) {
          await page.goto(`${base}${route}`);
          await page.getByRole('heading', { level: 1 }).waitFor();
          assert.equal(await page.getByRole('main').count(), 1, `${route}: one main landmark`);
          assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1, `${route}: one page title`);
          assert.ok(await page.evaluate(() =>
            document.documentElement.scrollWidth <= window.innerWidth + 1,
          ), `${route} overflows at ${width}px`);
        }
        // Exercise the real app and dialog in StrictMode, not a copied
        // component or a success-message assertion that could hide a blocked download.
        const submittedPaths = [];
        page.on('request', (request) => {
          if (request.method() !== 'GET') submittedPaths.push(new URL(request.url()).pathname);
        });
        await page.route('**/api/ai/route', (route) => route.fulfill({
          status: 200, contentType: 'application/json', body: JSON.stringify({ message: 'UNKNOWN' }),
        }));
        await page.goto(`${base}/demos`);
        await page.getByRole('textbox', { name: 'Sample case ID', exact: true }).fill('SAMPLE-1001');
        await page.getByRole('button', { name: 'Use this case ID', exact: true }).click();
        await page.locator('#policy-questions').getByRole('button', { name: 'Use example question', exact: true }).click();
        await page.locator('#policy-questions').getByRole('button', { name: 'Ask the question', exact: true }).click();
        const opener = page.locator('#download-session-log');
        await opener.waitFor({ state: 'visible' });
        await opener.click();
        const dialog = page.getByRole('dialog', { name: 'Download the session log', exact: true });
        // USWDS's wrapper has no own layout box; the positioned modal is
        // what visitors see. Still locate it through the named dialog landmark.
        await dialog.locator('.usa-modal').waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'detached' });
        assert.equal(await opener.evaluate((element) => element === document.activeElement), true);
        await page.keyboard.press('Enter');
        await dialog.locator('.usa-modal').waitFor({ state: 'visible' });
        const downloadPromise = page.waitForEvent('download');
        await dialog.getByRole('button', { name: 'Download the file', exact: true }).click();
        const download = await downloadPromise;
        assert.equal(download.suggestedFilename(), 'APS_AUDIT_LOG_SAMPLE-1001.json');
        const stream = await download.createReadStream();
        assert.ok(stream);
        const chunks = [];
        for await (const chunk of stream) chunks.push(chunk);
        const payload = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        assert.equal(payload.caseId, 'SAMPLE-1001');
        assert.equal(payload.events.length, 1);
        assert.equal(payload.events[0].type, 'Policy Query');
        assert.deepEqual(submittedPaths, ['/api/ai/route'], 'Export must stay on the device');
        assert.deepEqual(errors, [], `No runtime errors at ${width}px`);
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser?.close();
    if (child.exitCode === null) {
      await new Promise((resolve) => {
        const timer = setTimeout(() => child.kill('SIGKILL'), 2_000);
        child.once('exit', () => { clearTimeout(timer); resolve(); });
        child.kill('SIGTERM');
      });
    }
  }
});
