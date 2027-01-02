import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { assessmentText, evaluatePathway } from '../src/tools/cross-enrollment-pathway-planner/evaluate-pathway.ts';
import { ARCHITECTURES, ORIGINS, PRESETS, TARGETS } from '../src/tools/cross-enrollment-pathway-planner/pathway-options.ts';

const status = (origin, target, architecture) => evaluatePathway({ origin, target, architecture }).status;

test('each preset reaches its verified status', () => {
  assert.deepEqual(PRESETS.map((preset) => evaluatePathway(preset).status), ['cleared', 'consent', 'blocked', 'state-fields']);
});

test('a shared database is blocked from every origin to every target', () => {
  for (const origin of ORIGINS) for (const target of TARGETS) assert.equal(status(origin.id, target.id, 'shared'), 'blocked');
});

test('only the listed combinations are cleared, and the rest ask for legal review', () => {
  const allowed = [];
  for (const o of ORIGINS) for (const t of TARGETS) for (const a of ARCHITECTURES) {
    const found = status(o.id, t.id, a.id);
    if (found !== 'review' && found !== 'blocked') allowed.push(`${o.id}>${t.id}>${a.id}`);
  }
  assert.equal(allowed.length, 11);
  assert.equal(status('irs-account', 'credits', 'same-agency'), 'account-only');
  assert.equal(status('irs-account', 'snap', 'outreach'), 'review');
  assert.equal(status('revenue', 'credits', 'outreach'), 'review');
});

test('the copied assessment carries the status and the court case', () => {
  const text = assessmentText(PRESETS[0]);
  assert.match(text, /Legal status: Cleared inside the wall/);
  assert.match(text, /Taylor v\. Kennedy/);
});

test('sources.json contains only official government and court hosts referenced by pathway-rules.ts', () => {
  const officialHosts = new Set(['www.govinfo.gov', 'www.ecfr.gov', 'www.irs.gov', 'www.ssa.gov', 'www.medicaid.gov']);
  const sourcesData = JSON.parse(readFileSync(new URL('../src/tools/cross-enrollment-pathway-planner/sources.json', import.meta.url), 'utf8'));
  const rulesText = readFileSync(new URL('../src/tools/cross-enrollment-pathway-planner/pathway-rules.ts', import.meta.url), 'utf8');
  const keys = Object.keys(sourcesData.sources);
  assert.ok(keys.length > 0);
  for (const [key, entry] of Object.entries(sourcesData.sources)) {
    const url = new URL(entry.url);
    assert.equal(url.protocol, 'https:', `${key} uses https`);
    assert.ok(officialHosts.has(url.hostname), `${key} uses official host ${url.hostname}`);
    assert.ok(!/grahamoneill\.com|cbsnews\.com/i.test(entry.url), `${key} excludes personal/news links`);
    assert.match(rulesText, new RegExp(`source:\\s*'${key}'`), `${key} is referenced by pathway-rules.ts`);
  }
});

test('the planner files are plain ASCII, make no requests and name no State', () => {
  const dir = new URL('../src/tools/cross-enrollment-pathway-planner/', import.meta.url);
  const pages = new URL('../src/pages/tools/', import.meta.url);
  const files = [
    ...readdirSync(dir).map((name) => new URL(name, dir)),
    ...readdirSync(pages).filter((name) => name.startsWith('cross-enrollment-pathway-planner')).map((name) => new URL(name, pages)),
  ];
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    assert.match(text, /^[\t\n\x20-\x7E]*$/, `${file} is not plain ASCII`);
    assert.doesNotMatch(text, /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|dangerouslySetInnerHTML|style=\{/, String(file));
    // Source addresses may name the publisher; the words on screen may not name a State.
    assert.doesNotMatch(text.replace(/https:\/\/[^"'\s]+/g, ''), /Maryland|Pennsylvania|Massachusetts|Virginia|Texas/i, String(file));
  }
});
