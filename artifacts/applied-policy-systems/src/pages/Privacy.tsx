import { GridContainer } from '@trussworks/react-uswds';
import { CONTACT_EMAIL } from '../components/Layout';
import { BackToTop } from '../components/back-to-top';

export default function Privacy() {
  return (
    <>
      <section className="site-page-head">
        <GridContainer>
          <h1>Privacy</h1>
          <p className="site-page-head__note">Last updated December 31, 2026</p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
      <div className="usa-prose">

        <h2>What this site collects</h2>
        <p>
          This site sets no tracking cookies and runs no advertising or analytics scripts. Our host, Cloudflare,
          keeps standard request logs, such as IP addresses and pages requested, to run and protect the site.
        </p>

        <h2>Contact form</h2>
        <p>
          When you send the contact form, we receive your name, email, organization, topic and message by email. We
          use them to reply to you. The website does not keep a separate contact-submission database.
        </p>
        <aside
          className="usa-alert usa-alert--info margin-y-3"
          aria-labelledby="contact-retention-heading"
          data-testid="contact-retention-status"
        >
          <div className="usa-alert__body">
            <h3 className="usa-alert__heading" id="contact-retention-heading">Mailbox cleanup status is unverified</h3>
            <p className="usa-alert__text">
              We cannot currently verify whether cleanup is installed or enabled in the mailbox that receives APS
              contact messages. This page describes the script prepared for that mailbox, not a confirmed deletion
              schedule.
            </p>
          </div>
        </aside>
        <h3>What the script would do if enabled</h3>
        <ul className="usa-list">
          <li>
            If installed and enabled, the script is designed to move matching, labeled contact conversations to Gmail
            Trash 58 days after their first daily check. Gmail normally removes messages from Trash after 30 more days,
            but Workspace retention settings or legal holds can extend that period.
          </li>
          <li>
            If installed and used, the script stores matching Gmail thread IDs and message timestamps, plus flags showing
            whether cleanup is active and whether a dry run completed. It does not store message bodies, header values,
            names or email addresses.
          </li>
          <li>
            If authorized, its Gmail permission applies to the whole mailbox and includes reading, composing and sending
            messages. The script only reads message headers and timestamps and only modifies matching, labeled
            conversations; it does not compose or send mail.
          </li>
          <li>
            The script checks message metadata again before moving an aged conversation to Trash. A reply that arrives
            after that final check could still be moved with the conversation.
          </li>
        </ul>
        <p>
          The contact form uses Cloudflare Turnstile to reduce automated abuse. Cloudflare processes browser
          and device signals for this security check; we send its verification token, not your message or
          contact fields, to the verification service. See the{' '}
          <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Turnstile Privacy Addendum</a>.
          If you cannot use the check, you can email us directly instead.
        </p>

        <h2>Tools</h2>
        <h3>Tools that run in your browser</h3>
        <p>
          Our browser-based tools are Tax Help and Benefits in One Visit, Pay Raise and Benefit Change Calculator,
          Benefits by Immigration Status, the Medical Exemption Form Checker, SNAP and Medicaid Denial and Hearing
          Deadlines, the Cross-Enrollment Pathway and Privacy Planner and the Plain Language Benefits Glossary. What you enter there is not sent to a server. The
          screening, the immigration status lookup and the form checker keep it in that browser tab, so a reload keeps
          it, and it clears when you close the tab. A form you have the form checker read, from a PDF or a photo, is
          read in your browser with files this site serves, is never sent, and is forgotten when you leave the page.
          The glossary and the two calculators keep nothing. The planner keeps only which checklist items you ticked, in your
          browser, until you choose Reset or clear this site's data. Files you download or print from these tools stay on
          your device and are not sent to us. The Benefits by Immigration Status summary includes the status you selected,
          the jurisdiction if you chose one, any five-year-wait start date, program answers and source labels. Anyone with
          access to the downloaded file can read it. To get the program rules they use, the screening, the pay-change
          calculator and the immigration status lookup each ask the rules service of the benefit and tax rules
          repository for one published release by its id. That request names only the release and the rules, never
          anything you typed. If the service doesn't answer, the tool uses a copy of the same rules that this site serves.
        </p>
        <h3>Tax and Benefits Policy Navigator</h3>
        <p>
          The Tax and Benefits Policy Navigator runs on its own site, hosted by Railway. Its public pages need no
          sign-in, so do not enter names, Social Security numbers or other personal details there. Its chat sends a
          question to an outside AI provider only when you choose that option and agree. As the host, Railway
          receives standard request details such as your IP address and browser type.
        </p>
        <h3>Free Tax Prep Roundtable</h3>
        <p>
          Free Tax Prep Roundtable runs on its own site, hosted on Google Cloud Run. Its browser checks block common
          taxpayer-ID, email, and phone patterns before searches or correction reports are sent, but they do not
          reliably detect names or addresses. Valid searches go to that site&apos;s server, and correction reports are
          saved there for moderator review. Its tax law assistant sends your question to that server, which may pass
          it to an outside AI provider. Google Cloud receives standard request details such as your IP address and
          browser type.
        </p>
        <h3>VITA Tax Preparation Practice Site</h3>
        <p>
          The VITA Tax Preparation Practice Site runs on its own site, hosted by Railway. It uses pre-seeded practice
          roles and 900-70 numbers, rejects real-looking Social Security numbers, and clears visitor changes on wake and
          every 6 hours awake, so do not enter personal or taxpayer information there. Railway receives standard request
          details such as your IP address and browser type.
        </p>
        <h3>Benefits Quality Control System</h3>
        <p>
          The Benefits Quality Control System runs on its own site, hosted by Railway. It holds practice cases. If you
          create a practice account there, it keeps the details you enter to create it, so do not enter other personal
          information. Railway receives the same standard request details.
        </p>
        <h3>Community Partner Reporting System</h3>
        <p>
          The Community Partner Reporting System runs on its own site, hosted by Railway, with its data in a database hosted by
          Neon. It holds only sample organizations and cases, so do not enter personal information. Its application
          for benefits uses a made-up agency, and nothing you enter there is saved or sent to an agency. Its audit log records the IP address of each request, and Railway receives the same
          standard request details.
        </p>
        <h3>Benefit and Tax Rules API</h3>
        <p>
          The public Benefit and Tax Rules API at rules.appliedpolicysystems.com is hosted on Cloudflare Workers. It
          serves read-only rule definitions and accepts stateless fact payloads for rule evaluation; do not send real
          personal records. The interactive explorer on the Rules API guide sends read-only GET requests only when you
          select Run live request. Copied settings links leave out typed search text and household facts. POST evaluation
          examples build a curl command locally without sending facts from your browser. Cloudflare receives standard
          request details such as your IP address and user agent.
        </p>

        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to ask what we hold about you or to have it
          deleted.
        </p>
      </div>
      <BackToTop />
      </GridContainer>
    </>
  );
}
