/**
 * The firm's services. Home shows each title and summary as a card; the services page shows
 * the example, audience, work and deliverables, so the two pages don't repeat each other.
 * Claims about past work must match the confirmed facts in the Career Fact Base.
 * The software service names a tool the site links to, and claims no more than that tool does (owner, Nov 27, 2026).
 */
export type ServiceIcon = 'expert' | 'requirements' | 'code';

export interface Service {
  /** Page anchor on the services page. Kept stable so existing links keep working. */
  id: string;
  icon: ServiceIcon;
  title: string;
  /** Home card text. */
  summary: string;
  /** A current case that shows the service, for the services page. */
  example: string;
  details: string[];
  deliverables: string[];
  forWhom: string;
}

export const SERVICES: Service[] = [
  {
    id: 'program-operations',
    icon: 'expert',
    title: 'Fit the rule to how the office works',
    summary:
      'We sit with caseworkers, quality control reviewers and VITA preparers and show what to change in forms, notices and handoffs.',
    example:
      'The Medicaid work requirement starts January 1, 2027. We map each exemption to the documents a caseworker can actually get, and to the notice the person receives.',
    details: [
      'Follow a case from application to notice, including each handoff and each time it comes back for correction.',
      'For free tax sites, count referrals to in-person, remote or assisted self-preparation separately from completed returns.',
    ],
    deliverables: [
      'A map of the case from application to notice',
      'The handoffs that break, each tied to a rule, form or screen',
      'The changes to make, in order of effort',
    ],
    forWhom: 'Program leaders, local office managers and VITA coordinators.',
  },
  {
    id: 'requirements',
    icon: 'requirements',
    title: 'Write requirements a vendor can build and you can check',
    summary:
      'Each requirement names its rule, jurisdiction and effective date, with test cases your team runs before accepting the work.',
    example:
      'The SNAP cost share starts in fiscal year 2028 and depends on each jurisdiction’s payment error rate. We write the income and deduction checks as requirements with test cases, so your team can see a fix work before it ships.',
    details: [
      'Write test cases with expected results for ordinary cases, missing information and rule changes.',
      'Your agency owns the requirements and the test cases, so you can check the vendor’s work.',
      'We also work beside vendor engineering teams as SNAP and Medicaid eligibility and quality control experts.',
    ],
    deliverables: [
      'Requirements tied to rule, jurisdiction and effective date',
      'Test cases with expected results',
      'A list of what changes when the rule changes',
    ],
    forWhom: 'Agency IT and procurement staff, and the vendors they hire.',
  },
  {
    id: 'prototypes',
    icon: 'code',
    title: 'Build working software tied to the rule',
    summary:
      'Our work hours and income check runs the SNAP time limit, the Medicaid work rule and the SNAP benefit on sample cases. Each result shows the rule and citation behind it. A caseworker confirms the income before the rules run.',
    example:
      'The Medicaid work rule starts in Maryland on January 1, 2027. The check shows each month as met, not met or unknown, with the start date and the hold-harmless period.',
    details: [
      'Run your test cases through software built on the rules agencies use.',
      'Mark where staff must confirm evidence, so no one loses benefits on an unconfirmed amount.',
    ],
    deliverables: [
      'Working software run on your test cases',
      'A written list of its limits',
    ],
    forWhom: 'Agencies and the vendors who build their systems, who want to see a tool on their own cases first.',
  },
];
