import { claimText, getClaim } from '@workspace/website-claims';

/**
 * Published results from public agencies and their partners, not firm engagements.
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
      `Maryland DHS and mRelief, 2025. Texts reached ${claimText('results.sunbucks-households')} households in all ${claimText('results.sunbucks-jurisdictions')} jurisdictions. A text, a completed application and an enrollment tell you different things.`,
    sourceLabel: getClaim('results.sunbucks-households').sources[0].label,
    source: getClaim('results.sunbucks-households').sources[0].url!,
  },
  {
    figure: claimText('results.navigator-count'),
    label: 'benefit navigators placed at free tax sites',
    context:
      `Maryland DHS’s first cohort served ${claimText('results.navigator-jurisdictions')} jurisdictions in ${claimText('results.navigator-cohort-year')}. Tax sites gave families a place to ask about other benefits.`,
    sourceLabel: getClaim('results.navigator-count').sources[0].label,
    source: getClaim('results.navigator-count').sources[0].url!,
  },
  {
    figure: claimText('results.yepi-refunds', 'compact'),
    label: 'in federal refunds in one Philadelphia tax season',
    context:
      `Philadelphia, tax year ${claimText('results.yepi-tax-year')}: ${claimText('results.yepi-returns')} returns at ${claimText('results.yepi-sites')} City-sponsored sites. Federal refunds totaled ${claimText('results.yepi-refunds', 'exact')}, including ${claimText('results.yepi-eitc-refunds')} in Earned Income Tax Credit refunds.`,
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
