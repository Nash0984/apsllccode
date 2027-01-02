import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { escapeHtml } from '../../../lib/website-metadata/page-metadata.ts';
import { APS_METADATA } from '../src/content/page-metadata.ts';
import { resolveChromiumExecutablePath } from '../tests/chromium-path.mjs';

const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const INTERACTIVE_SUMMARIES = {
  '/tools/tax-credits-and-benefits-screening': {
    covers: [
      'Calculates a tax year 2026 federal income tax return for W-2 wages (single, head of household, or married filing jointly), including the Earned Income Tax Credit, Child Tax Credit, and refundable credit eligibility rules under T.D. 10064.',
      'Checks SNAP (using the FNS-380 worksheet and jurisdiction utility allowances where available), Medicaid and CHIP, WIC, LIHEAP, school meals, Summer EBT, and TANF from the same household intake.',
      'Shows where getting one program can help qualify a household for another, adds up a one-year estimate, and creates a take-home plan.',
      'Lets the taxpayer choose which benefit checks may use their tax answers and what any referral may share.',
    ],
    audienceAndPrivacy:
      'Built for free tax site teams and benefits outreach partners. All calculations run locally in your browser using pinned rules from the Benefit and Tax Rules API (with a bundled fallback copy). Nothing you type is sent to Applied Policy Systems or any agency.',
    relatedLinks: [
      { href: '/guides/verify-what-the-rules-require', label: 'Verification Requirements in SNAP and Medicaid' },
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
    ],
  },
  '/tools/cross-enrollment-pathway-planner': {
    covers: [
      'Checks which cross-enrollment handoffs between tax and benefits offices federal privacy rules allow, and flags combinations that need legal review.',
    ],
    audienceAndPrivacy:
      'Built for agency program staff, free tax-site coordinators and policy teams. It runs in your browser. Nothing you choose is sent to Applied Policy Systems. It is a planning aid, not legal advice.',
    relatedLinks: [
      { href: '/tools/tax-credits-and-benefits-screening', label: 'Tax Help and Benefits in One Visit' },
      { href: '/guides/prwora-final-rule-operational-readiness', label: 'Agency Readiness for the PRWORA Refundable Credit Rule' },
    ],
  },
  '/tools/benefit-cliff-explorer': {
    covers: [
      'Compares a current hourly wage and weekly schedule against a proposed raise or extra shift using pinned SNAP, federal tax credit, jurisdiction EITC, and 7.65% payroll tax rules across 50 States and DC.',
      'Reports exact dollar changes, marginal retention per $100 earned, and the hourly wage where SNAP stops, without requiring a full tax intake.',
      'Clearly excludes Medicaid and child care subsidies so staff and residents know what the estimate leaves out.',
    ],
    audienceAndPrivacy:
      'Built for workers weighing extra shifts, benefits navigators, workforce coaches, and policy staff. Calculations run locally in your browser using pinned rules from the Benefit and Tax Rules API (with a bundled fallback copy). Nothing you enter is stored or sent to Applied Policy Systems.',
    relatedLinks: [
      { href: '/tools/tax-credits-and-benefits-screening', label: 'Tax Help and Benefits in One Visit' },
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
    ],
  },
  '/tools/denial-cure-and-fair-hearing-calculator': {
    covers: [
      'Calculates federal SNAP and Medicaid aid-paid-pending, reopening, and 90-day fair hearing deadlines from a notice date and effective date.',
      'Lists acceptable alternative proof for 8 common denial reasons before benefits stop over missing paperwork.',
      'Builds a printable fair hearing request citing the applicable federal rules.',
    ],
    audienceAndPrivacy:
      'Built for residents facing a denial or termination, navigators, legal aid, and caseworkers. Everything runs locally in your browser; nothing you enter is stored or sent to Applied Policy Systems.',
    relatedLinks: [
      { href: '/tools/medical-exemption-form-checker', label: 'Medical Exemption Form Checker' },
      { href: '/guides/verify-what-the-rules-require', label: 'Verification Requirements in SNAP and Medicaid' },
    ],
  },
  '/tools/benefits-by-immigration-status': {
    covers: [
      'Matches green card, I-94, and work-permit codes against 23 immigration statuses and 19 federal programs, including SNAP, Medicaid and CHIP, TANF, WIC, school meals, child care assistance, Medicare, and refundable tax credits.',
      'Calculates when the five-year waiting period ends from a Resident Since or parole date and highlights recent rule changes and effective dates.',
      'Includes jurisdiction-specific overlays for California, the District of Columbia, New Mexico, New York, Pennsylvania, Texas, and Virginia, plus Medicaid and CHIP no-wait rules across 33 additional jurisdictions.',
      'Links every program answer directly to its statute, regulation, or agency source with quoted rule text.',
    ],
    audienceAndPrivacy:
      'Built for caseworkers, benefits navigators, legal aid staff, and community partners. The lookup runs in your browser using pinned rules and a bundled copy. Nothing you type is sent to Applied Policy Systems or any agency.',
    relatedLinks: [
      { href: '/guides/prwora-final-rule-operational-readiness', label: 'Agency Readiness for the PRWORA Refundable Credit Rule' },
      { href: '/tools/source-changes', label: 'Source changes' },
    ],
  },
  '/tools/medical-exemption-form-checker': {
    covers: [
      'Determines whether an applicant or enrollee needs a medical exemption form at all or already qualifies under an exception verified from agency records.',
      'Checks SNAP and Medicaid exemption forms against eight federal rule checks (7 CFR 273.24 and 42 CFR 435.554 and 435.557) to flag questions asking for more than federal rules require.',
      'Optionally reads text from an uploaded PDF or photo directly in the browser using local PDF and optical character recognition workers so the person can review and confirm each answer.',
      'Generates a printable model form, a short provider letter, and an offline single-file HTML copy.',
    ],
    audienceAndPrivacy:
      'Built for people asked for a medical exemption form, medical providers, caseworkers, and agencies that draft forms. Everything runs locally in your browser; nothing you type or upload is sent to any server.',
    relatedLinks: [
      { href: '/guides/medicaid-community-engagement-operational-readiness', label: 'Agency Readiness for Medicaid Community Engagement Rules' },
      { href: '/guides/verify-what-the-rules-require', label: 'Verification Requirements in SNAP and Medicaid' },
    ],
  },
  '/tools/plain-language-public-benefits-glossary': {
    covers: [
      'Explains public benefits, tax, and agency operations terms in plain language alongside their underlying federal rules and citations.',
      'Lints draft benefit notices and portal screens against plain-language and 7-item adverse-action checks, and decodes received letters into plain words.',
      'Checks outreach text messages for SMS segment length, sender identification, next steps, shortened links, and common scam patterns.',
      'Provides printable checklists for answering an IRS letter or resolving a rejected e-file, plus an offline single-file HTML copy.',
    ],
    audienceAndPrivacy:
      'Built for residents, benefits navigators, VITA volunteers, and agency writers. Every lookup and check runs locally in your browser; nothing you enter is sent to Applied Policy Systems or any outside AI service.',
    relatedLinks: [
      { href: '/guides/guardrails-that-protect-access', label: 'AI Guardrails, Access Measures, and Contracts' },
    ],
  },
};

function normalizeBase(value) {
  const segments = value.split('/').filter(Boolean);
  return segments.length === 0 ? '/' : `/${segments.join('/')}/`;
}

function mountedPath(base, route) {
  const prefix = base === '/' ? '' : base.slice(0, -1);
  return route === '/' ? `${prefix}/` : `${prefix}${route}`;
}

function outputFile(outDir, route) {
  return path.resolve(outDir, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
}

function markdownOutputFile(outDir, route) {
  return path.resolve(outDir, 'md', route === '/' ? 'index.md' : `${route.slice(1)}.md`);
}

function replaceRootMarkup(html, markup, renderMode) {
  const rootStart = html.indexOf('<div id="root"');
  if (rootStart < 0 || html.indexOf('<div id="root"', rootStart + 1) >= 0) {
    throw new Error('Expected exactly one app root in the generated HTML.');
  }

  const openingEnd = html.indexOf('>', rootStart);
  if (openingEnd < 0) throw new Error('The generated app root has no closing angle bracket.');

  const openingTag = html.slice(rootStart, openingEnd + 1);
  const divTags = /<\/?div\b[^>]*>/gi;
  divTags.lastIndex = openingEnd + 1;
  let depth = 1;
  let rootEnd = -1;
  let match;

  while ((match = divTags.exec(html))) {
    if (match[0].startsWith('</')) depth -= 1;
    else if (!match[0].endsWith('/>')) depth += 1;
    if (depth === 0) {
      rootEnd = divTags.lastIndex;
      break;
    }
  }
  if (rootEnd < 0) throw new Error('The generated app root is not closed.');

  const cleanOpeningTag = openingTag.replace(/\sdata-prerendered="[^"]*"/, '');
  const markedOpeningTag = cleanOpeningTag.replace(/>$/, ` data-prerendered="${renderMode}">`);
  return `${html.slice(0, rootStart)}${markedOpeningTag}${markup}${html.slice(rootEnd)}`;
}

function interactiveContent(route, metadata, base) {
  const heading = metadata.title.split(' | ')[0];
  const summary = INTERACTIVE_SUMMARIES[route];
  if (!summary) throw new Error(`Missing interactive shell summary for ${route}.`);

  const toolsPath = mountedPath(base, '/tools');
  const guidesPath = mountedPath(base, '/guides');
  const html = [
    '<main id="main-content"><div class="grid-container padding-y-6 usa-prose">',
    '<header class="page-head">',
    `<h1>${escapeHtml(heading)}</h1>`,
    `<p class="lede">${escapeHtml(metadata.description)}</p>`,
    '</header>',
    '<h2>What this tool covers</h2>',
    '<ul>',
    ...summary.covers.map((item) => `<li>${escapeHtml(item)}</li>`),
    '</ul>',
    '<h2>Who it is for and how it runs</h2>',
    `<p>${escapeHtml(summary.audienceAndPrivacy)}</p>`,
    '<p>This page includes an interactive tool. Enable JavaScript to use it.</p>',
    '<h2>Related pages</h2>',
    '<ul>',
    `<li><a href="${escapeHtml(toolsPath)}">All tools</a></li>`,
    `<li><a href="${escapeHtml(guidesPath)}">Agency guides</a></li>`,
    ...summary.relatedLinks.map((link) => {
      const target = link.href.startsWith('/') ? mountedPath(base, link.href) : link.href;
      return `<li><a href="${escapeHtml(target)}">${escapeHtml(link.label)}</a></li>`;
    }),
    '</ul>',
    '</div></main>',
  ].join('');

  const markdown = [
    `# ${heading}`,
    '',
    `Source: ${new URL(route, APS_METADATA.origin).href}`,
    `Guide index: ${APS_METADATA.origin}/llms.txt`,
    '',
    metadata.description,
    '',
    '## What this tool covers',
    '',
    ...summary.covers.map((item) => `- ${item}`),
    '',
    '## Who it is for and how it runs',
    '',
    summary.audienceAndPrivacy,
    '',
    'This page includes an interactive tool. Open the HTML URL above with JavaScript enabled to use it.',
    '',
    '## Related pages',
    '',
    `- [All tools](${new URL('/tools', APS_METADATA.origin).href})`,
    `- [Agency guides](${new URL('/guides', APS_METADATA.origin).href})`,
    ...summary.relatedLinks.map((link) => `- [${link.label}](${new URL(link.href, APS_METADATA.origin).href})`),
    '',
  ].join('\n');

  return { html, markdown };
}

function buildNotFoundMarkdown(origin) {
  return [
    '# Page not found',
    '',
    'The requested page does not exist or has moved on Applied Policy Systems.',
    '',
    '## Helpful links',
    '',
    `- [Site guide for AI agents (llms.txt)](${origin}/llms.txt)`,
    `- [XML Sitemap](${origin}/sitemap.xml)`,
    `- [Home](${origin}/)`,
    `- [Services](${origin}/services)`,
    `- [Tools](${origin}/tools)`,
    `- [Guides](${origin}/guides)`,
    `- [Contact](${origin}/contact)`,
    '',
  ].join('\n');
}

function extractMainMarkdownInBrowser(rootElement, { canonicalUrl, origin }) {
  const main = rootElement.querySelector('main') ?? rootElement;
  const skippedTags = new Set(['SCRIPT', 'STYLE', 'SVG', 'NOSCRIPT', 'IFRAME', 'CANVAS', 'VIDEO', 'AUDIO', 'SEARCH']);
  const blockTags = new Set([
    'P', 'DIV', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL',
    'TABLE', 'PRE', 'BLOCKQUOTE', 'DETAILS', 'SUMMARY', 'DL', 'DT', 'DD',
    'SECTION', 'ARTICLE', 'HEADER', 'FOOTER',
  ]);
  const collapse = (text) => text.replace(/\s+/g, ' ').trim();
  const resolveHref = (raw) => {
    if (!raw) return null;
    try {
      const resolved = new URL(raw, canonicalUrl);
      if (resolved.protocol !== 'http:' && resolved.protocol !== 'https:' && resolved.protocol !== 'mailto:') {
        return null;
      }
      if (resolved.origin === window.location.origin) {
        return `${origin}${resolved.pathname}${resolved.search}${resolved.hash}`;
      }
      return resolved.href;
    } catch {
      return null;
    }
  };

  const inline = (node) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const el = node;
    if (skippedTags.has(el.tagName)) return '';
    if (el.getAttribute('aria-hidden') === 'true') return '';
    if (el.tagName === 'BR') return ' ';
    if (el.tagName === 'BUTTON') return '';
    const childrenText = [...el.childNodes].map(inline).join('');
    if (el.tagName === 'A') {
      const label = collapse(childrenText);
      const href = resolveHref(el.getAttribute('href'));
      if (!label) return '';
      if (!href || label === 'Back to top') return label;
      return `[${label}](${href})`;
    }
    if (el.tagName === 'CODE' && el.parentElement?.tagName !== 'PRE') {
      const text = collapse(childrenText);
      return text ? `\`${text}\`` : '';
    }
    if (el.tagName === 'STRONG' || el.tagName === 'B') {
      const text = collapse(childrenText);
      return text ? `**${text}**` : '';
    }
    return blockTags.has(el.tagName) ? ` ${childrenText} ` : childrenText;
  };

  const collectBlocks = (container) => {
    const out = [];
    const push = (text) => {
      const trimmed = text.trim();
      if (trimmed) out.push(trimmed);
    };

    const walk = (node) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const el = node;
      if (skippedTags.has(el.tagName)) return;
      if (el.getAttribute('aria-hidden') === 'true') return;
      if (el.classList?.contains('back-to-top')) return;
      if (el.classList?.contains('guide-one-page--print-only')) return;
      if (el.tagName === 'NAV' && el.getAttribute('aria-label')?.toLowerCase().includes('on this page')) return;

      if (/^H[1-6]$/.test(el.tagName)) {
        const level = Number(el.tagName[1]);
        const text = collapse(inline(el));
        if (text) push(`${'#'.repeat(level)} ${text}`);
        return;
      }
      if (el.tagName === 'P') {
        const text = collapse(inline(el));
        if (text && text !== 'Back to top') push(text);
        return;
      }
      if (el.tagName === 'PRE') {
        const code = (el.textContent ?? '').replace(/\n+$/, '');
        if (code.trim()) push(`\`\`\`\n${code}\n\`\`\``);
        return;
      }
      if (el.tagName === 'BLOCKQUOTE') {
        const text = collapse(inline(el));
        if (text) push(`> ${text}`);
        return;
      }
      if (el.tagName === 'DL') {
        const lines = [];
        let pendingTerm = '';
        for (const child of el.children) {
          if (child.tagName === 'DT') {
            pendingTerm = collapse(inline(child));
          } else if (child.tagName === 'DD') {
            const desc = collapse(inline(child));
            if (pendingTerm && desc) lines.push(`- **${pendingTerm}:** ${desc}`);
            else if (desc) lines.push(`- ${desc}`);
            pendingTerm = '';
          }
        }
        if (lines.length) push(lines.join('\n'));
        return;
      }
      if (el.tagName === 'UL' || el.tagName === 'OL') {
        const ordered = el.tagName === 'OL';
        const items = [...el.children].filter((child) => child.tagName === 'LI');
        const entries = items.map((li, index) => {
          const marker = ordered ? `${index + 1}.` : '-';
          const hasBlockChild = [...li.children].some((child) => blockTags.has(child.tagName));
          if (!hasBlockChild) {
            const text = collapse(inline(li));
            return text ? `${marker} ${text}` : '';
          }
          const nested = collectBlocks(li);
          if (nested.length === 0) {
            const text = collapse(inline(li));
            return text ? `${marker} ${text}` : '';
          }
          const first = nested[0];
          const rest = nested.slice(1).map((block) => block.split('\n').map((line) => `  ${line}`).join('\n'));
          return rest.length > 0 ? `${marker} ${first}\n\n${rest.join('\n\n')}` : `${marker} ${first}`;
        }).filter(Boolean);
        if (entries.length) push(entries.join('\n\n'));
        return;
      }
      if (el.tagName === 'TABLE') {
        const caption = collapse(el.querySelector('caption')?.textContent ?? '');
        const rows = [...el.querySelectorAll('tr')].map((tr) =>
          [...tr.children]
            .filter((cell) => cell.tagName === 'TH' || cell.tagName === 'TD')
            .map((cell) => collapse(inline(cell)).replace(/\|/g, '\\|')),
        ).filter((cells) => cells.length > 0);
        if (rows.length > 0) {
          const header = rows[0];
          const divider = header.map(() => '---');
          const body = rows.slice(1);
          const lines = [];
          if (caption) lines.push(`**${caption}**`, '');
          lines.push(`| ${header.join(' | ')} |`);
          lines.push(`| ${divider.join(' | ')} |`);
          for (const row of body) {
            const padded = header.map((_, idx) => row[idx] ?? '');
            lines.push(`| ${padded.join(' | ')} |`);
          }
          push(lines.join('\n'));
        }
        return;
      }
      if (el.tagName === 'DETAILS') {
        const summaryEl = [...el.children].find((child) => child.tagName === 'SUMMARY');
        const summary = summaryEl ? collapse(inline(summaryEl)) : '';
        if (summary) push(`### ${summary}`);
        for (const child of el.children) {
          if (child.tagName !== 'SUMMARY') walk(child);
        }
        return;
      }
      if (el.tagName === 'FORM') {
        push('Use the HTML contact page with JavaScript enabled to submit this form, or email contact@appliedpolicysystems.com.');
        return;
      }
      for (const child of el.children) walk(child);
    };

    for (const child of container.children) walk(child);
    return out;
  };

  const blocks = collectBlocks(main);
  const body = blocks.join('\n\n');
  return [
    `Source: ${canonicalUrl}`,
    `Guide index: ${origin}/llms.txt`,
    '',
    body,
    '',
  ].join('\n');
}

export async function prerenderRoutes({
  site = APS_METADATA,
  routes = Object.keys(site.pages),
  outDir,
  base = '/',
  baseUrl,
  browser,
}) {
  if (!outDir || !baseUrl || !browser) {
    throw new Error('Prerendering requires an output directory, preview URL, and browser.');
  }

  const normalizedBase = normalizeBase(base);
  const previewHost = new URL(baseUrl).host;
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const browserErrors = [];
  const onPageError = (error) => browserErrors.push(error.message);
  page.on('pageerror', onPageError);
  await page.route('**/api/contact', (route) => route.fulfill({ json: { mode: 'development' } }));
  await page.route('**/api/tool-links', (route) => route.fulfill({ json: { links: {} } }));

  let prerendered = 0;
  let interactive = 0;

  try {
    for (const route of routes) {
      const metadata = site.pages[route];
      if (!metadata) throw new Error(`Missing page metadata for ${route}.`);

      let markup;
      let markdown;
      let renderMode;
      if (metadata.renderMode === 'interactive') {
        const shell = interactiveContent(route, metadata, normalizedBase);
        markup = shell.html;
        markdown = shell.markdown;
        renderMode = 'interactive';
        interactive += 1;
      } else {
        browserErrors.length = 0;
        const url = new URL(mountedPath(normalizedBase, route), baseUrl).href;
        const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
        if (!response || response.status() !== 200) {
          throw new Error(`${route} returned ${response?.status() ?? 'no response'} during prerendering.`);
        }
        await page.waitForFunction((expectedTitle) => (
          document.title === expectedTitle
          && Boolean(document.querySelector('#root main h1'))
          && !document.querySelector('#root [data-page-loading]')
        ), metadata.title, { timeout: 30_000 });
        if (browserErrors.length > 0) {
          throw new Error(`${route} raised a browser error during prerendering: ${browserErrors.join('; ')}`);
        }
        const canonicalUrl = new URL(route, site.origin).href;
        const result = await page.locator('#root').evaluate((rootEl) => {
          for (const element of rootEl.querySelectorAll('[href], [src], [poster], [action]')) {
            for (const attribute of ['href', 'src', 'poster', 'action']) {
              const value = element.getAttribute(attribute);
              if (!value || !/^https?:\/\//i.test(value)) continue;
              const parsed = new URL(value);
              if (parsed.origin === window.location.origin) {
                element.setAttribute(attribute, `${parsed.pathname}${parsed.search}${parsed.hash}`);
              }
            }
          }
          return {
            markup: rootEl.innerHTML,
            heading: rootEl.querySelector('main h1')?.textContent?.trim() ?? '',
            failed: (rootEl.querySelector('h1')?.textContent?.toLowerCase().includes('could not load') ?? false)
              || (rootEl.querySelector('[role="alert"] h1')?.textContent?.toLowerCase().includes("couldn't load") ?? false),
          };
        });
        result.markdown = await page.locator('#root').evaluate(extractMainMarkdownInBrowser, {
          canonicalUrl,
          origin: site.origin,
        });
        if (!result.markup.trim() || !result.heading || result.failed) {
          throw new Error(`${route} did not render its expected page content.`);
        }
        if (result.markup.includes(previewHost)) {
          throw new Error(`${route} contains the temporary preview host in its HTML content.`);
        }
        markup = result.markup;
        markdown = result.markdown;
        renderMode = 'static';
        prerendered += 1;
      }

      if (!markdown || markdown.trim().length < 100) {
        throw new Error(`${route} generated empty or too-short Markdown output.`);
      }
      if (markdown.includes(previewHost)) {
        throw new Error(`${route} contains the temporary preview host in its Markdown content.`);
      }

      const file = outputFile(outDir, route);
      const template = await readFile(file, 'utf8');
      const output = replaceRootMarkup(template, markup, renderMode);
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, output);

      const mdFile = markdownOutputFile(outDir, route);
      await mkdir(path.dirname(mdFile), { recursive: true });
      await writeFile(mdFile, markdown, 'utf8');
    }

    const notFoundMdFile = path.resolve(outDir, 'md', '404.md');
    await mkdir(path.dirname(notFoundMdFile), { recursive: true });
    await writeFile(notFoundMdFile, buildNotFoundMarkdown(site.origin), 'utf8');
  } finally {
    page.off('pageerror', onPageError);
    await page.close();
  }

  return { prerendered, interactive };
}

export async function prerenderPublicPages({
  root = packageRoot,
  outDir = path.resolve(root, 'dist'),
  base = process.env.BASE_PATH || '/',
  site = APS_METADATA,
} = {}) {
  const configFile = path.resolve(root, 'vite.config.ts');
  const server = await preview({
    configFile,
    root,
    logLevel: 'error',
    preview: { host: '127.0.0.1', port: 0, strictPort: true },
  });
  let browser;

  try {
    const address = server.httpServer.address();
    if (!address || typeof address === 'string') {
      throw new Error('The local preview server did not provide a network address.');
    }
    const executablePath = resolveChromiumExecutablePath();
    browser = await chromium.launch({
      ...(executablePath ? { executablePath } : {}),
      headless: true,
      args: ['--no-sandbox'],
    });
    return await prerenderRoutes({
      site,
      outDir,
      base,
      baseUrl: `http://127.0.0.1:${address.port}`,
      browser,
    });
  } finally {
    await browser?.close();
    await server.close();
  }
}

const invokedDirectly = process.argv[1]
  && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (invokedDirectly) {
  try {
    const result = await prerenderPublicPages();
    console.log(`Prerendered ${result.prerendered} informational pages and generated ${result.interactive} interactive tool entry points (with static Markdown mirrors).`);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  }
}
