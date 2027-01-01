/**
 * The firm's services. Home shows each title and summary as a card; the services page shows
 * the example, audience, work and deliverables, so the two pages don't repeat each other.
 * Claims about past work must match the confirmed facts in the Career Fact Base.
 * No service says the firm builds software until the site links to a working tool (owner, Nov 27, 2026).
 */
import type { GuideSlug } from './guides';

export type ServiceIcon = 'expert' | 'requirements' | 'code';

export interface Service {
  /** Page anchor on the services page. Kept stable so existing links keep working. */
  id: string;
  icon: ServiceIcon;
  /** Short focus label shown on the Home service card. */
  label: string;
  title: string;
  /** Home card text. */
  summary: string;
  /** A current case that shows the service, for the services page. */
  example: string;
  details: string[];
  deliverables: string[];
  /** A guide that shows one of the deliverables, linked right after it. */
  sample?: { deliverable: string; guide: GuideSlug; linkText: string };
  forWhom: string;
  /** The guides that go deeper on this service's example, shown under it on the services page. */
  guides: readonly GuideSlug[];
}

export const SERVICES: Service[] = [
  {
    id: 'program-operations',
    icon: 'expert',
    label: 'Program operations',
    title: 'Fit the rule to how the office works',
    summary:
      'We work directly with caseworkers, quality control reviewers and VITA preparers to fix the forms, notices and handoffs that break under a rule change.',
    example:
      'The federal Medicaid work requirement took effect January 1, 2027. CMS can give a jurisdiction more time, up to December 31, 2028. With CMS approval, an agency can also hold off on denying or closing cases under it for applications and renewals that start through June 30, 2027. We map every exemption to the proof a caseworker can actually obtain and to the notice the person receives.',
    details: [
      'Trace a real case end to end from application to notice, capturing every handoff, rework loop and unnecessary document request.',
      'For free tax sites, separate referrals to in-person, remote and assisted self-preparation from completed returns so coordinators see where families drop off.',
      'Align front-line checklists, plain-language notices and supervisor review steps so staff apply the same rule the same way.',
    ],
    deliverables: [
      'A step-by-step case map from application through notice',
      'A prioritized list of broken handoffs, each tied to a specific rule, form or screen',
      'Concrete operational changes ordered by effort and impact on payment accuracy',
    ],
    forWhom: 'Program leaders, local office managers and VITA coordinators.',
    guides: ['medicaid-community-engagement-operational-readiness', 'snap-fy2027-admin-match-and-error-rate-triage', 'verify-what-the-rules-require'],
  },
  {
    id: 'requirements',
    icon: 'requirements',
    label: 'Requirements and testing',
    title: 'Write requirements a vendor can build and you can check',
    summary:
      'We turn each rule, jurisdiction option and effective date into clear requirements and test cases your agency owns and runs before accepting vendor work.',
    example:
      'The SNAP cost share begins in October 2029, the first month of fiscal year 2030, and hinges on each jurisdiction\'s payment error rate for fiscal year 2027, which began October 1, 2026. We write the income, deduction and exemption checks as testable requirements so your team can verify a fix before it ships.',
    details: [
      'Write plain-language test cases with expected results covering standard households, missing evidence and mid-year rule changes.',
      'Your agency keeps full ownership of the requirements and test suite so staff can independently verify vendor releases.',
      'Work alongside vendor engineering teams on SNAP and Medicaid eligibility and quality control rules.',
    ],
    deliverables: [
      'Requirements tied to rule, jurisdiction and effective date',
      'Reusable test cases with expected results for acceptance testing',
      'A change checklist showing what must update whenever a rule or threshold shifts',
    ],
    sample: {
      deliverable: 'Reusable test cases with expected results for acceptance testing',
      guide: 'sample-test-cases-for-missing-wages',
      linkText: 'See 13 sample cases',
    },
    forWhom: 'Agency IT and procurement staff, and the vendors they hire.',
    guides: ['checks-to-write-into-a-vendor-contract', 'questions-to-ask-an-ai-vendor'],
  },
];
