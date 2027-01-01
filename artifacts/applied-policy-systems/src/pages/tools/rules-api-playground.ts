import { RULES_API } from '../../content/rules-api.ts';

export type PlaygroundMode = 'explain' | 'rule' | 'search' | 'release' | 'decisions' | 'evaluate';

export interface PlaygroundInput {
  mode: PlaygroundMode;
  ruleId: string;
  onDate: string;
  factsJson: string;
  program: string;
  jurisdiction: string;
  query: string;
  limit: number;
}

export interface PlaygroundPreset {
  id: 'explain-expedited' | 'inspect-rule' | 'search-pa-snap' | 'evaluate-curl' | 'latest-release' | 'decision-coverage';
  label: string;
  summary: string;
  input: PlaygroundInput;
}

export interface SearchRuleHit {
  id: string;
  title: string;
}

export interface BuiltPlaygroundRequest {
  ok: true;
  method: 'GET' | 'POST';
  url: string;
  body: string | null;
  curl: string;
  browserExecutable: boolean;
}

export interface PlaygroundValidationError {
  ok: false;
  error: string;
}

export interface PlaygroundResult {
  ok: boolean;
  status: number | null;
  releaseCommit: string | null;
  bodyText: string;
  truncated: boolean;
  elapsedMs: number;
  error?: string;
}

const RULE_ID_PATTERN = /^[a-z0-9._-]+$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CODE_PATTERN = /^[A-Za-z0-9_-]*$/;
const MAX_RULE_ID_LENGTH = 120;
const MAX_FACTS_BYTES = 32 * 1024;
const MAX_RESPONSE_BYTES = 64 * 1024;
const REQUEST_TIMEOUT_MS = 10_000;

export const DEFAULT_EVALUATE_FACTS = JSON.stringify(
  {
    'hh.monthly_gross_income': 40000,
    liquid_resources: 5000,
    'hh.monthly_rent_or_mortgage_and_utilities': 90000,
    'hh.migrant_or_seasonal_farmworker_destitute': false,
  },
  null,
  2,
);

export const PLAYGROUND_PRESETS: readonly PlaygroundPreset[] = [
  {
    id: 'explain-expedited',
    label: 'Explain SNAP expedited rule',
    summary: 'GET /v1/rules/snap.exp.entitled/explain?on=2027-02-01',
    input: {
      mode: 'explain',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
  {
    id: 'inspect-rule',
    label: 'Inspect full rule record',
    summary: 'GET /v1/rules/snap.exp.entitled?on=2027-02-01',
    input: {
      mode: 'rule',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
  {
    id: 'search-pa-snap',
    label: 'Search PA SNAP utility rules',
    summary: 'GET /v1/rules?program=snap&jurisdiction=PA&q=utility&limit=10',
    input: {
      mode: 'search',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
  {
    id: 'evaluate-curl',
    label: 'Build evaluate curl (server-side)',
    summary: 'POST /v1/rules/snap.exp.entitled/evaluate',
    input: {
      mode: 'evaluate',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
  {
    id: 'latest-release',
    label: 'Check latest release',
    summary: 'GET /v1/releases/latest',
    input: {
      mode: 'release',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
  {
    id: 'decision-coverage',
    label: 'View decision coverage',
    summary: 'GET /v1/decisions',
    input: {
      mode: 'decisions',
      ruleId: 'snap.exp.entitled',
      onDate: '2027-02-01',
      factsJson: DEFAULT_EVALUATE_FACTS,
      program: 'snap',
      jurisdiction: 'PA',
      query: 'utility',
      limit: 10,
    },
  },
];

const PLAYGROUND_MODES = new Set<PlaygroundMode>(['explain', 'rule', 'search', 'release', 'decisions', 'evaluate']);

function isValidCalendarDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return parsed.getUTCFullYear() === year && parsed.getUTCMonth() === month - 1 && parsed.getUTCDate() === day;
}

/** Reads structured explorer settings while ignoring free-text search and household facts in the URL. */
export function readPlaygroundParams(params: URLSearchParams): PlaygroundInput {
  const base = PLAYGROUND_PRESETS[0].input;
  const rawMode = params.get('mode');
  const mode: PlaygroundMode = rawMode && PLAYGROUND_MODES.has(rawMode as PlaygroundMode)
    ? (rawMode as PlaygroundMode)
    : base.mode;
  const rawRule = params.get('rule')?.trim() ?? '';
  const ruleId = rawRule && rawRule.length <= MAX_RULE_ID_LENGTH && RULE_ID_PATTERN.test(rawRule)
    ? rawRule
    : base.ruleId;
  const rawDate = params.get('on')?.trim() ?? '';
  const onDate = isValidCalendarDate(rawDate) ? rawDate : base.onDate;
  const rawProgram = params.get('program')?.trim() ?? '';
  const program = params.has('program') && CODE_PATTERN.test(rawProgram) && rawProgram.length <= 40
    ? rawProgram
    : base.program;
  const rawJurisdiction = params.get('jurisdiction')?.trim().toUpperCase() ?? '';
  const jurisdiction = params.has('jurisdiction') && CODE_PATTERN.test(rawJurisdiction) && rawJurisdiction.length <= 16
    ? rawJurisdiction
    : base.jurisdiction;
  const query = mode === 'search' ? '' : base.query;
  const rawLimit = Number(params.get('limit'));
  const limit = Number.isFinite(rawLimit) && rawLimit >= 1 && rawLimit <= 25
    ? Math.trunc(rawLimit)
    : base.limit;

  return {
    mode,
    ruleId,
    onDate,
    factsJson: DEFAULT_EVALUATE_FACTS,
    program,
    jurisdiction,
    query,
    limit,
  };
}

/** Serializes only structured settings; never includes free-text search or factsJson. */
export function writePlaygroundParams(input: PlaygroundInput): URLSearchParams {
  const params = new URLSearchParams();
  if (input.mode === 'explain' && input.ruleId === 'snap.exp.entitled' && input.onDate === '2027-02-01') {
    return params;
  }
  params.set('mode', input.mode);
  if (input.mode === 'explain' || input.mode === 'rule' || input.mode === 'evaluate') {
    const ruleId = input.ruleId.trim();
    if (ruleId && ruleId.length <= MAX_RULE_ID_LENGTH && RULE_ID_PATTERN.test(ruleId)) {
      params.set('rule', ruleId);
    }
    const onDate = input.onDate.trim();
    if (isValidCalendarDate(onDate)) params.set('on', onDate);
  } else if (input.mode === 'search') {
    const program = input.program.trim();
    if (program && CODE_PATTERN.test(program) && program.length <= 40) {
      params.set('program', program);
    }
    const jurisdiction = input.jurisdiction.trim().toUpperCase();
    if (jurisdiction && CODE_PATTERN.test(jurisdiction) && jurisdiction.length <= 16) {
      params.set('jurisdiction', jurisdiction);
    }
    params.set('limit', String(Math.min(25, Math.max(1, Math.trunc(input.limit) || 10))));
  }
  return params;
}

/** Extracts rule ids and titles from a GET /v1/rules JSON response. */
export function extractSearchRuleHits(bodyText: string, max = 10): SearchRuleHit[] {
  if (!bodyText.trim()) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(bodyText);
  } catch {
    return [];
  }
  if (!isPlainObject(parsed) || !Array.isArray(parsed.rules)) return [];
  const hits: SearchRuleHit[] = [];
  for (const entry of parsed.rules) {
    if (!isPlainObject(entry)) continue;
    const id = typeof entry.id === 'string' ? entry.id.trim() : '';
    if (!id || !RULE_ID_PATTERN.test(id)) continue;
    const title = typeof entry.title === 'string' && entry.title.trim() ? entry.title.trim() : id;
    hits.push({ id, title });
    if (hits.length >= max) break;
  }
  return hits;
}

function shellSingleQuote(value: string): string {
  return `'${value.replaceAll("'", "'\\''")}'`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function buildPlaygroundRequest(
  input: PlaygroundInput,
  origin: string = RULES_API.origin,
): BuiltPlaygroundRequest | PlaygroundValidationError {
  if (input.mode === 'release') {
    const url = `${origin}/v1/releases/latest`;
    return {
      ok: true,
      method: 'GET',
      url,
      body: null,
      curl: `curl ${shellSingleQuote(url)}`,
      browserExecutable: true,
    };
  }

  if (input.mode === 'decisions') {
    const url = `${origin}/v1/decisions`;
    return {
      ok: true,
      method: 'GET',
      url,
      body: null,
      curl: `curl ${shellSingleQuote(url)}`,
      browserExecutable: true,
    };
  }

  if (input.mode === 'search') {
    const program = input.program.trim();
    const jurisdiction = input.jurisdiction.trim().toUpperCase();
    const query = input.query.trim();
    const limit = Math.trunc(input.limit);
    if (!CODE_PATTERN.test(program) || program.length > 40) {
      return { ok: false, error: 'Use letters, numbers, hyphens or underscores for the program code.' };
    }
    if (!CODE_PATTERN.test(jurisdiction) || jurisdiction.length > 16) {
      return { ok: false, error: 'Use a short jurisdiction code such as PA, US or NY.' };
    }
    if (query.length > 120) {
      return { ok: false, error: 'Shorten the search text to 120 characters or fewer.' };
    }
    if (!Number.isFinite(limit) || limit < 1 || limit > 25) {
      return { ok: false, error: 'Choose a page limit from 1 to 25 rules.' };
    }
    const params = new URLSearchParams();
    if (program) params.set('program', program);
    if (jurisdiction) params.set('jurisdiction', jurisdiction);
    if (query) params.set('q', query);
    params.set('limit', String(limit));
    const url = `${origin}/v1/rules?${params.toString()}`;
    return {
      ok: true,
      method: 'GET',
      url,
      body: null,
      curl: `curl ${shellSingleQuote(url)}`,
      browserExecutable: true,
    };
  }

  const ruleId = input.ruleId.trim();
  if (!ruleId || ruleId.length > MAX_RULE_ID_LENGTH || !RULE_ID_PATTERN.test(ruleId)) {
    return { ok: false, error: 'Enter a rule id using lowercase letters, numbers, dots, underscores or hyphens.' };
  }
  const onDate = input.onDate.trim();
  if (!isValidCalendarDate(onDate)) {
    return { ok: false, error: 'Enter a valid date in YYYY-MM-DD format.' };
  }

  if (input.mode === 'explain') {
    const params = new URLSearchParams({ on: onDate });
    const url = `${origin}/v1/rules/${encodeURIComponent(ruleId)}/explain?${params.toString()}`;
    return {
      ok: true,
      method: 'GET',
      url,
      body: null,
      curl: `curl ${shellSingleQuote(url)}`,
      browserExecutable: true,
    };
  }

  if (input.mode === 'rule') {
    const params = new URLSearchParams({ on: onDate });
    const url = `${origin}/v1/rules/${encodeURIComponent(ruleId)}?${params.toString()}`;
    return {
      ok: true,
      method: 'GET',
      url,
      body: null,
      curl: `curl ${shellSingleQuote(url)}`,
      browserExecutable: true,
    };
  }

  const byteLength = new TextEncoder().encode(input.factsJson).length;
  if (byteLength > MAX_FACTS_BYTES) {
    return { ok: false, error: 'Keep the facts JSON under 32 KB.' };
  }
  let parsedFacts: unknown;
  try {
    parsedFacts = JSON.parse(input.factsJson);
  } catch {
    return { ok: false, error: 'Enter valid JSON for the facts object.' };
  }
  if (!isPlainObject(parsedFacts)) {
    return { ok: false, error: 'The facts payload must be a JSON object, for example { "liquid_resources": 5000 }.' };
  }
  const payload = { on: onDate, facts: parsedFacts };
  const body = JSON.stringify(payload, null, 2);
  const url = `${origin}/v1/rules/${encodeURIComponent(ruleId)}/evaluate`;
  return {
    ok: true,
    method: 'POST',
    url,
    body,
    curl: `curl -X POST ${shellSingleQuote(url)} \\\n  -H "Content-Type: application/json" \\\n  -d ${shellSingleQuote(JSON.stringify(payload))}`,
    browserExecutable: false,
  };
}

function truncateText(text: string): { bodyText: string; truncated: boolean } {
  if (text.length <= MAX_RESPONSE_BYTES) return { bodyText: text, truncated: false };
  return { bodyText: `${text.slice(0, MAX_RESPONSE_BYTES)}\n... (truncated at 64 KB)`, truncated: true };
}

export async function executePlaygroundRequest(
  request: BuiltPlaygroundRequest,
  fetchImpl: typeof fetch = globalThis.fetch,
): Promise<PlaygroundResult> {
  if (!request.browserExecutable) {
    return {
      ok: false,
      status: null,
      releaseCommit: null,
      bodyText: '',
      truncated: false,
      elapsedMs: 0,
      error: 'POST /evaluate requests are server-side only because the Rules API allows GET requests from browsers. Copy the curl command below to run it from a terminal or backend.',
    };
  }
  const startedAt = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => { controller.abort(); }, REQUEST_TIMEOUT_MS);
  try {
    const response = await fetchImpl(request.url, {
      method: request.method,
      headers: request.method === 'POST'
        ? { Accept: 'application/json', 'Content-Type': 'application/json' }
        : { Accept: 'application/json' },
      body: request.method === 'POST' ? request.body : undefined,
      signal: controller.signal,
    });
    const elapsedMs = Math.max(0, Date.now() - startedAt);
    const releaseCommit = response.headers.get('Rules-Release-Commit');
    const rawText = await response.text();
    let formatted = rawText;
    try {
      formatted = JSON.stringify(JSON.parse(rawText), null, 2);
    } catch {
      // Leave non-JSON bodies untouched so error messages remain readable.
    }
    const { bodyText, truncated } = truncateText(formatted);
    return {
      ok: response.ok,
      status: response.status,
      releaseCommit,
      bodyText,
      truncated,
      elapsedMs,
    };
  } catch (error) {
    const elapsedMs = Math.max(0, Date.now() - startedAt);
    const timedOut = error instanceof Error && error.name === 'AbortError';
    return {
      ok: false,
      status: null,
      releaseCommit: null,
      bodyText: '',
      truncated: false,
      elapsedMs,
      error: timedOut
        ? 'The Rules API did not answer within 10 seconds. Check your connection or try the curl command.'
        : 'Could not reach the Rules API from this browser. Live browser GET requests work on appliedpolicysystems.com; from preview or other origins, copy and run the curl command from a server.',
    };
  } finally {
    clearTimeout(timer);
  }
}
