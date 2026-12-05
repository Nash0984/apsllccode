import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APS_METADATA } from '../src/content/page-metadata.ts';

/** Search results cut descriptions at about 160 characters. */
const MAX_DESCRIPTION_LENGTH = 160;

test('every page description fits in 160 characters', () => {
  const pages = { ...APS_METADATA.pages, '(not found)': APS_METADATA.notFound };
  const tooLong = Object.entries(pages)
    .filter(([, { description }]) => description.length > MAX_DESCRIPTION_LENGTH)
    .map(([route, { description }]) => `${route}: ${description.length}`);
  assert.deepEqual(tooLong, []);
});

test('the offline form checker description fits in 160 characters', () => {
  const source = readFileSync(new URL('../src/tools/snap-medical-exemption-form-checker/offline-page.ts', import.meta.url), 'utf8');
  const description = /<meta name="description" content="([^"]*)">/.exec(source)?.[1];
  assert.ok(description, 'the offline page has a description');
  assert.ok(description.length <= MAX_DESCRIPTION_LENGTH, `offline page: ${description.length}`);
});
