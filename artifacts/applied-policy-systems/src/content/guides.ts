/**
 * The firm's guides on AI in SNAP and Medicaid. The Guides page lists them in this order; each page lives in
 * src/pages/guides under its slug. Every quoted rule was read on its official page on GUIDES_CHECKED_ON.
 */
export const GUIDES_CHECKED_ON = 'December 5, 2026';

export interface Guide {
  /** Page address under /guides. Kept stable so links keep working. */
  slug: string;
  title: string;
  /** One sentence on the Guides page: what the reader gets. */
  summary: string;
  /** Who the guide is written for. */
  forWhom: string;
}

export const GUIDES = [
  {
    slug: 'guardrails-that-protect-access',
    title: 'Guardrails that protect access',
    summary: 'Where AI fits in eligibility work, and seven guardrails that keep eligible people enrolled, each tied to its federal rule.',
    forWhom: 'Program leaders deciding where AI fits',
  },
  {
    slug: 'access-metrics-for-ai-tools',
    title: 'Access metrics for AI tools',
    summary: 'Seven measures that show whether an AI tool keeps eligible people enrolled, with how to count each one and its warning sign.',
    forWhom: 'Program leaders, data teams and quality control staff',
  },
  {
    slug: 'questions-to-ask-an-ai-vendor',
    title: 'Questions to ask an AI vendor',
    summary: '14 questions a vendor should answer in writing before an agency buys an AI tool, and the contract terms to require.',
    forWhom: 'Procurement staff, program leaders and agency IT',
  },
  {
    slug: 'verify-what-the-rules-require',
    title: 'Verify what the rules require, from data first',
    summary: 'What SNAP and Medicaid require an agency to verify, the order to verify it in, and where automation and AI fit.',
    forWhom: 'Policy staff, eligibility supervisors and caseworkers',
  },
  {
    slug: 'state-access-options',
    title: 'Jurisdiction choices in public benefits',
    summary:
      'Which choices and federal figures each jurisdiction has in SNAP, Medicaid and CHIP, TANF, WIC and LIHEAP, listed with the exact words of the official source.',
    forWhom: 'Policy staff, eligibility supervisors and program managers',
  },
] as const satisfies readonly Guide[];

export type GuideSlug = (typeof GUIDES)[number]['slug'];

export function guide(slug: GuideSlug): Guide {
  const found = GUIDES.find((item) => item.slug === slug);
  if (!found) throw new RangeError(`No guide ${slug}`);
  return found;
}

export const guidePath = (slug: GuideSlug) => `/guides/${slug}` as const;
