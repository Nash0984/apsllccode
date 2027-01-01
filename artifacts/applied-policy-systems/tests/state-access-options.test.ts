import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PROGRAMS,
  loadDataset,
  loadProgram,
  cellLines,
  isOfficialHost,
  valueCell,
  validateDataset,
  type Dataset,
  type OptionValue,
  type Source,
} from '../src/content/state-access-options.ts';

const DATASET = await loadDataset();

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
  assert.deepEqual(validateDataset(DATASET, isOfficialHost), []);
});

const program = (id: string) => {
  const found = DATASET.programs.find((item) => item.id === id);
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

const MEDICAID_JURISDICTIONS = 56;
const MEDICAID_OPTIONS = [
  'mcd-children-0-1',
  'mcd-separate-chip',
  'mcd-pregnant-women',
  'mcd-parent-caretaker',
  'mcd-expansion-adults',
  'mcd-chipra-chip',
  'mcd-chipra-medicaid',
];

test('the Medicaid roster has 56 jurisdictions, includes the territories, and differs from the SNAP roster', () => {
  const ids = program('mcd').roster.map((entry) => entry.id);
  assert.equal(ids.length, MEDICAID_JURISDICTIONS);
  ['pr', 'as', 'gu', 'vi', 'mp', 'dc'].forEach((id) => assert.ok(ids.includes(id), `${id} is on the roster`));
  assert.ok(!program('snap').roster.some((entry) => entry.id === 'pr'));
  assert.ok(!program('snap').roster.some((entry) => entry.id === 'as'));
});

test('every Medicaid jurisdiction has a value in each Medicaid option', () => {
  const mcd = program('mcd');
  assert.deepEqual(mcd.options.map((option) => option.id), MEDICAID_OPTIONS);
  mcd.options.forEach((option) =>
    mcd.roster.forEach((entry) =>
      assert.ok(option.values.some((item) => item.jurisdiction === entry.id), `${option.id} has ${entry.id}`),
    ),
  );
});

test('Medicaid expansion values match the CMS table, and territories are marked as not in it', () => {
  const adults = program('mcd').options.find((option) => option.id === 'mcd-expansion-adults');
  const of = (id: string) => adults?.values.filter((item) => item.jurisdiction === id).map((item) => item.value);
  assert.deepEqual(of('al'), ['No']);
  assert.deepEqual(of('ak'), ['133% of the FPL']);
  assert.deepEqual(of('pr'), ['Not listed in the CMS table']);
});

test('Medicaid income options say the date of the CMS table they come from', () => {
  const mcd = program('mcd');
  const dated = mcd.options.filter((option) => !option.id.startsWith('mcd-chipra'));
  dated.forEach((option) => assert.ok(option.label.includes('December 1, 2023'), `${option.id} names its date`));
  mcd.options
    .filter((option) => option.id.startsWith('mcd-chipra'))
    .forEach((option) => assert.ok(option.label.includes('April 2, 2026'), `${option.id} names its date`));
});

test('CHIPRA values keep the marker notes: Virginia uses a demonstration, and expansion programs are named', () => {
  const medicaid = program('mcd').options.find((option) => option.id === 'mcd-chipra-medicaid');
  const virginia = medicaid?.values.find((item) => item.jurisdiction === 'va');
  assert.ok(virginia?.sources.some((source) => source.quote.includes('1115 demonstration')));
});

test('each program loads from its own file and matches the program list', async () => {
  const loaded = await Promise.all(PROGRAMS.map(({ id }) => loadProgram(id)));
  assert.deepEqual(loaded.map((item) => item.id), PROGRAMS.map(({ id }) => id));
  assert.deepEqual(loaded.map((item) => item.label), PROGRAMS.map(({ label }) => label));
});

const WIC_AGENCIES = 88;
const WIC_OPTIONS = ['physical-presence-waiver', 'remote-issuance-waiver', 'separation-of-duties-waiver', 'online-pin-waiver', 'chip-adjunct'];

test('the WIC roster has 88 agencies, with tribal agencies, and differs from the SNAP and Medicaid rosters', () => {
  const roster = program('wic').roster;
  assert.equal(roster.length, WIC_AGENCIES);
  assert.ok(roster.some((entry) => entry.kind === 'tribal' && entry.id.startsWith('tribal-')));
  assert.ok(roster.some((entry) => entry.id === 'pr'));
  assert.ok(roster.length > program('mcd').roster.length);
});

test('every WIC agency has a value in each WIC option', () => {
  const wic = program('wic');
  assert.deepEqual(wic.options.map((option) => option.id), WIC_OPTIONS);
  wic.options.forEach((option) =>
    wic.roster.forEach((entry) =>
      assert.ok(option.values.some((item) => item.jurisdiction === entry.id), `${option.id} has ${entry.id}`),
    ),
  );
});

test('a WIC agency missing from a waiver list cites the list heading, not the rule the waiver covers', () => {
  const missing = program('wic').options.flatMap((option) => option.values).filter((item) => item.value === 'No waiver listed');
  assert.ok(missing.length > 0);
  missing.forEach((item) => assert.equal(item.sources[0]?.quote, 'State agencies with approved waivers:'));
});

test('every WIC option says the waivers ran until September 30, 2026 unless FNA extended them', () => {
  program('wic')
    .options.filter((option) => option.id.endsWith('waiver'))
    .forEach((option) => assert.ok(option.definition.includes('Sept. 30, 2026'), option.id));
});

const LIHEAP_GRANTEES = 56;

test('the LIHEAP roster has 56 grantees: 50 states, DC and 5 territories, with no tribal grantees', () => {
  const roster = program('liheap').roster;
  assert.equal(roster.length, LIHEAP_GRANTEES);
  assert.ok(roster.every((entry) => entry.kind !== 'tribal'));
  ['dc', 'pr', 'gu', 'vi', 'as', 'mp'].forEach((id) => assert.ok(roster.some((entry) => entry.id === id), id));
});

test('every LIHEAP grantee has a value in each LIHEAP option', () => {
  const liheap = program('liheap');
  assert.equal(liheap.options.length, 5);
  liheap.options.forEach((option) =>
    liheap.roster.forEach((entry) =>
      assert.ok(option.values.some((item) => item.jurisdiction === entry.id), `${option.id} has ${entry.id}`),
    ),
  );
});

test('LIHEAP says the poverty figure is a federal ceiling, and shows no state median income for the four other territories', () => {
  const liheap = program('liheap');
  const poverty = liheap.options.find((option) => option.id === 'fpg150-4p');
  assert.ok(poverty?.definition.includes('not the limit the grantee chose'));
  const median = liheap.options.find((option) => option.id === 'smi60-4p');
  ['as', 'gu', 'mp', 'vi'].forEach((id) => {
    const item = median?.values.find((value) => value.jurisdiction === id);
    assert.equal(item?.status, 'not_verified');
    assert.equal(item?.value, null);
  });
});

test('a reviewed value needs a value and a citation, and may have no source page', () => {
  const reviewed = { status: 'reviewed' as const, sources: [], citations: [{ text: 'COMAR 07.03.03.17', effective: '2025-10-01' }] };
  assert.deepEqual(errorsOf(dataset(reviewed)), []);
  assertMentions(dataset({ ...reviewed, citations: [] }), 'citation');
  assertMentions(dataset({ ...reviewed, value: null }), 'reviewed');
  assertMentions(dataset({ ...reviewed, citations: [{ text: ' ', effective: null }] }), 'citation');
  assertMentions(dataset({ ...reviewed, citations: [{ text: 'COMAR', effective: 'October 2025' }] }), 'effective');
});

test('valueCell marks a reviewed value', () => {
  const reviewed = value({ status: 'reviewed', value: '60 months', sources: [], citations: [{ text: 'COMAR', effective: null }] });
  assert.equal(valueCell(reviewed), '60 months (reviewed rule)');
});

const TANF_JURISDICTIONS = 55;

test('the TANF roster has 55 jurisdictions from the TANF definition of State, and excludes the Northern Mariana Islands', () => {
  const tanf = program('tanf');
  assert.equal(tanf.roster.length, TANF_JURISDICTIONS);
  ['pr', 'vi', 'gu', 'as', 'dc'].forEach((id) => assert.ok(tanf.roster.some((entry) => entry.id === id), id));
  assert.ok(!tanf.roster.some((entry) => entry.id === 'mp'));
  assert.ok(tanf.rosterSource.quote.startsWith('State means the 50 States'));
});

test('TANF values are reviewed rules, never marked verified, and every roster jurisdiction has a value', () => {
  const tanf = program('tanf');
  assert.deepEqual(tanf.options.map((option) => option.id), ['tanf-time-limit', 'tanf-income-limit']);
  tanf.options.forEach((option) => {
    tanf.roster.forEach((entry) =>
      assert.ok(option.values.some((item) => item.jurisdiction === entry.id), `${option.id} has ${entry.id}`),
    );
    option.values.forEach((item) => assert.notEqual(item.status, 'verified', `${option.id}/${item.jurisdiction}`));
  });
});

test('Georgia shows its 48 month state limit beside the 60 month federal limit, each with its citation', () => {
  const limit = program('tanf').options.find((option) => option.id === 'tanf-time-limit');
  const georgia = limit?.values.filter((item) => item.jurisdiction === 'ga') ?? [];
  assert.deepEqual(
    georgia.map((item) => [item.value, item.scope]).sort(),
    [['48 months', 'jurisdiction time limit'], ['60 months', 'federal lifetime limit']],
  );
  georgia.forEach((item) => assert.ok((item.citations ?? []).length > 0));
});

test('LIHEAP and WIC carry their rule-based options as reviewed values, with the rest Not verified', () => {
  const income = program('liheap').options.find((option) => option.id === 'income-test-applied');
  assert.ok(income);
  assert.equal(income.values.find((item) => item.jurisdiction === 'oh')?.value, '175% of federal poverty guidelines');
  assert.equal(income.values.find((item) => item.jurisdiction === 'wy')?.status, 'not_verified');
  const adjunct = program('wic').options.find((option) => option.id === 'chip-adjunct');
  const accepted = adjunct?.values.filter((item) => item.status === 'reviewed').map((item) => item.jurisdiction).sort();
  assert.deepEqual(accepted, ['dc', 'md', 'nm', 'pa', 'va']);
});

test('programs with dated, partial or non-chosen data say so in a note above the table', () => {
  const noted = ['mcd', 'tanf', 'wic', 'liheap'];
  noted.forEach((id) => assert.ok((program(id as 'mcd').note ?? '').length > 0, `${id} has a note`));
  assert.ok(program('mcd').note?.includes('December 1, 2023'));
  assert.ok(program('mcd').note?.includes('December 5, 2026'));
  assert.ok(program('wic').note?.includes('Sept. 30, 2026'));
  assert.ok(program('tanf').note?.includes('Tribal'));
  assert.ok(program('liheap').note?.includes('not choices'));
});

test('the guide does not claim every value is quoted or that a missing jurisdiction runs no program', () => {
  const page = readFileSync(new URL('../src/pages/guides/state-access-options.tsx', import.meta.url), 'utf8');
  assert.ok(!page.includes('run this program'));
  assert.ok(!page.includes('does not run that program'));
  assert.ok(page.includes('Reviewed rules were vetted by the owner, who confirmed this in December 2026.'));
  assert.ok(!page.includes('not yet quoted'));
  const guideList = readFileSync(new URL('../src/content/guides.ts', import.meta.url), 'utf8');
  assert.ok(!guideList.includes('exact words of the official source'));
});

test('long source addresses in the guide wrap, so the page needs no sideways scrolling at 320 px', () => {
  const css = readFileSync(new URL('../src/pages/guides/guides.css', import.meta.url), 'utf8');
  const rule = css.slice(css.indexOf('.guide-body a {'));
  assert.ok(css.includes('.guide-body a {'));
  assert.ok(rule.slice(0, rule.indexOf('}')).includes('overflow-wrap: anywhere'));
});

test('the guide announces a short status when the table changes, and the table is not a live region', () => {
  const page = readFileSync(new URL('../src/pages/guides/state-access-options.tsx', import.meta.url), 'utf8');
  assert.ok(!page.includes('aria-live'), 'a live region around a 50 to 90 row table would be read out whole');
  assert.ok(page.includes('role="status"'));
  assert.ok(page.includes('role="alert"'));
  assert.ok(page.includes('Showing ${program.label}: ${program.roster.length} jurisdictions.'));
});
