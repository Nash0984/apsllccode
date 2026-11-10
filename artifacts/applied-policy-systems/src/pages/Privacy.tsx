import { GridContainer } from '@trussworks/react-uswds';
import { Seo } from '../components/Seo';
import { CONTACT_EMAIL } from '../components/Layout';

export default function Privacy() {
  return (
    <GridContainer className="padding-y-6">
      <Seo title="Privacy" description="What information this website collects and how it is used." path="/privacy" />
      <div className="usa-prose">
        <h1>Privacy</h1>
        <p className="text-base-dark">Last updated November 2026</p>

        <h2>What this site collects</h2>
        <p>
          This site sets no tracking cookies and runs no advertising or analytics scripts. Our host, Cloudflare,
          keeps standard request logs, such as IP addresses and pages requested, to run and protect the site.
        </p>

        <h2>Contact form</h2>
        <p>
          When you send the contact form, we receive your name, email, organization, topic and message by email. We
          use them to reply to you. After the conversation is closed, we retain the email for up to 90 days and then
          delete it. The website does not keep a separate contact-submission database.
        </p>

        <h2>Demos</h2>
        <p>
          Text you type and files you upload in the demos are sent to Google’s Gemini API to produce a result. The
          website does not store those demo inputs. Google processes them under its applicable API terms and privacy
          practices. Use sample data only; never submit real case files, personal information, or confidential data.
          Demo outputs are illustrative, require human review, and are not official benefit decisions.
        </p>

        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to ask what we hold about you or to have it
          deleted.
        </p>
      </div>
    </GridContainer>
  );
}
