import { Link } from 'react-router';
import { Cite, GuidePage, GuideTable, Rule, SOURCES, cfr7, cfr42 } from './guide-parts';

export default function VerifyWhatTheRulesRequire() {
  return (
    <GuidePage
      slug="verify-what-the-rules-require"
      checked="Federal regulations were checked on December 5, 2026; the December 23, 2026 SNAP integrity executive order was checked on December 26, 2026."
      lede="Ask a person for proof only after checking the data you already have, and only for what the rules require."
      sources={[
        <Cite href={cfr7('273.2')}>7 CFR 273.2, SNAP application processing and verification</Cite>,
        <Cite href={cfr7('272.8')}>7 CFR 272.8, income and eligibility verification system</Cite>,
        <><Cite href={cfr42('435.952')}>42 CFR 435.952</Cite> and <Cite href={cfr42('435.916')}>42 CFR 435.916</Cite></>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP (revised February 24, 2025)</Cite>,
        <Cite href={SOURCES.snapIntegrityOrder}>Executive order, Protecting the Integrity of the Supplemental Nutrition Assistance Program (December 23, 2026)</Cite>,
      ]}
    >
      <p>
        This guide sets out what SNAP and Medicaid require an agency to verify, the order to verify it in, and where
        automation and AI fit.
      </p>

      <h2 id="what-the-rules-require">What the rules require</h2>
      <p>
        <strong>SNAP</strong> sorts verification into three groups (<Cite href={cfr7('273.2', '(f)')}>7 CFR 273.2(f)</Cite>):
      </p>
      <ul>
        <li>
          <strong>Required for every household</strong> under (f)(1), including gross nonexempt income, immigration
          status, Social Security numbers, disability and some expenses. See{' '}
          <Cite href={cfr7('273.2', '(f)(1)')}>(f)(1)</Cite> for the full list.
        </li>
        <li>
          <strong>Questionable items</strong> under <Cite href={cfr7('273.2', '(f)(2)')}>(f)(2)</Cite>. The agency sets
          written guidelines for what counts as questionable.
        </li>
        <li>
          <strong>Optional items</strong> under <Cite href={cfr7('273.2', '(f)(3)')}>(f)(3)</Cite>. An agency may require
          proof of other factors, but only "Statewide or throughout a project area," never "on a selective, case-by-case
          basis on particular households," and its standards must not allow for inadvertent discrimination.
        </li>
      </ul>
      <p>
        The household has primary responsibility for proof, and the agency "must assist the household in obtaining this
        verification provided the household is cooperating" (<Cite href={cfr7('273.2', '(f)(5)(i)')}>7 CFR 273.2(f)(5)(i)</Cite>).
      </p>
      <p>
        A December 23, 2026 executive order directs USDA to propose new SNAP rules: one within 90 days that would stop
        agencies from accepting a person's own statement as proof unless federal law requires it, and another within 180
        days applying federal digital identity guidelines to SNAP decisions and EBT cards (
        <Cite href={SOURCES.snapIntegrityOrder}>executive order, sec. 5</Cite>). The order does not change what a person
        must prove today under <Cite href={cfr7('273.2', '(f)')}>7 CFR 273.2(f)</Cite>.
      </p>
      <p>
        <strong>Medicaid</strong> puts data first. A person "must not be required to provide additional information or
        documentation unless information needed by the agency" cannot be obtained electronically or does not match (
        <Cite href={cfr42('435.952', '(c)')}>42 CFR 435.952(c)</Cite>). Renewals start from information the agency already
        has (<Cite href={cfr42('435.916', '(a)(2)')}>42 CFR 435.916(a)(2)</Cite>). For the new work requirement, CMS says
        States should "use available reliable data and, wherever possible, automated processes to verify qualifying
        activities" (<Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>).
      </p>

      <h2 id="the-order-to-verify-in">The order to verify in</h2>
      <ol>
        <li>Check the case record and proof already on file.</li>
        <li>Run the data matches the program uses.</li>
        <li>When data confirms a fact, accept it and move on.</li>
        <li>
          When a match conflicts with what the person said and the match is unverified on receipt, confirm it
          independently before any denial, cut or closure.
        </li>
        <li>Ask the person only for what is still missing, and help them get it.</li>
        <li>When the data is silent, treat it as an open question. Never deny or close on silence alone.</li>
      </ol>

      <p>
        To choose which verification changes to make first in fiscal year 2027, see our{' '}
        <Link className="usa-link" to="/guides/snap-fy2027-admin-match-and-error-rate-triage">SNAP FY 2027 triage guide</Link>.
      </p>

      <h2 id="how-snap-treats-data-matches">How SNAP treats data matches</h2>
      <GuideTable
        caption="SNAP data matches before an adverse action"
        headers={['Source', 'Status when received', 'What to do before an adverse action']}
        rows={[
          ['Social Security and SSI benefits, TANF and unemployment insurance benefits', 'Verified upon receipt', 'Act on it, with the usual notice'],
          ['Other income and eligibility verification system matches, such as wage data and IRS unearned income', 'Unverified upon receipt', 'Verify independently first'],
        ]}
      />
      <Rule>
        "Prior to taking action to terminate, deny, or reduce benefits based on information obtained through the IEVS
        which is considered unverified upon receipt, State agencies shall independently verify the information" (
        <Cite href={cfr7('273.2', '(f)(9)(iv)')}>7 CFR 273.2(f)(9)(iii) and (iv)</Cite>).
      </Rule>

      <h2 id="where-automation-and-ai-fit">Where automation and AI fit</h2>
      <GuideTable
        caption="Good and poor uses of automation in verification"
        headers={['Good use', 'Not allowed or not wise']}
        rows={[
          ['Running matches and posting results to the case', 'Treating an unverified match as proof'],
          ['Reading uploaded pay stubs and matching them to required items', 'Choosing which households must send extra proof'],
          ['Listing which required items are still missing', 'Asking for items the rules do not require'],
          ['Prefilling renewals from data on file', 'Closing a case because a record is missing'],
        ]}
      />
      <p>
        A SNAP agency using AI for any of these steps needs FNS approval first, unless the major change rules already
        cover it (<Cite href={SOURCES.fnsAutomation}>FNS, Use of Advanced Automation in SNAP</Cite>).
      </p>
    </GuidePage>
  );
}
