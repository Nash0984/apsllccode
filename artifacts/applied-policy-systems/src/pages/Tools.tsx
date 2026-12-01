import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';

type Tool = { title: string; summary: string; forWhom: string } & ({ to: string } | { href: string });

const TOOLS: Tool[] = [
  {
    to: '/tools/snap-payment-accuracy-review',
    title: 'SNAP payment accuracy review',
    summary:
      'Follow one sample case through a quality control review: the agency’s benefit, the reviewer’s recompute, and whether the error counts toward the payment error rate.',
    forWhom: 'For SNAP directors and quality control managers.',
  },
  {
    to: '/tools/tax-credits-and-benefits-screening',
    title: 'Tax credits and benefits screening',
    summary:
      'Follow one family through a free tax site visit: their Earned Income and Child Tax Credits, why the refund does not count against benefits, and a SNAP screen at the same table.',
    forWhom: 'For free tax help programs and the benefits agencies that work with them.',
  },
  {
    href: 'https://snap-review.appliedpolicysystems.com',
    title: 'SNAP quality control software',
    summary:
      'Sign in to our quality control software as a QC reviewer, manager, director or policy staff member in a fictional jurisdiction. See the error rate forecast, the unit work list, and the rules and citations behind each finding.',
    forWhom: 'For SNAP directors and quality control managers. It may take a minute to start.',
  },
];

export default function Tools() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="tools-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Tools</p>
          <h1 id="tools-title" className="font-heading-2xl margin-top-1">
            Tools you can run on sample cases
          </h1>
          <p className="usa-intro measure-5">
            Each tool runs our code on fictional cases. Every figure shows the rule and citation behind it.
          </p>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-6">
        <ul className="site-cards" aria-label="Tools">
          {TOOLS.map((tool) => (
            <li key={tool.title} className="site-card">
              <h2 className="font-heading-md margin-top-0 margin-bottom-1">
                {'to' in tool ? (
                  <Link className="usa-link" to={tool.to}>{tool.title}</Link>
                ) : (
                  <a className="usa-link" href={tool.href}>{tool.title}</a>
                )}
              </h2>
              <p className="margin-y-0">{tool.summary}</p>
              <p className="margin-bottom-0 text-base-dark">{tool.forWhom}</p>
            </li>
          ))}
        </ul>
      </GridContainer>
    </>
  );
}
