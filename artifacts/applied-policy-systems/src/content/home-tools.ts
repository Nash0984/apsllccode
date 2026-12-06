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
    name: 'Screen a family for tax credits and SNAP',
    href: '/tools/screen-a-family-for-tax-credits-and-snap',
    does: 'See what a family may get back at tax time and what SNAP it may get, from one set of answers.',
  },
  {
    name: 'Look up benefits by immigration status',
    href: '/tools/look-up-benefits-by-immigration-status',
    does: 'Pick a card and see which federal programs a person can get, and how where they live changes the answer.',
  },
  {
    name: 'Check a medical exemption form',
    href: '/tools/check-a-medical-exemption-form',
    does: 'Check a SNAP or Medicaid medical exemption form against the federal rules, or see when none is needed.',
  },
  {
    name: 'Plain language for tax and benefits',
    href: '/tools/plain-language-for-tax-and-benefits',
    does: 'Look up a benefits term in plain words, or check that a notice reads plainly.',
  },
];
