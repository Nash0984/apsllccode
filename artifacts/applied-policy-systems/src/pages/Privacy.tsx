import { GridContainer } from '@trussworks/react-uswds';
import { CONTACT_EMAIL } from '../components/Layout';
import { BackToTop } from '../components/back-to-top';

export default function Privacy() {
  return (
    <GridContainer className="padding-y-6">
      <div className="usa-prose">
        <h1>Privacy</h1>
        <p className="text-base-dark">Last updated December 27, 2026</p>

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
          Four tools run in your browser: Tax Help and Benefits in One Visit, Benefits by Immigration Status, the Medical
          Exemption Form Checker and the Plain Language Benefits Glossary. What you enter there is not sent to a
          server. The screening, the immigration status lookup and the form checker keep it in that browser tab, so
          a reload keeps it, and it clears when you close the tab. A form you have the form checker read, from a PDF or a
          photo, is read in your browser with files this site serves, is never sent, and is forgotten when you leave
          the page. The glossary keeps nothing. The one-file copies of
          the form checker and the glossary, and anything you print, stay on your device. To get the program rules they
          use, the screening and the immigration status lookup each ask the rules service of the benefit and tax rules
          repository for one published release by its id. That request names only the release and the rules, never
          anything you typed. If the service doesn't answer, the tool uses a copy of the same rules that this site serves.
        </p>
        <p>
          The Tax and Benefits Policy Navigator runs on its own site, hosted by Railway. Its public pages need no
          sign-in, so do not enter names, Social Security numbers or other personal details there. Its chat sends a
          question to an outside AI provider only when you choose that option and agree. As the host, Railway
          receives standard request details such as your IP address and browser type.
        </p>
        <p>
          Free Tax Prep Roundtable runs on a separate site. Its browser checks block common taxpayer-ID, email, and
          phone patterns before searches or correction reports are sent, but they do not reliably detect names or
          addresses. Valid searches go to that site&apos;s server, and correction reports are saved there for moderator
          review. Its tax law assistant sends your question to that server, which may pass it to an outside AI
          provider.
        </p>
        <p>
          The VITA Tax Preparation Practice Site runs on its own site, hosted by Railway. It uses pre-seeded practice
          roles and 900-70 numbers, rejects real-looking Social Security numbers, and clears visitor changes on wake and
          every 6 hours awake, so do not enter personal or taxpayer information there. Railway receives standard request
          details such as your IP address and browser type.
        </p>
        <p>
          The Benefits Quality Control System runs on its own site, hosted by Railway. It holds practice cases. If you
          create a practice account there, it keeps the details you enter to create it, so do not enter other personal
          information. Railway receives the same standard request details.
        </p>
        <p>
          The Community Partner Reporting System runs on its own site, hosted by Railway, with its data in a database hosted by
          Neon. It holds only sample organizations and cases, so do not enter personal information. Its application
          for benefits uses a made-up agency, and nothing you enter there is saved or sent to an agency. Its audit log records the IP address of each request, and Railway receives the same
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
