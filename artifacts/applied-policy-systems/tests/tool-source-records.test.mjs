// Every tool source shows the day it was last checked, and a link to an Internet Archive copy says so from a data
// field. The Source changes page lists each change to a source, newest first, and the repository changelog matches it.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ARCHIVED_COPY_LABEL, readableDate, sourceRecordNote } from '../src/tools/source-record.ts';
import { citationReadDay, withPlainCitations } from '../src/tools/tax-credits-and-benefits-screening/citations.js';
import { fillFacts } from '../src/tools/shared-policy-facts/policy-facts.ts';
import { BUNDLE } from '../src/tools/plain-language-public-benefits-glossary/glossary.ts';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const readJson = (path) => JSON.parse(read(path));
const ARCHIVE_PREFIX = 'https://web.archive.org/web/';
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const TOOLS = '../src/tools/';

test('the source note says when a source was checked and whether it is an archived copy', () => {
  assert.equal(readableDate('2026-12-19'), 'December 19, 2026');
  assert.equal(sourceRecordNote({ checkedOn: '2026-12-19' }), 'last checked December 19, 2026');
  assert.equal(sourceRecordNote({ checkedOn: '2026-12-19', archivedCopy: true }), `${ARCHIVED_COPY_LABEL}; last checked December 19, 2026`);
  assert.equal(sourceRecordNote({}), null);
});

test('the source record helper is the Applied Policy Systems copy, unchanged', () => {
  // Both sites show sources the same way. This is the SHA-256 of the file in Nash0984/apsllccode, compared on
  // 2026-12-25. A change here must also be made there; then record the new hash.
  assert.equal(createHash('sha256').update(read(`${TOOLS}source-record.ts`)).digest('hex'), '63e6475c562383cbd05828bca22ab4d766152591333452d38dcbb736605f1010');
});

test('a source marks an Internet Archive copy in its data, never by its address alone', () => {
  const glossary = '../src/tools/plain-language-public-benefits-glossary/';
  BUNDLE.bindings.forEach((binding) => {
    assert.equal(binding.authority_url.startsWith(ARCHIVE_PREFIX), binding.authority_is_archived_copy === true, binding.binding_id);
    assert.match(binding.last_verified_date, ISO_DAY, binding.binding_id);
  });
  Object.values(readJson(`${glossary}schema/lint_spec.json`).finding_sources).forEach((source) => {
    assert.equal(source.url.startsWith(ARCHIVE_PREFIX), source.is_archived_copy === true, source.label);
  });
  const rules = readJson('../src/tools/benefits-by-immigration-status/jurisdiction-rules.json');
  const quoted = [...rules.federalOptions, ...rules.jurisdictions.flatMap((place) => [...(place.rules ?? []), ...(place.matchesFederal ?? [])].flatMap((rule) => rule.sources))];
  quoted.forEach((source) => {
    assert.equal(source.url.startsWith(ARCHIVE_PREFIX), source.archivedCopy === true, source.label);
    assert.match(source.read, ISO_DAY, source.label);
  });
});

test('the screening and the form checker record the day their sources were checked', () => {
  [
    '../src/tools/tax-credits-and-benefits-screening/snap-sources.json',
    '../src/tools/tax-credits-and-benefits-screening/federal-tax-rules-2026.json',
    '../src/tools/medical-exemption-form-checker/form-checks.json',
  ].forEach((path) => assert.match(readJson(path).checkedOn, ISO_DAY, path));
  assert.match(readJson('../src/tools/benefits-by-immigration-status/crosswalk.json').asOf, ISO_DAY);
});

test('the Source changes page lists dated changes newest first, and the changelog carries each one', () => {
  const { changes } = readJson('../src/tools/source-changes.json');
  assert.ok(changes.length > 0);
  changes.forEach((entry) => {
    assert.match(entry.date, ISO_DAY);
    ['tool', 'change', 'reason'].forEach((field) => {
      const filled = fillFacts(entry[field]);
      assert.ok(filled.trim().length > 0, `${entry.date} ${field}`);
      assert.doesNotMatch(filled, /\{\{/, `${entry.date} ${field}`);
    });
  });
  assert.deepEqual(changes.map((entry) => entry.date), [...changes.map((entry) => entry.date)].sort().reverse(), 'newest first');
  assert.ok(changes.some((entry) => entry.change.includes('45 CFR 261.56')));
  const changelog = read('../../../changelog/README.md');
  changes.forEach((entry) => assert.ok(changelog.includes(fillFacts(entry.change)), `changelog has: ${fillFacts(entry.change)}`));
  assert.ok(!changelog.includes('Product update'), 'no sample GitBook pages remain');
  assert.ok(read('../public/sitemap.xml').includes('https://appliedpolicysystems.com/tools/source-changes</loc>'));
  assert.ok(read('../src/content/page-metadata.ts').includes("'/tools/source-changes': page('Source changes'"));
  assert.ok(read('../src/pages/Tools.tsx').includes('to="/tools/source-changes"'));
});

test('a shared rule citation keeps the day its reading note names, after the note is dropped', () => {
  assert.equal(citationReadDay('55 Pa. Code 183.94(1) (text read 2026-12-12 in a copy)'), '2026-12-12');
  assert.equal(citationReadDay('7 CFR 273.9(a)'), undefined);
  const explained = withPlainCitations({ sources: [{ label: '55 Pa. Code 183.94(1) (text read 2026-12-12 in a copy)', url: 'https://www.pacodeandbulletin.gov/' }, { label: '7 CFR 273.9', url: 'https://www.ecfr.gov/' }] });
  assert.deepEqual(explained.sources, [
    { label: '55 Pa. Code 183.94(1)', url: 'https://www.pacodeandbulletin.gov/', checkedOn: '2026-12-12' },
    { label: '7 CFR 273.9', url: 'https://www.ecfr.gov/' },
  ]);
});

test('the link check lists only real addresses, each once, with no Internet Archive copy standing in for a check', () => {
  const checks = readJson('../src/tools/source-link-checks.json');
  assert.match(checks.checkedOn, ISO_DAY);
  assert.equal(new Set(checks.urls).size, checks.urls.length);
  checks.urls.forEach((url) => {
    assert.match(url, /^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}(?:[/?]|$)/i, url);
    assert.ok(!url.includes('#'), `${url} is a page address, with no fragment`);
    assert.equal(url.split('(').length, url.split(')').length, `${url} has balanced brackets`);
  });
  // Addresses found dead on 2026-12-19 are not listed, so the tools show no checked day for them.
  ['https://www.dhs.illinois.gov', 'https://health.alaska.gov/media/x32nlcxn/fy2026-cola-memo.pdf', 'https://digital.gov/guides/writing-understanding/familiar-terms']
    .forEach((url) => assert.ok(!checks.urls.includes(url), url));
});
