// Types for run-review.js, so the site's pages type-check without compiling the copied qc_platform code.
export interface WorksheetRow { line: number; label: string; agencyCents: number; reviewerCents: number; citation: string | null }
export interface Review {
  agencyBenefitCents: number;
  correctBenefitCents: number;
  eligibleAfterReview: boolean;
  ineligibleReason: string | null;
  errorCents: number;
  item8: 1 | 2 | 3 | 4;
  kind: 'correct' | 'overpaid' | 'underpaid' | 'not eligible';
  counts: boolean | null;
  toleranceCents: number | null;
  toleranceCitation: string | null;
  countsCitation: string | null;
  maximumBenefitCents: number;
  worksheet: WorksheetRow[];
}
export interface CostShareTier { minPer: number; sharePct: number }
export interface AgencyBill {
  per: number;
  sharePct: number;
  benefitCosts: number;
  stateCost: number;
  tier: string;
  startsOn: string;
  citation: string;
  tiers: CostShareTier[];
}
export const ERROR_KIND: Record<1 | 2 | 3 | 4, Review['kind']>;
export const WORKSHEET_LINES: { line: number; label: string; parameter?: string }[];
export function agencyDecision(): { allot: number; L: Record<number, number> };
export function reviewCase(reviewerPayCents: number): Review;
export function agencyBill(errorRatePercent: number, yearlyBenefitCents: number): AgencyBill;
