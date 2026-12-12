import { GridContainer } from '@trussworks/react-uswds';
import { CONTACT_EMAIL } from '../components/Layout';
import { BackToTop } from '../components/back-to-top';

export default function Privacy() {
  return (
    <GridContainer className="padding-y-6">
      <div className="usa-prose">
        <h1>Privacy</h1>
        <p className="text-base-dark">Last updated December 2026</p>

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
        <p>
          The contact form uses Cloudflare Turnstile to reduce automated abuse. Cloudflare processes browser
          and device signals for this security check; we send its verification token, not your message or
          contact fields, to the verification service. See the{' '}
          <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Turnstile Privacy Addendum</a>.
          If you cannot use the check, you can email us directly instead.
        </p>

        <h2>Tools</h2>
        <p>
          The tax credits and SNAP screening, the benefits by immigration status lookup, the SNAP medical
          exemption form checker and the plain language benefits glossary run in your browser. What you enter there is not sent to a server. The screening, the
          lookup and the form checker keep it in that browser tab, so a reload keeps it, and it clears when you
          close the tab. The glossary keeps nothing. The one-file copies of the form checker
          and the glossary, and anything you print, stay on your device.
        </p>
        <p>
          The tax and benefits policy system runs on its own site, hosted by Render, and is read-only. The SNAP quality
          control software runs on a server hosted by Render, with its data in a database hosted by
          Neon. It holds only fictional cases and sample sign-ins, so do not enter personal information. Other
          visitors can see what you enter, and the sample data is reset regularly. As the host, Render receives
          standard request details such as your IP address and browser type.
        </p>
        <p>
          The "Report work hours and exemptions" tool runs on its own site, hosted by Railway, with its data in a database hosted by
          Neon. It holds only sample organizations and cases, so do not enter personal information. Other visitors
          can see what you send. Its audit log records the IP address of each request, and Railway receives the same
          standard request details.
        </p>

        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to ask what we hold about you or to have it
          deleted.
        </p>
      </div>
      <BackToTop />
    </GridContainer>
  );
}
