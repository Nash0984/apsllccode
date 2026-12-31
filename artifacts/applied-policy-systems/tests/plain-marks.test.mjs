import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// The owner keeps site text free of accented letters and typographic marks: curly quotes and
// apostrophes, en and em dashes, ellipses, middle dots, bullets, arrows, section and copyright signs and
// the minus sign. This test fails on any character outside ASCII in site text, so a mark that returns is
// caught, in the link-preview image source too (video captions are left to the video checks, run by hand with
// pnpm run videos:test). The link-preview PNG is rendered from
// src/assets/og-image.svg, so change both together.
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..', '..');
const scanned = [
  path.join(root, 'src'),
  path.join(root, 'index.html'),
  path.join(repo, 'lib', 'website-claims', 'src'),
];
const extensions = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.html', '.css', '.svg', '.vtt', '.txt']);
const marks = /[^\x00-\x7f]/u;
// Spanish text keeps its own spelling, as on grahamoneill.com since December 25, 2026: in the files that hold the
// glossary's Spanish (the cure packets, the tax and hearing terms, and the Spanish view, decoder and notice checklist), the letters and marks of Spanish words are
// allowed, and every other mark, a dash or a curly quote, still fails.
const spanishFiles = new Set([
  'src/pages/tools/plain-language-public-benefits-glossary-cure.tsx',
  'src/tools/plain-language-public-benefits-glossary/cure-packets.ts',
  'src/tools/plain-language-public-benefits-glossary/schema-extensions/vita-tax-and-hearings.json',
  'src/pages/tools/plain-language-public-benefits-glossary.tsx',
  'src/pages/tools/plain-language-public-benefits-glossary-decode.tsx',
  'src/pages/tools/plain-language-public-benefits-glossary-text-message.tsx',
  'src/tools/plain-language-public-benefits-glossary/adverse-action-check.ts',
  'src/tools/plain-language-public-benefits-glossary/adverse-action-rules.json',
  'src/tools/plain-language-public-benefits-glossary/notice-decoder.ts',
  'src/tools/plain-language-public-benefits-glossary/notice-decoder-data.json',
  'src/tools/plain-language-public-benefits-glossary/spanish-support.ts',
  'src/tools/plain-language-public-benefits-glossary/spanish-terms.json',
  'src/tools/plain-language-public-benefits-glossary/spanish-lint-rules.json',
].map((file) => path.join(root, file)));
const marksBesideSpanish = /[^\x00-\x7f\u00c1\u00c9\u00cd\u00d1\u00d3\u00da\u00dc\u00e1\u00e9\u00ed\u00f1\u00f3\u00fa\u00fc\u00a1\u00bf]/u;

function files(entry) {
  const stat = fs.statSync(entry);
  if (stat.isFile()) return extensions.has(path.extname(entry)) ? [entry] : [];
  return fs.readdirSync(entry).flatMap((name) => files(path.join(entry, name)));
}

test('the Spanish files are still there, so the allowance above covers real files', () => {
  for (const file of spanishFiles) assert.ok(fs.existsSync(file), `${path.relative(root, file)} is gone; drop it from the list`);
});

test('site text has no accented letters or typographic marks', () => {
  const found = [];
  for (const file of scanned.filter((entry) => fs.existsSync(entry)).flatMap(files)) {
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
      const hit = line.match(spanishFiles.has(file) ? marksBesideSpanish : marks);
      if (hit) found.push(`${path.relative(repo, file)}:${index + 1} has U+${hit[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`);
    });
  }
  assert.deepEqual(found, [], `Replace each mark with plain ASCII:\n${found.join('\n')}`);
});
