/**
 * Browser adaptation of income-verification-screens calculateSnapBenefit.js at
 * 0e00bf4b95c84a1f46c39fe9ca4471e2c8f2ed7b. Uses that source's FY2026 tables,
 * whole-dollar rounding, outcomes and citations; not independently validated law.
 */
export interface HouseholdFacts {
  householdSize: number;
  earnedIncome: number;
  unearnedIncome: number;
  dependentCare: number;
  medicalExpenses: number;
  shelterCosts: number;
  hasElderlyOrDisabledMember: boolean;
  categoricallyEligible: boolean;
  initialMonth: boolean;
}
export interface CalculationStep { title: string; rule: string; calculation: string; result: string; cite: string }
export const RULE_PERIOD = { from: '2025-10-01', to: '2026-09-30', id: 'snap-fy2026-48-states-dc' };
export const DEFAULT_FACTS: HouseholdFacts = {
  householdSize: 1, earnedIncome: 1200, unearnedIncome: 0, dependentCare: 0,
  medicalExpenses: 0, shelterCosts: 0, hasElderlyOrDisabledMember: false,
  categoricallyEligible: false, initialMonth: true,
};
const grossTable = [1696, 2292, 2888, 3483, 4079, 4675, 5271, 5867];
const netTable = [1305, 1763, 2221, 2680, 3138, 3596, 4055, 4513];
const maxTable = [298, 546, 785, 994, 1183, 1421, 1571, 1789];
const forSize = (table: number[], size: number, extra: number) => size <= 8 ? table[size - 1] : table[7] + (size - 8) * extra;
const dollars = (n: number) => `$${n.toLocaleString('en-US')}`;
const roundPercent = (n: number, percent: number) => Math.floor((n * percent + 50) / 100);

export function calculateSnap(facts: HouseholdFacts, date = '2026-01-15', jurisdiction = 'MD') {
  if (!['MD', 'PA'].includes(jurisdiction)) throw new Error('This demonstration supports only the MD and PA fixtures, not this jurisdiction.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date ||
    date < RULE_PERIOD.from || date > RULE_PERIOD.to) {
    throw new Error('No demo rule set covers that date. Use October 1, 2025 through September 30, 2026.');
  }
  for (const key of ['householdSize', 'earnedIncome', 'unearnedIncome', 'dependentCare', 'medicalExpenses', 'shelterCosts'] as const) {
    const max = key === 'householdSize' ? 17 : 1_000_000;
    if (!Number.isInteger(facts[key]) || facts[key] < (key === 'householdSize' ? 1 : 0) || facts[key] > max)
      throw new Error(`${key} must be a whole number within the supported range.`);
  }
  for (const key of ['hasElderlyOrDisabledMember', 'categoricallyEligible', 'initialMonth'] as const) {
    if (typeof facts[key] !== 'boolean') throw new Error(`${key} must be true or false.`);
  }
  const steps: CalculationStep[] = [];
  const step = (title: string, rule: string, calculation: string, result: string, cite: string) =>
    steps.push({ title, rule, calculation, result, cite });
  const size = facts.householdSize;
  const grossIncome = facts.earnedIncome + facts.unearnedIncome;
  const grossLimit = forSize(grossTable, size, 596);
  const netLimit = forSize(netTable, size, 459);
  const maximum = forSize(maxTable, size, 218);
  const grossApplies = !facts.categoricallyEligible && !facts.hasElderlyOrDisabledMember;
  let outcome = grossApplies && grossIncome > grossLimit ? 'not_eligible_gross' : 'benefit';
  let reason = outcome !== 'benefit' ? `Gross income of ${dollars(grossIncome)} is over the limit of ${dollars(grossLimit)}.` : '';
  step('Gross income test', grossApplies ? 'Compare gross income with the household-size limit.' : 'Income test exception in this fixture.',
    `${dollars(grossIncome)} compared with ${dollars(grossLimit)}`, grossApplies ? (grossIncome <= grossLimit ? 'Yes' : 'No') : 'Skipped',
    grossApplies ? '7 CFR 273.9(a)(1)' : '7 CFR 273.10(e)(2)(i)');
  const earned = roundPercent(facts.earnedIncome, 20);
  const standard = size >= 6 ? 299 : [209, 209, 209, 223, 261][size - 1];
  step('Earned income deduction', 'Deduct 20 percent of earned income, rounded to the nearest dollar.',
    `20% × ${dollars(facts.earnedIncome)}`, dollars(earned), '7 CFR 273.9(d)(2)');
  step('Standard deduction', 'Fixed amount by household size in the FY2026 source table.', 'Fiscal year table', dollars(standard), '7 CFR 273.9(d)(1)');
  let other = facts.dependentCare;
  if (facts.hasElderlyOrDisabledMember && facts.medicalExpenses > 0) {
    const medical = Math.max(0, facts.medicalExpenses - 35);
    other += medical;
    step('Medical expenses deduction', 'For an elderly or disabled member, deduct medical costs above $35.',
      `${dollars(facts.medicalExpenses)} − $35`, dollars(medical), '7 CFR 273.10(e)(1)(i)(D)');
  }
  if (facts.dependentCare > 0) step('Dependent care deduction', 'Deduct allowable dependent care costs.',
    dollars(facts.dependentCare), dollars(facts.dependentCare), '7 CFR 273.10(e)(1)(i)(E)');
  const beforeShelter = Math.max(0, grossIncome - earned - standard - other);
  const half = roundPercent(beforeShelter, 50);
  const excess = Math.max(0, facts.shelterCosts - half);
  const shelter = facts.shelterCosts <= 0 ? 0 : facts.hasElderlyOrDisabledMember ? excess : Math.min(excess, 744);
  if (facts.shelterCosts > 0) step('Excess shelter deduction',
    facts.hasElderlyOrDisabledMember ? 'No shelter cap for this household.' : 'Shelter deduction capped at $744.',
    `${dollars(facts.shelterCosts)} − ${dollars(half)}, with applicable cap`, dollars(shelter), '7 CFR 273.10(e)(1)(i)(H) and (I)');
  const netIncome = Math.max(0, beforeShelter - shelter);
  if (!facts.categoricallyEligible && netIncome > netLimit && outcome === 'benefit') {
    outcome = 'not_eligible_net';
    reason = `Net income of ${dollars(netIncome)} is over the limit of ${dollars(netLimit)}.`;
  }
  step('Net income test', facts.categoricallyEligible ? 'Categorically eligible household skips this test.' : `Net limit: ${dollars(netLimit)}.`,
    `${dollars(grossIncome)} − deductions`, dollars(netIncome), facts.hasElderlyOrDisabledMember ? '7 CFR 273.10(e)(2)(i)' : '7 CFR 273.9(a)(2)');
  const householdShare = Math.floor((netIncome * 30 + 99) / 100);
  step('Share the household pays', '30 percent of net income, rounded up.', `30% × ${dollars(netIncome)}`, dollars(householdShare), '7 CFR 273.10(e)(2)(ii)(A)');
  const allotment = maximum - householdShare;
  let benefit = 0;
  let benefitRule = 'Maximum benefit minus household share.';
  let benefitCite = '7 CFR 273.10(e)(2)(ii)(A)';
  if (outcome === 'benefit') {
    if (facts.initialMonth && allotment < 10) {
      outcome = 'no_benefit_initial_month'; reason = 'The first month benefit would be under $10, so none is issued.';
      benefitRule = reason; benefitCite = '7 CFR 273.10(e)(2)(ii)(B)';
    } else if (size <= 2 && !facts.initialMonth) {
      benefit = Math.max(allotment, 24);
      if (allotment < 24) { benefitRule = 'Minimum ongoing benefit for 1 or 2 people: $24.'; benefitCite = '7 CFR 273.10(e)(2)(ii)(C)'; }
    } else if (allotment <= 0) {
      outcome = 'no_benefit'; reason = 'Net income is too high for any benefit.'; benefitCite = '7 CFR 273.10(e)(2)(iii)';
    } else benefit = allotment;
  }
  step('Monthly benefit', benefitRule, `${dollars(maximum)} − ${dollars(householdShare)}`, dollars(benefit), benefitCite);
  return { ruleSetId: RULE_PERIOD.id, outcome, reason, eligible: benefit > 0, benefit, grossIncome, netIncome, householdShare, allotmentBeforeMinimum: allotment, steps };
}
