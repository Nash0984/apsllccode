import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GUIDES, guidePath } from '../src/content/guides.ts';
import { APS_METADATA } from '../src/content/page-metadata.ts';
import { SERVICES } from '../src/content/services.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

/** Government publishers whose official pages the guides quote. */
const OFFICIAL_HOSTS = new Set([
  'www.ecfr.gov',
  'www.usda.gov',
  'www.fns.usda.gov',
  'www.medicaid.gov',
  'www.whitehouse.gov',
  'nvlpubs.nist.gov',
  'www.hhs.gov',
  'www.federalregister.gov',
  'www.govinfo.gov',
  'www.irs.gov',
]);

/**
 * A web address written in the source, up to the quote, bracket or space that ends it.
 * Matches "https://www.ecfr.gov/current/title-7/section-273.2" in "'https://www.ecfr.gov/current/title-7/section-273.2'";
 * rejects "ecfr.gov/current" (no scheme). Try it: https://regex101.com/?regex=https%3F%3A%2F%2F%5B%5E%5Cs'%22%60)%7D%5D%2B&flavor=javascript
 */
const WEB_ADDRESS = /https?:\/\/[^\s'"`)}]+/g;

/** Text the guides must not contain: retired or wrong source details, personal links and banned wording. */
const NOT_IN_GUIDES = [
  'fna.usda.gov',
  'November 16, 2026',
  'law.cornell.edu',
  'docs.google.com',
  'drive.google.com',
  'Maryland',
  'synthetic',
  'building working software',
];

test('every guide has a route, its own metadata, a sitemap entry and a page', () => {
  const app = read('../src/App.tsx');
  const sitemap = read('../public/sitemap.xml');
  const pages = APS_METADATA.pages as Record<string, { title: string; description: string } | undefined>;
  assert.ok(pages['/guides'], 'the Guides page has metadata');
  GUIDES.forEach(({ slug, title }) => {
    const path = guidePath(slug);
    assert.ok(pages[path]?.title.startsWith(title.split(',')[0]), `${path} has metadata titled after the guide`);
    assert.ok(app.includes(`'${path}':`), `${path} is routed`);
    assert.ok(app.includes(`import('./pages/guides/${slug}')`), `${path} loads its own page`);
    assert.ok(sitemap.includes(`https://appliedpolicysystems.com${path}</loc>`), `${path} is in the sitemap`);
  });
});

test('guides cite official sources only, and keep personal and stale links out', () => {
  const text = ['guide-parts', ...GUIDES.map(({ slug }) => slug)]
    .map((name) => read(`../src/pages/guides/${name}.tsx`))
    .join('\n');
  const urls = text.match(WEB_ADDRESS) ?? [];
  assert.ok(urls.length > 0, 'the guides link their sources');
  urls.forEach((url) => {
    const { protocol, hostname } = new URL(url);
    assert.equal(protocol, 'https:', `${url} uses https`);
    assert.ok(OFFICIAL_HOSTS.has(hostname), `${url} is an official source`);
  });
  NOT_IN_GUIDES.forEach((phrase) => {
    assert.ok(!text.toLowerCase().includes(phrase.toLowerCase()), `the guides do not contain "${phrase}"`);
  });
});

test('each service and the matching tool rows link to a guide', () => {
  SERVICES.forEach((service) => {
    assert.ok(GUIDES.some(({ slug }) => slug === service.guide), `${service.id} links a real guide`);
  });
  const tools = read('../src/pages/Tools.tsx');
  assert.ok(tools.includes("guides: ['verify-what-the-rules-require'],"));
  assert.ok(tools.includes("guides: ['guardrails-that-protect-access', 'access-metrics-for-ai-tools'],"));
  // These lines match grahamoneill.com's Tools page (Dec 19, 2026).
  // Dec 19, 2026: the policy navigator runs on Railway's paid Hobby plan, so no row says "free host".
  assert.ok(!tools.includes("free host"));
  assert.ok(tools.includes("action: 'Open the quality control system',"));
  assert.ok(tools.includes("const OWN_SITE = 'Opens on its own site.';"));
  assert.ok(read('../src/components/Layout.tsx').includes("{ to: '/guides', label: 'Guides' },"));
});
