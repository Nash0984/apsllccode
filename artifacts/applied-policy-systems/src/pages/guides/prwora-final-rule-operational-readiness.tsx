import { CheckList, Cite, GuidePage, GuideTable, Rule } from './guide-parts';
import { FORM_1040_QUESTION, STATUS_AS_OF, fillFacts, sourceFor } from '../../tools/shared-policy-facts/policy-facts';

const TD_10064 =
  'https://www.federalregister.gov/documents/2026/12/23/2026-26208/application-of-the-personal-responsibility-and-work-opportunity-reconciliation-act-of-1996-to-the';
const FORM_W4_2027 = 'https://www.irs.gov/pub/irs-pdf/fw4.pdf';
const FORM_W4_2026 = 'https://www.irs.gov/pub/irs-prior/fw4--2026.pdf';

export default function PrworaFinalRuleOperationalReadiness() {
  const cambridge = sourceFor('cambridge');
  const taxpayerRights = sourceFor('taxpayer-rights');
  const schedule3aDraft = sourceFor('schedule-3a-draft');
  const form1040Case = sourceFor('form-1040-question-case');

  return (
    <GuidePage
      slug="prwora-final-rule-operational-readiness"
      checked="Each rule was checked against its source on December 29, 2026. Filing and court status carries its own date where it appears."
      lede="Treasury and the IRS published final rule T.D. 10064 on December 23, 2026. State revenue and human services agencies face immediate conformity, schema, withholding, and intake-messaging decisions before the rule takes effect on February 22, 2027."
      sources={[
        <Cite href={TD_10064}>Treasury and IRS, T.D. 10064, 91 FR 85190-85212 (December 23, 2026)</Cite>,
        <Cite href={schedule3aDraft.url}>{schedule3aDraft.label}</Cite>,
        <Cite href={cambridge.url}>{cambridge.label}</Cite>,
        <Cite href={taxpayerRights.url}>{taxpayerRights.label}</Cite>,
        <Cite href={form1040Case.url}>{form1040Case.label}</Cite>,
        <Cite href="https://www.irs.gov/pub/irs-pdf/f1040.pdf">IRS, 2026 Form 1040</Cite>,
        <Cite href="https://www.irs.gov/pub/irs-dft/i1040gi--dft.pdf">IRS, 2026 Form 1040 draft instructions</Cite>,
        <Cite href={FORM_W4_2027}>IRS, 2027 Form W-4, Employee's Withholding Certificate (posted December 18, 2026)</Cite>,
        <Cite href={FORM_W4_2026}>IRS, 2026 Form W-4 (prior-year archive)</Cite>,
      ]}
    >
      <p>
        Final rule <Cite href={TD_10064}>T.D. 10064</Cite> applies the Personal Responsibility and Work Opportunity
        Reconciliation Act of 1996 (PRWORA, 8 U.S.C. 1611) to the refunded portion of four federal refundable tax
        credits for taxable years ending on or after December 23, 2026. Even though the rule governs federal tax
        refunds, its operational consequences land directly on State revenue departments, State human services agencies,
        and VITA partner sites.
      </p>

      <h2 id="key-provisions">Key provisions of T.D. 10064</h2>
      <GuideTable
        caption="Summary of T.D. 10064 requirements (91 FR 85190)"
        headers={['Provision', 'Final rule requirement']}
        rows={[
          [
            'Affected credits',
            'Refunded portions of the EITC (IRC section 32), Child Tax Credit / ACTC (section 24), American Opportunity Tax Credit (section 25A), and Adoption Credit (section 23). Excludes Premium Tax Credit (section 36B) and Trump Accounts (section 6434); defers Saver\'s Match (section 6433).',
          ],
          [
            'Eligible filers',
            'U.S. citizens, U.S. nationals, or PRWORA qualified aliens under 8 U.S.C. 1641 (including section 1641(c) abuse survivors). On joint returns, only one spouse must qualify.',
          ],
          [
            'Timing lock-in',
            'Status is tested on the date the taxpayer files the return first claiming the credit. Nonrefundable portions offsetting federal tax liability remain unaffected.',
          ],
          [
            'Filing mechanism',
            `Self-certification under penalty of perjury via Schedule 3-A (Form 1040), including an opt-out option if the filer declines the refunded portion. As of ${STATUS_AS_OF}, only a draft marked not for filing is posted on IRS.gov; agencies and VITA partners should use the final form and instructions once released.`,
          ],
          [
            'Effective and applicability dates',
            'Effective February 22, 2027; applicable to taxable years ending on or after December 23, 2026 (capturing tax year 2026).',
          ],
          [
            'Treasury impact estimate',
            fillFacts('{{refund-rule.fewest-taxpayers}} to {{refund-rule.most-taxpayers}} taxpayers and {{refund-rule.lowest-yearly-total}} to {{refund-rule.highest-yearly-total}} a year in credits affected in tax year {{refund-rule.first-tax-year}}, primarily lawfully present filers with work-authorized SSNs.'),
          ],
        ]}
      />

      <h2 id="separate-form-1040-question">Separate question on Form 1040</h2>
      <p>
        Intake training should keep two questions, on two forms, apart: the credit-refund attestation on Schedule 3-A and
        the citizenship or work-authorization question on page 1 of the 2026 Form 1040.
      </p>
      {FORM_1040_QUESTION.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <h2 id="state-revenue-risks">Operational risks for State revenue agencies</h2>
      <CheckList
        items={[
          <>
            <strong>State EITC and CTC conformity spillover:</strong> Treasury declared State tax conformity beyond
            scope. In the more than two dozen States whose refundable State EITCs or CTCs piggyback on federal credit
            amounts or federal eligibility, a federal disallowance or Schedule 3-A opt-out will suppress or complicate
            State credit calculations unless the State revenue department issues explicit decoupling guidance.
          </>,
          <>
            <strong>MeF XML and software decoupling:</strong> Because T.D. 10064 separates a credit into a nonrefundable
            slice (governed by existing IRC SSN rules) and a refundable slice (governed by PRWORA), State Modernized
            e-File (MeF) schemas that pull a single federal credit line need validation checks to prevent erroneous State
            rejections or underpayments.
          </>,
          <>
            <strong>SSA Numident false positives and call-center spikes:</strong> Treasury declined to publish IRS
            verification criteria or commit to deficiency procedures (IRC sections 6212-6213) over math-error
            authority. Naturalized U.S. citizens whose SSA Numident records were never updated face heightened risk of
            automated federal refund holds, driving secondary inquiry volume to State revenue call centers.
          </>,
        ]}
      />

      <h2 id="state-human-services-risks">Operational risks for State human services agencies</h2>
      <Rule>
        The <Cite href={TD_10064}>T.D. 10064 preamble (91 FR 85190)</Cite> confirms that IRC section 6409 remains
        unchanged: federal tax refunds are still excluded from income and countable resources for 12 months in
        needs-based benefit programs such as SNAP, Medicaid, SSI, and TANF.
      </Rule>
      <CheckList
        items={[
          <>
            <strong>Chilling effects on SNAP, Medicaid, and cash assistance:</strong> Even with IRC section 6409
            unchanged, the penalty-of-perjury attestation on Schedule 3-A can trigger confusion with public charge rules.
            Eligible mixed-status households and U.S. citizen children may hesitate at both tax filing and benefit
            recertification unless intake staff share clear, accurate guidance.
          </>,
          <>
            <strong>8 U.S.C. 1641(c) abuse-survivor referrals:</strong> Adding section 1641(c) creates a new overlap
            between human services domestic-violence support networks and IRS tax administration while frontline IRS
            documentation workflows are still unissued.
          </>,
        ]}
      />

      <h2 id="withholding-and-w4">Tax year 2027 Form W-4 interaction</h2>
      <p>
        On December 18, 2026, the IRS posted the final 2027 <Cite href={FORM_W4_2027}>Form W-4</Cite> (8 pages,
        expanded from 5 pages in the <Cite href={FORM_W4_2026}>2026 Form W-4</Cite>). Step 3 is renamed from
        "Claim Dependent and Other Credits" to "Credits", Step 3(a) Child Tax Credit rises from $2,200 (2026) to $2,300
        (2027), and a new two-page Credits Worksheet covers all four T.D. 10064 refundable credits alongside other
        credits.
      </p>
      <p>
        In the preamble to <Cite href={TD_10064}>T.D. 10064 (91 FR 85197)</Cite>, Treasury and the IRS state that
        Form W-4 instructions and Publication 505 will be updated, while declining to grant a transitional waiver of IRC
        section 6654 estimated-tax underpayment penalties. Taxpayers uncertain about their PRWORA status on their
        eventual filing date face higher underwithholding risk if they claim refundable credits on Form W-4.
      </p>

      <h2 id="thirty-day-actions">Recommended 30-day actions</h2>
      <CheckList
        items={[
          <>
            <strong>State revenue agencies:</strong> Audit statutory links between federal EITC/CTC/AOTC and State
            refundable credits (computed vs. refunded credit), issue MeF vendor guidance before filing opens, and equip
            taxpayer services staff with scripts distinguishing nonrefundable offsets, Schedule 3-A opt-outs, and
            federal-only refund holds.
          </>,
          <>
            <strong>State human services agencies:</strong> Issue a one-page staff memo confirming that IRC section 6409
            is unchanged, instruct case managers not to advise clients on PRWORA tax-return attestations, and equip
            co-located VITA sites with bilingual greeter cards directing complex status questions to qualified legal aid.
          </>,
          <>
            <strong>Litigation monitoring:</strong> As of {STATUS_AS_OF}, two federal lawsuits ask a court to block
            T.D. 10064, and no court has ruled: <Cite href={cambridge.url}>{cambridge.label}</Cite> (filed{' '}
            {fillFacts('{{cambridge.filed}}')}, seeking a stay under 5 U.S.C. 705 and a preliminary injunction, with the
            government's response due {fillFacts('{{cambridge.response-due}}')} and reply due{' '}
            {fillFacts('{{cambridge.reply-due}}')}) and <Cite href={taxpayerRights.url}>{taxpayerRights.label}</Cite>{' '}
            (filed {fillFacts('{{taxpayer-rights.filed}}')}). As noted above,{' '}
            <Cite href={form1040Case.url}>{form1040Case.label}</Cite> challenges the separate Form 1040 page 1 question
            rather than T.D. 10064. Operational teams should monitor all three dockets before filing season opens.
          </>,
        ]}
      />
    </GuidePage>
  );
}
