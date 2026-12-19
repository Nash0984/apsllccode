/**
 * The four tools that run in the visitor's browser, as the front page lists them. The Tools page holds the full
 * rows and two more tools that open on their own sites. Every entry here links to a working tool, so the front page
 * claims nothing the site cannot show. A test keeps each name and address in step with the Tools page.
 */
export interface HomeTool {
  name: string;
  href: string;
  /** One plain sentence on what the visitor can do with it. */
  does: string;
}

export const HOME_TOOLS: readonly HomeTool[] = [
  {
    name: 'Tax help and benefits in one visit',
    href: '/tools/tax-credits-and-benefits-screening',
    does: 'See what a family may get back at tax time and which food, health, energy, school meal and cash help it may get, from one set of answers.',
  },
  {
    name: 'Benefits by immigration status',
    href: '/tools/benefits-by-immigration-status',
    does: 'Pick a card and see which federal programs a person can get, and how where they live changes the answer.',
  },
  {
    name: 'Medical exemption form checker',
    href: '/tools/medical-exemption-form-checker',
    does: 'Check a SNAP or Medicaid medical exemption form against the federal rules, or see when none is needed.',
  },
  {
    name: 'Plain language benefits glossary',
    href: '/tools/plain-language-public-benefits-glossary',
    does: 'Look up a benefits term in plain words, or check that a notice reads plainly.',
  },
];
