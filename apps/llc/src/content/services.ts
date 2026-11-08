/**
 * The firm's services. Shared by the home page cards and the services page.
 * Every claim here must match the confirmed facts in the Career Fact Base.
 */
export interface Service {
  id: string;
  title: string;
  /** Lower-case name used in "More about ..." links. */
  short: string;
  summary: string;
  details: string[];
  forWhom: string;
}

export const SERVICES: Service[] = [
  {
    id: 'eligibility-expertise',
    title: 'Eligibility and quality control expertise',
    short: 'eligibility expertise',
    summary:
      'A SNAP and Medicaid eligibility and quality control expert who works alongside your engineers and analysts.',
    details: [
      'Answer program-rule questions as your team designs and builds.',
      'Review federal quality control error cases to find what causes the errors and where a system can prevent them.',
      'Check notices, forms and screens against the rules they carry out.',
    ],
    forWhom: 'Technology firms serving state agencies, and agency teams running a system change.',
  },
  {
    id: 'requirements',
    title: 'Policy to requirements',
    short: 'policy to requirements',
    summary:
      'Statutes, regulations and policy manuals turned into requirements and test cases, each citing the rule it comes from.',
    details: [
      'Requirements written so engineers can build them and policy staff can check them.',
      'Test cases that cover the edge cases where eligibility errors usually start.',
      'A trace from every requirement back to its source in law or policy.',
    ],
    forWhom: 'Agencies preparing a procurement or a system change, and the vendors building it.',
  },
  {
    id: 'prototypes',
    title: 'Rules-as-code prototypes',
    short: 'rules-as-code prototypes',
    summary:
      'Working prototypes that show how program rules can run as tested code, with a source for every rule and a record of every decision.',
    details: [
      'Rules stored with the text of the law or policy they come from.',
      'Automated tests for every rule, and human review before any decision is final.',
      'An audit log that records which rule produced each result.',
    ],
    forWhom: 'Agencies, funders and vendors exploring how far rules can be automated safely.',
  },
];
