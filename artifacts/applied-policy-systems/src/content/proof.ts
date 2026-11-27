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
    label: 'SNAP enrollments from text outreach to SUN Bucks families',
    context:
      `Maryland DHS and mRelief, 2025. Texts reached ${claimText('results.sunbucks-households')} households in all ${claimText('results.sunbucks-jurisdictions')} jurisdictions. A text, a completed application and an enrollment tell you different things.`,
    sourceLabel: getClaim('results.sunbucks-households').sources[0].label,
    source: getClaim('results.sunbucks-households').sources[0].url!,
  },
  {
    figure: claimText('results.navigator-count'),
    label: 'benefit navigators at free tax sites',
    context:
      `Maryland DHS, ${claimText('results.navigator-cohort-year')}. The first cohort served ${claimText('results.navigator-jurisdictions', 'word')} jurisdictions. Families could ask about other benefits where they filed their taxes.`,
    sourceLabel: getClaim('results.navigator-count').sources[0].label,
    source: getClaim('results.navigator-count').sources[0].url!,
  },
];
