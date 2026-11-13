import { claimText, getClaim } from '@workspace/website-claims';

/**
 * Results from the founder's public-sector work before Applied Policy Systems.
 * Figures are source-verified; any owner-reported context is labeled.
 * Do not add a result without a matching shared claim.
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
    figure: claimText('results.sunbucks-enrolled'),
    label: 'Maryland families enrolled in SNAP',
    context:
      `Maryland DHS, 2025. Graham moved a text campaign to the day summer grocery benefits were issued. It reached ${claimText('results.sunbucks-households')} households in all ${claimText('results.sunbucks-jurisdictions')} jurisdictions.`,
    sourceLabel: getClaim('results.sunbucks-households').sources[0].label,
    source: getClaim('results.sunbucks-households').sources[0].url!,
  },
  {
    figure: claimText('results.navigator-count'),
    label: 'benefit navigators placed at free tax sites',
    context:
      `Maryland DHS, 2025. Graham designed the model and wrote the application for the owner-reported ${claimText('results.navigator-cash-match')} in state matching funds. The first cohort served ${claimText('results.navigator-jurisdictions')} jurisdictions.`,
    sourceLabel: getClaim('results.navigator-count').sources[0].label,
    source: getClaim('results.navigator-count').sources[0].url!,
  },
  {
    figure: claimText('results.yepi-refunds', 'compact'),
    label: 'in federal refunds in one Philadelphia tax season',
    context:
      `City of Philadelphia, tax year 2017. Graham ran the You Earned It Philly EITC campaign: ${claimText('results.yepi-returns')} returns at ${claimText('results.yepi-sites')} City sites.`,
    sourceLabel: getClaim('results.yepi-refunds').sources[0].label,
    source: getClaim('results.yepi-refunds').sources[0].url!,
  },
  {
    figure: claimText('results.yepi-cwf-eitc-refunds'),
    label: 'in EITC refunds attributed to Campaign for Working Families',
    context:
      `City of Philadelphia, tax year 2017. Campaign for Working Families operated ${claimText('results.yepi-cwf-sites')} of the ${claimText('results.yepi-sites')} City sites.`,
    sourceLabel: getClaim('results.yepi-cwf-eitc-refunds').sources[0].label,
    source: getClaim('results.yepi-cwf-eitc-refunds').sources[0].url!,
  },
  {
    figure: claimText('results.yepi-pathways-eitc-refunds'),
    label: 'in EITC refunds attributed to Pathways PA',
    context:
      `City of Philadelphia, tax year 2017. Pathways PA operated ${claimText('results.yepi-pathways-sites')} of the ${claimText('results.yepi-sites')} City sites.`,
    sourceLabel: getClaim('results.yepi-pathways-eitc-refunds').sources[0].label,
    source: getClaim('results.yepi-pathways-eitc-refunds').sources[0].url!,
  },
];
