import { money, writtenDay } from '../../components/tool-parts';
import {
  SNAP_RULES_DAY,
  TAX_RULES_DAY,
  type comparePayChange,
  type SnapCutoff,
} from '../../tools/benefit-cliff-explorer/cliff-explorer.ts';

type CliffComparison = ReturnType<typeof comparePayChange>;

const signed = (cents: number): string => (cents === 0 ? '$0' : `${cents > 0 ? '+' : '-'}${money(Math.abs(cents))}`);
const minusOrZero = (cents: number): string => (cents === 0 ? '$0' : `-${money(cents)}`);

export function downloadTextFile(filename: string, text: string): void {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
}

export function buildCliffSummaryText({
  comparison,
  cutoff,
  currentHourlyCents,
  currentHours,
  proposedHourlyCents,
  proposedHours,
  includeFica,
}: {
  comparison: CliffComparison;
  cutoff: SnapCutoff;
  currentHourlyCents: number;
  currentHours: number;
  proposedHourlyCents: number;
  proposedHours: number;
  includeFica: boolean;
}): string {
  const lines = [
    'Pay Raise and Benefit Change Summary',
    'Applied Policy Systems (appliedpolicysystems.com/tools/benefit-cliff-explorer)',
    '',
    `Jurisdiction: ${comparison.current.placeName}`,
    `Current schedule: ${money(currentHourlyCents)}/hr x ${currentHours} hrs/wk (${money(comparison.current.wagesCents)}/yr)`,
    `Proposed schedule: ${money(proposedHourlyCents)}/hr x ${proposedHours} hrs/wk (${money(comparison.proposed.wagesCents)}/yr)`,
    '',
    `Annualized net monthly change: ${signed(comparison.netDeltaMonthlyCents)}/mo`,
    `Monthly pay and SNAP change: ${signed(comparison.monthlyPayAndSnapDeltaCents)}/mo`,
    `Annual tax-time credits change: ${signed(comparison.creditsDeltaAnnualCents)}/yr`,
    `Net annual change: ${signed(comparison.netDeltaAnnualCents)}/yr`,
    comparison.grossDeltaAnnualCents > 0
      ? `Amount kept per $100 raise: $${comparison.keepPer100Dollars} (effective loss rate ${comparison.effectiveLossRatePct}%)`
      : 'Amount kept per $100 raise: N/A (proposed pay is not higher than current pay)',
    '',
    cutoff.currentlyEligible
      ? cutoff.cutoffAnnualCents !== null
        ? `SNAP cutoff headroom: about ${money(cutoff.cutoffAnnualCents)}/yr${cutoff.cutoffHourlyCents !== null ? ` (${money(cutoff.cutoffHourlyCents)}/hr at current hours)` : ''}`
        : 'SNAP cutoff headroom: remains eligible up to the $100,000 table cap'
      : `SNAP current status: not eligible under ${comparison.current.placeName}'s pinned rule`,
    '',
    'Annual Breakdown (Current | Proposed | Change)',
    `Gross wages / yr: ${money(comparison.current.wagesCents)} | ${money(comparison.proposed.wagesCents)} | ${signed(comparison.grossDeltaAnnualCents)}`,
    `SNAP / month: ${money(comparison.current.snapMonthlyCents)} | ${money(comparison.proposed.snapMonthlyCents)} | ${signed(comparison.snapDeltaMonthlyCents)}`,
    `SNAP / year: ${money(comparison.current.snapAnnualCents)} | ${money(comparison.proposed.snapAnnualCents)} | ${signed(comparison.snapDeltaMonthlyCents * 12)}`,
    `Federal EITC / yr: ${money(comparison.current.federalEitcCents)} | ${money(comparison.proposed.federalEitcCents)} | ${signed(comparison.proposed.federalEitcCents - comparison.current.federalEitcCents)}`,
    `Refundable CTC / yr: ${money(comparison.current.refundableCtcCents)} | ${money(comparison.proposed.refundableCtcCents)} | ${signed(comparison.proposed.refundableCtcCents - comparison.current.refundableCtcCents)}`,
    `State EITC / yr: ${!comparison.current.stateEitcPublished ? 'None / not modeled' : comparison.current.stateEitcRefundable === false ? `Up to ${money(comparison.current.stateEitcCents)} (non-refundable)` : money(comparison.current.stateEitcCashCents)} | ${!comparison.proposed.stateEitcPublished ? 'None / not modeled' : comparison.proposed.stateEitcRefundable === false ? `Up to ${money(comparison.proposed.stateEitcCents)} (non-refundable)` : money(comparison.proposed.stateEitcCashCents)}`,
    `Federal income tax owed: ${minusOrZero(comparison.current.federalTaxOwedCents)} | ${minusOrZero(comparison.proposed.federalTaxOwedCents)} | ${signed(comparison.current.federalTaxOwedCents - comparison.proposed.federalTaxOwedCents)}`,
  ];
  if (includeFica) {
    lines.push(
      `Employee FICA (7.65%): ${minusOrZero(comparison.current.ficaCents)} | ${minusOrZero(comparison.proposed.ficaCents)} | ${signed(comparison.current.ficaCents - comparison.proposed.ficaCents)}`,
    );
  }
  lines.push(
    `Net resources / yr: ${money(comparison.current.netAnnualCents)} | ${money(comparison.proposed.netAnnualCents)} | ${signed(comparison.netDeltaAnnualCents)}`,
    '',
    `Rule dates: Tax rules for ${writtenDay(TAX_RULES_DAY)}; SNAP rules for ${writtenDay(SNAP_RULES_DAY)}.`,
    'Not modeled: Medicaid, child care subsidies (CCDF), TANF, housing vouchers, and state income tax.',
    'Estimate only. Each agency determines actual eligibility and benefit amounts.',
  );
  return lines.join('\n');
}
