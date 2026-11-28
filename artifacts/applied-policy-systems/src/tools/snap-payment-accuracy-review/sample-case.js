// The fictional case the SNAP payment accuracy review walks through. Money is whole cents, as
// qc_platform's calc.ts takes it. The agency's figures are what it budgeted; the reviewer's choices are
// what the pay stubs could show. Everything else about the household stays the same in both. The case
// names no State: it uses the federal figures every agency in the 48 States and DC applies (scope 'US'),
// with no broad-based categorical eligibility, so the federal gross income limit applies.
export const SAMPLE_CASE = {
  id: 'household-of-3-november-2026',
  jurisdiction: 'US',
  rulesArea: 'Federal figures for the 48 States and DC',
  sampleMonth: '2026-11',
  sampleMonthName: 'November 2026',
  rulesInForceOn: '2026-11-01',
  householdSize: 3,
  rentCents: 110000,
  agencyPayCents: 180000,
  reviewerPayCents: 230000,
};

/** Pay amounts a visitor can pick for the reviewer's finding, with the sample case's own finding first. */
export const REVIEWER_PAY_CHOICES = [
  { cents: 230000, label: '$2,300', note: 'The sample case' },
  { cents: 182000, label: '$1,820', note: 'A small difference' },
  { cents: 160000, label: '$1,600', note: 'Less pay than the agency counted' },
  { cents: 300000, label: '$3,000', note: 'Pay over the income limit' },
];

/** The slider's range for the reviewer's finding, in cents. */
export const REVIEWER_PAY_RANGE = { min: 100000, max: 320000, step: 1000 };
