import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';

const TOOLS = [
  {
    to: '/tools/snap-payment-accuracy-review',
    title: 'SNAP payment accuracy review',
    summary:
      'Follow one sample case through a quality control review: the agency’s benefit, the reviewer’s recompute, whether the error counts, and what the error rate costs the agency from October 2027.',
    forWhom: 'For SNAP directors and quality control managers.',
  },
  {
    to: '/tools/work-hours-and-income-check',
    title: 'Work hours and income check',
    summary:
      'Check a fictional person’s pay and hours against the SNAP time limit and the Medicaid work rule, month by month, then work out the SNAP benefit.',
    forWhom: 'For eligibility leaders and the vendors who build their systems.',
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
            Each tool runs our code in your browser on fictional cases. Every figure shows the rule and citation behind
            it.
          </p>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-6">
        <ul className="site-cards" aria-label="Tools">
          {TOOLS.map((tool) => (
            <li key={tool.to} className="site-card">
              <h2 className="font-heading-md margin-top-0 margin-bottom-1">
                <Link className="usa-link" to={tool.to}>{tool.title}</Link>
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
