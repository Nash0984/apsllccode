import '../../styles/uswds-table.scss';
import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { guidePath } from '../../content/guides';
import { Cite, GoodPractice, GuidePage, GuideTable, PrintSheet, Rule, SOURCES, cfr7, cfr42 } from './guide-parts';

const CHECKED_ON = 'December 25, 2026';

/** One check: what the contract requires, a test the agency can run, and the rule or advice behind it. */
function Check({ name, test, children }: { name: string; test: ReactNode; children: ReactNode }) {
  return (
    <li>
      <p><strong>{name}</strong></p>
      {children}
      <p><strong>Test it: </strong>{test}</p>
    </li>
  );
}

/** The checklist an agency can print and attach to a statement of work, in the order of the checks above it. */
const CHECKLIST: { requirement: string; test: string; basis: string }[] = [
  {
    requirement: 'Opens a dated task for an agency worker for every reported change.',
    test: 'Report a new job through the call center screen.',
    basis: '7 CFR 273.12(c); 42 CFR 435.916(d). The task is good practice.',
  },
  {
    requirement: 'Holds approval until each new document and call record is marked reviewed, and warns before the deadline.',
    test: 'Upload a pay stub that differs from the budget, then try to approve.',
    basis: '7 CFR 273.2(f)(6); 42 CFR 435.952(a). The hold is good practice.',
  },
  {
    requirement: 'Blocks contractor logins from interviews and eligibility decisions, and logs who acted and when.',
    test: 'Sign in as a contractor and try to approve a case.',
    basis: '7 CFR 272.4(a)(2); 42 CFR 431.10(c)(2)',
  },
  {
    requirement: 'Applies each program\'s own reporting rules before shared data changes a case.',
    test: 'Send a Medicaid wage match to a SNAP household on simplified reporting.',
    basis: '7 CFR 273.12(a)(5)(vi); 42 CFR 435.916(d)(1)(i)',
  },
  {
    requirement: 'Converts weekly and biweekly pay to a monthly amount by the agency\'s written method.',
    test: 'Enter $400 a week. At 4.3, SNAP counts $1,720 a month.',
    basis: '7 CFR 273.10(c)(2)(i); 42 CFR 435.603(h)',
  },
  {
    requirement: 'Uses the rate in effect for the month being decided, and stops if none is loaded.',
    test: 'Run one household for September and for October.',
    basis: '7 CFR 272.10(b)(1)(vii); 42 CFR 435.4. The stop is good practice.',
  },
  {
    requirement: 'Corrects table and math errors at any amount, and sends judgment calls to a person.',
    test: 'Enter a deduction that is $5 off, then a pay stub that conflicts.',
    basis: '7 CFR 272.10(b)(1)(i); 42 CFR 433.112(b)(14). The split is good practice.',
  },
  {
    requirement: 'Scores the agency\'s own case reviews at the official SNAP threshold and at $0.',
    test: 'Score a case with a $30 error both ways.',
    basis: 'H.R. 11270, sec. 4113; 42 CFR 431.812. Scoring at $0 is good practice.',
  },
];

function PrintableChecklist() {
  return (
    <PrintSheet
      label="Printable checklist"
      intro="Attach this page to a statement of work, then fill in the last column as you accept the work. It prints on one page."
      button="Print the checklist"
      testId="checklist"
    >
      <table className="usa-table usa-table--stacked usa-table--borderless guide-table">
        <caption>Eight checks for an eligibility system or call center contract</caption>
        <thead>
          <tr>
            <th scope="col">The system</th>
            <th scope="col">Test to run</th>
            <th scope="col">Basis</th>
            <th scope="col">Passed on</th>
          </tr>
        </thead>
        <tbody>
          {CHECKLIST.map(({ requirement, test, basis }, index) => (
            <tr key={requirement}>
              <th scope="row" data-label="The system">{index + 1}. {requirement}</th>
              <td data-label="Test to run">{test}</td>
              <td data-label="Basis">{basis}</td>
              <td data-label="Passed on"><span className="guide-blank">Date: </span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="guide-one-page__note">
        For SNAP and Medicaid. Rules checked {CHECKED_ON}. Your jurisdiction's own rules may ask for more. Applied
        Policy Systems, appliedpolicysystems.com{guidePath('checks-to-write-into-a-vendor-contract')}
      </p>
    </PrintSheet>
  );
}

export default function ChecksToWriteIntoAVendorContract() {
  return (
    <GuidePage
      slug="checks-to-write-into-a-vendor-contract"
      lede="Write these eight checks into a contract for an eligibility system or a call center that handles SNAP or Medicaid cases. Your agency can test each one before it accepts the work."
      checked={`Each rule was checked against its source on ${CHECKED_ON}.`}
      sources={[
        <><Cite href={cfr7('272.4')}>7 CFR 272.4</Cite>, <Cite href={cfr7('272.10')}>7 CFR 272.10</Cite>, <Cite href={cfr7('273.2')}>7 CFR 273.2</Cite>, <Cite href={cfr7('273.9')}>7 CFR 273.9</Cite>, <Cite href={cfr7('273.10')}>7 CFR 273.10</Cite>, <Cite href={cfr7('273.12')}>7 CFR 273.12</Cite> and <Cite href={cfr7('275.12')}>7 CFR 275.12</Cite></>,
        <><Cite href={cfr42('431.10')}>42 CFR 431.10</Cite>, <Cite href={cfr42('431.812')}>42 CFR 431.812</Cite>, <Cite href={cfr42('433.112')}>42 CFR 433.112</Cite>, <Cite href={cfr42('435.4')}>42 CFR 435.4</Cite>, <Cite href={cfr42('435.559')}>42 CFR 435.559</Cite>, <Cite href={cfr42('435.560')}>42 CFR 435.560</Cite>, <Cite href={cfr42('435.603')}>42 CFR 435.603</Cite>, <Cite href={cfr42('435.916')}>42 CFR 435.916</Cite> and <Cite href={cfr42('435.952')}>42 CFR 435.952</Cite></>,
        <Cite href={SOURCES.hr11270}>H.R. 11270, sections 4102, 4112 and 4113 (signed December 23, 2026)</Cite>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.fnsTolerance}>FNS, SNAP quality control error tolerance threshold</Cite>,
        <Cite href={SOURCES.fnsCola}>FNS, SNAP cost-of-living adjustments for fiscal year 2027</Cite>,
      ]}
    >
      <p>
        Errors often start where work changes hands or where a system does the math. The first four checks cover the
        handoff. The last four cover the math. Each check shows the federal rule behind it. Where the rule sets the goal
        and the way to reach it is our advice, we mark that part as good practice.
      </p>
      <p>
        Want the short version? <a href="#one-page-checklist">Go to the one-page checklist</a>. Need cases to test with?
        Start with our <Link className="usa-link" to={guidePath('sample-test-cases-for-missing-wages')}>Test Cases for Missing Wages in SNAP and Medicaid</Link>.
      </p>

      <h2 id="checks-on-the-handoff">Four checks on the handoff</h2>
      <ol className="guide-steps">
        <Check
          name="A reported change always opens a task."
          test="Report a new job through the call center screen. An agency worker should get a task that day, with a due date."
        >
          <p>
            When a call center or an upload records a change in income, address, household or expenses, the system opens
            a dated task for an agency worker. A typed note on its own is easy to miss.
          </p>
          <Rule>
            In SNAP, a change that raises benefits takes effect "no later than the first allotment issued 10 days after
            the date the change was reported" (<Cite href={cfr7('273.12', '(c)(1)(i)')}>7 CFR 273.12(c)(1)(i)</Cite>).
            For most changes that lower them, the agency sends a notice "within 10 days of the date the change was
            reported" (<Cite href={cfr7('273.12', '(c)(2)(i)')}>7 CFR 273.12(c)(2)(i)</Cite>). In Medicaid, the agency
            "must promptly redetermine eligibility" when it learns of a change that may affect it (
            <Cite href={cfr42('435.916', '(d)(1)')}>42 CFR 435.916(d)(1)</Cite>).
          </Rule>
          <GoodPractice>The rules set the deadlines. The automatic task is how we suggest meeting them.</GoodPractice>
        </Check>
        <Check
          name="Nothing goes unread before approval."
          test="Upload a pay stub that differs from the budget, then try to approve the case. The system should stop and show the stub."
        >
          <p>
            Before a worker approves a case, the system lists each document and call record nobody has reviewed. The
            worker marks each one as used or not needed.
          </p>
          <Rule>
            SNAP case files "must be documented to support eligibility, ineligibility, and benefit level
            determinations" (<Cite href={cfr7('273.2', '(f)(6)')}>7 CFR 273.2(f)(6)</Cite>). A Medicaid agency "must
            promptly evaluate information received or obtained by it" (
            <Cite href={cfr42('435.952', '(a)')}>42 CFR 435.952(a)</Cite>).
          </Rule>
          <GoodPractice>
            The hold is our advice. It should never turn into a denial or a late case, so require a warning well before
            the deadline. For SNAP, that is 30 days for most applications (
            <Cite href={cfr7('273.2', '(g)(1)')}>7 CFR 273.2(g)(1)</Cite>) and 7 days for expedited service (
            <Cite href={cfr7('273.2', '(i)(3)')}>7 CFR 273.2(i)(3)</Cite>).
          </GoodPractice>
        </Check>
        <Check
          name="Contractor logins can't decide a case."
          test="Sign in as a contractor and try to approve a case, then to record a certification interview. Both should fail, and the log should show each try."
        >
          <p>
            Contractors can answer calls and sort documents. The system blocks their logins from interviews and
            eligibility decisions, and records who received each fact, who acted on it and when.
          </p>
          <Rule>
            In SNAP, "Volunteers and other non-State agency employees shall not conduct certification interviews or
            certify SNAP applicants," with a few exceptions (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>).
            In Medicaid, eligibility decisions may be delegated "only to a government agency which maintains personnel
            standards on a merit basis" (<Cite href={cfr42('431.10', '(c)(2)')}>42 CFR 431.10(c)(2)</Cite>).
          </Rule>
          <p>
            <strong>Only in a new SNAP pilot: </strong>a law signed December 23, 2026 lets USDA approve pilots in up to
            5 States. A State in the pilot can use contractors for some certification work, for a limited time, when
            under 90% of its applications or recertifications are on time in a quarter because of an emergency, a
            seasonal cycle, a staffing shortage or a disaster. Even there, a contractor can't determine eligibility,
            conduct interviews, act on reported changes, start enforcement, do quality control, hold hearings, or screen
            or refer people for employment and training (<Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4112</Cite>). If
            your jurisdiction isn't in the pilot, don't write its terms into the contract.
          </p>
        </Check>
        <Check
          name="Shared data follows each program's own rules."
          test="Send a Medicaid wage match showing higher pay to a SNAP household on simplified reporting. The result should match the SNAP rule and the method your agency chose."
        >
          <p>
            One system often serves SNAP and Medicaid. When a data match arrives for one program, the system checks the
            other program's reporting rules before it changes that case.
          </p>
          <Rule>
            For SNAP households on simplified reporting, an agency must act when a household reports income over the
            gross income limit. It "need not act if the household reports a change for another public assistance program
            in which it is participating" when that program takes no action and the change would lower SNAP. For every
            other change a household reports between periodic reports, the agency picks one of two methods. It acts on all
            of them, or it "must not act on changes that would result in a decrease in the household's benefits" unless
            an exception applies, such as information "considered verified upon receipt" (
            <Cite href={cfr7('273.12', '(a)(5)(vi)')}>7 CFR 273.12(a)(5)(vi)</Cite>). When Medicaid reviews a change for
            most families and adults, it can ask only for "information relating to such change in circumstance" (
            <Cite href={cfr42('435.916', '(d)(1)(i)')}>42 CFR 435.916(d)(1)(i)</Cite>).
          </Rule>
        </Check>
      </ol>

      <h2 id="checks-on-the-math">Four checks on the math</h2>
      <ol className="guide-steps" start={5}>
        <Check
          name="Pay converts to a monthly amount the same way every time."
          test="Enter $400 a week. At 4.3, SNAP counts $1,720 a month. A system that multiplies by 4 gets $1,600 and leaves out $120."
        >
          <p>
            The contract names the method your agency uses for weekly and biweekly pay. The system applies it to every
            case, then takes the earned income deduction.
          </p>
          <Rule>
            SNAP agencies multiply "weekly amounts by 4.3 and biweekly amounts by 2.15," use the jurisdiction's public
            assistance conversion standard, or use the exact monthly figure when it can be anticipated (
            <Cite href={cfr7('273.10', '(c)(2)(i)')}>7 CFR 273.10(c)(2)(i)</Cite>). The SNAP earned income deduction is
            20% of gross earned income (<Cite href={cfr7('273.9', '(d)(2)')}>7 CFR 273.9(d)(2)</Cite>). For Medicaid
            applicants under the tax-based income rules, eligibility rests on "current monthly household income and
            family size" (<Cite href={cfr42('435.603', '(h)(1)')}>42 CFR 435.603(h)(1)</Cite>). That paragraph gives no
            multiplier, so have your Medicaid method written into the contract too.
          </Rule>
        </Check>
        <Check
          name="Every rate carries its dates."
          test="Run the same household for September 2026 and October 2026. Each month should use its own rates."
        >
          <p>
            The system stores each deduction, limit and income standard with a start date and an end date, and uses the
            one in effect for the month being decided. If none is loaded for that month, it stops and says so. It
            doesn't fall back to last year's number.
          </p>
          <Rule>
            A SNAP system must be able to make mass changes when federal eligibility standards, allotments or deductions
            change (<Cite href={cfr7('272.10', '(b)(1)(vii)')}>7 CFR 272.10(b)(1)(vii)</Cite>). For example, the most a
            household can deduct for excess shelter costs is $769 a month in 48 States and D.C. from
            October 1, 2026 through September 30, 2027, unless a member is elderly or disabled (
            <Cite href={SOURCES.fnsCola}>FNS, fiscal year 2027 adjustments</Cite>;{' '}
            <Cite href={cfr7('273.9', '(d)(6)(ii)')}>7 CFR 273.9(d)(6)(ii)</Cite>). Medicaid uses the federal poverty
            level "as in effect for the applicable budget period" (<Cite href={cfr42('435.4')}>42 CFR 435.4</Cite>).
          </Rule>
          <GoodPractice>Dated tables and the stop are how we suggest meeting these rules.</GoodPractice>
        </Check>
        <Check
          name="Clear math errors get fixed at any amount. Judgment calls go to a person."
          test="Enter a deduction that is $5 off, then a pay stub that conflicts with the application. The first should correct on screen, and the second should go to a worker."
        >
          <p>
            When a figure doesn't match the table or the formula, the system corrects it and shows the worker what
            changed. When the answer takes judgment, a person looks. A flag is a reason to look at a case. It is not a
            reason to deny it.
          </p>
          <Rule>
            A SNAP system must "calculate benefits or validate the eligibility worker's calculations" (
            <Cite href={cfr7('272.10', '(b)(1)(i)')}>7 CFR 272.10(b)(1)(i)</Cite>). A Medicaid eligibility system built
            with enhanced federal funding must support "accurate and timely processing" (
            <Cite href={cfr42('433.112', '(b)(14)')}>42 CFR 433.112(b)(14)</Cite>). Optional SNAP proof "shall not be
            imposed on a selective, case-by-case basis on particular households" (
            <Cite href={cfr7('273.2', '(f)(3)')}>7 CFR 273.2(f)(3)</Cite>).
          </Rule>
          <GoodPractice>Splitting the two kinds of error this way is our advice.</GoodPractice>
        </Check>
        <Check
          name="Case reviews are scored twice."
          test="Score a case with a $30 error both ways. It should be left out of the official SNAP count and show up in the $0 count."
        >
          <p>
            When your agency reviews its own SNAP cases, the system scores each one at the official threshold and again
            at $0. Small errors that repeat point to a table or formula to fix.
          </p>
          <Rule>
            The official SNAP error rate counts only errors above a set amount (
            <Cite href={cfr7('275.12', '(f)(2)')}>7 CFR 275.12(f)(2)</Cite>), which is $59 for fiscal year 2027 (
            <Cite href={SOURCES.fnsTolerance}>FNS error tolerance threshold</Cite>). By September 30, 2030, USDA must
            also report small errors "regardless of dollar amount, for fiscal years 2027, 2028, and 2029." That report
            does not change the threshold (<Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4113</Cite>). In Medicaid, State
            quality control pilots review both approved cases and denied or ended ones (
            <Cite href={cfr42('431.812')}>42 CFR 431.812(b) and (c)</Cite>), so ask for reports on both.
          </Rule>
          <GoodPractice>No rule makes an agency score its own reviews at $0. It shows small errors before USDA does.</GoodPractice>
        </Check>
      </ol>

      <h2 id="dates-to-plan-around">Dates to plan around</h2>
      <p>A contract signed now has to handle these changes. Ask the vendor how the system will.</p>
      <GuideTable
        caption="SNAP and Medicaid dates for a system contract"
        headers={['Date', 'What happens']}
        rows={[
          ['January, every year', <>HHS updates the federal poverty guidelines used for Medicaid and CHIP income limits (<Cite href={SOURCES.povertyGuidelines2026}>2026 guidelines</Cite>).</>],
          ['October 1, every year', <>SNAP income limits, allotments and deductions change (<Cite href={SOURCES.fnsCola}>FNS adjustments</Cite>).</>],
          ['October 1, 2026 to September 30, 2027', <>Fiscal year 2027. A jurisdiction's SNAP payment error rate for this year sets its share of benefit costs in fiscal year 2030 (<Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4102</Cite>).</>],
          ['January 1, 2027', <>The Medicaid work requirement took effect, subject to court orders in <Cite href={SOURCES.massachusettsVOz}><em>Massachusetts v. Oz</em></Cite> and <Cite href={SOURCES.taylorVKennedy}><em>Taylor v. Kennedy</em></Cite>. CMS can give a jurisdiction more time through December 31, 2028 (<Cite href={cfr42('435.559', '(a)')}>42 CFR 435.559(a)</Cite> and <Cite href={cfr42('435.560', '(c)')}>435.560(c)</Cite>).</>],
          ['June 30, 2027', <>With CMS approval, an agency can hold off on denials and closures under the work requirement for applications received and renewals started through this day. It still has to check who meets the requirement (<Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>).</>],
          ['October 2029', <>The SNAP cost share begins (<Cite href={SOURCES.hr11270}>H.R. 11270, sec. 4102</Cite>).</>],
        ]}
      />

      <h2 id="one-page-checklist">One-page checklist</h2>
      <PrintableChecklist />

      <h2 id="if-the-tool-uses-ai">If the tool uses AI</h2>
      <p>
        These checks apply to any system. If the vendor's tool uses AI, also review our{' '}
        <Link className="usa-link" to={`${guidePath('guardrails-that-protect-access')}#seven-guardrails`}>seven guardrails</Link>,{' '}
        <Link className="usa-link" to={`${guidePath('guardrails-that-protect-access')}#seven-measures`}>access measures</Link> and{' '}
        <Link className="usa-link" to={`${guidePath('guardrails-that-protect-access')}#vendor-questions`}>vendor questions and contract terms</Link>{' '}
        before you buy.
      </p>
    </GuidePage>
  );
}
