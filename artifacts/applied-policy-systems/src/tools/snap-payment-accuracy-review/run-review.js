// The SNAP payment accuracy review. Every figure comes from qc_platform's review code, copied unchanged
// into ../rules-engine/qc-platform: calc() fills the FNS-380 worksheet, variance() finds the error and
// whether it counts, and costShare() reads the agency's share of benefit costs from the rule file.
// This file only supplies the sample case's facts and picks the lines and citations the page shows.
import { calc, variance } from '../rules-engine/qc-platform/server/domain/calc.ts';
import { costShare } from '../rules-engine/qc-platform/server/domain/costshare.ts';
import { loadQcRuleSet, QC_RULE_RECORDS } from '../rules-engine/qc-platform-rules.js';
import { SAMPLE_CASE } from './sample-case.js';

const RULES = loadQcRuleSet();
const CONTEXT = { rules: RULES, scope: { jurisdiction: SAMPLE_CASE.jurisdiction, rulesInForceOn: SAMPLE_CASE.rulesInForceOn } };

/** FNS-380-1 Item 8 codes, in plain words. */
export const ERROR_KIND = { 1: 'correct', 2: 'overpaid', 3: 'underpaid', 4: 'not eligible' };

/** The worksheet lines the page shows, by FNS-380 line number, with the rule that sets each fixed amount. */
export const WORKSHEET_LINES = [
  { line: 1, label: 'Monthly pay' },
  { line: 11, label: 'Earnings deduction (20% of pay)' },
  { line: 13, label: 'Standard deduction', parameter: 'snap.param.std_ded' },
  { line: 22, label: 'Income after those deductions' },
  { line: 24, label: 'Rent' },
  { line: 23, label: 'Half of income after deductions' },
  { line: 29, label: 'Shelter deduction (rent above that half)', parameter: 'snap.param.shelter_cap' },
  { line: 30, label: 'Net income' },
  { line: 33, label: '30% of net income' },
  { line: 32, label: 'Maximum benefit for 3 people', parameter: 'snap.param.tfp' },
  { line: 34, label: 'Benefit' },
];

const householdWithPay = (payCents) => ({
  hh: SAMPLE_CASE.householdSize,
  ed: false,
  cat: false,
  earned: payCents,
  unearned: 0,
  medical: 0,
  depcare: 0,
  child: 0,
  rent: SAMPLE_CASE.rentCents,
  util: 0,
  homeless: false,
});

const citationOf = (trace, id) => trace.find((entry) => entry.id === id)?.citation ?? null;

/** What the agency budgeted: the FNS-380 worksheet for the pay it counted. */
export function agencyDecision() {
  return calc(householdWithPay(SAMPLE_CASE.agencyPayCents), CONTEXT);
}

/** The reviewer's recompute for the pay the stubs show, and the error variance() finds against the agency's benefit. */
export function reviewCase(reviewerPayCents) {
  const agency = agencyDecision();
  const found = householdWithPay(reviewerPayCents);
  // The agency authorized the benefit it computed. With no variance excluded, Comparison II uses the reviewer's
  // verified figures, so it matches Comparison I (FNA Handbook 310, s.622).
  const result = variance(householdWithPay(SAMPLE_CASE.agencyPayCents), found, CONTEXT, found, agency.allot);
  const trace = [...result.trace, ...result.b.trace];
  return {
    agencyBenefitCents: result.aAllot,
    correctBenefitCents: result.b.allot,
    eligibleAfterReview: result.b.elig,
    ineligibleReason: result.b.elig ? null : result.b.reason,
    errorCents: result.amt,
    item8: result.item8,
    kind: ERROR_KIND[result.item8],
    counts: result.over,
    toleranceCents: trace.find((entry) => entry.id === 'snap.param.tolerance')?.value ?? null,
    toleranceCitation: citationOf(trace, 'snap.param.tolerance'),
    countsCitation: citationOf(result.trace, 'qc.counts'),
    maximumBenefitCents: result.b.L[32],
    worksheet: WORKSHEET_LINES.map(({ line, label, parameter }) => ({
      line,
      label,
      agencyCents: agency.L[line],
      reviewerCents: result.b.L[line],
      citation: parameter ? citationOf(result.b.trace, parameter) : citationOf(result.b.trace, `snap.l${line}`),
    })),
  };
}

const TIERS_RULE = QC_RULE_RECORDS.find((rule) => rule.id === 'snap.cost_share.tiers');

/** The agency's share of SNAP benefit costs at an error rate, from the cost-share tiers in the rule file. */
export function agencyBill(errorRatePercent, yearlyBenefitCents) {
  return {
    ...costShare(errorRatePercent, yearlyBenefitCents, TIERS_RULE.value),
    startsOn: TIERS_RULE.effective.from,
    citation: TIERS_RULE.source.citation,
    tiers: TIERS_RULE.value,
  };
}
