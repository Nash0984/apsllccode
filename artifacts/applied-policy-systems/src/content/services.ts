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
      'Bring benefits, tax-program and service-delivery experience to changes that span SNAP, Medicaid, LIHEAP, free tax filing and tax credits.',
    details: [
      'Map how rules affect intake, verification, referrals, casework and tax-filing workflows.',
      'Find gaps between policy, software, agencies, vendors and community service partners.',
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
      'Translate laws, policy guidance and tax-filing rules into requirements that policy teams can verify and engineers can test.',
    details: [
      'Link each requirement to its source, jurisdiction and effective date.',
      'Test ordinary cases, edge cases and changes to benefit or tax rules.',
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
      'Model selected program rules in small software prototypes so teams can inspect the logic before committing to a production build.',
    details: [
      'Use made-up scenarios to demonstrate how selected rules behave.',
      'Link rules to dated sources, test expected outcomes and flag human judgments.',
    ],
    deliverables: [
      'A working prototype using fabricated data',
      'Readable rules with source references and tests',
      'A clear account of limits and decisions that need a person',
    ],
    forWhom: 'Agencies, funders and vendors evaluating a new workflow or system change.',
  },
];
