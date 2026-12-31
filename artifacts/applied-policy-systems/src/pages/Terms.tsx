import { GridContainer } from '@trussworks/react-uswds';
import { Link } from 'react-router';
import { CONTACT_EMAIL } from '../components/Layout';
import { BackToTop } from '../components/back-to-top';

export default function Terms() {
  return (
    <>
      <section className="site-page-head">
        <GridContainer>
          <h1>Terms of use</h1>
          <p className="site-page-head__note">Last updated December 29, 2026</p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
      <div className="usa-prose">

        <h2>Information on this site</h2>
        <p>
          Content on this site is general information about our services. It is not legal advice, and it does not
          create a client relationship.
        </p>

        <h2>Tools</h2>
        <p>
          The tools run sample cases through software built on the rules agencies use. Their results are not benefit
          decisions and must not be used to decide anyone's eligibility for a program. Program rules change, so check
          the source each answer links to and ask the agency that runs the program.
        </p>

        <h2>Using the site</h2>
        <p>
          Sending the contact form means you agree to these terms. Please don't enter tax returns, case files or other
          sensitive records into the tools or the contact form, and don't use the site to disrupt it or to reach
          anything that isn't yours.
        </p>

        <h2>Links to other sites</h2>
        <p>
          Some pages link to external sites we don't run, including grahamoneill.com and government sources; their
          terms and privacy practices are their own. Tools that open on their own hosts or subdomains of
          appliedpolicysystems.com are covered by the hosting and data-handling notes on our privacy page.
        </p>

        <h2>Engagements</h2>
        <p>The terms of any paid work are set in a signed agreement between Applied Policy Systems LLC and the client.</p>

        <h2>No warranty</h2>
        <p>
          This site and its tools are provided as they are. We work to keep them accurate, but we don't promise that
          they are complete, current or free of errors.
        </p>

        <h2>Limits on liability</h2>
        <p>
          To the extent the law allows, Applied Policy Systems LLC is not liable for losses that come from using this
          site or relying on a tool's result. This does not limit liability for reckless or intentional misconduct or
          any other liability the law does not allow to be limited, and it does not change the terms of a signed
          engagement.
        </p>

        <h2>Governing law</h2>
        <p>
          These terms are governed by the laws of the Commonwealth of Pennsylvania, without regard to its conflict of
          laws rules.
        </p>

        <h2>Changes and questions</h2>
        <p>
          We may update these terms, and the date at the top shows the latest change. See how we handle what you send
          us in our <Link to="/privacy">privacy notice</Link>. Questions about these terms go to{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>
      <BackToTop />
      </GridContainer>
    </>
  );
}
