import { Link } from 'react-router-dom';
import { GridContainer } from '@trussworks/react-uswds';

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
            Each tool runs our rules engine in your browser. Every answer shows the rule and citation behind it, and a
            person confirms the facts before the rules run.
          </p>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-6">
        <ul className="site-cards" aria-label="Tools">
          <li className="site-card">
            <h2 className="font-heading-md margin-top-0 margin-bottom-1">
              <Link className="usa-link" to="/tools/work-hours-and-income-check">
                Work hours and income check
              </Link>
            </h2>
            <p className="margin-y-0">
              Checks a fictional person’s pay and hours against the SNAP time limit and the Medicaid work rule, month by
              month, then works out the SNAP benefit. For eligibility leaders and the vendors who build their systems.
            </p>
          </li>
        </ul>
        <p className="measure-5 margin-top-4">
          More tools follow as each one passes its tests. Our earlier sample workflows and AI experiments stay on the{' '}
          <Link className="usa-link" to="/demos">
            earlier experiments page
          </Link>{' '}
          until the tools replace them.
        </p>
      </GridContainer>
    </>
  );
}
