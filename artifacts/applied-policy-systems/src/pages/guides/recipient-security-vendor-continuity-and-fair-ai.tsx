import '../../styles/uswds-table.scss';
import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router';
import { guidePath } from '../../content/guides';
import { Cite, GuidePage, GuideTable, PrintSheet, SOURCES, cfr7, cfr42 } from './guide-parts';

const CHECKED_ON = 'December 26, 2026';

/** One requirement: words a contract can use, a test the agency can run, and the source or advice behind it. */
interface Requirement { must: string; test: string; basis: ReactNode }
interface Group {
  id: string;
  heading: string;
  /** The heading in the middle of a table caption. */
  short: string;
  requirements: Requirement[];
  /** What the agency settles on its own side, below the table. */
  note?: ReactNode;
}

const PROPOSED = <Cite href={SOURCES.fnsEbtProposedRule}>91 FR 66958</Cite>;

const GROUPS: Group[] = [
  {
    id: 'sign-in-and-payment-changes',
    heading: 'Sign-in and payment changes',
    short: 'sign-in and payment changes',
    requirements: [
      {
        must: 'Never use security questions or personal facts as proof of who someone is at sign-in, password reset or account recovery.',
        test: 'Try to reset a password, online and through the help desk, with only a birth date and part of a Social Security number. Both should fail.',
        basis: <>NIST says a question only the person should be able to answer "does not constitute an acceptable secret for digital authentication" (<Cite href={SOURCES.nistIdentity}>SP 800-63-4</Cite>). It bars such questions for checking identity too (<Cite href={SOURCES.nistIdentityProofing}>SP 800-63A-4</Cite>).</>,
      },
      {
        must: 'Reject passwords that are common or were exposed in a breach, and say why.',
        test: 'Try two passwords from a public list of breached ones, both as long as your rules require. Both should be refused, with a reason.',
        basis: <>NIST requires a check against "known commonly used, expected, or compromised passwords" (<Cite href={SOURCES.nistAuthenticators}>SP 800-63B-4, sec. 3.1.1.2</Cite>).</>,
      },
      {
        must: 'Offer synced passkeys at Authenticator Assurance Level 2 (AAL2), and keep another secure way in for people without their own phone or computer. A passkey signs a person in with the fingerprint, face or PIN that unlocks their device.',
        test: 'Make a passkey on one device and sign in with it on a second. Then sign in from a library computer with no phone.',
        basis: <>At AAL2, NIST requires "at least one phishing-resistant authentication option" (<Cite href={SOURCES.nistAal}>SP 800-63B-4, sec. 2.2</Cite>), and a synced passkey can be that option (<Cite href={SOURCES.nistSyncable}>Appendix B</Cite>). Keeping a second way in is our advice.</>,
      },
      {
        must: 'Ask for a second proof of identity, then hold the change for a set time, before a new bank account, email or phone number takes effect. Let staff end the hold the same day if the old account is closed or the person is unsafe.',
        test: 'Change the bank account on a test case. Payments should keep going to the old account until the hold ends.',
        basis: <>Services Australia now asks for a second sign-in factor when myGov account details change (<Cite href={SOURCES.ombudsmanMyGov}>Commonwealth Ombudsman, November 2026</Cite>). The hold comes from Singapore, where the banking regulator lists "a cooling-off period" as one safeguard for key account changes (<Cite href={SOURCES.masDigitalBanking}>MAS, 2022</Cite>). You choose how long.</>,
      },
      {
        must: 'Alert the old phone number or email as soon as a change is requested, and send the riskiest changes to staff who can stop them and restore the account. Let staff use a safe contact when the old one belongs to an abuser.',
        test: 'Ask to change the email on a test account. The old address should get an alert, and staff should be able to cancel the change.',
        basis: <>Singapore's banks agreed to alert the "existing mobile number or email" (<Cite href={SOURCES.masDigitalBanking}>MAS, 2022</Cite>). Services Australia sends the online changes most open to payment fraud to staff. The Commonwealth Ombudsman still wants proof that phone, video and in-person checks are as strong, so test those too (<Cite href={SOURCES.ombudsmanMyGov}>November 2026 report</Cite>).</>,
      },
    ],
  },
  {
    id: 'ebt-cards',
    heading: 'EBT cards and food benefits',
    short: 'EBT cards and food benefits',
    requirements: [
      {
        must: 'Issue cards with a chip that works by insert and by tap, and accept the magnetic stripe only after the chip fails or the store can\'t read it.',
        test: 'At a terminal that reads EBT chips, insert, tap, then swipe first. The swipe should be refused. At one that doesn\'t yet, try the chip and then swipe. The sale should go through.',
        basis: <>Proposed 7 CFR 274.1(a) and proposed Appendix A to part 274 ({PROPOSED}).</>,
      },
      {
        must: 'Let a household lock and unlock its card at once by phone, website, app or in person, and block online or out-of-State purchases.',
        test: 'Lock a test card each of the four ways and try to buy food. Unlock it at the register and try again. Then block online and out-of-State purchases and try one of each.',
        basis: <>Proposed 7 CFR 274.7(k) and Appendix A, which says households must be able to turn a lock "off and on instantaneously" ({PROPOSED}). Singapore's Money Lock uses the same idea for bank balances, but unlocking may take a trip to a branch or ATM (<Cite href={SOURCES.moneyLock}>MoneySense</Cite>). Don't copy that wait for food benefits.</>,
      },
      {
        must: 'Send text or email alerts for purchases, refused purchases, PIN changes and contact changes to every household that wants them.',
        test: 'Turn on alerts for a test card. Make a purchase, a refused purchase, a PIN change and an address change. Four alerts should arrive.',
        basis: <>Proposed 7 CFR 274.7(k)(5) and Appendix A ({PROPOSED}).</>,
      },
      {
        must: 'Refuse easy PINs such as 1234, 1111 and 2580, and send every new card inactive until the household turns it on by phone, online or in person.',
        test: 'Try to set each of those PINs. Then try to buy with a new card before turning it on. All four should fail.',
        basis: <>Proposed 7 CFR 274.2(f)(2)(i) and (f)(3), and Appendix A ({PROPOSED}).</>,
      },
    ],
  },
  {
    id: 'data-and-outages',
    heading: 'Data and outages',
    short: 'data and outages',
    requirements: [
      {
        must: 'Leave each record in the agency database that owns it, fetch only what a screen needs, and keep no second full copy in the portal.',
        test: 'Ask for a list of everything the portal stores. Then disconnect the source database. The portal should show no record.',
        basis: <>In X-Road, the system behind Estonia's data sharing, "data is always exchanged directly between a service consumer and a service provider" (<Cite href={SOURCES.xRoad}>X-Road</Cite>). Ukraine's Diia app shows government records on the person's phone and doesn't store them on its server (<Cite href={SOURCES.diiaPrivacy}>Diia privacy notice</Cite>).</>,
      },
      {
        must: 'Log every look at a person\'s record, and let the person see who looked, when and at what.',
        test: 'Open a test person\'s record with another agency\'s login. The look should appear in that person\'s log.',
        basis: <>Estonia's Data Tracker shows people the database, the date, who asked and what they asked for, in the databases that take part (<Cite href={SOURCES.dataTracker}>Data Tracker privacy notice</Cite>).</>,
      },
      {
        must: 'Keep your data apart from the vendor\'s other clients, and move old cases out of the live system on a schedule that meets your records rules.',
        test: 'Have the vendor try to reach your data from another client\'s login. Then ask for the oldest case still online, and why it is there.',
        basis: <>Our advice. In Kansas, people who filed claims as far back as July 2018 may have had data taken from a system a vendor maintains (<Cite href={SOURCES.kansasRelease}>Kansas release</Cite>).</>,
      },
      {
        must: 'Give people another way to apply and certify when the main system is down, such as phone, paper or a separate site.',
        test: 'Turn the portal off for a drill. File ten new test claims and ten weekly certifications the other way, and post each one to the right week.',
        basis: <>Kansas opened a separate path for weekly certifications on December 19, 11 days after it closed public access on December 8. That path couldn't take new claims (<Cite href={SOURCES.kansasRelease}>Kansas release</Cite>).</>,
      },
      {
        must: 'Apply a deadline waiver to a range of dates without new code, for first claims, weekly claims and replies to agency requests.',
        test: 'Have your own staff set a waiver for last month. File a late first claim, weekly claim and reply. Each should count from the right week.',
        basis: <>Kansas waived all three kinds of deadline (<Cite href={SOURCES.kansasOrder}>Executive Order 26-08</Cite>).</>,
      },
    ],
    note: (
      <p>
        <strong>Draft the waiver before you need it.</strong> Kansas signed its order 13 days after it closed public access.
        Settle now who can sign, which rules they can waive and who has to approve. Kansas's order covers unemployment
        claims. SNAP needs a waiver from USDA, which can cover "extraordinary temporary situations" but can't change the law itself (
        <Cite href={cfr7('272.3', '(c)')}>7 CFR 272.3(c)</Cite>). Medicaid's time limits for deciding a case
        already allow for an "emergency beyond the agency's control" (
        <Cite href={cfr42('435.912', '(e)(2)')}>42 CFR 435.912(e)(2)</Cite>).
      </p>
    ),
  },
  {
    id: 'ai-and-buying',
    heading: 'AI and buying',
    short: 'AI and buying',
    requirements: [
      {
        must: 'Give AI to caseworkers first, in a system the agency controls, and open it to the public only after staff have tested it.',
        test: 'Try to open the tool from a public login. It should be refused. Then ask how accurate it must be before the public gets it, and who signs off.',
        basis: <>Singapore built Pair Chat for public officers, on government devices, with "no logging by LLM providers" (<Cite href={SOURCES.pair}>Pair</Cite>). Going to staff before the public is our advice.</>,
      },
      {
        must: 'Store and process data in the United States, and name every owner, operator and subcontractor, with notice before any of them changes.',
        test: 'Ask for each data center\'s address and a full ownership list with the bid.',
        basis: <>For U.S. benefits systems, bind contracts to IRS Publication 1075 (where Federal Tax Information is touched), CMS MARS-E, HIPAA and the December 23, 2026 <Cite href={SOURCES.snapIntegrityOrder}>SNAP integrity executive order</Cite> (directing digital identity rules for SNAP and EBT). Ontario also judges new data centers on whether sensitive data can "remain within Canada" and on "foreign legal exposure" (<Cite href={SOURCES.ontarioPlaybook}>Data Centre Playbook</Cite>), though it covers building data centers, not buying software, so domestic-hosting contract terms are our advice.</>,
      },
      {
        must: 'Send every denial, cut or closure to a named agency worker, who reviews the facts before any notice goes out.',
        test: 'Run a denial, a cut and a closure. No notice should go out until a worker signs off, and the log should show who.',
        basis: <>With few exceptions, only agency employees can certify SNAP households (<Cite href={cfr7('272.4', '(a)(2)')}>7 CFR 272.4(a)(2)</Cite>), and only a government agency can decide Medicaid eligibility (<Cite href={cfr42('431.10', '(c)(2)')}>42 CFR 431.10(c)(2)</Cite>). Carnegie's paper on AI in critical infrastructure says "humans should be kept in the loop in decisionmaking" where possible (<Cite href={SOURCES.carnegieLoadBearing}>December 2026</Cite>). Review before every denial is our advice.</>,
      },
    ],
  },
];

const COUNT = GROUPS.reduce((total, { requirements }) => total + requirements.length, 0);

function PrintableChecklist() {
  return (
    <PrintSheet
      label="Printable checklist"
      intro="Print the checklist on its own to attach to a request for proposals. It has a column to date each test as it passes."
      button="Print the checklist"
      testId="security-checklist"
      printOnly
    >
      <table className="usa-table usa-table--borderless guide-table">
        <caption>{COUNT} requirements for a benefits system contract</caption>
        <thead>
          <tr>
            <th scope="col">The system must</th>
            <th scope="col">Test it</th>
            <th scope="col">Date passed</th>
          </tr>
        </thead>
        {GROUPS.map(({ id, heading, requirements }) => (
          <tbody key={id}>
            <tr><th scope="rowgroup" colSpan={3}>{heading}</th></tr>
            {requirements.map(({ must, test }) => (
              <tr key={must}>
                <th scope="row">{must}</th>
                <td>{test}</td>
                <td><span className="guide-blank" /></td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
      <p className="guide-one-page__note">
        Sources checked {CHECKED_ON}. The EBT card requirements follow a proposed SNAP rule that isn't final. The guide
        shows which others rest on a US rule or standard and which are our advice. Applied
        Policy Systems, appliedpolicysystems.com{guidePath('recipient-security-vendor-continuity-and-fair-ai')}
      </p>
    </PrintSheet>
  );
}

export default function RecipientSecurityVendorContinuityAndFairAi() {
  return (
    <GuidePage
      slug="recipient-security-vendor-continuity-and-fair-ai"
      lede={`Write these ${COUNT} requirements into your next benefits system contract. They protect people's accounts and cards, keep claims moving when a vendor's system goes down, and keep a person in charge of every denial.`}
      checked={`Each fact was checked against its source on ${CHECKED_ON}.`}
      sources={[
        <><Cite href={SOURCES.kansasRelease}>Kansas Governor, release on the disaster declaration and cyberattack (December 21, 2026)</Cite>, <Cite href={SOURCES.kansasOrder}>Executive Order 26-08</Cite> and <Cite href={SOURCES.kansasDeclaration}>disaster declaration</Cite></>,
        <><Cite href={SOURCES.dolCyberStatement}>US Department of Labor statement (December 11, 2026)</Cite> and <Cite href={SOURCES.apSsaCutoff}>Associated Press report with the Social Security Administration's statement (December 12, 2026)</Cite></>,
        <><Cite href={SOURCES.fnsEbtProposedRule}>USDA, SNAP EBT card security proposed rule, 91 FR 66958 (October 23, 2026)</Cite>, agency docket FNS-2025-0137, and its <Cite href={SOURCES.fnsEbtRia}>regulatory impact analysis</Cite>, Regulations.gov document FNA-2026-0496-0002</>,
        <>NIST Digital Identity Guidelines: <Cite href={SOURCES.nistIdentity}>SP 800-63-4</Cite>, <Cite href={SOURCES.nistIdentityProofing}>SP 800-63A-4</Cite> and SP 800-63B-4 on <Cite href={SOURCES.nistAal}>assurance levels</Cite>, <Cite href={SOURCES.nistAuthenticators}>passwords</Cite> and <Cite href={SOURCES.nistSyncable}>synced passkeys</Cite></>,
        <><Cite href={cfr7('272.3')}>7 CFR 272.3</Cite>, <Cite href={cfr7('272.4')}>7 CFR 272.4</Cite>, <Cite href={cfr42('431.10')}>42 CFR 431.10</Cite> and <Cite href={cfr42('435.912')}>42 CFR 435.912</Cite></>,
        <>Australia: <Cite href={SOURCES.ombudsmanMyGov}>Commonwealth Ombudsman, Actions Speak Volume 14 (November 2026)</Cite></>,
        <>Singapore: <Cite href={SOURCES.masDigitalBanking}>MAS and ABS digital banking measures</Cite>, <Cite href={SOURCES.moneyLock}>Money Lock</Cite> and <Cite href={SOURCES.pair}>Pair</Cite></>,
        <>Estonia and Ukraine: <Cite href={SOURCES.xRoad}>X-Road data exchange</Cite>, <Cite href={SOURCES.dataTracker}>Data Tracker</Cite> and <Cite href={SOURCES.diiaPrivacy}>Diia</Cite></>,
        <><Cite href={SOURCES.ontarioPlaybook}>Ontario's Data Centre Playbook (November 30, 2026)</Cite> and <Cite href={SOURCES.carnegieLoadBearing}>Carnegie Endowment, Load-Bearing (December 3, 2026)</Cite></>,
      ]}
    >
      <h2 id="why-this-matters-now">Why this matters right now</h2>
      <p>
        <strong>Unemployment systems are under attack.</strong> Attacks on State systems began December 4, 2026. The
        Social Security Administration then cut its connections with State unemployment systems as a precaution. It called
        the cutoff temporary and said it was looking for ways to restore access (<Cite href={SOURCES.apSsaCutoff}>Associated Press, December
        12</Cite>). Kansas counts itself among "over thirty
        states affected" by attacks that used AI (<Cite href={SOURCES.kansasOrder}>Executive Order 26-08</Cite>). The US
        Department of Labor's Inspector General has opened a criminal investigation (
        <Cite href={SOURCES.dolCyberStatement}>US Department of Labor</Cite>).
      </p>
      <p>
        <strong>In Kansas, an AI agent got into a system a vendor maintains.</strong> It "accessed and obtained some degree
        of personal information." Anyone who filed an unemployment claim from July 1, 2018 to December 9, 2026 may be
        affected. The data may include names, birth dates, contact details, Social Security numbers or bank details. Kansas
        has found no sign of changed records, stolen accounts or false claims (
        <Cite href={SOURCES.kansasRelease}>Kansas release</Cite>).
      </p>
      <p>
        On December 21, the governor declared a disaster in all 105 counties (
        <Cite href={SOURCES.kansasDeclaration}>declaration</Cite>). Executive Order 26-08 waived the two-week limit on late
        claims, so people shut out of the system can backdate them once filing reopens (<Cite href={SOURCES.kansasRelease}>Kansas release</Cite>).
      </p>
      <p>
        <strong>USDA wants chip-and-tap EBT cards.</strong> Comments on the proposed rule closed December 22, 2026, and
        no final rule was out on {CHECKED_ON} (<Cite href={SOURCES.fnsEbtProposedRule}>91 FR 66958</Cite>).
      </p>
      <GuideTable
        caption="What USDA expects from the proposed rule, fiscal years 2028 to 2037, in the 48 State agencies it would affect"
        headers={['Estimate', 'Ten-year total']}
        rows={[
          ['Theft of SNAP benefits prevented', '$1.551 billion'],
          ['Cost to federal and State agencies', '$291.3 million'],
          ['Cost to households', '$159.3 million'],
          ['Cost to businesses', '$0.7 million'],
        ]}
      />
      <p>
        Source: <Cite href={SOURCES.fnsEbtRia}>USDA regulatory impact analysis, Table 1</Cite>. Watch the deadline.
        USDA describes two years to switch in the preamble, but not in the rule text. The proposed text of 7 CFR 274.1(a) says issuance systems
        "shall not rely on EBT cards which conduct transactions solely with magnetic stripes" and gives no date.
      </p>

      <h2 id="boundary-standard">The boundary to hold</h2>
      <p>
        <strong>Calculation is not authorization.</strong> A system can work out an amount or flag a case. A person with
        the authority to decide still decides. Our own tools follow the same line: their results{' '}
        <Link className="usa-link" to="/terms">are not benefit decisions</Link>.
      </p>
      <p>
        <strong>Roles in a simulation are not real authentication.</strong> Picking "supervisor" from a menu in a sales
        presentation proves nothing about who can sign in as one. Test real logins before you accept the work.
      </p>

      <h2 id="how-to-use-the-checklist">How to use the checklist</h2>
      <p>
        Copy a requirement and its test into your contract, then run the test before you accept the work. NIST writes its
        sign-in guidelines for federal agencies, and your contract can hold a vendor to them. The EBT card items follow the
        proposed rule, so price them as options until it is final. Only the NIST, CFR and proposed rule citations are US
        standards or rules. The rest is our advice, drawn from the examples cited.
      </p>
      <PrintableChecklist />

      {GROUPS.map((group) => (
        <Fragment key={group.id}>
          <h2 id={group.id}>{group.heading}</h2>
          <GuideTable
            caption={`Requirements for ${group.short}`}
            headers={['The system must', 'Test it', 'Where it comes from']}
            rows={group.requirements.map(({ must, test, basis }) => [must, test, basis])}
          />
          {group.note}
        </Fragment>
      ))}

      <h2 id="use-it-with">Use it with</h2>
      <ul className="usa-list">
        <li>
          <Link className="usa-link" to={guidePath('checks-to-write-into-a-vendor-contract')}>Vendor Contract Checks for SNAP and Medicaid Systems</Link>, for
          case handoffs and benefit math.
        </li>
        <li>
          <Link className="usa-link" to={`${guidePath('guardrails-that-protect-access')}#vendor-questions`}>AI Guardrails, Access Measures, and Contracts</Link>, before
          you buy an AI tool.
        </li>
        <li>
          <Link className="usa-link" to="/tools/plain-language-public-benefits-glossary">Plain Language Benefits Glossary</Link>, to
          write the alerts and outage notices people will read.
        </li>
        <li>
          <Link className="usa-link" to="/tools/source-changes">Source changes</Link>, to see when a source our tools cite
          moves or changes.
        </li>
      </ul>

      <h2 id="background-and-further-reading">Background and further reading</h2>
      <p>
        For the reasoning and examples behind these contract checks, read{' '}
        <Cite href="https://grahamoneill.com/notes/when-a-benefits-system-goes-down">
          When a Benefits System Goes Down: December 2026 UI outages, preamble vs. rule text, and four international design rules
        </Cite>.
      </p>
    </GuidePage>
  );
}
