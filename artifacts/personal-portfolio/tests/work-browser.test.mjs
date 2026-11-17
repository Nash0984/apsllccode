import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { chromium } from 'playwright';
import { chromiumExecutablePath } from './chromium-path.mjs';

const packageRoot = fileURLToPath(new URL('..', import.meta.url));

let serverProcess;
let browser;
let baseURL;

async function availablePort() {
  const server = createServer();
  await new Promise((resolveListen, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolveListen);
  });
  const { port } = server.address();
  await new Promise((resolveClose, reject) => {
    server.close((error) => (error ? reject(error) : resolveClose()));
  });
  return port;
}

async function waitForServer(url) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(`Portfolio test server exited with code ${serverProcess.exitCode}`);
    }
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Vite is still starting.
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
  }
  throw new Error(`Portfolio test server did not start at ${url}`);
}

test.before(async () => {
  const port = await availablePort();
  baseURL = `http://127.0.0.1:${port}`;
  serverProcess = spawn(
    process.execPath,
    [resolve(packageRoot, 'node_modules/vite/bin/vite.js'), '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: packageRoot,
      env: { ...process.env, PORT: String(port), BASE_PATH: '/' },
      stdio: 'ignore',
    },
  );
  await waitForServer(baseURL);
  browser = await chromium.launch({
    ...(chromiumExecutablePath ? { executablePath: chromiumExecutablePath } : {}),
    headless: true,
    args: ['--no-sandbox'],
  });
});

for (const width of [390, 768, 1280]) {
  test(`JAWN context supports focus, Escape, hover and touch at ${width}px`, async () => {
    const page = await browser.newPage({ viewport: { width, height: 844 }, hasTouch: true });
    page.setDefaultTimeout(5_000);
    try {
      await page.goto(`${baseURL}/work`);
      const trigger = page.getByRole('button', { name: 'About JAWN', exact: true }).last();
      await trigger.scrollIntoViewIfNeeded();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await trigger.focus();
      const tooltip = page.getByRole('tooltip');
      await tooltip.waitFor({ state: 'visible' });
      assert.match(await tooltip.innerText(), /Joint Access Welfare Net/);
      const descriptionId = await trigger.getAttribute('aria-describedby');
      assert.equal(descriptionId, await tooltip.getAttribute('id'));
      await page.keyboard.press('Escape');
      await tooltip.waitFor({ state: 'hidden' });
      await trigger.blur();
      await page.mouse.move(0, 0);
      await trigger.hover();
      await tooltip.waitFor({ state: 'visible' });
      const bounds = await page.locator('.jawn-context-note').boundingBox();
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= width);
      await page.keyboard.press('Escape');
      await page.mouse.move(0, 0);
      await trigger.tap();
      await tooltip.waitFor({ state: 'visible' });
      await trigger.tap();
      await tooltip.waitFor({ state: 'hidden' });
    } finally {
      await page.close();
    }
  });
}

test.after(async () => {
  await browser?.close();
  if (serverProcess && serverProcess.exitCode === null) {
    serverProcess.kill('SIGTERM');
    await new Promise((resolveExit) => {
      const timer = setTimeout(resolveExit, 2_000);
      serverProcess.once('exit', () => {
        clearTimeout(timer);
        resolveExit();
      });
    });
  }
});

async function waitForMenuState(page, expanded, focusTarget = null) {
  // A route heading can render before React's route-change effect closes the
  // menu and transfers focus. Observe the outcome; do not sleep or retry tests.
  await page.waitForFunction(({ expanded, focusTarget }) => {
    const menu = document.querySelector('[data-testid="button-menu"]');
    const focus = focusTarget === 'main' ? document.querySelector('main') : menu;
    return menu?.getAttribute('aria-expanded') === String(expanded)
      && (!focusTarget || document.activeElement === focus);
  }, { expanded, focusTarget }, { timeout: 3_000 });
}

test('mobile navigation opens, closes with Escape, and remains keyboard accessible', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(`${baseURL}/work`);
    const menu = page.getByTestId('button-menu');
    const nav = page.getByRole('navigation', { name: 'Main' });

    assert.equal(await menu.isVisible(), true);
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.equal(await nav.isVisible(), false);

    await menu.focus();
    await page.keyboard.press('Enter');
    await waitForMenuState(page, true);
    assert.equal(await menu.getAttribute('aria-expanded'), 'true');
    assert.equal(await nav.isVisible(), true);

    await page.keyboard.press('Escape');
    await waitForMenuState(page, false, 'menu');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.equal(await menu.evaluate((element) => element === document.activeElement), true);

    await menu.press('Enter');
    await page.getByTestId('link-nav-writing').click();
    await page.getByRole('heading', { name: 'Writing' }).waitFor();
    await waitForMenuState(page, false, 'main');
    assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    assert.equal(await page.locator('main').evaluate((element) => element === document.activeElement), true);
  } finally {
    await page.close();
  }
});

test('skip link and topic filters work with the keyboard on desktop', async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  try {
    await page.goto(`${baseURL}/work`);
    assert.equal(await page.getByTestId('button-menu').isVisible(), false);
    assert.equal(await page.getByRole('navigation', { name: 'Main' }).isVisible(), true);

    await page.keyboard.press('Tab');
    assert.equal(
      await page.getByTestId('link-skip').evaluate((element) => element === document.activeElement),
      true,
    );
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('main').evaluate((element) => element === document.activeElement), true);

    const allProjects = page.getByTestId('radio-filter-all');
    await allProjects.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.getByTestId('radio-filter-benefits').isChecked(), true);
    assert.equal((await page.getByTestId('text-result-count').innerText()).trim(), 'Showing 2 of 5 projects');
  } finally {
    await page.close();
  }
});

test('blocked clipboard access gives a visible fallback instead of silent failure', async () => {
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async () => { throw new DOMException('Permission denied', 'NotAllowedError'); } },
      });
    });
    await page.goto(`${baseURL}/contact`);
    await page.getByTestId('button-copy-email').click();
    const status = page.getByRole('status');
    await status.getByText('Couldn’t copy the address. Select the email address above to open your mail app, or copy it manually.').waitFor();
    assert.equal(await status.isVisible(), true);
    assert.ok((await page.getByTestId('link-email').getAttribute('href')).startsWith('mailto:'));
    assert.equal(await page.getByTestId('button-copy-email').innerText(), 'Copy address');
  } finally {
    await page.close();
  }
});

test('portfolio pages reflow and the concise homepage still leads to the full Work explorer', async () => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  try {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/work', '/writing', '/resume', '/contact']) {
        await page.goto(`${baseURL}${route}`);
        await page.getByRole('heading', { level: 1 }).waitFor();
        const layout = await page.evaluate(() => ({
          viewport: window.innerWidth,
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          scrollX: window.scrollX,
          fonts: document.fonts.status,
          body: (() => {
            const rect = document.body.getBoundingClientRect();
            const style = getComputedStyle(document.body);
            return {
              rect: { left: rect.left, right: rect.right, width: rect.width },
              clientWidth: document.body.clientWidth,
              scrollWidth: document.body.scrollWidth,
              style: { width: style.width, minWidth: style.minWidth, maxWidth: style.maxWidth, margin: style.margin, padding: style.padding, display: style.display, transform: style.transform, overflowX: style.overflowX },
            };
          })(),
          overflowing: [...document.querySelectorAll('body *')].flatMap((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            const contentOverflow = element.scrollWidth > element.clientWidth + 1;
            if (style.display === 'none' || (rect.right <= window.innerWidth + 1 && !contentOverflow)) return [];
            return [{
              selector: `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${[...element.classList].map((name) => `.${name}`).join('')}`,
              rect: { left: Math.round(rect.left * 10) / 10, right: Math.round(rect.right * 10) / 10, width: Math.round(rect.width * 10) / 10 },
              content: { clientWidth: element.clientWidth, scrollWidth: element.scrollWidth },
              style: { display: style.display, position: style.position, boxSizing: style.boxSizing, width: style.width, minWidth: style.minWidth, maxWidth: style.maxWidth, overflowX: style.overflowX, whiteSpace: style.whiteSpace },
              children: contentOverflow ? [...element.children].map((child) => {
                const childRect = child.getBoundingClientRect();
                const childStyle = getComputedStyle(child);
                return {
                  selector: `${child.tagName.toLowerCase()}${child.id ? `#${child.id}` : ''}${[...child.classList].map((name) => `.${name}`).join('')}`,
                  rect: { left: Math.round(childRect.left * 10) / 10, right: Math.round(childRect.right * 10) / 10, width: Math.round(childRect.width * 10) / 10 },
                  content: { clientWidth: child.clientWidth, scrollWidth: child.scrollWidth },
                  style: { display: childStyle.display, boxSizing: childStyle.boxSizing, width: childStyle.width, minWidth: childStyle.minWidth, maxWidth: childStyle.maxWidth, flex: childStyle.flex, whiteSpace: childStyle.whiteSpace, overflowWrap: childStyle.overflowWrap },
                };
              }) : undefined,
            }];
          }).sort((a, b) => b.rect.right - a.rect.right).slice(0, 15),
        }));
        assert.ok(layout.scrollWidth <= layout.viewport + 1,
          `${route} overflows at ${width}px: ${JSON.stringify(layout)}`);
      }
    }
    await page.goto(`${baseURL}/`);
    assert.equal(await page.locator('[data-testid^="card-home-build-"]').count(), 4);
    assert.equal(await page.locator('.atlas').count(), 0);
    await page.getByTestId('link-home-software-work').click();
    await page.waitForURL('**/work#software');
    assert.equal(await page.locator('#software .atlas').count(), 1);
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});

test('Work describes overlapping software examples without an absolute channel guarantee', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    await page.goto(`${baseURL}/work`);
    const introduction = await page.locator('.page-head .lede').innerText();
    assert.match(introduction, /four software examples from related applications/i);
    assert.match(introduction, /Some are parts of the same larger product/i);
    assert.doesNotMatch(introduction, /four software projects/i);

    await page.getByTestId('button-build-jawn').click();
    await page.getByTestId('button-lens-decisions').click();
    const tradeoffs = await page.locator('.decisions').innerText();
    assert.match(tradeoffs, /A core rule change can affect both channels/i);
    assert.match(tradeoffs, /version, inputs, dates and source availability/i);
    assert.doesNotMatch(tradeoffs, /cannot get two different answers/i);
  } finally {
    await page.close();
  }
});

for (const width of [320, 390, 768, 1280]) {
  test(`fragment links remain below the header after delayed fonts at ${width}px`, async () => {
    for (const entry of ['direct', 'jump']) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      let releaseFonts;
      const fontsAvailable = new Promise((resolveFonts) => { releaseFonts = resolveFonts; });
      try {
        await page.route('**/*.woff2', async (route) => {
          await fontsAvailable;
          await route.continue();
        });
        await page.goto(`${baseURL}/work${entry === 'direct' ? '#software' : ''}`, { waitUntil: 'domcontentloaded' });
        await page.getByRole('heading', { level: 1 }).waitFor();
        await page.waitForFunction(() => document.fonts.status === 'loading');
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          `Work must reflow with fallback fonts at ${width}px`);
        if (entry === 'jump') await page.getByTestId('link-jump-software').click();
        releaseFonts();
        await page.evaluate(() => document.fonts.ready);
        await page.waitForFunction(() => {
          const target = document.getElementById('software').getBoundingClientRect();
          const header = document.querySelector('.site-header').getBoundingClientRect();
          return target.top >= header.bottom && target.top < window.innerHeight;
        }, null, { timeout: 3_000 });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          `Work must reflow after fonts load at ${width}px`);
      } finally {
        releaseFonts();
        await page.close();
      }
    }
  });
}

test('late fonts do not pull a visitor back after keyboard scrolling', async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 900 }, reducedMotion: 'reduce' });
  let releaseFonts;
  const fontsAvailable = new Promise((resolveFonts) => { releaseFonts = resolveFonts; });
  try {
    await page.route('**/*.woff2', async (route) => {
      await fontsAvailable;
      await route.continue();
    });
    await page.goto(`${baseURL}/work#software`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { level: 1 }).waitFor();
    await page.waitForFunction(() => window.scrollY > 0 && document.fonts.status === 'loading');
    await page.keyboard.press('Control+Home');
    await page.waitForFunction(() => window.scrollY === 0);
    releaseFonts();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise((resolveFrame) => requestAnimationFrame(() => requestAnimationFrame(resolveFrame)));
    });
    assert.equal(await page.evaluate(() => window.scrollY), 0);
  } finally {
    releaseFonts();
    await page.close();
  }
});

for (const width of [390, 768, 1280]) {
  test(`section links clear the sticky header at ${width}px`, async () => {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    try {
      for (const route of ['work', 'writing']) {
        await page.goto(`${baseURL}/${route}`);
        const jumpLink = page.locator('.jump a').first();
        const hash = await jumpLink.getAttribute('href');
        await jumpLink.click();
        await page.waitForFunction((id) => {
          const heading = document.getElementById(id);
          const header = document.querySelector('.site-header');
          return heading && header && heading.getBoundingClientRect().top >= header.getBoundingClientRect().bottom;
        }, hash.slice(1));
      }
      // Direct entry must have the same offset as an in-page click.
      await page.goto(`${baseURL}/work#software`);
      await page.waitForFunction(() => {
        const target = document.getElementById('software');
        const header = document.querySelector('.site-header');
        return target && header && target.getBoundingClientRect().top >= header.getBoundingClientRect().bottom;
      });
    } finally {
      await page.close();
    }
  });
}

for (const viewport of [
  { label: 'phone', width: 390, height: 844, key: 'Space' },
  { label: 'desktop', width: 1280, height: 900, key: 'Enter' },
]) {
  test(`contact email copies and announces success by keyboard at ${viewport.label} width`, async () => {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    try {
      await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.goto(`${baseURL}/contact`);

      const email = (await page.getByTestId('link-email').getAttribute('href')).replace('mailto:', '');
      const copyButton = page.getByTestId('button-copy-email');
      await copyButton.focus();
      assert.equal(await copyButton.evaluate((element) => element === document.activeElement), true);
      await page.keyboard.press(viewport.key);

      await page.getByRole('status').getByText('Email address copied').waitFor();
      assert.equal(await page.getByRole('status').innerText(), 'Email address copied');
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), email);
    } finally {
      await page.close();
    }
  });
}

for (const viewport of [
  { label: 'phone', width: 390, height: 844 },
  { label: 'desktop', width: 1280, height: 900 },
]) {
  test(`resume downloads return valid files with their filenames at ${viewport.label} width`, async () => {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    try {
      await page.goto(`${baseURL}/resume`);

      for (const file of [
        { label: 'PDF', name: 'graham-oneill-resume.pdf', signature: '%PDF' },
        { label: 'Word', name: 'graham-oneill-resume.docx', signature: 'PK' },
      ]) {
        const link = page.getByRole('link', { name: `Download ${file.label} resume` });
        assert.equal(await link.isVisible(), true);
        assert.equal(await link.getAttribute('download'), file.name);

        const downloadPromise = page.waitForEvent('download');
        await link.click();
        const download = await downloadPromise;

        assert.equal(download.suggestedFilename(), file.name);
        const downloadedBytes = readFileSync(await download.path());
        const expectedBytes = readFileSync(resolve(packageRoot, 'public', 'downloads', file.name));
        assert.deepEqual(downloadedBytes, expectedBytes);
        assert.equal(downloadedBytes.subarray(0, file.signature.length).toString('ascii'), file.signature);
        assert.ok(downloadedBytes.length > 5_000);
        if (file.label === 'PDF') {
          assert.match(downloadedBytes.toString('latin1'), /%%EOF/);
        }
      }
    } finally {
      await page.close();
    }
  });
}

for (const viewport of [
  { label: 'phone', width: 390, height: 844 },
  { label: 'desktop', width: 1280, height: 900 },
]) {
  test(`case filters, search, empty state, and details work at ${viewport.label} width`, async () => {
    const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
    try {
      await page.goto(`${baseURL}/work`);
      await page.getByTestId('radio-filter-tax').check();
      assert.equal((await page.getByTestId('text-result-count').innerText()).trim(), 'Showing 4 of 5 projects');

      await page.getByTestId('input-search').fill('Philadelphia');
      assert.equal((await page.getByTestId('text-result-count').innerText()).trim(), 'Showing 3 of 5 projects');
      assert.equal(await page.getByTestId('card-case-yei').isVisible(), true);

      await page.getByTestId('button-reset-filters').click();
      assert.equal(await page.getByTestId('input-search').inputValue(), '');
      assert.equal(await page.getByTestId('radio-filter-all').isChecked(), true);
      assert.equal((await page.getByTestId('text-result-count').innerText()).trim(), 'Showing 5 of 5 projects');

      await page.getByTestId('input-search').fill('no-such-case-study');
      assert.equal(await page.getByTestId('state-empty').isVisible(), true);
      await page.getByTestId('button-reset-filters').click();
      assert.equal((await page.getByTestId('text-result-count').innerText()).trim(), 'Showing 5 of 5 projects');

      const firstCaseToggle = page.getByTestId('button-toggle-case-sunbucks');
      assert.equal(await firstCaseToggle.getAttribute('aria-expanded'), 'true');
      await firstCaseToggle.click();
      assert.equal(await firstCaseToggle.getAttribute('aria-expanded'), 'false');
      await firstCaseToggle.focus();
      await page.keyboard.press('Enter');
      assert.equal(await firstCaseToggle.getAttribute('aria-expanded'), 'true');
      assert.equal(await page.getByText('Families getting SUN Bucks, the Summer EBT grocery benefit for children, were often eligible for SNAP but not enrolled.').isVisible(), true);
    } finally {
      await page.close();
    }
  });
}
