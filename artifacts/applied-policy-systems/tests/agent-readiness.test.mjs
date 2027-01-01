import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { GUIDES, guidePath } from '../src/content/guides.ts';
import { HOME_TOOLS } from '../src/content/home-tools.ts';
import { APS_METADATA } from '../src/content/page-metadata.ts';

const read = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

test('public/llms.txt provides when-to-use guidance, canonical links, plain ASCII, and no Drive links', () => {
  const llms = read('public/llms.txt');
  assert.doesNotMatch(llms, /[^\x00-\x7f]/u, 'llms.txt stays plain ASCII');
  assert.doesNotMatch(llms, /drive\.google\.com|docs\.google\.com|googleusercontent\.com/i);
  assert.match(llms, /## When to use Applied Policy Systems/);
  assert.match(llms, /Accept: text\/markdown/);
  assert.match(llms, /https:\/\/rules\.appliedpolicysystems\.com/);
  assert.match(llms, /https:\/\/github\.com\/Nash0984\/apsllccode/);
  assert.match(llms, /https:\/\/appliedpolicysystems\.com\/sitemap\.xml/);
  assert.ok(llms.includes(`Index of ${GUIDES.length} cited guides`), `llms.txt guide count matches ${GUIDES.length}`);
  for (const guide of GUIDES) {
    assert.ok(llms.includes(`https://appliedpolicysystems.com${guidePath(guide.slug)}`), `llms.txt lists ${guide.slug}`);
  }
  for (const tool of HOME_TOOLS) {
    assert.ok(llms.includes(`https://appliedpolicysystems.com${tool.href}`), `llms.txt lists ${tool.href}`);
  }
  for (const route of ['/tools/rules-api-guide', '/tools/source-changes']) {
    assert.ok(llms.includes(`https://appliedpolicysystems.com${route}`), `llms.txt lists ${route}`);
  }
});

test('public Markdown prerenderer skips <search> filter controls', () => {
  const prerender = read('scripts/prerender-public-pages.mjs');
  assert.match(prerender, /skippedTags = new Set\(\[[^\]]*'SEARCH'[^\]]*\]\)/);
});

test('public/sitemap.xml covers every route and carries lastmod dates on every url entry', () => {
  const sitemap = read('public/sitemap.xml');
  const urlBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  assert.ok(urlBlocks.length >= Object.keys(APS_METADATA.pages).length);
  for (const block of urlBlocks) {
    assert.match(block, /<loc>https:\/\/appliedpolicysystems\.com\//);
    assert.match(block, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    assert.equal((block.match(/<priority>/g) ?? []).length, 1, 'exactly one priority tag per url');
  }
  for (const route of Object.keys(APS_METADATA.pages)) {
    const loc = new URL(route, APS_METADATA.origin).href;
    assert.ok(sitemap.includes(`<loc>${loc}</loc>`), `sitemap includes ${loc}`);
  }
});

test('index.html has enriched Organization JSON-LD and places noscript after #root', () => {
  const html = read('index.html');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'index.html contains JSON-LD');
  const schema = JSON.parse(match[1]);
  assert.equal(schema['@type'], 'Organization');
  assert.equal(schema.name, 'Applied Policy Systems');
  assert.ok(schema.description && schema.description.length > 40);
  assert.ok(Array.isArray(schema.sameAs) && schema.sameAs.includes('https://github.com/Nash0984'));
  assert.ok(Array.isArray(schema.knowsAbout) && schema.knowsAbout.length >= 4);
  assert.equal(schema.contactPoint?.['@type'], 'ContactPoint');
  assert.equal(schema.contactPoint?.email, 'contact@appliedpolicysystems.com');
  assert.equal(schema.address?.['@type'], 'PostalAddress');
  assert.ok(Array.isArray(schema.makesOffer) && schema.makesOffer.length >= 2);
  assert.ok(html.includes('<meta name="color-scheme" content="light" />'), 'index.html declares light color-scheme');
  assert.ok(html.includes('<meta name="theme-color" content="#112f4e" />'), 'index.html declares brand theme-color');
  assert.ok(html.indexOf('<div id="root">') < html.indexOf('<noscript>'), 'noscript follows #root');
});

test('public/_redirects removes the soft-404 catch-all rewrite', () => {
  const redirects = read('public/_redirects');
  const activeRules = redirects
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  // The one kept redirect is the immigration lookup's old address (owner's two-site spec, Dec 26, 2026); no catch-all rewrite.
  const kept = ['/tools/look-up-benefits-by-immigration-status', '/tools/look-up-benefits-by-immigration-status/']
    .map((from) => `${from} /tools/benefits-by-immigration-status 301`);
  assert.deepEqual(activeRules, kept, 'no catch-all rewrite, and no legacy redirect but the immigration lookup');
});
