/**
 * The choices each jurisdiction makes in SNAP, Medicaid and CHIP, TANF and WIC, each value cited with the exact
 * words of its source. Every program has its own roster because the programs do not cover the same jurisdictions.
 */
/** verified: the official page's words are quoted. reviewed: a rule the owner reviewed before loading, with its legal citation. */
export type Status = 'verified' | 'reviewed' | 'not_verified';

export interface Citation {
  text: string;
  /** The day the rule took effect, as YYYY-MM-DD, or null when none is recorded. */
  effective: string | null;
}

export interface Source {
  label: string;
  url: string;
  /** The source's exact words. */
  quote: string;
  /** The day the page was read, as YYYY-MM-DD. */
  read: string;
}

export interface Exception {
  scope: string;
  value: string;
  sources: Source[];
}

export interface OptionValue {
  jurisdiction: string;
  /** Null exactly when status is not_verified. */
  value: string | null;
  status: Status;
  /** 'statewide', or the county, population group, program arm or date range the value covers. */
  scope: string;
  exceptions: Exception[];
  sources: Source[];
  /** The legal citations of a reviewed value. */
  citations?: Citation[];
}

export interface Option {
  id: string;
  label: string;
  definition: string;
  values: OptionValue[];
}

export interface RosterEntry {
  id: string;
  name: string;
  kind: 'state' | 'district' | 'territory' | 'tribal';
}

/** A jurisdiction that is not on a program's roster because it runs something else in its place. */
export interface NotRun {
  name: string;
  reason: string;
  source: Source;
}

/** The programs the guide covers, in page order. The labels load with the page; each program's data loads when chosen. */
export const PROGRAMS = [
  { id: 'snap', label: 'SNAP: broad-based categorical eligibility' },
  { id: 'mcd', label: 'Medicaid and CHIP' },
  { id: 'tanf', label: 'TANF' },
  { id: 'wic', label: 'WIC' },
  { id: 'liheap', label: 'LIHEAP' },
] as const;

export type ProgramId = (typeof PROGRAMS)[number]['id'];

export interface Program {
  id: ProgramId;
  label: string;
  roster: RosterEntry[];
  rosterSource: Source;
  notRun?: NotRun[];
  /** What the table leaves out or where its data is dated, shown above the table. */
  note?: string;
  options: Option[];
}

export interface Dataset {
  asOf: string;
  programs: Program[];
}

/** The day the data was last read from the official pages. */
export const DATASET_AS_OF = '2026-12-05';

type Loaded = { default: unknown };

/** One file per program, so a visitor downloads only the program they open. */
const LOADERS: Record<ProgramId, () => Promise<Loaded>> = {
  snap: () => import('./state-access-options-data/snap.json', { with: { type: 'json' } }),
  mcd: () => import('./state-access-options-data/mcd.json', { with: { type: 'json' } }),
  tanf: () => import('./state-access-options-data/tanf.json', { with: { type: 'json' } }),
  wic: () => import('./state-access-options-data/wic.json', { with: { type: 'json' } }),
  liheap: () => import('./state-access-options-data/liheap.json', { with: { type: 'json' } }),
};

export async function loadProgram(id: ProgramId): Promise<Program> {
  const loaded = await LOADERS[id]();
  return loaded.default as Program;
}

/** Every program together, for the tests and checks that look at the whole dataset. */
export async function loadDataset(): Promise<Dataset> {
  return { asOf: DATASET_AS_OF, programs: await Promise.all(PROGRAMS.map(({ id }) => loadProgram(id))) };
}

const TRIBAL_PREFIX = 'tribal-';
const ISO_DATE_LENGTH = 'YYYY-MM-DD'.length;
export const STATEWIDE = 'statewide';

export const NOT_RUN_LINE = 'Does not run this program';
const NOT_VERIFIED_LINE = 'Not verified';

/** One value as shown in a cell: the value, with its scope in brackets unless it covers the whole jurisdiction. */
export function valueCell(item: OptionValue | undefined): string {
  if (item === undefined) return NOT_RUN_LINE;
  if (item.status === 'not_verified' || item.value === null) return NOT_VERIFIED_LINE;
  const shown = item.status === 'reviewed' ? `${item.value} (reviewed rule)` : item.value;
  return item.scope === STATEWIDE ? shown : `${shown} (${item.scope})`;
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The lines of one table cell: each scoped value, then its exceptions, or the not-run line when there is no value. */
export function cellLines(values: OptionValue[]): string[] {
  if (values.length === 0) return [NOT_RUN_LINE];
  return values.flatMap((item) => [
    valueCell(item),
    ...item.exceptions.map((exception) => `${capitalize(exception.scope)}: ${exception.value}`),
  ]);
}

/** Federal and state agency sites end in .gov or .us. */
export function isOfficialHost(hostname: string): boolean {
  return hostname.endsWith('.gov') || hostname.endsWith('.us');
}

function isIsoDate(text: string): boolean {
  const parsed = new Date(`${text}T00:00:00Z`);
  return text.length === ISO_DATE_LENGTH && !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(text);
}

function sourceErrors(where: string, source: Source, official: (hostname: string) => boolean): string[] {
  const errors: string[] = [];
  let url: URL | null = null;
  try {
    url = new URL(source.url);
  } catch {
    url = null;
  }
  if (!url || url.protocol !== 'https:' || !official(url.hostname)) {
    errors.push(`${where}: ${source.url} is not an https page on an official host`);
  }
  if (source.quote.trim() === '') errors.push(`${where}: the source has an empty quote`);
  if (source.label.trim() === '') errors.push(`${where}: the source has no label`);
  if (!isIsoDate(source.read)) errors.push(`${where}: the read date "${source.read}" is not YYYY-MM-DD`);
  return errors;
}

function rosterErrors(program: Program): string[] {
  return program.roster.flatMap((entry, index) => {
    const where = `${program.id} roster id ${entry.id}`;
    const repeated = program.roster.findIndex((other) => other.id === entry.id) !== index;
    const wrongPrefix = (entry.kind === 'tribal') !== entry.id.startsWith(TRIBAL_PREFIX);
    return [
      ...(repeated ? [`${where}: duplicate`] : []),
      ...(wrongPrefix ? [`${where}: tribal agencies, and only they, use the ${TRIBAL_PREFIX} prefix`] : []),
    ];
  });
}

function valueErrors(
  program: Program,
  option: Option,
  item: OptionValue,
  index: number,
  official: (hostname: string) => boolean,
): string[] {
  const where = `${program.id}/${option.id}/${item.jurisdiction}`;
  const onRoster = program.roster.some((entry) => entry.id === item.jurisdiction);
  const repeated =
    option.values.findIndex((other) => other.jurisdiction === item.jurisdiction && other.scope === item.scope) !== index;
  const needsCitation = item.status === 'verified' && (item.value === null || item.sources.length === 0);
  const citations = item.citations ?? [];
  const badReviewed =
    item.status === 'reviewed' && (item.value === null || citations.length === 0)
      ? [`${where}: a reviewed value needs a value and at least one citation`]
      : [];
  const citationErrors = citations.flatMap((citation) => [
    ...(citation.text.trim() === '' ? [`${where}: a citation has no text`] : []),
    ...(citation.effective !== null && !isIsoDate(citation.effective)
      ? [`${where}: the effective date "${citation.effective}" is not YYYY-MM-DD`]
      : []),
  ]);
  return [
    ...(onRoster ? [] : [`${where}: not on the ${program.id} roster`]),
    ...(repeated ? [`${where}: duplicate value for scope "${item.scope}"`] : []),
    ...(item.status === 'not_verified' && item.value !== null ? [`${where}: a not_verified value must be null`] : []),
    ...badReviewed,
    ...citationErrors,
    ...(needsCitation ? [`${where}: a verified value needs a value and at least one source (no source found)`] : []),
    ...item.sources.flatMap((source) => sourceErrors(where, source, official)),
    ...item.exceptions.flatMap((exception) => [
      ...(exception.sources.length === 0 ? [`${where}: exception "${exception.scope}" has no source`] : []),
      ...exception.sources.flatMap((source) => sourceErrors(where, source, official)),
    ]),
  ];
}

/** Returns one message per problem; an empty list means every value is cited and sits on its program's roster. */
export function validateDataset(dataset: Dataset, official: (hostname: string) => boolean): string[] {
  return dataset.programs.flatMap((program) => [
    ...rosterErrors(program),
    ...sourceErrors(`${program.id} roster source`, program.rosterSource, official),
    ...(program.notRun ?? []).flatMap((item) => sourceErrors(`${program.id} not run: ${item.name}`, item.source, official)),
    ...program.options.flatMap((option) =>
      option.values.flatMap((item, index) => valueErrors(program, option, item, index, official)),
    ),
  ]);
}
