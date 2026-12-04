import { GridContainer } from '@trussworks/react-uswds';
import { Link } from 'react-router-dom';
import { CONTACT_EMAIL } from '../components/Layout';

export default function Terms() {
  return (
    <GridContainer className="padding-y-6">
      <div className="usa-prose">
        <h1>Terms of use</h1>
        <p className="text-base-dark">Last updated December 2026</p>

        <h2>Information on this site</h2>
        <p>
          Content on this site is general information about our services. It is not legal advice, and it does not
          create a client relationship.
        </p>

        <h2>Tools</h2>
        <p>
          The tools run sample cases through software built on the rules agencies use. Their results are not benefit
          decisions and must not be used to decide anyone’s eligibility for a program. Program rules change, so check
          the source each answer links to and ask the agency that runs the program.
        </p>

        <h2>Using the site</h2>
        <p>
          Please don’t enter tax returns, case files or other sensitive records into the tools or the contact form,
          and don’t use the site to disrupt it or to reach anything that isn’t yours.
        </p>

        <h2>Links to other sites</h2>
        <p>
          Some pages link to sites we don’t run, including grahamoneill.com and tools that open on their own hosts.
          Their terms and privacy practices are their own.
        </p>

        <h2>Engagements</h2>
        <p>The terms of any paid work are set in a signed agreement between Applied Policy Systems LLC and the client.</p>

        <h2>Changes and questions</h2>
        <p>
          We may update these terms, and the date at the top shows the latest change. See how we handle what you send
          us in our <Link to="/privacy">privacy notice</Link>. Questions about these terms go to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
    </GridContainer>
  );
}
