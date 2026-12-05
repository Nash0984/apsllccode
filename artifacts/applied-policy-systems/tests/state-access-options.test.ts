import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STATE_ACCESS_OPTIONS,
  cellLines,
  isOfficialHost,
  valueCell,
  validateDataset,
  type Dataset,
  type OptionValue,
  type Source,
} from '../src/content/state-access-options.ts';

const source = (overrides: Partial<Source> = {}): Source => ({
  label: 'USDA FNS, BBCE policy table',
  url: 'https://www.fns.usda.gov/snap/broad-based-categorical-eligibility',
  quote: 'Broad-based categorical eligibility',
  read: '2026-12-05',
  ...overrides,
});

const value = (overrides: Partial<OptionValue> = {}): OptionValue => ({
  jurisdiction: 'va',
  value: 'Yes',
  status: 'verified',
  scope: 'statewide',
  exceptions: [],
  sources: [source()],
  ...overrides,
});

const dataset = (valueOverrides: Partial<OptionValue> = {}, rosterIds: string[] = ['va']): Dataset => ({
  asOf: '2026-12-05',
  programs: [
    {
      id: 'snap',
      label: 'SNAP',
      roster: rosterIds.map((id) => ({ id, name: id.toUpperCase(), kind: id.startsWith('tribal-') ? 'tribal' : 'state' })),
      rosterSource: source(),
      options: [{ id: 'bbce-status', label: 'BBCE', definition: 'Whether BBCE is used', values: [value(valueOverrides)] }],
    },
  ],
});

const errorsOf = (data: Dataset) => validateDataset(data, isOfficialHost);

const assertMentions = (data: Dataset, word: string) => {
  const errors = errorsOf(data).join('\n');
  assert.ok(errors.includes(word), `expected an error mentioning "${word}", got: ${errors || 'none'}`);
};

test('accepts a fully cited verified value', () => {
  assert.deepEqual(errorsOf(dataset()), []);
});

test('rejects a verified value with no sources', () => {
  assertMentions(dataset({ sources: [] }), 'no source');
});

test('rejects a source with an empty quote', () => {
  assertMentions(dataset({ sources: [source({ quote: '  ' })] }), 'quote');
});

test('rejects a source with a read date that is not YYYY-MM-DD', () => {
  assertMentions(dataset({ sources: [source({ read: 'December 5' })] }), 'read');
});

test('rejects a value for a jurisdiction not in the program roster', () => {
  assertMentions(dataset({ jurisdiction: 'pr' }), 'roster');
});

test('rejects a not_verified value that carries a number', () => {
  assertMentions(dataset({ status: 'not_verified', value: '200%' }), 'not_verified');
});

test('rejects a source URL that is not https or not an official host', () => {
  assertMentions(dataset({ sources: [source({ url: 'http://www.fns.usda.gov/x' })] }), 'official');
  assertMentions(dataset({ sources: [source({ url: 'https://example.com/x' })] }), 'official');
});

test('rejects duplicate roster ids and a tribal id that lacks the tribal- prefix', () => {
  assertMentions(dataset({}, ['va', 'va']), 'roster id');
  const data = dataset({}, ['va']);
  data.programs[0]!.roster.push({ id: 'navajo', name: 'Navajo Nation', kind: 'tribal' });
  assertMentions(data, 'roster id');
});

test('rejects two values for one jurisdiction and scope in the same option', () => {
  const data = dataset();
  data.programs[0]!.options[0]!.values.push(value());
  assertMentions(data, 'duplicate');
});

test('the committed dataset is valid', () => {
  assert.deepEqual(validateDataset(STATE_ACCESS_OPTIONS, isOfficialHost), []);
});

const program = (id: string) => {
  const found = STATE_ACCESS_OPTIONS.programs.find((item) => item.id === id);
  assert.ok(found, `the ${id} program exists`);
  return found;
};

const SNAP_AGENCIES = 53;

test('the SNAP roster has 53 agencies, includes dc, gu and vi, and excludes pr', () => {
  const ids = program('snap').roster.map((entry) => entry.id);
  assert.equal(ids.length, SNAP_AGENCIES);
  ['dc', 'gu', 'vi'].forEach((id) => assert.ok(ids.includes(id), `${id} is on the roster`));
  assert.ok(!ids.includes('pr'), 'Puerto Rico runs the Nutrition Assistance Program');
});

test('every SNAP roster jurisdiction has a value in each BBCE option', () => {
  const snap = program('snap');
  assert.deepEqual(
    snap.options.map((option) => option.id),
    ['bbce-status', 'bbce-households', 'bbce-asset-limit', 'bbce-gross-income-limit'],
  );
  snap.options.forEach((option) =>
    snap.roster.forEach((entry) =>
      assert.ok(
        option.values.some((item) => item.jurisdiction === entry.id),
        `${option.id} has a value for ${entry.id}`,
      ),
    ),
  );
});

test('Arkansas and New York keep each household group as its own scoped value', () => {
  const gross = program('snap').options.find((option) => option.id === 'bbce-gross-income-limit');
  const scopes = (id: string) => gross?.values.filter((item) => item.jurisdiction === id).map((item) => item.scope).sort();
  assert.deepEqual(scopes('ar'), ['elderly or disabled households', 'non-elderly or disabled households']);
  assert.deepEqual(scopes('ny'), ['households with dependent care expenses', 'households with earned income']);
});

test('the SNAP roster source is an official page read on a real date', () => {
  const { rosterSource } = program('snap');
  assert.equal(new URL(rosterSource.url).hostname, 'www.fns.usda.gov');
  assert.equal(rosterSource.read, '2026-12-05');
});

test('valueCell shows Not verified, a missing program, and a scope beside the value', () => {
  assert.equal(valueCell(value({ status: 'not_verified', value: null })), 'Not verified');
  assert.equal(valueCell(undefined), 'Does not run this program');
  assert.equal(valueCell(value({ value: 'Yes', scope: 'Medicaid only' })), 'Yes (Medicaid only)');
  assert.equal(valueCell(value({ value: 'Yes' })), 'Yes');
});

test('cellLines gives one line per scoped value, then its exceptions, and a line when the program is not run', () => {
  assert.deepEqual(cellLines([]), ['Does not run this program']);
  const withException = value({
    exceptions: [{ scope: 'after the first 12 months', value: '$4,500', sources: [source()] }],
  });
  assert.deepEqual(cellLines([withException]), ['Yes', 'After the first 12 months: $4,500']);
});

test('Arkansas shows its first-year asset limit, then the lower limit that follows', () => {
  const asset = program('snap').options.find((option) => option.id === 'bbce-asset-limit');
  const lines = cellLines(asset?.values.filter((item) => item.jurisdiction === 'ar') ?? []);
  assert.ok(lines.some((line) => line.startsWith('$5,500')));
  assert.ok(lines.some((line) => line.startsWith('After the first 12 months: $4,500')));
});

test('SNAP names the jurisdictions that run a block grant instead, with an official source', () => {
  const { notRun } = program('snap');
  assert.ok(notRun && notRun.length > 0, 'the SNAP program lists who is not on the roster');
  assert.ok(notRun.some((item) => item.name.includes('Puerto Rico')));
  notRun.forEach((item) => assert.equal(new URL(item.source.url).hostname, 'www.fns.usda.gov'));
});
