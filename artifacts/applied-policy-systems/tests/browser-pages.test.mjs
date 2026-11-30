import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { build, preview } from 'vite';
import { chromiumExecutablePath } from './chromium-path.mjs';

// Exercise the real app as visitors get it: the production build, served by Vite's preview server.
// The dev server compiles the USWDS styles and dependencies on the first page load, which can take
// longer than Playwright's 30 second navigation timeout on a slow build machine.
const llcRoot = fileURLToPath(new URL('../', import.meta.url));

test('APS public pages render with unique page metadata on phone and desktop', { timeout: 120_000 }, async (t) => {
  const outDir = await mkdtemp(join(tmpdir(), 'aps-browser-pages-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  const config = { root: llcRoot, base: '/', build: { outDir }, logLevel: 'error' };
  await build(config);
  const server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } });
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  const browser = await chromium.launch({
    ...(chromiumExecutablePath ? { executablePath: chromiumExecutablePath } : {}),
    headless: true,
    args: ['--no-sandbox'],
  });
  t.after(() => browser.close());
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const descriptions = new Set();
    try {
      for (const route of ['/', '/services', '/about', '/tools', '/tools/snap-payment-accuracy-review', '/tools/tax-credits-and-benefits-screening', '/contact', '/privacy', '/terms', '/not-a-page']) {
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
    await review.getByText('At a 9.0% error rate, the agency pays 10% of its SNAP benefit costs: $100 million a year for every $1 billion in benefits.').waitFor();
    assert.ok(await review.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'the review overflows at 390px');
    assert.deepEqual(reviewErrors, [], 'No runtime errors in the review');
  } finally {
    await review.close();
  }
  // Walk the tax credits and benefits screening on a phone.
  const tool = await browser.newPage({ viewport: { width: 390, height: 900 } });
  const toolErrors = [];
  tool.on('pageerror', (error) => toolErrors.push(error.message));
  try {
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening`);
    await tool.getByText('$10,271', { exact: true }).first().waitFor();
    await tool.getByText('Earned Income Tax Credit: $7,316').waitFor();
    await tool.getByRole('button', { name: 'Yes, check for SNAP' }).click();
    await tool.getByText('$539', { exact: true }).waitFor();
    await tool.getByRole('button', { name: /\$30,000/ }).click();
    await tool.getByText('Earned Income Tax Credit: $6,024').waitFor();
    await tool.getByText('$305', { exact: true }).waitFor();
    await tool.getByRole('button', { name: /\$45,000/ }).click();
    await tool.getByText(/over the \$2,960 gross income limit for 3 people/).waitFor();
    await tool.getByRole('button', { name: 'No, thanks' }).click();
    await tool.getByText('No screen is run. The return is filed the same way, on the same day.').waitFor();
    assert.ok(await tool.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'the screening overflows at 390px');
    assert.deepEqual(toolErrors, [], 'No runtime errors in the screening');
  } finally {
    await tool.close();
  }
});
