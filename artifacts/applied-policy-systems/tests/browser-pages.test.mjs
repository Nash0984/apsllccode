import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { chromiumExecutablePath } from './chromium-path.mjs';

// Exercise the real app through Vite, not a copied or mocked component.
const llcRoot = fileURLToPath(new URL('../', import.meta.url));

test('APS public pages render with unique page metadata on phone and desktop', async () => {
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
    for (const width of [390, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const descriptions = new Set();
      try {
        for (const route of ['/', '/services', '/about', '/tools', '/tools/snap-payment-accuracy-review', '/tools/work-hours-and-income-check', '/contact', '/privacy', '/terms', '/not-a-page']) {
          await page.goto(`${base}${route}`);
          await page.getByRole('heading', { level: 1 }).waitFor();
          assert.equal(await page.getByRole('main').count(), 1, `${route}: one main landmark`);
          assert.equal(await page.getByRole('heading', { level: 1 }).count(), 1, `${route}: one page title`);
          const description = page.locator('head meta[name="description"]');
          assert.equal(await description.count(), 1, `${route}: one description`);
          const text = await description.getAttribute('content');
          assert.ok(text && !descriptions.has(text), `${route}: its own description`);
          descriptions.add(text);
          assert.equal(await page.locator('head meta[property="og:description"]').getAttribute('content'), text);
          assert.equal(await page.locator('head meta[name="twitter:description"]').getAttribute('content'), text);
          assert.ok(await page.evaluate(() =>
            document.documentElement.scrollWidth <= window.innerWidth + 1,
          ), `${route} overflows at ${width}px`);
        }
        assert.deepEqual(errors, [], `No runtime errors at ${width}px`);
      } finally {
        await page.close();
      }
    }
    // Walk the SNAP payment accuracy review on a phone with qc_platform's review code.
    const review = await browser.newPage({ viewport: { width: 390, height: 900 } });
    const reviewErrors = [];
    review.on('pageerror', (error) => reviewErrors.push(error.message));
    try {
      await review.goto(`${base}/tools/snap-payment-accuracy-review`);
      await review.getByText('$587', { exact: true }).first().waitFor();
      await review.getByText('$180 overpaid. That is more than $59, so it counts as a payment error.').waitFor();
      await review.getByRole('button', { name: /\$1,820/ }).click();
      await review.getByText('$7 overpaid. That is $59 or less, so it is recorded but does not count.').waitFor();
      await review.getByRole('button', { name: /\$3,000/ }).click();
      await review.getByText(/over the income limit, so all \$587 was paid in error/).waitFor();
      await review.getByText('$100 million a year').waitFor();
      await review.getByLabel('SNAP benefits paid in a year').selectOption({ label: '$1,500 million' });
      await review.getByText('$150 million a year').waitFor();
      assert.ok(await review.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'the review overflows at 390px');
      assert.deepEqual(reviewErrors, [], 'No runtime errors in the review');
    } finally {
      await review.close();
    }
    // Walk the work hours and income check on a phone, keyboard first, with the real rules engine.
    const tool = await browser.newPage({ viewport: { width: 390, height: 900 } });
    const toolErrors = [];
    tool.on('pageerror', (error) => toolErrors.push(error.message));
    try {
      await tool.goto(`${base}/tools/work-hours-and-income-check`);
      await tool.getByRole('button', { name: /Use this case: Parent of two children/ }).click();
      await tool.getByRole('button', { name: 'Use my pay stubs' }).click();
      await tool.getByText('Unknown', { exact: true }).first().waitFor();
      await tool.getByRole('button', { name: 'Switch to the caseworker' }).click();
      assert.equal(await tool.getByLabel('Monthly income to use, in whole dollars').inputValue(), '2000');
      await tool.getByRole('button', { name: 'Confirm and run the rules' }).click();
      await tool.getByRole('heading', { name: 'SNAP time limit' }).waitFor();
      assert.equal(await tool.getByText('Excluded', { exact: true }).count(), 1, 'the parent is excluded from the Medicaid rule');
      await tool.getByRole('button', { name: 'See the SNAP benefit' }).click();
      await tool.getByText('Monthly SNAP benefit: $635').waitFor();
      await tool.getByRole('button', { name: 'See the case record' }).click();
      await tool.getByRole('button', { name: 'Check this record' }).click();
      await tool.getByText('Record intact').waitFor();
      await tool.getByRole('button', { name: 'Change a past row' }).click();
      await tool.getByText('Record changed').waitFor();
      assert.ok(await tool.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'the tool overflows at 390px');
      assert.deepEqual(toolErrors, [], 'No runtime errors in the tool');
    } finally {
      await tool.close();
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
