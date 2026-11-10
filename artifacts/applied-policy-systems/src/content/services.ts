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
    title: 'Tax and public-benefit rule expertise',
    summary:
      'A former state benefits director and tax-program strategist helps teams interpret rules across SNAP, Medicaid and LIHEAP, plus free tax filing and tax credits. Quality control is the federal review that checks a sample of benefit cases for errors.',
    details: [
      'Answer implementation questions with the source rule and its effect on system behavior.',
      'Review benefit quality-control cases and tax-program workflows to find gaps software can prevent.',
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
    summary:
      'We turn laws, policy manuals and tax-filing guidance into requirements and tests. Examples include SNAP, Medicaid, LIHEAP and tax-credit programs.',
    details: [
      'Requirements engineers can build and policy staff can check.',
      'Test cases for edge cases across benefit and tax-filing workflows.',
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
      'Rules-as-code means writing selected program rules as software you can test. We build small prototypes for examples such as SNAP, Medicaid, LIHEAP, refundable credits and free tax-filing workflows.',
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
