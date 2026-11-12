import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSnap, DEFAULT_FACTS } from '../src/demos/snapCalculation.ts';
import { incomeTransition, newIncome, newQc, qcTransition, type IncomeAction, type QcAction } from '../src/demos/workflows.ts';

// Expected values from the pinned income-verification-screens calculation tests,
// not an independent legal certification. No source checkout or network needed.
const rows = [
  { facts: { earnedIncome: 1200 }, benefit: 72, net: 751 },
  { facts: { earnedIncome: 1350 }, benefit: 36, net: 871 },
  { facts: { earnedIncome: 640 }, benefit: 207, net: 303 },
  { facts: { earnedIncome: 900 }, benefit: 144, net: 511 },
  { facts: { earnedIncome: 1950 }, benefit: 0, outcome: 'not_eligible_gross' },
  { facts: { earnedIncome: 1696 }, benefit: 0, outcome: 'no_benefit_initial_month' },
  { facts: { earnedIncome: 1697 }, benefit: 0, outcome: 'not_eligible_gross' },
  { facts: { householdSize: 3, earnedIncome: 2000 }, benefit: 367, net: 1391 },
  { facts: { householdSize: 9, earnedIncome: 0 }, benefit: 2007, net: 0 },
  { facts: { earnedIncome: 0, hasElderlyOrDisabledMember: true, unearnedIncome: 1000, medicalExpenses: 135, shelterCosts: 800 }, benefit: 226, net: 237 },
  { facts: { earnedIncome: 0, unearnedIncome: 1000, medicalExpenses: 135, shelterCosts: 800 }, benefit: 181, net: 387 },
  { facts: { earnedIncome: 500, shelterCosts: 2000 }, benefit: 298, net: 0 },
  { facts: { earnedIncome: 1480 }, benefit: 0, outcome: 'no_benefit_initial_month' },
  { facts: { earnedIncome: 1450 }, benefit: 12 },
  { facts: { earnedIncome: 1480, initialMonth: false }, benefit: 24 },
  { facts: { earnedIncome: 3000, categoricallyEligible: true, initialMonth: false }, benefit: 24 },
  { facts: { householdSize: 2, earnedIncome: 1500, dependentCare: 200 }, benefit: 308, net: 791 },
];
for (const [i, row] of rows.entries()) {
  test(`income source calculator fixture ${i + 1}`, () => {
    const facts = { ...DEFAULT_FACTS, ...row.facts };
    const result = calculateSnap(facts);
    assert.equal(result.benefit, row.benefit);
    if (row.net !== undefined) assert.equal(result.netIncome, row.net);
    assert.equal(result.outcome, row.outcome ?? 'benefit');
    assert.deepEqual(calculateSnap(facts), result);
    assert.ok(result.steps.length >= 6);
    for (const step of result.steps) assert.match(step.cite, /^7 CFR/);
  });
}

test('income dates, jurisdictions and malformed facts fail explicitly', () => {
  for (const date of ['2025-09-30', '2026-10-01', '2026-02-30', '2026-1-15', 'not-a-date'])
    assert.throws(() => calculateSnap(DEFAULT_FACTS, date), /No demo rule set/);
  for (const date of ['2025-10-01', '2026-09-30']) assert.equal(calculateSnap(DEFAULT_FACTS, date).benefit, 72);
  assert.equal(calculateSnap(DEFAULT_FACTS, '2026-01-15', 'PA').benefit, 72);
  assert.throws(() => calculateSnap(DEFAULT_FACTS, '2026-01-15', 'VA'), /jurisdiction/);
  for (const earnedIncome of [-1, 12.5, NaN, Infinity, 1_000_001])
    assert.throws(() => calculateSnap({ ...DEFAULT_FACTS, earnedIncome }), /whole number/);
  assert.throws(() => calculateSnap({ ...DEFAULT_FACTS, householdSize: 18 }));
  assert.throws(() => calculateSnap({ ...DEFAULT_FACTS, initialMonth: 'yes' } as never));
});

const submit = (source: 'pay_stub' | 'employer_record', amount = 1350): IncomeAction => ({
  type: 'submit', source, facts: { ...DEFAULT_FACTS, earnedIncome: amount }, date: '2026-01-15', jurisdiction: 'MD',
});
test('employer workflow is fixed synthetic evidence, then worker decision and reopen', () => {
  const start = newIncome();
  const ready = incomeTransition(start, 'applicant', submit('employer_record', 1350));
  assert.equal(start.records.length, 1);
  assert.equal(start.status, 'awaiting_applicant');
  assert.equal(ready.status, 'ready');
  assert.equal(ready.facts.earnedIncome, 1200);
  assert.equal(ready.evidenceMonthly, 1200);
  assert.equal(ready.reportedMonthly, 1350);
  assert.ok(ready.confirmed);
  assert.throws(() => incomeTransition(ready, 'applicant', { type: 'approve' }));
  assert.throws(() => incomeTransition(ready, 'caseworker', { type: 'deny' }), /must agree/);
  const decided = incomeTransition(ready, 'caseworker', { type: 'approve' });
  assert.equal(decided.status, 'decided');
  assert.equal(decided.decision, 'approve');
  assert.match(JSON.stringify(decided.records.at(-1)?.details), /monthly-benefit|Monthly benefit/);
  assert.throws(() => incomeTransition(decided, 'caseworker', { type: 'approve' }));
  const reopened = incomeTransition(decided, 'caseworker', { type: 'reopen' });
  assert.equal(reopened.status, 'ready'); assert.equal(reopened.decision, null);
  assert.equal(decided.decision, 'approve');
  assert.match(reopened.records.at(-1)!.action, /another review/);
});

test('pay stub requires confirmation, supports escalation/return and gross-failure denial', () => {
  let state = incomeTransition(newIncome(), 'applicant', submit('pay_stub', 1950));
  assert.equal(state.status, 'needs_confirmation'); assert.equal(state.confirmed, false);
  assert.throws(() => incomeTransition(state, 'caseworker', { type: 'approve' }));
  assert.throws(() => incomeTransition(state, 'caseworker', { type: 'confirm', amount: -1 }));
  state = incomeTransition(state, 'caseworker', { type: 'escalate' });
  assert.equal(state.status, 'with_supervisor');
  assert.throws(() => incomeTransition(state, 'caseworker', { type: 'confirm', amount: 1950 }));
  state = incomeTransition(state, 'supervisor', { type: 'return' });
  assert.equal(state.status, 'needs_confirmation');
  state = incomeTransition(state, 'caseworker', { type: 'confirm', amount: 1950 });
  assert.equal(state.status, 'ready');
  assert.throws(() => incomeTransition(state, 'caseworker', { type: 'approve' }));
  state = incomeTransition(state, 'caseworker', { type: 'deny' });
  assert.equal(state.decision, 'deny');
  assert.equal(state.evidenceMonthly, 1950); assert.equal(state.reportedMonthly, 1950);
  assert.equal(newIncome().records.length, 1);
});

test('pay-stub passing path and unsupported submissions do not mutate state', () => {
  const start = newIncome();
  assert.throws(() => incomeTransition(start, 'supervisor', submit('pay_stub')));
  assert.throws(() => incomeTransition(start, 'applicant', { ...submit('pay_stub'), source: 'live_api' } as never));
  assert.throws(() => incomeTransition(start, 'applicant', { ...submit('pay_stub'), date: '2026-10-15' } as never));
  assert.throws(() => incomeTransition(start, 'applicant', { type: 'mystery' } as never));
  assert.equal(start.records.length, 1);
  let state = incomeTransition(start, 'applicant', submit('pay_stub'));
  state = incomeTransition(state, 'caseworker', { type: 'confirm', amount: 1350 });
  assert.equal(calculateSnap(state.facts).benefit, 36);
  state = incomeTransition(state, 'caseworker', { type: 'approve' });
  assert.equal(state.status, 'decided');
});

for (const [submitted, contradictory] of [[1950, 1350], [1350, 1950]]) {
  test(`pay stub $${submitted} cannot be confirmed as $${contradictory}`, () => {
    const state = incomeTransition(newIncome(), 'applicant', submit('pay_stub', submitted));
    const original = structuredClone(state);
    assert.throws(() => incomeTransition(state, 'caseworker', { type: 'confirm', amount: contradictory }), /submitted pay stub amount/);
    assert.deepEqual(state, original);
    assert.equal(state.status, 'needs_confirmation');
    assert.equal(state.confirmed, false);
    for (const type of ['approve', 'deny'] as const) {
      assert.throws(() => incomeTransition(state, 'caseworker', { type }));
    }
    const ready = incomeTransition(state, 'caseworker', { type: 'confirm', amount: submitted });
    assert.equal(ready.facts.earnedIncome, ready.evidenceMonthly);
    const decided = incomeTransition(ready, 'caseworker', { type: submitted === 1950 ? 'deny' : 'approve' });
    assert.match(JSON.stringify(decided.records.at(-1)?.details), new RegExp(`"evidenceMonthly":${submitted}`));
  });
}

function qcSubmitted() {
  let state = newQc();
  for (const action of [
    { type: 'advance' }, { type: 'evidence' }, { type: 'advance' }, { type: 'compare' },
    { type: 'finding', value: 'no_error' }, { type: 'advance' }, { type: 'assemble' }, { type: 'advance' },
  ] as QcAction[]) state = qcTransition(state, 'reviewer', action);
  return state;
}

test('QC requires evidence, comparison, human finding and file assembly', () => {
  const start = newQc();
  let state = qcTransition(start, 'reviewer', { type: 'advance' });
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }), /Complete/);
  state = qcTransition(state, 'reviewer', { type: 'evidence' });
  state = qcTransition(state, 'reviewer', { type: 'advance' });
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'finding', value: 'no_error' }));
  state = qcTransition(state, 'reviewer', { type: 'compare' });
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }));
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'finding', value: 'error' }), /only a no-error/);
  state = qcTransition(state, 'reviewer', { type: 'finding', value: 'no_error' });
  state = qcTransition(state, 'reviewer', { type: 'advance' });
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }));
  assert.equal(start.stage, 0); assert.equal(start.records.length, 1);
  assert.equal(qcSubmitted().stage, 4);
});

test('QC role separation, fresh-auth simulation, return/rework, draft/release', () => {
  let state = qcSubmitted();
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'clear' }, true));
  assert.throws(() => qcTransition(state, 'supervisor', { type: 'clear' }, false), /Fresh authentication/);
  assert.throws(() => qcTransition(state, 'supervisor', { type: 'return', comment: '' }, true), /comment/);
  state = qcTransition(state, 'supervisor', { type: 'return', comment: 'Verify shelter evidence.' }, true);
  assert.equal(state.stage, 2); assert.equal(state.finding, null); assert.equal(state.assembly, false);
  assert.equal(state.comparison, false);
  assert.match(state.records.at(-1)!.action, /Verify shelter/);
  state = qcTransition(state, 'reviewer', { type: 'compare' });
  state = qcTransition(state, 'reviewer', { type: 'finding', value: 'no_error' });
  state = qcTransition(state, 'reviewer', { type: 'advance' });
  state = qcTransition(state, 'reviewer', { type: 'assemble' });
  state = qcTransition(state, 'reviewer', { type: 'advance' });
  state = qcTransition(state, 'supervisor', { type: 'clear' }, true);
  assert.throws(() => qcTransition(state, 'supervisor', { type: 'draft' }));
  assert.throws(() => qcTransition(state, 'director', { type: 'release' }, true));
  state = qcTransition(state, 'director', { type: 'draft' });
  assert.throws(() => qcTransition(state, 'director', { type: 'release' }, false));
  state = qcTransition(state, 'director', { type: 'release' }, true);
  assert.equal(state.stage, 6);
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }));
  assert.throws(() => qcTransition(state, 'director', { type: 'unknown' } as never));
  assert.equal(newQc().stage, 0);
  assert.ok(JSON.stringify(state.records).includes('"simulated":true'));
});

test('QC supervisor return requires a new comparison before a finding or advancement', () => {
  const submitted = qcSubmitted();
  let state = qcTransition(submitted, 'supervisor', { type: 'return', comment: 'Recheck the comparison.' }, true);
  const returned = structuredClone(state);
  assert.equal(state.comparison, false);
  assert.equal(state.finding, null);
  assert.equal(state.assembly, false);
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'finding', value: 'no_error' }));
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }), /Complete/);
  assert.deepEqual(state, returned);
  assert.equal(submitted.comparison, true);
  assert.equal(submitted.stage, 4);
  state = qcTransition(state, 'reviewer', { type: 'compare' });
  assert.throws(() => qcTransition(state, 'reviewer', { type: 'advance' }), /Complete/);
  state = qcTransition(state, 'reviewer', { type: 'finding', value: 'no_error' });
  assert.equal(qcTransition(state, 'reviewer', { type: 'advance' }).stage, 3);
});
