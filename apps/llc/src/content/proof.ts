/**
 * Results from the founder's public-sector work before Applied Policy Systems.
 * Every figure comes from a public report, linked in `source`.
 * Do not add a result without a public source.
 */
export interface ProofPoint {
  figure: string;
  label: string;
  context: string;
  sourceLabel: string;
  source: string;
}

export const PROOF: ProofPoint[] = [
  {
    figure: '2,700+',
    label: 'Maryland families enrolled in SNAP',
    context:
      'Maryland DHS, 2025. Graham moved a text campaign to the day summer grocery benefits were issued. It reached 170,700 households in all 24 jurisdictions.',
    sourceLabel: 'Maryland DHS, March 19, 2026',
    source: 'https://dhs.maryland.gov/targeted-outreach-narrows-snap-enrollment-gap-for-maryland-sun-bucks-families/',
  },
  {
    figure: '15',
    label: 'benefit navigators placed at free tax sites',
    context:
      'Maryland DHS, 2025. Graham designed the model and wrote the application for up to $400,000 in state matching funds. The first cohort served 4 jurisdictions.',
    sourceLabel: 'Maryland DHS, Benefit Navigator Corps',
    source:
      'https://dhs.maryland.gov/six-new-counties-join-maryland-department-of-human-services-benefit-navigator-corps-under-maryland-service-year-program/',
  },
  {
    figure: '$36M',
    label: 'in federal refunds in one Philadelphia tax season',
    context:
      'City of Philadelphia, tax year 2017. Graham ran the You Earned It Philly EITC campaign: 26,000+ returns at 20 City sites.',
    sourceLabel: 'City of Philadelphia EITC report (PDF)',
    source: 'https://www.phila.gov/media/20181128100255/2018-EITC-implementation-report.pdf',
  },
];
