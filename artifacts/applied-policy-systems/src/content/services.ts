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
    id: 'eligibility-expertise',
    icon: 'expert',
    title: 'Eligibility and quality control expertise',
    summary:
      'A former state benefits director answers your SNAP and Medicaid rule questions while you build. Quality control is the federal review that checks a sample of cases for errors.',
    details: [
      'Answer rule questions as you build, with a citation for each answer.',
      'Study SNAP quality control error cases to find causes your system can prevent.',
    ],
    deliverables: [
      'A log of rule questions and cited answers',
      'Error causes tied to screens, fields or business rules',
      'Review notes on notices, forms and screens',
    ],
    forWhom: 'Vendors building state eligibility systems, and agency teams.',
  },
  {
    id: 'requirements',
    icon: 'requirements',
    title: 'Policy to requirements',
    summary: 'We turn laws, rules and policy manuals into requirements and tests. Each one cites its source.',
    details: [
      'Requirements engineers can build and policy staff can check.',
      'Test cases for the edge cases where errors start.',
    ],
    deliverables: [
      'Requirements with a citation on every line',
      'Test cases with expected results',
      'A table linking each law to its requirement and test',
    ],
    forWhom: 'Agencies planning a system change, and their vendors.',
  },
  {
    id: 'prototypes',
    icon: 'code',
    title: 'Rules-as-code prototypes',
    summary:
      'Rules-as-code means writing program rules as software you can test. We build small working prototypes that show what can be automated safely.',
    details: [
      'Each rule is stored with the text it comes from.',
      'Each rule has tests, and a person reviews every decision.',
    ],
    deliverables: [
      'A working prototype on made-up data',
      'The rules and their tests',
      'A short note on what can be automated and what needs a person',
    ],
    forWhom: 'Agencies, funders and vendors.',
  },
];
