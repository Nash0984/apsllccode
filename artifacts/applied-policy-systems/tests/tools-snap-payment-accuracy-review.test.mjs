// The SNAP payment accuracy review runs qc_platform's review code, copied unchanged into
// src/tools/rules-engine/qc-platform. These tests check the copy's quoted rule passages are intact and that
// the sample case gives the hand-worked answers in expected-results.json.
import './support/qc-platform-hooks.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { assertSnippetsIntact } = await import('../src/tools/rules-engine/qc-platform/server/rules/integrity.ts');
const { QC_RULE_RECORDS } = await import('../src/tools/rules-engine/qc-platform-rules.js');
const { agencyBill, reviewCase } = await import('../src/tools/snap-payment-accuracy-review/run-review.js');
const EXPECTED = JSON.parse(readFileSync(new URL('../src/tools/snap-payment-accuracy-review/expected-results.json', import.meta.url), 'utf8'));

test('every quoted rule passage in the copied rule files still matches its stored hash', () => {
  assert.doesNotThrow(() => assertSnippetsIntact(QC_RULE_RECORDS));
});

test('the sample case gives the hand-worked benefit, error and count for each pay finding', () => {
  for (const expected of EXPECTED.reviews) {
    const review = reviewCase(expected.reviewerPayCents);
    assert.equal(review.agencyBenefitCents, EXPECTED.agencyBenefitCents);
    assert.equal(review.correctBenefitCents, expected.correctBenefitCents, expected.work);
    assert.equal(review.errorCents, expected.errorCents, expected.work);
    assert.equal(review.item8, expected.item8, expected.work);
    assert.equal(review.counts, expected.counts, expected.work);
    assert.equal(review.toleranceCents, 5900);
  }
});

test('the worksheet shows each line for both sides and cites the FY2027 figures it uses', () => {
  const { worksheet } = reviewCase(230000);
  const line = (number) => worksheet.find((row) => row.line === number);
  assert.deepEqual([line(1).agencyCents, line(1).reviewerCents], [180000, 230000]);
  assert.deepEqual([line(34).agencyCents, line(34).reviewerCents], [58700, 40700]);
  for (const number of [13, 29, 32]) assert.match(line(number).citation, /FY 2027 COLA/);
  assert.ok(worksheet.every((row) => row.citation));
});

test('the agency bill uses the cost-share tiers from 7 USC 2013(a)(2), starting October 1, 2027', () => {
  for (const expected of EXPECTED.agencyBill) {
    const bill = agencyBill(expected.errorRatePercent, expected.yearlyBenefitCents);
    assert.equal(bill.sharePct, expected.sharePct);
    assert.equal(bill.stateCost, expected.stateCost);
    assert.equal(bill.startsOn, '2027-10-01');
    assert.match(bill.citation, /7 USC 2013\(a\)\(2\)/);
  }
});

test('the second engine is not run on this site, and says so if called', async () => {
  const { init } = await import('../src/tools/rules-engine/z3-solver-stand-in.js');
  await assert.rejects(init(), /does not run on this site/);
});
