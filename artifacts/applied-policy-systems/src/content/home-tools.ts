/**
 * The browser-based tools listed on the front page. The Tools page holds the full
 * rows, the tools that open on their own sites and the program case system, which has no public address yet.
 * Every entry here links to a working tool, so the front page claims nothing the site cannot show. A test keeps each
 * name and address in step with the Tools page.
 */
export interface HomeTool {
  name: string;
  href: string;
  /** One plain sentence on what the visitor can do with it. */
  does: string;
}

export const HOME_TOOLS: readonly HomeTool[] = [
  {
    name: 'Tax Help and Benefits in One Visit',
    href: '/tools/tax-credits-and-benefits-screening',
    does: 'See what a family may get back at tax time, which food, health, energy, school meal and cash help it may get, and its total for the year, from one set of answers.',
  },
  {
    name: 'Benefits by Immigration Status',
    href: '/tools/benefits-by-immigration-status',
    does: 'Pick a card and see which federal programs a person can get, and how where they live changes the answer.',
  },
  {
    name: 'Medical Exemption Form Checker',
    href: '/tools/medical-exemption-form-checker',
    does: 'Check a SNAP or Medicaid medical exemption form against the federal rules, or see when none is needed.',
  },
  {
    name: 'Plain Language Benefits Glossary',
    href: '/tools/plain-language-public-benefits-glossary',
    does: 'Look up a benefits term in plain words, check that a notice reads plainly, or check a text message for length and scam patterns.',
  },
  {
    name: 'Pay Raise and Benefit Change Calculator',
    href: '/tools/benefit-cliff-explorer',
    does: 'Compare a raise or extra shift against SNAP, federal income tax, federal and jurisdiction tax credits and payroll tax (excludes Medicaid and child care).',
  },
  {
    name: 'Cross-Enrollment Pathway and Privacy Planner',
    href: '/tools/cross-enrollment-pathway-planner',
    does: 'Compare federal data-sharing pathways, consent rules and 2027 readiness tasks across benefit and tax programs.',
  },
  {
    name: 'SNAP and Medicaid Denial and Hearing Deadlines',
    href: '/tools/denial-cure-and-fair-hearing-calculator',
    does: 'Enter a notice date to check federal aid-paid-pending, reopening and fair hearing deadlines, cure options and a printable request letter.',
  },
];
