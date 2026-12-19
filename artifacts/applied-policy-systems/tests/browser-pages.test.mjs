import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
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
  // The main stylesheet carries only the USWDS pieces the site uses (see styles/uswds-theme.scss). It stayed near
  // 280 KB raw after dropping the unused components and the responsive utility variants; the full package was 668 KB.
  // Every USWDS class a component names must still have a rule, or a page would silently lose its styles.
  const assets = join(outDir, 'assets');
  const stylesheets = (await readdir(assets)).filter((file) => file.endsWith('.css'));
  const css = (await Promise.all(stylesheets.map((file) => readFile(join(assets, file), 'utf8')))).join('\n');
  const mainCss = await readFile(join(assets, stylesheets.find((file) => file.startsWith('index-'))), 'utf8');
  assert.ok(mainCss.length < 340_000, `the main stylesheet is ${mainCss.length} bytes; the budget is 340000`);
  const selectors = new Set([...css.matchAll(/\.((?:[\w-]|\\.)+)/g)].map((match) => match[1].replaceAll('\\', '')));
  const sourceFiles = (await readdir(join(llcRoot, 'src'), { recursive: true })).filter((file) => /\.tsx?$/.test(file));
  const usedClasses = new Set();
  for (const file of sourceFiles) {
    const text = await readFile(join(llcRoot, 'src', file), 'utf8');
    for (const match of text.matchAll(/(?<![\w-])((?:mobile-lg|tablet-lg|tablet|desktop):[a-z0-9-]+|usa-[a-z0-9_-]+)/g)) usedClasses.add(match[1]);
  }
  const unstyled = [...usedClasses].filter((name) => !selectors.has(name) && !(name.endsWith('-') && [...selectors].some((s) => s.startsWith(name))));
  // usa-character-count is only a hook that react-uswds' CharacterCount styles through its own parts.
  assert.deepEqual(unstyled.filter((name) => name !== 'usa-character-count'), [], 'every USWDS class used in markup has a rule');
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
    // Vite's preview server has no contact API behind it, so the contact page's settings request gets the
    // answer the local development contact server gives, in place of a refused proxy connection.
    await page.route('**/api/contact', (route) => route.fulfill({ json: { mode: 'development' } }));
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const descriptions = new Set();
    try {
      for (const route of ['/', '/services', '/about', '/tools', '/tools/tax-credits-and-benefits-screening', '/tools/benefits-by-immigration-status', '/tools/medical-exemption-form-checker', '/tools/plain-language-public-benefits-glossary', '/guides', '/guides/guardrails-that-protect-access', '/guides/access-metrics-for-ai-tools', '/guides/questions-to-ask-an-ai-vendor', '/guides/verify-what-the-rules-require', '/guides/state-access-options', '/contact', '/privacy', '/terms', '/not-a-page']) {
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
      // Every tool row with a walkthrough video shows it on the row, in the same player as the tool's own page.
      await page.goto(`${base}/tools`);
      await page.getByRole('heading', { level: 1, name: 'Tools' }).waitFor();
      for (const [row, video] of [
        ['tool-screening', 'video-tax-credits-and-benefits-screening'],
        ['tool-immigration-status', 'video-benefits-by-immigration-status'],
        ['tool-form-checker', 'video-medical-exemption-form-checker'],
        ['tool-plain-language-glossary', 'video-plain-language-public-benefits-glossary'],
        ['tool-quality-control', 'video-qc-review'],
      ]) {
        const item = page.locator('.tools-item').filter({ has: page.locator(`#${row}`) });
        const player = item.getByTestId(video);
        await player.waitFor();
        assert.equal(await player.count(), 1, `${row} shows its video at ${width}px`);
        assert.ok(await player.isVisible(), `${row} video is visible at ${width}px`);
        assert.equal(await player.getAttribute('preload'), video === 'video-qc-review' ? 'metadata' : 'none');
        assert.equal(await item.locator('.walkthrough track[kind="descriptions"]').first().count(), 1, `${row} video has its captions`);
        const text = item.getByRole('link', { name: /^Read the captions as text/u }).first();
        assert.equal((await page.request.get(new URL(await text.getAttribute('href'), base).href)).status(), 200, `${row} captions as text are served`);
      }
      assert.deepEqual(errors, [], `No runtime errors at ${width}px`);
    } finally {
      await page.close();
    }
  }
  // The three tools are the same code as grahamoneill.com's. Walk each on a phone inside this site's router,
  // including the browser's Back button, which the tools drive with their own history entries.
  const tool = await browser.newPage({ viewport: { width: 390, height: 900 } });
  const toolErrors = [];
  tool.on('pageerror', (error) => toolErrors.push(error.message));
  const fits = () => tool.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  try {
    // Dec 11, 2026: Graham asked for navigation on long pages. Each guide lists its sections above the text on a
    // phone and beside it, in view, on a wide screen; Back to top returns to the heading from the guides and pages.
    for (const [width, height] of [[390, 844], [1280, 900]]) {
      await tool.setViewportSize({ width, height });
      for (const slug of ['guardrails-that-protect-access', 'verify-what-the-rules-require', 'state-access-options']) {
        await tool.goto(`${base}/guides/${slug}`);
        const index = tool.getByTestId('nav-guide-index');
        await index.getByRole('link').first().waitFor();
        const hrefs = await index.getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
        const ids = await tool.locator('.guide-body h2[id]').evaluateAll((headings) => headings.map((heading) => `#${heading.id}`));
        assert.deepEqual(hrefs, ids, `${slug} lists every section heading, in page order`);
        assert.ok(hrefs.includes('#sources'), `${slug} lists its sources`);
        const indexBox = await index.boundingBox();
        const firstSection = await tool.locator('.guide-body h2[id]').first().boundingBox();
        if (width < 1024) assert.ok(indexBox.y + indexBox.height <= firstSection.y, `${slug}: on a phone the list sits above the text`);
        else assert.ok(indexBox.x > firstSection.x + firstSection.width, `${slug}: on desktop the list sits beside the text`);
        assert.ok(await fits(), `${slug} overflows at ${width}px`);
        if (width >= 1024) {
          // A wide table scrolls in its own box; it never runs under the list beside it.
          await tool.locator('.guide-table').first().waitFor();
          const tableBoxes = await tool.locator('.guide-table-scroll').evaluateAll((boxes) => boxes.map((box) => box.getBoundingClientRect().right));
          tableBoxes.forEach((right) => assert.ok(right <= indexBox.x, `${slug}: a table runs under the list at ${width}px`));
        }
      }
      // A section link keeps the jurisdiction table the reader chose; only a program's own fragment changes it.
      await tool.getByRole('button', { name: 'TANF' }).click();
      await tool.locator('#tanf-heading').waitFor();
      await tool.getByTestId('nav-guide-index').getByRole('link', { name: 'Sources' }).click();
      await tool.waitForURL(/#sources$/u);
      assert.equal(await tool.getByRole('button', { name: 'TANF' }).getAttribute('aria-pressed'), 'true', 'the TANF table stays');
      await tool.goto(`${base}/guides/state-access-options`);
      // The tables load after the page, and only a loaded table makes the page long enough to scroll past a screen.
      await tool.locator('#snap-heading').waitFor();
      await tool.locator('.guide-table').first().waitFor();
      // The guide loads after the first paint. Scrolling before its text is in the page clamps to the short page, so the
      // scroll never passes one screen and the link never shows.
      await tool.locator('.guide-body h2[id]').last().waitFor();
      const back = tool.getByTestId('link-back-to-top');
      assert.equal(await back.isVisible(), false, 'Back to top is hidden at the top');
      await tool.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight }));
      assert.ok(await tool.evaluate(() => window.scrollY > window.innerHeight), 'the guide is longer than two screens');
      await back.waitFor({ state: 'visible' });
      await back.click();
      await tool.waitForFunction(() => window.scrollY === 0);
      assert.equal(await tool.locator('main').evaluate((element) => element === document.activeElement), true);
      // A shared link to a section opens at that section, though the guide draws it after the page loads.
      await tool.goto(`${base}/guides/guardrails-that-protect-access#seven-guardrails`);
      await tool.waitForFunction(() => Math.abs(document.getElementById('seven-guardrails')?.getBoundingClientRect().top ?? 999) <= 2);
    }
    await tool.setViewportSize({ width: 390, height: 900 });

    // The intake as grahamoneill.com runs it (Dec 19, 2026): the filled-in sample without consents shows the return
    // only; with both consents signed, the SNAP check runs too. The figures match grahamoneill.com's own test.
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening`);
    await tool.getByRole('heading', { level: 1, name: 'Tax Help and Benefits in One Visit' }).waitFor();
    await tool.getByTestId('button-sample-unsigned').click();
    await tool.getByTestId('text-screen-refund').filter({ hasText: '$10,271' }).waitFor();
    assert.equal(await tool.getByTestId('text-snap-estimate').count(), 0, 'no SNAP figure without a consent to use');
    await tool.getByRole('button', { name: 'Start again' }).click();
    await tool.getByTestId('button-sample-signed').click();
    await tool.getByTestId('text-snap-estimate').filter({ hasText: '$539' }).waitFor();
    assert.ok(await fits(), 'the screening overflows at 390px');

    await tool.goto(`${base}/tools/benefits-by-immigration-status`);
    await tool.getByTestId('button-start').click();
    await tool.waitForURL(/\?step=document$/);
    await tool.getByTestId('radio-document-i766').check();
    await tool.getByTestId('button-continue').click();
    await tool.getByTestId('input-code').fill('a5');
    await tool.getByTestId('button-code-lookup').click();
    await tool.getByTestId('text-detail-title').filter({ hasText: 'Asylee, no green card yet' }).waitFor();
    assert.match(await tool.getByTestId('text-lead').innerText(), /^14 of 18\s+federal programs they can get now$/);
    await tool.goBack();
    await tool.getByTestId('input-code').waitFor();
    assert.ok(await fits(), 'the immigration lookup overflows at 390px');

    await tool.goto(`${base}/tools/medical-exemption-form-checker`);
    await tool.getByTestId('button-start').click();
    await tool.waitForURL(/\?step=program$/);
    await tool.getByTestId('answer-program-snap').check();
    await tool.getByTestId('button-continue').click();
    // The optional form reader comes next (Dec 19, 2026, as on grahamoneill.com); skipping it opens the first question.
    await tool.waitForURL(/\?step=read-form$/);
    await tool.getByTestId('button-skip-read').click();
    await tool.waitForURL(/\?step=signers$/);
    await tool.getByTestId('answer-signers-physician').check();
    await tool.getByTestId('link-back').click();
    await tool.waitForURL(/\?step=read-form$/);
    await tool.getByTestId('link-back').click();
    await tool.waitForURL(/\?step=program$/);
    await tool.getByTestId('link-back').click();
    await tool.getByTestId('button-start').waitFor();
    const offline = await tool.request.get(`${base}/downloads/medical-exemption-form-checker.html`);
    assert.equal(offline.status(), 200, 'the offline copy is built');
    assert.match(await offline.text(), /<title>Medical Exemption Form Checker \| Applied Policy Systems<\/title>/, 'the offline copy names the company');
    assert.ok(await fits(), 'the form checker overflows at 390px');

    // The browse list starts as five closed areas, so the page is short; a link to a program opens its area and
    // lands on it, an address with a fragment does the same, and printing opens every area.
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary`);
    const areas = tool.locator('details.glossary-area');
    await areas.first().waitFor({ state: 'attached' });
    assert.equal(await areas.count(), 5, 'five areas');
    assert.equal(await tool.locator('details.glossary-area[open]').count(), 0, 'every area starts closed');
    assert.ok(await tool.evaluate(() => document.documentElement.scrollHeight) < 5000, 'the browse page starts short');
    await tool.getByRole('link', { name: /^Home Energy Help/ }).click();
    assert.equal(await tool.locator('details.glossary-area[open]').count(), 1, 'the link opens only its area');
    assert.ok(await tool.evaluate(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      return document.activeElement === target && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().top < window.innerHeight;
    }), 'the link lands on its program');
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary#area-tax`);
    await tool.waitForFunction(() => document.getElementById('area-tax').closest('details').open);
    await tool.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await tool.locator('details.glossary-area[open]').count(), 5, 'printing opens every area');

    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary`);
    await tool.getByTestId('input-lookup-search').fill('food stamps');
    await tool.getByTestId('term-snap-program').waitFor();
    await tool.getByTestId('tab-lookup').focus();
    await tool.keyboard.press('ArrowRight');
    await tool.waitForURL(/\?view=check$/);
    await tool.getByTestId('button-sample-notice').click();
    await tool.getByTestId('list-check-findings').waitFor();
    await tool.goBack();
    await tool.getByTestId('input-lookup-search').waitFor();
    const glossaryCopy = await tool.request.get(`${base}/downloads/plain-language-public-benefits-glossary.html`);
    assert.equal(glossaryCopy.status(), 200, 'the glossary copy is served');
    assert.ok(await fits(), 'the glossary overflows at 390px');

    // WCAG 1.4.10: at 320 CSS px (a 1280 px window at 400% zoom) the tool pages must not scroll sideways. The sticky
    // tool bar's name once kept its full width and pushed two pages out by 17 and 9 px.
    await tool.setViewportSize({ width: 320, height: 700 });
    for (const route of ['/tools/tax-credits-and-benefits-screening', '/tools/benefits-by-immigration-status', '/tools/medical-exemption-form-checker', '/tools/plain-language-public-benefits-glossary']) {
      await tool.goto(`${base}${route}`);
      await tool.getByRole('heading', { level: 1 }).waitFor();
      assert.ok(await fits(), `${route} overflows at 320px`);
    }

    // Dec 19, 2026, as on grahamoneill.com: at 320 px the tool bar wraps in place of scrolling sideways, the table's
    // hidden column headings give way to one link per program, and B2 on an I-94 reads as a visa holder.
    await tool.goto(`${base}/tools/benefits-by-immigration-status`);
    await tool.getByRole('heading', { level: 1, name: 'Benefits by Immigration Status' }).waitFor();
    const bar = await tool.locator('.tool-bar ul').evaluate((list) => ({ scroll: list.scrollWidth, client: list.clientWidth }));
    assert.ok(bar.scroll <= bar.client, `the tool bar scrolls sideways: ${bar.scroll} px in ${bar.client} px`);
    const byline = await tool.locator('.status-byline').textContent();
    assert.match(byline, /Each federal answer was checked against its law, rule or\s+court order on December 19, 2026\./u);
    assert.match(byline, /State and city rules were read on December 19, 2026\. Pennsylvania's list of its newest operations memos could not be read/u);
    await tool.goto(`${base}/tools/benefits-by-immigration-status?step=table`);
    await tool.getByRole('heading', { level: 1, name: 'Every status and program' }).waitFor();
    const programLinks = tool.locator('[data-testid^="link-program-"]');
    assert.ok(await programLinks.count() >= 18, 'one link for each program');
    const programBox = await programLinks.first().boundingBox();
    assert.ok(programBox && programBox.width >= 24 && programBox.height >= 24, 'a program link is on screen and at least 24 px');
    await programLinks.first().click();
    await tool.getByTestId('text-detail-title').waitFor();
    await tool.goto(`${base}/tools/benefits-by-immigration-status`);
    await tool.getByTestId('button-start').click();
    await tool.getByTestId('radio-document-i94').check();
    await tool.getByTestId('button-continue').click();
    await tool.getByTestId('input-code').fill('B2');
    await tool.getByTestId('button-code-lookup').click();
    await tool.getByTestId('text-detail-title').filter({ hasText: /Visa holder/u }).waitFor();

    // The Medicare answer for a Cuban or Haitian entrant turns to Yes on January 1, 2027 with no edit to the page.
    const dated = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    try {
      const openMedicare = async (day) => {
        await dated.clock.setFixedTime(new Date(`${day}T12:00:00Z`));
        await dated.goto(`${base}/tools/benefits-by-immigration-status?step=table`);
        await dated.getByRole('heading', { level: 1, name: 'Every status and program' }).waitFor();
        const row = dated.locator('tbody tr').filter({ hasText: 'Cuban or Haitian entrant' }).first();
        return (await row.locator('td[data-label="Medicare"]').getAttribute('title')) ?? '';
      };
      assert.match(await openMedicare('2026-12-31'), /Medicare: Some people or some places/u);
      assert.match(await openMedicare('2027-01-01'), /Medicare: Yes/u);
    } finally {
      await dated.close();
    }

    // Dec 11, 2026: Graham asked for navigation on long pages, Tools here included. The list of tools sits above
    // the rows on a phone and beside them, in view, on a wide screen, and Back to top returns to the heading.
    for (const [width, height] of [[390, 844], [1280, 900]]) {
      await tool.setViewportSize({ width, height });
      await tool.goto(`${base}/tools`);
      const index = tool.getByTestId('nav-tools-index');
      await index.getByRole('link').first().waitFor();
      const hrefs = await index.getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      const ids = await tool.locator('.tools-list > li > h2').evaluateAll((headings) => headings.map((heading) => `#${heading.id}`));
      assert.deepEqual(hrefs, ids, 'the list names every tool, in page order');
      const indexBox = await index.boundingBox();
      const firstRow = await tool.locator('.tools-list > li > h2').first().boundingBox();
      if (width < 1024) assert.ok(indexBox.y + indexBox.height <= firstRow.y, 'on a phone the list sits above the rows');
      else assert.ok(indexBox.x > firstRow.x + firstRow.width, 'on desktop the list sits beside the rows');
      const back = tool.getByTestId('link-back-to-top');
      assert.equal(await back.isVisible(), false, 'Back to top is hidden at the top');
      await tool.getByTestId('link-index-tool-plain-language-glossary').click();
      await back.waitFor({ state: 'visible' });
      if (width >= 1024) {
        const stuck = await index.boundingBox();
        assert.ok(stuck.y >= 0 && stuck.y < 200, 'on desktop the list stays in view');
      }
      await back.click();
      await tool.waitForFunction(() => window.scrollY === 0);
      assert.equal(await tool.locator('main').evaluate((element) => element === document.activeElement), true);
      assert.ok(await fits(), `Tools overflows at ${width}px`);
    }

    // The site keeps no redirects from older addresses (owner, Dec 6, 2026), so an old tool address shows the not-found page.
    await tool.goto(`${base}/tools/screen-a-family-for-tax-credits-and-snap`);
    await tool.getByRole('heading', { level: 1, name: /not found/i }).waitFor();
    assert.deepEqual(toolErrors, [], 'No runtime errors in the tools');
  } finally {
    await tool.close();
  }
});
