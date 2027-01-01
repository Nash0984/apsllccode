/**
 * The firm's guides on AI in SNAP and Medicaid. The Guides page lists them in this order; each page lives in
 * src/pages/guides under its slug. Every quoted rule was read on its official page on GUIDES_CHECKED_ON, or on the
 * day the guide itself names.
 */
export const GUIDES_CHECKED_ON = 'December 5, 2026';

export type GuideTopicId = 'readiness' | 'contracts-ai' | 'verification-rules';

export const GUIDE_TOPICS: readonly { id: 'all' | GuideTopicId; label: string }[] = [
  { id: 'all', label: 'All guides' },
  { id: 'readiness', label: '2027 readiness and triage' },
  { id: 'contracts-ai', label: 'AI and vendor contracts' },
  { id: 'verification-rules', label: 'Verification and program rules' },
];

export interface GuideRelatedTool {
  href: string;
  label: string;
}

export interface Guide {
  /** Page address under /guides. Kept stable so links keep working. */
  slug: string;
  title: string;
  /** One sentence on the Guides page: what the reader gets. */
  summary: string;
  /** Who the guide is written for. */
  forWhom: string;
  topic: GuideTopicId;
  contactTopic: 'program-operations' | 'requirements';
  relatedTools: readonly GuideRelatedTool[];
}

export const GUIDES = [
  {
    slug: 'guardrails-that-protect-access',
    title: 'Guardrails for AI in SNAP and Medicaid Eligibility',
    summary: 'Where AI fits in eligibility work, and seven guardrails that keep eligible people enrolled, each tied to its federal rule.',
    forWhom: 'Program leaders deciding where AI fits',
    topic: 'contracts-ai',
    contactTopic: 'requirements',
    relatedTools: [
      { href: '/tools/plain-language-public-benefits-glossary', label: 'Plain Language Benefits Glossary' },
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
    ],
  },
  {
    slug: 'access-metrics-for-ai-tools',
    title: 'Access Measures for AI Tools in Benefits Programs',
    summary: 'Seven measures that show whether an AI tool keeps eligible people enrolled, with how to count each one and its warning sign.',
    forWhom: 'Program leaders, data teams and quality control staff',
    topic: 'contracts-ai',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/cross-enrollment-pathway-planner', label: 'Cross-Enrollment Pathway and Privacy Planner' },
      { href: '/tools/denial-cure-and-fair-hearing-calculator', label: 'SNAP and Medicaid Denial and Hearing Deadlines' },
    ],
  },
  {
    slug: 'questions-to-ask-an-ai-vendor',
    title: 'Questions for AI Vendors in SNAP and Medicaid',
    summary: '14 questions a vendor should answer in writing before an agency buys an AI tool, and the contract terms to require.',
    forWhom: 'Procurement staff, program leaders and agency IT',
    topic: 'contracts-ai',
    contactTopic: 'requirements',
    relatedTools: [
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
      { href: '/tools/source-changes', label: 'Source changes' },
    ],
  },
  {
    slug: 'checks-to-write-into-a-vendor-contract',
    title: 'Vendor Contract Checks for SNAP and Medicaid Systems',
    summary:
      'Eight checks an agency can test before it accepts an eligibility system or call center, each with its SNAP and Medicaid rule, and a checklist that prints on one page.',
    forWhom: 'Procurement staff, agency IT, and eligibility and quality control managers',
    topic: 'contracts-ai',
    contactTopic: 'requirements',
    relatedTools: [
      { href: '/tools/tax-credits-and-benefits-screening', label: 'Tax Help and Benefits in One Visit' },
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
    ],
  },
  {
    slug: 'recipient-security-vendor-continuity-and-fair-ai',
    title: 'Recipient-Side Security, Vendor Continuity, and Fair AI: Checkable Requirements for State Benefits Systems',
    summary:
      '17 requirements for a benefits system contract, each with a test to run: safer sign-in, EBT card controls, a plan for outages, and a person behind every denial.',
    forWhom: 'Procurement staff, agency IT, security and program leaders',
    topic: 'contracts-ai',
    contactTopic: 'requirements',
    relatedTools: [
      { href: '/tools/plain-language-public-benefits-glossary', label: 'Plain Language Benefits Glossary' },
      { href: '/tools/source-changes', label: 'Source changes' },
    ],
  },
  {
    slug: 'sample-test-cases-for-missing-wages',
    title: 'Test Cases for Missing Wages in SNAP and Medicaid',
    summary:
      '13 SNAP and Medicaid cases with the result to expect, showing why a blank wage box is not zero, with the math worked by hand and a test sheet that prints on one page.',
    forWhom: 'Agency IT, testers, policy staff and vendors',
    topic: 'verification-rules',
    contactTopic: 'requirements',
    relatedTools: [
      { href: '/tools/benefit-cliff-explorer', label: 'Pay Raise and Benefit Change Calculator' },
      { href: '/tools/tax-credits-and-benefits-screening', label: 'Tax Help and Benefits in One Visit' },
    ],
  },
  {
    slug: 'verify-what-the-rules-require',
    title: 'Verification Requirements in SNAP and Medicaid',
    summary: 'What SNAP and Medicaid require an agency to verify, the order to verify it in, and where automation and AI fit.',
    forWhom: 'Policy staff, eligibility supervisors and caseworkers',
    topic: 'verification-rules',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/denial-cure-and-fair-hearing-calculator', label: 'SNAP and Medicaid Denial and Hearing Deadlines' },
      { href: '/tools/medical-exemption-form-checker', label: 'Medical Exemption Form Checker' },
    ],
  },
  {
    slug: 'state-access-options',
    title: 'Jurisdiction Options in Public Benefits Programs',
    summary:
      'Choices and federal figures by jurisdiction in SNAP, Medicaid and CHIP, TANF, WIC and LIHEAP, each with its source. Quoted values show the exact words.',
    forWhom: 'Policy staff, eligibility supervisors and program managers',
    topic: 'verification-rules',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/tax-credits-and-benefits-screening', label: 'Tax Help and Benefits in One Visit' },
      { href: '/tools/rules-api-guide', label: 'Rules API guide' },
    ],
  },
  {
    slug: 'prwora-final-rule-operational-readiness',
    title: 'Agency Readiness for the PRWORA Refundable Credit Rule',
    summary:
      'What revenue and human services agencies need to do before Treasury\'s refundable credit rule (T.D. 10064) takes effect February 22, 2027.',
    forWhom: 'Revenue agencies, human services agencies and VITA partners',
    topic: 'readiness',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/benefits-by-immigration-status', label: 'Benefits by Immigration Status' },
      { href: '/tools/cross-enrollment-pathway-planner', label: 'Cross-Enrollment Pathway and Privacy Planner' },
    ],
  },
  {
    slug: 'medicaid-community-engagement-operational-readiness',
    title: 'Agency Readiness for Medicaid Community Engagement Rules',
    summary:
      'What Medicaid agencies need for the January 1, 2027 work requirement rule (42 CFR 435.550-435.563): exclusions, court orders and CMS hold harmless.',
    forWhom: 'Medicaid agencies, eligibility systems teams, policy staff and navigators',
    topic: 'readiness',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/medical-exemption-form-checker', label: 'Medical Exemption Form Checker' },
      { href: '/tools/denial-cure-and-fair-hearing-calculator', label: 'SNAP and Medicaid Denial and Hearing Deadlines' },
    ],
  },
  {
    slug: 'snap-fy2027-admin-match-and-error-rate-triage',
    title: 'SNAP FY 2027 Triage: Lowering Error Rates Under a 75 Percent Admin Share',
    summary: 'Six low-cost changes ranked by caseworker hours and payment error rate, what to verify before each, and questions for vendors.',
    forWhom: 'SNAP directors, county administrators, quality control managers and eligibility supervisors',
    topic: 'readiness',
    contactTopic: 'program-operations',
    relatedTools: [
      { href: '/tools/denial-cure-and-fair-hearing-calculator', label: 'SNAP and Medicaid Denial and Hearing Deadlines' },
      { href: '/tools/plain-language-public-benefits-glossary', label: 'Plain Language Benefits Glossary' },
    ],
  },
] as const satisfies readonly Guide[];

export type GuideSlug = (typeof GUIDES)[number]['slug'];

export function guideTopicCount(id: 'all' | GuideTopicId): number {
  return id === 'all' ? GUIDES.length : GUIDES.filter((item) => item.topic === id).length;
}

export function guideTopicLabel(id: GuideTopicId): string {
  return GUIDE_TOPICS.find((item) => item.id === id)?.label ?? id;
}

export function guide(slug: GuideSlug): Guide {
  const found = GUIDES.find((item) => item.slug === slug);
  if (!found) throw new RangeError(`No guide ${slug}`);
  return found;
}

export const guidePath = (slug: GuideSlug) => `/guides/${slug}` as const;
