import assert from 'node:assert/strict';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { build, preview } from 'vite';
import { chromiumExecutablePath } from './chromium-path.mjs';

const require = createRequire(import.meta.url);

// Exercise the real app as visitors get it: the production build, served by Vite's preview server.
// The dev server compiles the USWDS styles and dependencies on the first page load, which can take
// longer than Playwright's 30 second navigation timeout on a slow build machine.
const llcRoot = fileURLToPath(new URL('../', import.meta.url));

test('APS public pages render with unique metadata on phone, tablet and desktop', { timeout: 240_000 }, async (t) => {
  const axeSource = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
  const outDir = await mkdtemp(join(tmpdir(), 'aps-browser-pages-'));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  const config = { root: llcRoot, base: '/', build: { outDir }, logLevel: 'error' };
  await build(config);
  // The main stylesheet carries only the USWDS pieces the site uses (see styles/uswds-theme.scss). It stayed near
  // 280 KB raw after dropping the unused components and the responsive utility variants; the full package was 668 KB.
  // Every USWDS class a component names must still have a rule, or a page would silently lose its styles.
  const assets = join(outDir, 'assets');
  const assetFiles = await readdir(assets);
  const stylesheets = assetFiles.filter((file) => file.endsWith('.css'));
  assert.deepEqual(assetFiles.filter((file) => /roboto-mono/i.test(file)), [], 'no unused Roboto Mono font files are emitted');
  const css = (await Promise.all(stylesheets.map((file) => readFile(join(assets, file), 'utf8')))).join('\n');
  // Table styles (uswds-table.scss) and tool shell CSS (tool-shell.ts) split out lazily, keeping index CSS under 200 KB.
  const mainCss = await readFile(join(assets, stylesheets.find((file) => file.startsWith('index-'))), 'utf8');
  assert.ok(mainCss.length < 200_000, `the main stylesheet is ${mainCss.length} bytes; the budget is 200000`);
  const selectors = new Set([...css.matchAll(/\.((?:[\w-]|\\.)+)/g)].map((match) => match[1].replaceAll('\\', '')));
  const sourceFiles = (await readdir(join(llcRoot, 'src'), { recursive: true })).filter((file) => /\.tsx?$/.test(file));
  const usedClasses = new Set();
  const uswdsUtilityPattern = /^(?:bg-base-|border-(?:base-|top-1px$)|display-|flex-align-|font-(?:body|heading)-|margin-(?:0$|top-|bottom-|y-)|measure-|padding-(?:top-|y-)|text-(?:base-|bold$|primary$))/;
  for (const file of sourceFiles) {
    const text = await readFile(join(llcRoot, 'src', file), 'utf8');
    for (const match of text.matchAll(/(?<![\w-])((?:mobile-lg|tablet-lg|tablet|desktop):[a-z0-9-]+|usa-[a-z0-9_-]+)/g)) usedClasses.add(match[1]);
    for (const attr of text.matchAll(/className\s*=\s*(?:"([^"]+)"|'([^']+)'|\{`([^`]+)`\})/g)) {
      const value = (attr[1] ?? attr[2] ?? attr[3] ?? '').replaceAll(/\$\{[^}]*\}/g, ' ');
      for (const token of value.split(/\s+/)) {
        if (uswdsUtilityPattern.test(token)) usedClasses.add(token);
      }
    }
    for (const lit of text.matchAll(/'([a-z0-9-]+)'/g)) {
      if (uswdsUtilityPattern.test(lit[1])) usedClasses.add(lit[1]);
    }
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
  for (const width of [390, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    // Vite's preview server has no API behind it, so settings requests get local answers instead of 404 HTML.
    await page.route('**/api/contact', (route) => route.fulfill({ json: { mode: 'development' } }));
    await page.route('**/api/tool-links', (route) => route.fulfill({ json: { links: {} } }));
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const descriptions = new Set();
    try {
      for (const route of ['/guides/snap-fy2027-admin-match-and-error-rate-triage', '/', '/services', '/about', '/tools', '/tools/tax-credits-and-benefits-screening', '/tools/benefit-cliff-explorer', '/tools/cross-enrollment-pathway-planner', '/tools/benefits-by-immigration-status', '/tools/medical-exemption-form-checker', '/tools/denial-cure-and-fair-hearing-calculator', '/tools/plain-language-public-benefits-glossary', '/tools/source-changes', '/tools/rules-api-guide', '/guides', '/guides/guardrails-that-protect-access', '/guides/access-metrics-for-ai-tools', '/guides/questions-to-ask-an-ai-vendor', '/guides/checks-to-write-into-a-vendor-contract', '/guides/recipient-security-vendor-continuity-and-fair-ai', '/guides/sample-test-cases-for-missing-wages', '/guides/verify-what-the-rules-require', '/guides/state-access-options', '/guides/prwora-final-rule-operational-readiness', '/guides/medicaid-community-engagement-operational-readiness', '/contact', '/privacy', '/accessibility', '/terms', '/not-a-page']) {
        await page.goto(`${base}${route}`);
        await page.waitForFunction(() => (
          document.getElementById('root')?.dataset.appMounted === 'true'
          && Boolean(document.querySelector('#root main h1'))
          && !document.querySelector('#root [data-page-loading]')
        ));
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
        if (width === 390 || width === 1280) {
          await page.evaluate(async () => {
            await document.fonts.ready;
            const animations = document.getAnimations().filter(
              (animation) => animation.effect?.getComputedTiming().iterations !== Infinity,
            );
            await Promise.all(animations.map((animation) => animation.finished.catch(() => undefined)));
          });
          const hasAxe = await page.evaluate(() => Boolean(window.axe));
          if (!hasAxe) await page.addScriptTag({ content: axeSource });
          const results = await page.evaluate(() =>
            window.axe.run({
              runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
            }),
          );
          const summary = results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            nodes: v.nodes.slice(0, 5).map((n) => ({ target: n.target, html: n.html.slice(0, 200) })),
          }));
          assert.equal(
            results.violations.length,
            0,
            `${route} (${width}px) WCAG 2.2 AA violations:\n${JSON.stringify(summary, null, 2)}`,
          );
        }
      }
      assert.deepEqual(errors, [], `No runtime errors at ${width}px`);
    } finally {
      await page.close();
    }
  }
  // Walk the browser-based tools on a phone inside this site's router, including the Back button that
  // the tools drive with their own history entries.
  const tool = await browser.newPage({ viewport: { width: 390, height: 900 }, acceptDownloads: true });
  await tool.route('**/api/tool-links', (route) => route.fulfill({ json: { links: {} } }));
  const toolErrors = [];
  tool.on('pageerror', (error) => toolErrors.push(error.message));
  const fits = () => tool.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  try {
    // Dec 11, 2026: Graham asked for navigation on long pages. Each guide lists its sections above the text on a
    // phone and beside it, in view, on a wide screen; Back to top returns to the heading from the guides and pages.
    for (const [width, height] of [[390, 844], [1280, 900]]) {
      await tool.setViewportSize({ width, height });
      for (const slug of ['guardrails-that-protect-access', 'checks-to-write-into-a-vendor-contract', 'recipient-security-vendor-continuity-and-fair-ai', 'sample-test-cases-for-missing-wages', 'verify-what-the-rules-require', 'medicaid-community-engagement-operational-readiness', 'snap-fy2027-admin-match-and-error-rate-triage', 'state-access-options']) {
        await tool.goto(`${base}/guides/${slug}`);
        const index = tool.getByTestId('nav-guide-index');
        if (width < 1024) {
          const toggle = tool.getByTestId('nav-guide-index-toggle');
          await toggle.waitFor();
          assert.equal(await toggle.getAttribute('aria-expanded'), 'false', `${slug}: the phone index starts closed`);
          assert.equal(await index.isVisible(), false, `${slug}: closed links are hidden from keyboard navigation`);
          await toggle.click();
          assert.equal(await toggle.getAttribute('aria-expanded'), 'true', `${slug}: opening the index updates its state`);
        } else {
          assert.equal(await tool.getByTestId('nav-guide-index-toggle').isVisible(), false, `${slug}: desktop keeps the index visible`);
        }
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
      await tool.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
      assert.ok(await tool.evaluate(() => window.scrollY > window.innerHeight), 'the guide is longer than two screens');
      await back.waitFor({ state: 'visible' });
      await back.click();
      await tool.waitForFunction(() => window.scrollY === 0);
      assert.equal(await tool.locator('main').evaluate((element) => element === document.activeElement), true);
      // The contract checklist and the test sheet each print alone, on one page, on Letter and A4 paper. The 17
      // security requirements print on two, and stay off the screen, where the page shows them with their sources.
      for (const [slug, sheet, pages] of [['checks-to-write-into-a-vendor-contract', 'checklist', 1], ['sample-test-cases-for-missing-wages', 'test-sheet', 1], ['recipient-security-vendor-continuity-and-fair-ai', 'security-checklist', 2]]) {
        await tool.goto(`${base}/guides/${slug}`);
        const printButton = tool.getByTestId(`button-print-${sheet}`);
        await printButton.waitFor();
        assert.equal(await tool.getByTestId(`section-printable-${sheet}`).isVisible(), pages === 1, `${sheet} on screen`);
        await tool.evaluate(() => { window.print = () => {}; });
        for (const format of ['Letter', 'A4']) {
          // Chromium ends each printout with an afterprint event, which brings the rest of the page back.
          await printButton.click();
          const printed = (await tool.pdf({ format, margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' } })).toString('latin1');
          assert.equal(printed.match(/\/Type\s*\/Page\b/g)?.length, pages, `the ${sheet} prints on ${pages} ${format} page(s)`);
          await printButton.waitFor();
        }
      }
      // A shared link to a section opens at that section, though the guide draws it after the page loads.
      await tool.goto(`${base}/guides/guardrails-that-protect-access#seven-guardrails`);
      await tool.waitForFunction(() => Math.abs(document.getElementById('seven-guardrails')?.getBoundingClientRect().top ?? 999) <= 2);
    }
    await tool.setViewportSize({ width: 390, height: 900 });

    // The intake as grahamoneill.com runs it (Dec 19, 2026): the filled-in sample without consents shows the return
    // only; with both consents signed, the SNAP check runs too. The figures match grahamoneill.com's own test.
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening`);
    await tool.getByRole('heading', { level: 1, name: 'Tax Help and Benefits in One Visit' }).waitFor();
    await tool.getByTestId('refund-rule-status').waitFor();
    await tool.getByTestId('filing-season-facts').waitFor();
    const row = (testId) => tool.getByTestId(testId).innerText();
    await tool.getByTestId('button-sample-unsigned').click();
    await tool.getByTestId('text-screen-refund').filter({ hasText: '$10,271' }).waitFor();
    assert.equal(await tool.getByTestId('text-snap-estimate').count(), 0, 'no SNAP figure without a consent to use');
    // The State credit is part of the return, so it shows with no consent: Pennsylvania's rule works it to the cent
    // ($731.60), and the page shows it whole.
    await tool.getByTestId('row-state-eitc').filter({ hasText: '$732' }).waitFor();
    assert.match(await row('row-state-eitc'), /^Pennsylvania earned income credit\s*\$732$/);
    // With no consent, the year counts the return alone: $10,271 federal plus $732 from Pennsylvania.
    await tool.getByTestId('year-total').waitFor();
    assert.equal(await row('text-year-total'), '$11,003');
    assert.equal(await tool.getByTestId('year-row-snap').count(), 0, 'no SNAP is counted without a consent to use');
    assert.equal(await row('text-family-plan-empty'), 'No benefits check found a program to follow up. The return goes ahead at this site.');
    assert.equal(await tool.getByTestId('checked-snap').count(), 0, 'the SNAP double-check shows only when SNAP ran');
    await tool.getByRole('button', { name: 'Start again' }).click();
    // The start screen's line about the sample matches what its results show: $10,271, $539 and 5 more programs.
    assert.match(await row('text-sample-outcome'), /about \$10,271 back[\s\S]*about \$539 a month in SNAP, and 5 more programs/);
    await tool.getByTestId('button-sample-signed').click();
    await tool.getByTestId('text-snap-estimate').filter({ hasText: '$539' }).waitFor();
    await tool.getByTestId('text-refund-date').filter({ hasText: 'before February 15, 2027' }).waitFor();
    // The year after the visit: the $10,271 refund, Pennsylvania's $732 and $539 of SNAP for 12 months ($6,468).
    await tool.getByTestId('year-total').waitFor();
    assert.match(await row('year-row-state'), /^Pennsylvania earned income credit\s*\$732$/);
    assert.equal(await row('text-year-total'), '$17,471');
    assert.match(await row('year-row-snap'), /SNAP, \$539 a month for 12 months\s*\$6,468/);
    // The family's plan names each program to follow up, what to bring and where no application is needed. Dec 26, 2026,
    // as on grahamoneill.com: the plan speaks to the family it is handed to.
    assert.match(await row('family-plan'), /What to do next for each program the family may get or that the checks can't tell yet\. Each agency decides\./);
    assert.equal(await row('text-coverage-count'), 'All 3 people may qualify for Medicaid or CHIP.');
    assert.match(await row('plan-snap'), /^SNAP food benefits\. Apply at the SNAP office where you live\.[\s\S]*Bring: Photo ID[\s\S]*7 CFR 273\.2\(f\)\(1\)/);
    assert.match(await row('plan-schoolMeals'), /Once you get SNAP, your child gets free school meals\. You do not need to apply\. Nothing to bring for that\.$/);
    assert.match(await row('plan-liheap'), /Ask what to bring\. Each office sets its own list\.$/);
    assert.equal(await tool.getByTestId('plan-tanf').count(), 0, 'a program not likely is not in the plan');
    await tool.getByTestId('button-print-plan').waitFor();
    // How the results were checked: both second checks agree, the consent rule, and nothing sent.
    assert.match(await row('checked-tax'), /both give the same amount/);
    assert.match(await row('checked-snap'), /our SNAP quality control platform, and both give the same amount/);
    assert.match(await row('checked-consent'), /26 CFR 301\.7216-3/);
    // The pay chart stands in its own section, open, so a raise can be weighed without opening a tip.
    await tool.getByTestId('pay-goes-up').getByRole('img', { name: /Tax credits and a year of SNAP from \$0 to \$100,000 of pay/ }).waitFor();
    assert.ok(await fits(), 'the screening overflows at 390px');
    // T.D. 10064: from tax year 2026 the IRS pays the refunded part of these credits only when the taxpayer, or one
    // spouse on a joint return, is a U.S. citizen, national or qualified alien on the filing day (Schedule 3-A).
    const answerStatus = async (id) => {
      await tool.goto(`${base}/tools/tax-credits-and-benefits-screening?step=filing&change=1`);
      await tool.getByTestId(`button-status-${id}`).check();
      await tool.getByRole('button', { name: 'Continue' }).click();
      await tool.getByRole('heading', { level: 1, name: 'Quality review' }).waitFor();
      // The Change link keeps the capitals of "U.S." in its screen reader name.
      await tool.getByRole('link', { name: 'Change U.S. citizen, national or qualified alien at filing' }).waitFor();
      await tool.getByRole('button', { name: 'See the results' }).click();
    };
    assert.equal(await tool.getByTestId('text-refunded-part').count(), 0, 'a yes leaves nothing out');
    await answerStatus('no');
    await tool.getByTestId('text-screen-refund').filter({ hasText: /^\$0$/ }).waitFor();
    assert.match(await row('row-child-credit'), /Child Tax Credit over the income tax owed\s*\$2,955/);
    assert.match(await row('text-refunded-part'), /does not pay \$10,271 of these credits[\s\S]*T\.D\. 10064/);
    await tool.getByTestId('text-year-total').filter({ hasText: '$732' }).waitFor();
    assert.equal(await row('plan-refund'), 'The return: the tax site files it. No federal refund is expected.');
    assert.doesNotMatch(await row('family-plan'), /citizen|alien|status/i, 'the plan never says how the question was answered');
    await answerStatus('not_sure');
    await tool.getByTestId('text-screen-refund').filter({ hasText: '$0 to $10,271' }).waitFor();
    assert.match(await row('text-year-open-credits'), /Not counted: \$10,271 of federal credits/);
    await answerStatus('yes');
    await tool.getByTestId('text-screen-refund').filter({ hasText: /^\$10,271$/ }).waitFor();
    await tool.getByTestId('text-snap-estimate').filter({ hasText: '$539' }).waitFor();
    // Each utility answer on the expenses screen is at least 24 px tall (WCAG 2.5.8).
    await tool.getByRole('button', { name: 'Change answers' }).first().click();
    await tool.locator('a[href*="step=expenses&change=1"]').first().click();
    await tool.getByRole('heading', { level: 1, name: 'Expenses, cash and bank accounts' }).waitFor();
    await tool.locator('input[name="utility-kind"]').first().waitFor({ state: 'attached' });
    const heights = await tool.locator('input[name="utility-kind"]').evaluateAll(
      (inputs) => inputs.map((input) => Math.min(input.getBoundingClientRect().height, input.labels[0].getBoundingClientRect().height)),
    );
    assert.ok(heights.length >= 9, `found ${heights.length} utility answers`);
    heights.forEach((height) => { assert.ok(height >= 24, `an answer is ${height} px tall`); });

    // The EITC asks only the minimum yes/no/not-sure residence facts and keeps them in this tab.
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening?step=household&change=1`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    const previousResults = await tool.evaluate(() => JSON.parse(window.sessionStorage.getItem('tax-credits-and-benefits-screening') ?? 'null')?.results);
    assert.ok(previousResults, 'the filled sample has cached results before changing an answer');
    const eitcResidence = tool.getByRole('region', { name: 'Earned Income Tax Credit eligibility questions' });
    await eitcResidence.getByTestId('radio-eitc-rule4-yes').waitFor();
    assert.equal(await eitcResidence.getByTestId('radio-eitc-rule4-yes').isChecked(), true);
    assert.equal(await eitcResidence.getByTestId('radio-eitc-rule14-yes').isChecked(), true);
    assert.equal(await eitcResidence.getByTestId('radio-eitc-rule5-yes').isChecked(), true);
    assert.equal(await eitcResidence.getByTestId('radio-eitc-rule6-yes').isChecked(), true);
    const childResidence = tool.getByTestId('radio-eitc-child-residence-0-yes');
    await childResidence.waitFor();
    assert.equal(await childResidence.isChecked(), true);
    await tool.setViewportSize({ width: 320, height: 700 });
    assert.ok(await fits(), 'the EITC residence questions overflow at 320px');
    await tool.setViewportSize({ width: 390, height: 900 });
    await tool.getByTestId('radio-eitc-child-residence-0-not_sure').check();
    await tool.waitForFunction(() => {
      const saved = JSON.parse(window.sessionStorage.getItem('tax-credits-and-benefits-screening') ?? 'null');
      return saved?.answers?.household?.people?.[0]?.eitcRule8Met === 'not_sure';
    });
    // One unconfirmed child leaves the other child counted; an unconfirmed taxpayer test stops the whole estimate.
    await tool.getByTestId('radio-eitc-rule4-not_sure').check();
    await tool.waitForFunction(() => JSON.parse(window.sessionStorage.getItem('tax-credits-and-benefits-screening') ?? 'null')?.answers?.household?.eitcRule4Met === 'not_sure');
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening?step=review`);
    await tool.getByRole('heading', { level: 1, name: 'Quality review' }).waitFor();
    await tool.getByRole('button', { name: 'See the results' }).click();
    await tool.getByTestId('row-eitc').getByText('Not estimated').waitFor();
    assert.equal(await tool.getByTestId('year-row-state').count(), 0, 'a State EITC amount based on an unknown federal amount is withheld');
    await tool.getByTestId('text-year-eitc-not-determined').waitFor();
    assert.match(await tool.getByTestId('year-row-refund').innerText(), /Federal refund without EITC/);
    await tool.getByTestId('pay-goes-up').getByText(/leaves the Earned Income Tax Credit out/).waitFor();
    await tool.evaluate((oldResults) => {
      const key = 'tax-credits-and-benefits-screening';
      const saved = JSON.parse(window.sessionStorage.getItem(key));
      delete saved.answers.household.eitcRule4Met;
      delete saved.answers.household.eitcRule5Met;
      delete saved.answers.household.eitcRule6Met;
      delete saved.answers.household.eitcRule14Met;
      for (const person of saved.answers.household.people) delete person.eitcRule8Met;
      saved.results = oldResults;
      window.sessionStorage.setItem(key, JSON.stringify(saved));
    }, previousResults);
    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening?step=results`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    assert.equal(await tool.getByTestId('text-screen-refund').count(), 0, 'a result saved before EITC residence questions is not shown');

    // The answers follow the visitor's day: on January 1, 2027 an asylee loses the Marketplace credit, so the answer
    // below holds for 2026, as on grahamoneill.com.
    await tool.clock.setFixedTime(new Date('2026-12-26T17:00:00Z'));
    await tool.goto(`${base}/tools/benefits-by-immigration-status`);
    await tool.getByTestId('refund-rule-status').waitFor();
    await tool.getByTestId('two-status-checks').waitFor();
    await tool.getByTestId('button-start').click();
    await tool.waitForURL(/\?step=document$/);
    assert.equal(await tool.getByTestId('refund-rule-status').count(), 0);
    assert.equal(await tool.getByTestId('two-status-checks').count(), 0);
    await tool.getByTestId('radio-document-i766').check();
    await tool.getByTestId('button-continue').click();
    await tool.getByTestId('input-code').fill('a5');
    await tool.getByTestId('button-code-lookup').click();
    await tool.getByTestId('text-detail-title').filter({ hasText: 'Asylee, no green card yet' }).waitFor();
    // The answer leads with food, health and cash help in words, never with a count, as on grahamoneill.com.
    assert.match(await tool.getByTestId('text-lead').innerText(), /^Food, health and cash help under federal rules/);
    assert.match(await tool.getByTestId('lead-snap').innerText(), /No\.\s+In force since July 4, 2025: H\.R\. 1 closed SNAP to this status\.$/);
    assert.doesNotMatch(await tool.getByTestId('panel-detail').innerText(), /\d+ of 1[89]/, 'no score');
    assert.deepEqual(await tool.locator('.status-group h2').allInnerTexts(), ['Can get now', 'Depends on the person or the place', 'Cannot get', 'Other help, whatever their status']);
    await tool.goBack();
    await tool.getByTestId('input-code').waitFor();
    assert.ok(await fits(), 'the immigration lookup overflows at 390px');

    // A green card's Resident Since date turns the five-year wait into a day.
    await tool.goto(`${base}/tools/benefits-by-immigration-status?step=document`);
    await tool.getByTestId('radio-document-i551').check();
    await tool.getByTestId('button-continue').click();
    await tool.getByTestId('input-code').fill('IR1');
    await tool.getByTestId('input-start-month').fill('3');
    await tool.getByTestId('input-start-day').fill('3');
    await tool.getByTestId('input-start-year').fill('25');
    await tool.getByTestId('button-code-lookup').click();
    await tool.getByTestId('text-wait-ends').filter({ hasText: 'The five-year wait ends March 3, 2030 at the latest.' }).waitFor();
    assert.match(await tool.getByTestId('lead-snap').innerText(), /From March 3, 2030 at the latest\./);
    await tool.getByTestId('button-change-start-day').click();
    await tool.getByTestId('input-start-year').fill('2019');
    await tool.getByTestId('button-show-wait').click();
    await tool.getByTestId('text-wait-ends').filter({ hasText: 'The five-year wait ended March 3, 2024.' }).waitFor();
    assert.equal(await tool.getByTestId('group-now').getByTestId('row-program-snap').count(), 1, 'SNAP moves to the programs they can get now');
    await tool.getByTestId('select-place').selectOption('co');
    await tool.getByTestId('text-place-only-read').filter({ hasText: "Colorado" }).waitFor();
    await tool.getByTestId('select-place').selectOption('');
    assert.ok(await fits(), 'the immigration answer overflows at 390px');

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
    const areas = tool.locator('section.glossary-area');
    const openTriggers = tool.locator('.glossary-area-trigger[aria-expanded="true"]');
    await areas.first().waitFor({ state: 'attached' });
    assert.equal(await areas.count(), 5, 'five areas');
    assert.equal(await openTriggers.count(), 0, 'every area starts closed');
    assert.ok(await tool.evaluate(() => document.documentElement.scrollHeight) < 5000, 'the browse page starts short');
    await tool.getByRole('link', { name: /^Home Energy Help/ }).click();
    assert.equal(await openTriggers.count(), 1, 'the link opens only its area');
    assert.ok(await tool.evaluate(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      return document.activeElement === target && target.getBoundingClientRect().top >= 0 && target.getBoundingClientRect().top < window.innerHeight;
    }), 'the link lands on its program');
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary#area-tax`);
    await tool.waitForFunction(() => document.querySelector('#area-tax > button')?.getAttribute('aria-expanded') === 'true');
    await tool.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await openTriggers.count(), 5, 'printing opens every area');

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
    // Dec 25, 2026, as on grahamoneill.com: a text that looks like a scam says so and tells someone who got it what to
    // do, and the fourth tab, IRS letter help, builds a checklist.
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary?view=text`);
    await tool.getByTestId('button-sample-risky').click();
    await tool.getByTestId('text-message-verdict').filter({ hasText: /^This looks like a scam text\. It misses 8 checks of 9\./u }).waitFor();
    assert.match(await tool.getByTestId('text-message-scam-advice').innerText(), /If you got this text[\s\S]*Do not reply[\s\S]*7726/u);
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary?view=cure`);
    await tool.getByTestId('panel-cure-builder').waitFor();
    await tool.getByTestId('cure-packet-sheet').waitFor();
    assert.ok((await tool.getByTestId('cure-reminder-text').innerText()).length > 20, 'the cure packet has a reminder');
    assert.ok(await fits(), 'the cure packet overflows at 390px');
    const glossaryCopy = await tool.request.get(`${base}/downloads/plain-language-public-benefits-glossary.html`);
    assert.equal(glossaryCopy.status(), 200, 'the glossary copy is served');
    assert.ok(await fits(), 'the glossary overflows at 390px');

    // WCAG 1.4.10: at 320 CSS px (a 1280 px window at 400% zoom) the tool pages must not scroll sideways. The sticky
    // tool bar's name once kept its full width and pushed two pages out by 17 and 9 px.
    await tool.setViewportSize({ width: 320, height: 700 });
    for (const route of ['/tools/tax-credits-and-benefits-screening', '/tools/benefit-cliff-explorer', '/tools/cross-enrollment-pathway-planner', '/tools/benefits-by-immigration-status', '/tools/medical-exemption-form-checker', '/tools/denial-cure-and-fair-hearing-calculator', '/tools/plain-language-public-benefits-glossary']) {
      await tool.goto(`${base}${route}`);
      await tool.getByRole('heading', { level: 1 }).waitFor();
      assert.ok(await fits(), `${route} overflows at 320px`);
    }

    // Dec 25, 2026: on a wide screen the glossary's five tool bar links wrap beside its name, and none sits cut off
    // behind a hidden scroll.
    await tool.setViewportSize({ width: 1440, height: 900 });
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    const wideBar = await tool.locator('.tool-bar ul').evaluate((list) => ({ scroll: list.scrollWidth, client: list.clientWidth }));
    assert.ok(wideBar.scroll <= wideBar.client, `the glossary tool bar hides links: ${wideBar.scroll} px in ${wideBar.client} px`);
    await tool.setViewportSize({ width: 320, height: 700 });

    // Dec 19, 2026, as on grahamoneill.com: at 320 px the tool bar wraps in place of scrolling sideways, the table's
    // hidden column headings give way to one link per program, and B2 on an I-94 reads as a visa holder.
    await tool.goto(`${base}/tools/benefits-by-immigration-status`);
    await tool.getByRole('heading', { level: 1, name: 'Benefits by Immigration Status' }).waitFor();
    const bar = await tool.locator('.tool-bar ul').evaluate((list) => ({ scroll: list.scrollWidth, client: list.clientWidth }));
    assert.ok(bar.scroll <= bar.client, `the tool bar scrolls sideways: ${bar.scroll} px in ${bar.client} px`);
    const byline = await tool.locator('.status-byline').first().textContent();
    assert.match(byline, /Each federal answer comes from its law, rule or\s+court order, as of December 26, 2026\./u);
    assert.match(byline, /State and city rules are as of December 26, 2026\. Pennsylvania's list of its newest operations memos could not be read/u);
    await tool.goto(`${base}/tools/benefits-by-immigration-status?step=table`);
    await tool.getByRole('heading', { level: 1, name: 'Every status and program' }).waitFor();
    await tool.getByTestId('refund-rule-status').waitFor();
    const programLinks = tool.locator('[data-testid^="link-program-"]');
    assert.ok(await programLinks.count() >= 19, 'one link for each program');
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
      assert.match(await openMedicare('2026-12-31'), /Medicare: With enough Social Security work credits until January 1, 2027/u);
      assert.match(await openMedicare('2027-01-01'), /Medicare: Yes/u);
    } finally {
      await dated.close();
    }

    // Dec 11, 2026: Graham asked for navigation on long pages, Tools here included. The list of tools sits above
    // the rows on a phone and beside them, in view, on a wide screen, and Back to top returns to the heading.
    for (const [width, height] of [[390, 844], [768, 900], [1280, 900]]) {
      await tool.setViewportSize({ width, height });
      await tool.goto(`${base}/tools`);
      const index = tool.getByTestId('nav-tools-index');
      if (width < 1024) {
        const toggle = tool.getByTestId('nav-tools-index-toggle');
        await toggle.waitFor();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false', 'the mobile tool index starts closed');
        assert.equal(await index.isVisible(), false, 'closed tool links are not visible or tabbable');
        await toggle.click();
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true', 'opening the tool index updates its state');
      } else {
        assert.equal(await tool.getByTestId('nav-tools-index-toggle').isVisible(), false, 'desktop keeps the tool index visible');
      }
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

    // The Benefits Program Case System has no public address yet, so its row says so and offers its four recordings.
    const caseRow = tool.locator('#tool-program-cases').locator('xpath=ancestor::li');
    assert.equal(await caseRow.getByTestId('link-tool-program-cases-run').innerText(), 'Not available right now');
    assert.equal(await caseRow.getByRole('heading', { level: 2 }).getByRole('link').count(), 0, 'the name links nowhere');
    await caseRow.locator('.tools-details > summary').click();
    const caseVideos = caseRow.getByRole('region', { name: 'Benefits Program Case System video walkthroughs' });
    assert.equal(await caseVideos.locator('video').count(), 4);
    assert.equal(await caseVideos.getByTestId('video-pc-01-open-a-case').locator('source').getAttribute('src'), '/videos/program-cases/01-open-a-case.mp4');

    await tool.goto(`${base}/tools/source-changes`);
    const dec26 = await tool.getByTestId('section-changes-2026-12-26').innerText();
    assert.ok(dec26.includes('91 FR 85190'), 'Source changes fills shared policy facts');
    assert.doesNotMatch(dec26, /\{\{/, 'Source changes leaves no unfilled tokens');

    // Phase 1 checks: /tools runtime filter, /contact topic prefill, Rules API explorer (no auto-fetch),
    // cross-tool handoffs, and Letter/A4 print pagination for the 3 newer tools.
    await tool.setViewportSize({ width: 1280, height: 900 });
    await tool.goto(`${base}/tools`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    const filtersToggle = tool.getByTestId('button-toggle-tool-filters');
    const filtersPanel = tool.getByTestId('tools-filter-controls');
    await tool.setViewportSize({ width: 390, height: 900 });
    assert.equal(await filtersToggle.isVisible(), true, 'phone filter control is compact');
    assert.equal(await filtersToggle.getAttribute('aria-expanded'), 'false', 'phone filters start closed');
    assert.equal(await filtersPanel.isVisible(), false, 'closed filters leave the tool list visible sooner');
    await filtersToggle.focus();
    await tool.keyboard.press('Enter');
    assert.equal(await filtersToggle.getAttribute('aria-expanded'), 'true', 'opening filters updates their state');
    assert.equal(await filtersPanel.isVisible(), true, 'the search and filter controls open together');
    assert.equal(await tool.getByTestId('input-tools-search').isVisible(), true, 'search remains available in the panel');
    const browserFilter = tool.getByTestId('button-filter-runs-browser');
    await browserFilter.focus();
    await tool.keyboard.press('Space');
    await tool.getByTestId('text-tools-count').filter({ hasText: 'Showing 7 of 13 tools' }).waitFor();
    assert.equal(await tool.locator('.tools-list > li').count(), 7, 'the mobile filter updates the results');

    await tool.setViewportSize({ width: 1280, height: 900 });
    assert.equal(await filtersToggle.isVisible(), false, 'desktop keeps the filters expanded without a toggle');
    assert.equal(await filtersPanel.isVisible(), true, 'desktop keeps all filter controls visible');
    await tool.getByTestId('button-tools-reset-filters').click();
    await tool.getByTestId('text-tools-count').filter({ hasText: 'Showing 13 of 13 tools' }).waitFor();
    assert.equal(await tool.locator('.tools-list > li').count(), 13, 'reset shows all 13 tool cards');
    await tool.setViewportSize({ width: 1280, height: 900 });
    await tool.getByTestId('button-filter-runs-browser').click();
    await tool.getByTestId('text-tools-count').filter({ hasText: 'Showing 7 of 13 tools' }).waitFor();
    assert.equal(await tool.locator('.tools-list > li').count(), 7, 'browser filter shows 7 tool cards');
    assert.equal(await tool.getByTestId('nav-tools-index').getByRole('link').count(), 7, 'index updates to 7 links');
    await tool.getByTestId('button-tools-reset-filters').click();
    await tool.getByTestId('text-tools-count').filter({ hasText: 'Showing 13 of 13 tools' }).waitFor();
    assert.equal(await tool.locator('.tools-list > li').count(), 13, 'reset shows all 13 tool cards');

    await tool.route('**/api/contact', (route) => route.fulfill({ json: { mode: 'development' } }));
    for (const [slug, expectedTopic] of [
      ['requirements', 'Requirements a vendor can build'],
      ['program-operations', 'Fit a rule to how the office works'],
    ]) {
      await tool.goto(`${base}/contact?topic=${slug}`);
      await tool.getByRole('heading', { level: 1, name: 'Contact' }).waitFor();
      assert.equal(await tool.locator('#topic').inputValue(), expectedTopic, `/contact?topic=${slug} prefills topic`);
      assert.equal(await tool.getByTestId('contact-scoping-banner').isVisible(), true, `/contact?topic=${slug} shows banner`);
    }
    await tool.unroute('**/api/contact');

    // Phase 2: /guides topic chips, keyword search, mobile toggle, and guide next-steps callout.
    await tool.setViewportSize({ width: 390, height: 900 });
    await tool.goto(`${base}/guides`);
    await tool.getByRole('heading', { level: 1, name: 'Guides for benefits and tax agencies' }).waitFor();
    await tool.getByTestId('text-guides-count').filter({ hasText: 'Showing 11 of 11 guides' }).waitFor();
    const guidesToggle = tool.getByTestId('button-toggle-guide-filters');
    assert.equal(await guidesToggle.isVisible(), true, 'mobile shows collapsed guides filter toggle');
    await guidesToggle.click();
    assert.equal(await guidesToggle.getAttribute('aria-expanded'), 'true');
    await tool.getByTestId('button-guide-topic-readiness').click();
    await tool.getByTestId('text-guides-count').filter({ hasText: 'Showing 3 of 11 guides' }).waitFor();
    assert.match(tool.url(), /topic=readiness/);
    await tool.getByTestId('input-guides-search').fill('PRWORA');
    await tool.getByTestId('text-guides-count').filter({ hasText: 'Showing 1 of 11 guides' }).waitFor();
    await tool.getByTestId('button-guides-reset-filters').click();
    await tool.getByTestId('text-guides-count').filter({ hasText: 'Showing 11 of 11 guides' }).waitFor();

    await tool.goto(`${base}/guides/snap-fy2027-admin-match-and-error-rate-triage`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    const guideNext = tool.getByTestId('section-guide-next-steps');
    await guideNext.waitFor();
    assert.ok(await guideNext.getByTestId('link-guide-related-tool').count() >= 1, 'guide lists related tools');
    assert.equal(await guideNext.getByTestId('link-guide-contact').getAttribute('href'), '/contact?topic=program-operations');

    const rulesRequests = [];
    const rulesPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await rulesPage.route('**/api/tool-links', (route) => route.fulfill({ json: { links: {} } }));
    await rulesPage.route('https://rules.appliedpolicysystems.com/**', (route) => {
      const reqUrl = route.request().url();
      rulesRequests.push(reqUrl);
      const body = reqUrl.includes('/v1/releases/latest')
        ? { version: '1.2.0', commit: '1826d6a01d961bcfd7597fb4cd83c33ccb74c6fb' }
        : reqUrl.includes('/v1/rules?')
          ? {
            total: 1,
            rules: [{ id: 'snap.state.hcsua.pa', title: 'Pennsylvania heating standard utility allowance (HSUA)' }],
          }
          : { rule: { id: 'snap.exp.entitled', title: 'SNAP Expedited Service' } };
      return route.fulfill({
        status: 200,
        headers: {
          'content-type': 'application/json',
          'Rules-Release-Commit': 'abc1234567890abcdef',
          'access-control-expose-headers': 'Rules-Release-Commit',
        },
        body: JSON.stringify(body),
      });
    });
    try {
      await rulesPage.goto(`${base}/tools/rules-api-guide`);
      await rulesPage.getByRole('heading', { level: 1 }).waitFor();
      await rulesPage.getByTestId('section-rules-playground').waitFor();
      assert.equal(rulesRequests.length, 0, 'Rules API explorer makes zero requests on initial load');
      await rulesPage.getByTestId('button-playground-run').click();
      await rulesPage.getByTestId('pre-playground-response').filter({ hasText: 'snap.exp.entitled' }).waitFor();
      assert.equal(rulesRequests.length, 1, 'clicking Run sends one live GET request');
      assert.match(await rulesPage.getByTestId('text-playground-meta').innerText(), /200[\s\S]*abc12345/);
      await rulesPage.getByTestId('button-playground-copy-response').waitFor();
      await rulesPage.getByTestId('button-playground-download-response').waitFor();

      await rulesPage.getByTestId('button-preset-search-pa-snap').click();
      await rulesPage.getByTestId('input-playground-query').fill('sample utility search');
      assert.equal(new URL(rulesPage.url()).searchParams.has('q'), false, 'typed search text stays out of the address');
      assert.equal(await rulesPage.getByRole('button', { name: 'Copy settings link' }).count(), 1);
      await rulesPage.getByTestId('button-playground-run').click();
      await rulesPage.getByTestId('list-playground-search-hits').waitFor();
      await rulesPage.getByTestId('button-hit-explain-snap.state.hcsua.pa').click();
      await rulesPage.getByTestId('pre-playground-response').filter({ hasText: 'snap.exp.entitled' }).waitFor();
      assert.ok(rulesRequests.some((reqUrl) => reqUrl.includes('/v1/rules/snap.state.hcsua.pa/explain')), 'clicking Explain fetches that rule');

      await rulesPage.getByTestId('button-preset-evaluate-curl').click();
      await rulesPage.getByTestId('alert-playground-server-only').waitFor();
      assert.equal(await rulesPage.getByTestId('button-playground-run').count(), 0, 'evaluate mode omits Run live request button');
      assert.match(await rulesPage.getByTestId('pre-playground-curl').innerText(), /-X POST/);
      assert.equal(rulesPage.url().includes('facts='), false, 'evaluate mode never puts facts JSON in URL');
      assert.equal(rulesRequests.length, 3, 'evaluate mode sends no POST request');

      await rulesPage.goto(`${base}/tools/rules-api-guide?mode=release`);
      await rulesPage.getByTestId('section-rules-playground').waitFor();
      assert.equal(await rulesPage.getByTestId('select-playground-mode').inputValue(), 'release');
      await rulesPage.getByTestId('button-playground-run').click();
      await rulesPage.getByTestId('pre-playground-response').filter({ hasText: '"version": "1.2.0"' }).waitFor();
      assert.ok(rulesRequests.some((reqUrl) => reqUrl.endsWith('/v1/releases/latest')), 'release mode fetches /v1/releases/latest');
    } finally {
      await rulesPage.close();
    }

    // Cross-tool handoffs: screening -> cliff explorer, glossary decoder -> hearing calculator, form checker -> hearing calculator.
    await tool.goto(`${base}/tools/plain-language-public-benefits-glossary?view=decode`);
    await tool.getByRole('heading', { level: 1 }).waitFor();
    await tool.getByTestId('button-decode-sample-snapEn').click();
    await tool.getByTestId('link-decode-hearing-handoff').waitFor();
    const decodeHandoffHref = await tool.getByTestId('link-decode-hearing-handoff').getAttribute('href');
    assert.match(decodeHandoffHref ?? '', /from=glossary/);
    assert.match(decodeHandoffHref ?? '', /program=snap/);

    await tool.goto(`${base}/tools/tax-credits-and-benefits-screening`);
    await tool.getByRole('heading', { level: 1, name: 'Tax Help and Benefits in One Visit' }).waitFor();
    await tool.getByTestId('button-sample-signed').click();
    await tool.getByTestId('link-handoff-cliff').waitFor();
    await tool.getByTestId('link-handoff-cliff').click();
    await tool.getByTestId('banner-cliff-handoff').waitFor();
    assert.equal(await tool.getByTestId('select-cliff-jurisdiction').inputValue(), 'PA');
    assert.equal(await tool.getByTestId('select-cliff-filing').inputValue(), 'head_of_household');
    assert.equal(await tool.getByTestId('select-cliff-children').inputValue(), '2');

    // Benefit cliff summary prints cleanly on 1 to 2 Letter and A4 pages and restores screen UI.
    const cliffPrint = tool.getByTestId('button-print-cliff-summary');
    await cliffPrint.waitFor();
    await tool.evaluate(() => { window.print = () => {}; });
    for (const format of ['Letter', 'A4']) {
      await cliffPrint.click();
      await tool.waitForFunction(() => document.body.classList.contains('tool-print-sheet') && Boolean(document.querySelector('[data-print-target="true"]')));
      const printed = (await tool.pdf({ format, margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' } })).toString('latin1');
      const pages = printed.match(/\/Type\s*\/Page\b/g)?.length ?? 0;
      assert.ok(pages >= 1 && pages <= 2, `cliff summary prints on 1-2 ${format} pages (got ${pages})`);
      await tool.waitForFunction(() => !document.body.classList.contains('tool-print-sheet'));
      await cliffPrint.waitFor({ state: 'visible' });
    }

    // $0 rent is preserved explicitly and missing wages show accurate handoff banner copy.
    await tool.goto(`${base}/tools/benefit-cliff-explorer?jurisdiction=PA&filing=single&children=0&rent=0&from=screening`);
    await tool.getByTestId('banner-cliff-handoff').waitFor();
    assert.equal(await tool.getByTestId('input-cliff-rent').inputValue(), '0');
    assert.match(await tool.getByTestId('banner-cliff-handoff').innerText(), /No wages were carried over/);

    const hearingRulesRequests = [];
    const trackHearingRules = (route) => {
      hearingRulesRequests.push(route.request().url());
      return route.abort();
    };
    await tool.route('https://rules.appliedpolicysystems.com/**', trackHearingRules);
    try {
      await tool.goto(`${base}/tools/denial-cure-and-fair-hearing-calculator?program=snap&from=glossary`);
      await tool.getByTestId('banner-hearing-handoff').waitFor();
      assert.equal(await tool.getByTestId('select-hearing-program').inputValue(), 'snap');
      assert.match(await tool.getByTestId('banner-hearing-handoff').innerText(), /Plain Language Benefits Glossary/);

      await tool.goto(`${base}/tools/denial-cure-and-fair-hearing-calculator?program=medicaid&reason=work-rule-exemption&from=form-checker`);
      await tool.getByTestId('banner-hearing-handoff').waitFor();
      assert.equal(await tool.getByTestId('select-hearing-program').inputValue(), 'medicaid');
      assert.equal(await tool.getByTestId('select-hearing-reason').inputValue(), 'work-rule-exemption');
      assert.equal(hearingRulesRequests.length, 0, 'hearing calculator makes zero requests to rules API');
    } finally {
      await tool.unroute('https://rules.appliedpolicysystems.com/**', trackHearingRules);
    }

    // Fair hearing request prints cleanly on strictly 1 Letter page and 1 A4 page.
    const hearingPrint = tool.getByTestId('button-print-hearing-request');
    await hearingPrint.waitFor();
    await tool.evaluate(() => { window.print = () => {}; });
    for (const format of ['Letter', 'A4']) {
      await hearingPrint.click();
      await tool.waitForFunction(() => document.body.classList.contains('tool-print-sheet') && Boolean(document.querySelector('[data-print-target="true"]')));
      const printed = (await tool.pdf({ format, margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' } })).toString('latin1');
      const pages = printed.match(/\/Type\s*\/Page\b/g)?.length ?? 0;
      assert.equal(pages, 1, `hearing request prints on 1 ${format} page (got ${pages})`);
      await tool.waitForFunction(() => !document.body.classList.contains('tool-print-sheet'));
      await hearingPrint.waitFor({ state: 'visible' });
    }

    // 2027 Readiness Checklist opens directly from ?tab=readiness, syncs URL tabs, and prints cleanly on 1 to 2 pages.
    await tool.goto(`${base}/tools/cross-enrollment-pathway-planner?tab=readiness`);
    await tool.getByRole('heading', { level: 1, name: 'Cross-Enrollment Pathway and Privacy Planner' }).waitFor();
    const readinessTab = tool.getByRole('tab', { name: '2027 Readiness Checklist' });
    assert.equal(await readinessTab.getAttribute('aria-selected'), 'true', 'deep link opens readiness tab');
    const plannerPrint = tool.getByTestId('button-planner-print');
    await plannerPrint.waitFor();
    await tool.evaluate(() => { window.print = () => {}; });
    for (const format of ['Letter', 'A4']) {
      await plannerPrint.click();
      await tool.waitForFunction(() => document.body.classList.contains('tool-print-sheet') && Boolean(document.querySelector('[data-print-target="true"]')));
      const printed = (await tool.pdf({ format, margin: { top: '0.5in', right: '0.5in', bottom: '0.5in', left: '0.5in' } })).toString('latin1');
      const pages = printed.match(/\/Type\s*\/Page\b/g)?.length ?? 0;
      assert.ok(pages >= 1 && pages <= 2, `readiness checklist prints on 1-2 ${format} pages (got ${pages})`);
      await tool.waitForFunction(() => !document.body.classList.contains('tool-print-sheet'));
      await plannerPrint.waitFor({ state: 'visible' });
    }
    await tool.getByRole('tab', { name: 'Ex Parte Simulator' }).click();
    assert.match(tool.url(), /tab=simulator/);

    // Benefits by Immigration Status status answers expose plain-text summary download.
    await tool.goto(`${base}/tools/benefits-by-immigration-status?step=list`);
    await tool.getByTestId('select-status').waitFor();
    await tool.getByTestId('select-status').selectOption('lpr');
    await tool.getByTestId('button-show-status').click();
    await tool.getByTestId('text-detail-title').waitFor();
    const statusName = await tool.getByTestId('text-detail-title').innerText();
    const summaryDownloadPromise = tool.waitForEvent('download');
    await tool.getByTestId('button-download-immigration-summary').click();
    const summaryDownload = await summaryDownloadPromise;
    assert.equal(summaryDownload.suggestedFilename(), 'benefits-by-immigration-status-summary.txt');
    const summaryPath = join(outDir, summaryDownload.suggestedFilename());
    await summaryDownload.saveAs(summaryPath);
    const summaryText = await readFile(summaryPath, 'utf8');
    assert.ok(summaryText.includes(`Benefits by Immigration Status: ${statusName}`));
    assert.match(summaryText, /^Date checked: /m);
    assert.match(summaryText, /^Rules shown for: Federal rules only$/m);
    await tool.getByTestId('text-immigration-related-links').waitFor();

    // The site keeps no redirects from older addresses (owner, Dec 6, 2026), so an old tool address shows the not-found page.
    // The one exception, the immigration lookup's old address, is a Cloudflare redirect that Vite's preview server does not apply.
    await tool.goto(`${base}/tools/screen-a-family-for-tax-credits-and-snap`);
    await tool.getByRole('heading', { level: 1, name: /not found/i }).waitFor();
    assert.deepEqual(toolErrors, [], 'No runtime errors in the tools');
  } finally {
    await tool.close();
  }
});
