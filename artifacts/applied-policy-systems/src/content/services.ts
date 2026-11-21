/**
 * The firm's services. Shared by the home page cards and the services page.
 * Claims about past work must match the confirmed facts in the Career Fact Base.
 */
export type ServiceIcon = 'expert' | 'requirements' | 'code';

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  details: string[];
  deliverables: string[];
  forWhom: string;
}

export const SERVICES: Service[] = [
  {
    id: 'program-operations',
    icon: 'expert',
    title: 'Connect policy to program operations',
    summary:
      'See where residents or staff get stuck, from an income check for food or energy assistance to a referral for free tax help.',
    details: [
      'Map what happens at intake, at each handoff and when a case comes back for correction.',
      'For free tax filing, distinguish referrals to in-person, remote or assisted self-preparation from completed returns.',
    ],
    deliverables: [
      'A workflow map with handoffs and decision points',
      'Findings tied to a rule, screen, form or case action',
      'Prioritized options for program and technology teams',
    ],
    forWhom: 'Agency teams, public-service vendors and organizations that connect people with benefits or tax help.',
  },
  {
    id: 'requirements',
    icon: 'requirements',
    title: 'Turn policy into build-ready requirements',
    summary:
      'Give program staff and engineers the same written account of what a form, workflow or calculation must do.',
    details: [
      'Link each requirement to its source, jurisdiction and effective date.',
      'Specify expected results for ordinary cases, missing information and rule changes.',
    ],
    deliverables: [
      'Source-linked, build-ready requirements',
      'Expected-result tests and rule-to-test mapping',
      'Change-impact notes for an identified policy update',
    ],
    forWhom: 'Agencies planning a system change and the vendors implementing it.',
  },
  {
    id: 'prototypes',
    icon: 'code',
    title: 'Prototype traceable rules and tools',
    summary:
      'Build small prototypes around selected rules so teams can inspect and test the logic before planning production software.',
    details: [
      'Use fictional cases to show what changes when a fact is corrected or a different rule is in effect.',
      'Link the calculation to dated sources and identify when staff must confirm evidence or review an exception.',
    ],
    deliverables: [
      'A working prototype using fabricated data',
      'Readable rules with source references and tests',
      'A clear account of limits and decisions that need a person',
    ],
    forWhom: 'Agencies, funders and vendors evaluating a new workflow or system change.',
  },
];
