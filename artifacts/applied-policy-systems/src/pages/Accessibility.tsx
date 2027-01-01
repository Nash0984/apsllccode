import { GridContainer } from '@trussworks/react-uswds';
import { Link } from 'react-router';
import { CONTACT_EMAIL } from '../components/Layout';
import { BackToTop } from '../components/back-to-top';

export default function Accessibility() {
  return (
    <>
      <section className="site-page-head">
        <GridContainer>
          <h1>Accessibility</h1>
          <p className="site-page-head__note">Last updated December 29, 2026</p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
      <div className="usa-prose">
        <p className="usa-intro">
          We want everyone to be able to use this site, including people who use a keyboard, a screen reader or larger
          text. If something here doesn't work for you, <a href={`mailto:${CONTACT_EMAIL}`}>email us</a> and we'll work
          to fix it.
        </p>

        <h2>The standard</h2>
        <p>
          The goal is the <a href="https://www.w3.org/TR/WCAG22/">Web Content Accessibility Guidelines (WCAG) 2.2</a>,
          level AA. The site partially conforms, which means some parts don't meet the standard yet. That's our own
          assessment. No outside group has audited the site.
        </p>

        <h2>Known problems</h2>
        <ul>
          <li>The site is in English. The glossary has some Spanish, and a fluent Spanish reader hasn't checked it yet.</li>
          <li>Seven tool and case-system walkthrough videos have no sound; each one has written scene descriptions, which you can read as text. The form checker video and the 11 quality control system videos have spoken narration and captions.</li>
        </ul>
        <p>
          This statement covers appliedpolicysystems.com. The <Link to="/tools">Tools</Link> page also links to systems at
          their own addresses, which these checks didn't cover.
        </p>

        <h2>How it was tested</h2>
        <ul>
          <li>
            <strong>Every update:</strong> before a change can go live, tests open every page at phone, tablet and desktop widths,
            run automated axe-core WCAG 2.2 AA checks at phone and desktop widths, check that no tool page scrolls sideways at
            320 pixels wide, and move through the glossary's tabs with the arrow keys.
          </li>
          <li><strong>By hand:</strong> the tools were used with a keyboard, at phone width and at desktop width, in December 2026.</li>
          <li><strong>Not tested:</strong> the site hasn't been tested with a screen reader or in Safari yet.</li>
        </ul>

        <h2>What the site needs</h2>
        <p>
          The site was tested in Chrome. Informational pages and guides can be read with JavaScript turned off;
          interactive tools and the contact form need JavaScript turned on. If your device is set to reduce motion, the
          site and its tools turn animations and smooth scrolling off.
        </p>

        <h2>Report a problem</h2>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. It helps to include the page address, what you were
          trying to do, and the browser or assistive technology you use. If you need something from this site in another
          format, ask at the same address.
        </p>
      </div>
      <BackToTop />
      </GridContainer>
    </>
  );
}
