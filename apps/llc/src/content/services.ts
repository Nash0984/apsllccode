/**
 * The firm's services. Shared by the home page cards and the services page.
 * Claims about past work must match the confirmed facts in the Career Fact Base.
 */
export type ServiceIcon = 'expert' | 'requirements' | 'code';

export interface Service {
  id: string;
  icon: ServiceIcon;
  title: string;
  /** Lower-case name used in "More about ..." links. */
  short: string;
  summary: string;
  problem: string;
  details: string[];
  deliverables: string[];
  forWhom: string;
}

export const SERVICES: Service[] = [
  {
    id: 'eligibility-expertise',
    icon: 'expert',
    title: 'Eligibility and quality control expertise',
    short: 'eligibility expertise',
    summary:
      'A former state benefits director on your team, answering SNAP and Medicaid rule questions while your engineers build.',
    problem:
      'Engineering teams lose weeks waiting on rule questions, or build on a reading of the policy that federal quality control reviewers will not accept.',
    details: [
      'Answer program-rule questions as your team designs and builds, with the citation for each answer.',
      'Review federal SNAP quality control error cases to find what causes the errors and where your system can prevent them.',
      'Check notices, forms and screens against the rules they carry out.',
    ],
    deliverables: [
      'A running log of rule questions and cited answers your team can reuse',
      'Error-cause findings tied to specific screens, fields or business rules',
      'Review notes on notices, forms and screens',
    ],
    forWhom: 'Technology firms building eligibility systems for state agencies, and agency teams running a system change.',
  },
  {
    id: 'requirements',
    icon: 'requirements',
    title: 'Policy to requirements',
    short: 'policy to requirements',
    summary:
      'Statutes, regulations and policy manuals turned into requirements and test cases that each cite the rule they come from.',
    problem:
      'Requirements written far from the policy drift from it. Nobody can tell which line of law a feature carries out, so errors surface in production.',
    details: [
      'Requirements written so engineers can build them and policy staff can check them.',
      'Test cases that cover the edge cases where eligibility errors usually start.',
      'A trace from every requirement back to its source in law or policy.',
    ],
    deliverables: [
      'A requirements set with a citation on every line',
      'Test cases with expected results for each rule',
      'A traceability matrix from law to requirement to test',
    ],
    forWhom: 'Agencies preparing a procurement or a system change, and the vendors building it.',
  },
  {
    id: 'prototypes',
    icon: 'code',
    title: 'Rules-as-code prototypes',
    short: 'rules-as-code prototypes',
    summary:
      'Working prototypes that run program rules as tested code, with the source text for every rule and a record of every decision.',
    problem:
      'Leaders are asked to approve automation they cannot inspect. A small working prototype shows what can be automated safely before a contract is signed.',
    details: [
      'Rules stored with the text of the law or policy they come from.',
      'Automated tests for every rule, and human review before any decision is final.',
      'An audit log that records which rule produced each result.',
    ],
    deliverables: [
      'A working prototype on synthetic data',
      'The rule library and its automated test suite',
      'A short write-up of what can be automated and what needs a person',
    ],
    forWhom: 'Agencies, funders and vendors exploring how far eligibility rules can be automated safely.',
  },
];
