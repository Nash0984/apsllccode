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
      'The federal Medicaid work requirement took effect January 1, 2027, with federal court orders in Massachusetts v. Oz and Taylor v. Kennedy narrowing its medical frailty rules. CMS can give a jurisdiction more time, up to December 31, 2028. With CMS approval, an agency can also hold off on denying or closing cases under it for applications and renewals that start through June 30, 2027. We map every exemption to the proof a caseworker can actually obtain and to the notice the person receives.',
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
    guides: ['checks-to-write-into-a-vendor-contract', 'guardrails-that-protect-access'],
  },
];

export type StartingAudienceId = 'operations' | 'procurement' | 'partners';

export interface StartingOption {
  id: string;
  title: string;
  focus: string;
  description: string;
  deliverable: string;
  contactTopic: 'program-operations' | 'requirements' | 'rules-api';
  contactOption: string;
  relatedLink: { to: string; label: string };
}

export interface StartingAudienceGroup {
  id: StartingAudienceId;
  label: string;
  summary: string;
  options: readonly StartingOption[];
}

export const STARTING_AUDIENCE_GROUPS: readonly StartingAudienceGroup[] = [
  {
    id: 'operations',
    label: 'Program leaders and operations',
    summary: 'Focused reviews of client forms, letters and appeal drop-offs.',
    options: [
      {
        id: 'notice-form-audit',
        title: 'Notice, form and accessibility check',
        focus: 'Plain language and WCAG 2.2 AA',
        description:
          'We trim client letters, medical exemption forms and text reminders down to required fields, plain wording and screen-reader access.',
        deliverable: 'Marked-up form and notice packet with legal citations.',
        contactTopic: 'program-operations',
        contactOption: 'notice-form-audit',
        relatedLink: { to: '/tools/medical-exemption-form-checker', label: 'Try Form Checker' },
      },
      {
        id: 'denial-appeal-check',
        title: 'Denial and hearing workflow check',
        focus: 'SNAP and Medicaid re-enrollment',
        description:
          'We find why households lose coverage between a denial letter and a fair hearing or reopening, and align alternative proof options for staff.',
        deliverable: 'Proof checklist and notice timing fixes.',
        contactTopic: 'program-operations',
        contactOption: 'denial-appeal-check',
        relatedLink: { to: '/tools/denial-cure-and-fair-hearing-calculator', label: 'Check denial deadlines' },
      },
    ],
  },
  {
    id: 'procurement',
    label: 'Procurement and IT teams',
    summary: 'Independent checks before your agency posts an RFP, renews a contract or integrates our API.',
    options: [
      {
        id: 'rfp-contract-review',
        title: 'AI vendor and contract review',
        focus: 'Before you post an RFP or renew',
        description:
          'We write clear system requirements, written AI vendor questions and exit terms so your agency keeps ownership and avoids contractor lock-in.',
        deliverable: 'Contract clauses, vendor questions and scoring guide.',
        contactTopic: 'requirements',
        contactOption: 'rfp-contract-review',
        relatedLink: { to: '/guides/checks-to-write-into-a-vendor-contract', label: 'Vendor contract checks guide' },
      },
      {
        id: 'rules-api-evaluation',
        title: 'Benefit and Tax API evaluation',
        focus: 'Read-only catalog and dated endpoints',
        description:
          'We walk your engineers through our public API, check coverage for your programs and plan how dated endpoints fit your setup.',
        deliverable: 'Coverage summary, sample queries and integration plan.',
        contactTopic: 'rules-api',
        contactOption: 'rules-api-evaluation',
        relatedLink: { to: '/tools/rules-api-guide', label: 'Read the API guide' },
      },
    ],
  },
  {
    id: 'partners',
    label: 'VITA and delivery partners',
    summary: 'Practical steps for free tax coalitions, legal aid and community partners connecting families across programs.',
    options: [
      {
        id: 'vita-cross-enrollment',
        title: 'Tax-to-benefits shared intake',
        focus: 'Tax season and year-round help',
        description:
          'We design shared tax and benefits screening steps that follow tax disclosure consent, cover refundable credit updates and cut repeat questions.',
        deliverable: 'Consent steps, referral tracking plan and staff script.',
        contactTopic: 'program-operations',
        contactOption: 'vita-cross-enrollment',
        relatedLink: { to: '/tools/cross-enrollment-pathway-planner', label: 'Open Pathway Planner' },
      },
      {
        id: 'navigator-training-kit',
        title: 'VITA and navigator checklists',
        focus: 'Intake, review and follow-up',
        description:
          'We align tax-site separation of duties, partner referrals and quality-review steps so volunteers and navigators give consistent answers.',
        deliverable: 'Role checklists and shared reference guide.',
        contactTopic: 'program-operations',
        contactOption: 'navigator-training-kit',
        relatedLink: { to: '/tools/tax-credits-and-benefits-screening', label: 'Open Tax and Benefits tool' },
      },
    ],
  },
];

