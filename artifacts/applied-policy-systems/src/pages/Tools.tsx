import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';

type Tool = { title: string; works: string; answers: string; forWhom: string; note?: string } & ({ to: string } | { href: string });

/** One row per tool: what it works like, the question it answers and who it is for. */
const TOOLS: Tool[] = [
  {
    to: '/tools/snap-payment-accuracy-review',
    title: 'SNAP payment accuracy review',
    works: 'The federal QC computation sheet and review schedule, with a cost share estimate.',
    answers: 'Enter the pay a reviewer verified. See the correct allotment, the Item 8 finding and whether the error counts toward the payment error rate.',
    forWhom: 'SNAP quality control reviewers, supervisors and directors',
  },
  {
    to: '/tools/tax-credits-and-benefits-screening',
    title: 'Tax credits and benefits screening',
    works: 'A free tax site return, section by section, with the refund always in view.',
    answers: 'Enter a family’s W-2 wages. See their Earned Income and Child Tax Credits, the refund, and a SNAP screen run only with their yes.',
    forWhom: 'Free tax help programs and the benefits agencies that work with them',
  },
  {
    href: 'https://snap-review.appliedpolicysystems.com',
    title: 'SNAP quality control software',
    works: 'Our quality control software, signed in as a QC reviewer, manager, director or policy staff member.',
    answers: 'Work the error rate forecast, the unit work list, and the rules and citations behind each finding in a fictional jurisdiction.',
    forWhom: 'SNAP directors and quality control managers',
    note: 'Opens snap-review.appliedpolicysystems.com. It may take a minute to start.',
  },
];

export default function Tools() {
  return (
    <>
      <section className="site-page-head" aria-labelledby="tools-title">
        <GridContainer>
          <h1 id="tools-title" className="font-heading-2xl margin-top-0">Tools</h1>
          <p className="usa-intro measure-5">Each tool runs our code on fictional cases and names the rule behind every figure.</p>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-4">
        <ul className="tool-list" aria-label="Tools">
          {TOOLS.map((tool) => (
            <li key={tool.title} className="tool-list__row">
              <div className="tool-list__name">
                <h2 className="font-heading-md margin-y-0">
                  {'to' in tool ? (
                    <Link className="usa-link" to={tool.to}>{tool.title}</Link>
                  ) : (
                    <a className="usa-link" href={tool.href}>{tool.title}</a>
                  )}
                </h2>
                <p className="tool-list__works">{tool.works}</p>
              </div>
              <div className="tool-list__detail">
                <p className="margin-y-0">{tool.answers}</p>
                <p className="tool-list__for"><span className="tool-list__label">For</span> {tool.forWhom}</p>
                {tool.note && <p className="tool-list__note">{tool.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </GridContainer>
    </>
  );
}
