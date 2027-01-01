import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { build, preview } from 'vite';
import { prerenderRoutes } from '../scripts/prerender-public-pages.mjs';
import { APS_METADATA } from '../src/content/page-metadata.ts';
import { chromiumExecutablePath } from './chromium-path.mjs';

const sites = [
  {
    root: fileURLToPath(new URL('..', import.meta.url)),
    name: 'APS',
    metadata: APS_METADATA,
    paths: ['/', '/services', '/about', '/tools', '/tools/tax-credits-and-benefits-screening', '/tools/benefits-by-immigration-status', '/tools/medical-exemption-form-checker', '/tools/plain-language-public-benefits-glossary', '/tools/source-changes', '/tools/rules-api-guide', '/guides', '/guides/guardrails-that-protect-access', '/guides/access-metrics-for-ai-tools', '/guides/questions-to-ask-an-ai-vendor', '/guides/checks-to-write-into-a-vendor-contract', '/guides/recipient-security-vendor-continuity-and-fair-ai', '/guides/sample-test-cases-for-missing-wages', '/guides/verify-what-the-rules-require', '/guides/state-access-options', '/guides/prwora-final-rule-operational-readiness', '/guides/medicaid-community-engagement-operational-readiness', '/guides/snap-fy2027-admin-match-and-error-rate-triage', '/contact', '/privacy', '/accessibility', '/terms'],
    navigationPath: '/services',
  },
];

async function headValue(page, selector, attribute) {
  const tags = page.locator(`head ${selector}`);
  assert.equal(await tags.count(), 1, `${page.url()}: exactly one ${selector}`);
  return attribute ? tags.getAttribute(attribute) : tags.textContent();
}

async function assertHead(page, site, path) {
  const expected = path === null ? site.notFound : site.pages[path];
  const url = path === null ? null : new URL(path, site.origin).href;
  const tags = [
    ['meta[name="description"]', expected.description],
    ['meta[name="robots"]', url ? 'index, follow' : 'noindex'],
    ['meta[property="og:title"]', expected.title],
    ['meta[property="og:description"]', expected.description],
    ['meta[property="og:type"]', 'website'],
    ['meta[property="og:image"]', `${site.origin}/og-image.png`],
    ['meta[property="og:image:alt"]', site.imageAlt],
    ['name="twitter:title"', expected.title],
    ['meta[name="twitter:description"]', expected.description],
    ['meta[name="twitter:card"]', 'summary_large_image'],
    ['meta[name="twitter:image"]', `${site.origin}/og-image.png`],
  ];
  assert.equal(await headValue(page, 'title'), expected.title);
  for (const [selector, value] of tags) {
    const css = selector.startsWith('name=') ? `meta[${selector}]` : selector;
    assert.equal(await headValue(page, css, 'content'), value, `${page.url()}: ${css}`);
  }
  if (url) {
    assert.equal(await headValue(page, 'link[rel="canonical"]', 'href'), url);
    assert.equal(await headValue(page, 'meta[property="og:url"]', 'content'), url);
    const routeSchemaText = await headValue(page, 'script[type="application/ld+json"][data-route-schema="true"]');
    const routeSchema = JSON.parse(routeSchemaText ?? 'null');
    assert.equal(routeSchema?.['@context'], 'https://schema.org', `${page.url()}: route JSON-LD @context`);
    const hasGraph = Array.isArray(routeSchema?.['@graph']) && routeSchema['@graph'].length > 0;
    const hasType = typeof routeSchema?.['@type'] === 'string' && routeSchema['@type'].length > 0;
    assert.ok(hasGraph || hasType, `${page.url()}: route JSON-LD has @type or @graph`);
  } else {
    assert.equal(await page.locator('head link[rel="canonical"], head meta[property="og:url"]').count(), 0);
    assert.equal(await page.locator('head script[type="application/ld+json"][data-route-schema="true"]').count(), 0);
  }
  assert.equal(
    await page.locator('head script[type="application/ld+json"]:not([data-route-schema])').count(),
    1,
    `${page.url()}: base Organization JSON-LD stays intact`,
  );
}

for (const { root, name, metadata, paths, navigationPath } of sites) {
  test(`${name} built pages serve distinct link previews, prerendered HTML and Markdown without JavaScript`, { timeout: 120_000 }, async (t) => {
    const outDir = await mkdtemp(join(tmpdir(), 'shared-link-metadata-'));
    t.after(() => rm(outDir, { recursive: true, force: true }));
    const config = { root, base: '/', build: { outDir }, logLevel: 'error' };
    await build(config);
    const server = await preview({ ...config, preview: { host: '127.0.0.1', port: 0 } });
    t.after(() => server.close());
    const address = `http://127.0.0.1:${server.httpServer.address().port}`;
    const previewHost = new URL(address).host;
    const browser = await chromium.launch({
      ...(chromiumExecutablePath ? { executablePath: chromiumExecutablePath } : {}),
      headless: true,
      args: ['--no-sandbox'],
    });
    t.after(() => browser.close());
    const rendered = await prerenderRoutes({
      site: metadata,
      routes: Object.keys(metadata.pages),
      outDir,
      base: '/',
      baseUrl: address,
      browser,
    });
    assert.equal(rendered.prerendered + rendered.interactive, Object.keys(metadata.pages).length);
    assert.equal(rendered.interactive, 7);

    const notFoundMd = await readFile(join(outDir, 'md', '404.md'), 'utf8');
    assert.ok(notFoundMd.length > 150, '404.md has helpful body');
    assert.ok(notFoundMd.includes('/llms.txt'), '404.md links to /llms.txt');
    assert.ok(notFoundMd.includes('/sitemap.xml'), '404.md links to /sitemap.xml');

    const crawler = await browser.newPage({ javaScriptEnabled: false });
    const titles = new Set();
    const descriptions = new Set();
    for (const path of paths) {
      const response = await crawler.goto(`${address}${path}`);
      assert.equal(response.status(), 200, path);
      await assertHead(crawler, metadata, path);
      const html = await response.text();
      assert.ok(await crawler.locator('#root main h1').count(), `${path}: page content is present without JavaScript`);
      assert.match(html, /id="root" data-prerendered="(?:static|interactive)"/, `${path}: render mode is marked`);
      const mainText = (await crawler.locator('#root main').innerText()).trim();
      assert.ok(mainText.length >= 500, `${path}: raw HTML main content has >= 500 chars (got ${mainText.length})`);
      assert.ok(!html.includes(previewHost), `${path}: HTML does not leak preview host`);
      if (metadata.pages[path].renderMode === 'interactive') {
        assert.equal((await crawler.locator('#root main h1').textContent())?.trim(), metadata.pages[path].title.split(' | ')[0]);
        assert.equal((await crawler.locator('#root .lede').textContent())?.trim(), metadata.pages[path].description);
        assert.match(mainText, /Enable JavaScript to use it/);
      }
      const mdPath = join(outDir, 'md', path === '/' ? 'index.md' : `${path.slice(1)}.md`);
      const md = await readFile(mdPath, 'utf8');
      assert.ok(md.trim().length > 150, `${path}: Markdown mirror is nonempty`);
      assert.ok(!md.includes(previewHost), `${path}: Markdown mirror does not leak preview host`);
      titles.add(await crawler.title());
      descriptions.add(await headValue(crawler, 'meta[name="description"]', 'content'));
      if (path !== '/') assert.ok(!html.includes(metadata.pages['/'].description));
    }
    assert.equal(titles.size, paths.length);
    assert.equal(descriptions.size, paths.length);

    assert.equal((await crawler.goto(`${address}${navigationPath}/?ref=shared`)).status(), 200);
    await assertHead(crawler, metadata, navigationPath);
    const missing = await crawler.goto(`${address}/this/does-not-exist`);
    assert.equal(missing.status(), 404);
    assert.ok(!(await missing.text()).includes(metadata.pages['/'].description));
    await assertHead(crawler, metadata, null);
    assert.ok(await crawler.getByRole('heading', { name: 'Page not found' }).isVisible());
    await crawler.getByRole('link', { name: 'Go to the home page' }).click();
    await assertHead(crawler, metadata, '/');
    await crawler.close();

    const visitor = await browser.newPage();
    await visitor.route('**/api/contact', (route) => route.fulfill({ json: { mode: 'development' } }));
    await visitor.route('**/api/tool-links', (route) => route.fulfill({ json: { links: {} } }));
    const runtimeErrors = [];
    visitor.on('pageerror', (error) => runtimeErrors.push(error.message));
    visitor.on('console', (message) => {
      if (message.type() === 'error') runtimeErrors.push(message.text());
    });
    await visitor.goto(`${address}/`);
    await visitor.waitForFunction(() => document.getElementById('root')?.dataset.appMounted === 'true');
    await visitor.locator(`nav a[href="${navigationPath}"]`).first().click();
    await visitor.waitForFunction((title) => document.title === title, metadata.pages[navigationPath].title);
    await assertHead(visitor, metadata, navigationPath);
    // Use client history to enter an unknown route without reloading the HTML.
    await visitor.evaluate(() => {
      history.pushState(null, '', '/this/does-not-exist');
      dispatchEvent(new PopStateEvent('popstate'));
    });
    await visitor.getByRole('heading', { name: 'Page not found' }).waitFor();
    await assertHead(visitor, metadata, null);
    await visitor.getByRole('link', { name: 'Go to the home page' }).click();
    await visitor.waitForFunction((title) => document.title === title, metadata.pages['/'].title);
    await assertHead(visitor, metadata, '/');
    assert.deepEqual(runtimeErrors, []);
    await visitor.close();
  });
}
