import { Link } from 'react-router';
import { CheckList, Cite, GoodPractice, GuidePage, GuideTable, Rule, SOURCES, cfr42 } from './guide-parts';

export default function MedicaidCommunityEngagementOperationalReadiness() {
  return (
    <GuidePage
      slug="medicaid-community-engagement-operational-readiness"
      checked="Each rule was checked against its official source on January 1, 2027, including the medical frailty orders in Massachusetts v. Oz and Taylor v. Kennedy."
      lede="P.L. 119-21 and CMS-2454-IFC required Medicaid community engagement implementation no later than January 1, 2027. Agencies must screen out excluded groups first, check reliable data before sending notices, remove the medical-frailty limits vacated in Massachusetts v. Oz and Taylor v. Kennedy, and run full compliance assessments even under an approved CMS hold harmless period through June 30, 2027."
      sources={[
        <Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 71119(a), adding Social Security Act sec. 1902(xx) (42 U.S.C. 1396a(xx)), and sec. 71107 (6-month renewals)</Cite>,
        <Cite href={SOURCES.cmsCeIfr}>CMS-2454-IFC, 91 FR 33348-33482 (June 3, 2026)</Cite>,
        <Cite href={SOURCES.cmsCeIfrCorrection}>CMS-2454-IFC Correction, 91 FR 39028-39029 (June 29, 2026)</Cite>,
        <><Cite href={cfr42('435.550')}>42 CFR 435.550</Cite>, <Cite href={cfr42('435.551')}>435.551</Cite>, <Cite href={cfr42('435.552')}>435.552</Cite>, <Cite href={cfr42('435.553')}>435.553</Cite>, <Cite href={cfr42('435.554')}>435.554</Cite>, <Cite href={cfr42('435.555')}>435.555</Cite>, <Cite href={cfr42('435.556')}>435.556</Cite>, <Cite href={cfr42('435.557')}>435.557</Cite>, <Cite href={cfr42('435.558')}>435.558</Cite>, <Cite href={cfr42('435.559')}>435.559</Cite>, <Cite href={cfr42('435.560')}>435.560</Cite>, <Cite href={cfr42('435.561')}>435.561</Cite>, <Cite href={cfr42('435.562')}>435.562</Cite> and <Cite href={cfr42('435.563')}>435.563</Cite></>,
        <Cite href={SOURCES.massachusettsVOz}>Commonwealth of Massachusetts v. Oz, No. 1:26-cv-12962-RGS (D. Mass. Oct. 29, 2026)</Cite>,
        <Cite href={SOURCES.taylorVKennedy}>Taylor v. Kennedy, No. 1:26-cv-03705-GLR (D. Md. Dec. 28, 2026)</Cite>,
        <Cite href={SOURCES.cmsSmd26006}>CMS State Medicaid Director Letter #26-006 (November 13, 2026)</Cite>,
        <Cite href={SOURCES.cmsCeMacproGuide}>CMS MACPro Implementation Guide: Community Engagement for Certain Adults</Cite>,
        <Cite href={SOURCES.cmsCeVerificationSupplement}>CMS MAGI Verification Plan Supplement: Community Engagement Guidance and Template</Cite>,
      ]}
    >
      <p>
        We wrote this guide for Medicaid agencies, eligibility systems teams, policy staff, and navigators implementing
        the federal community engagement requirement. Every rule below cites the statute, the June 2026 interim final
        rule and correction, the federal regulations in 42 CFR Part 435, the October 29, 2026 federal court order in{' '}
        <em>Massachusetts v. Oz</em>, the December 28, 2026 order in <em>Taylor v. Kennedy</em>, or CMS State Medicaid Director Letter #26-006.
      </p>

      <h2 id="rule-summary">What the federal rule requires and when it starts</h2>
      <GuideTable
        caption="Core federal requirements for Medicaid community engagement"
        headers={['Topic', 'Federal rule and operational detail']}
        rows={[
          [
            'Statute and rule',
            <>
              <Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 71119(a)</Cite> adds Social Security Act sec. 1902(xx)
              (42 U.S.C. 1396a(xx)). CMS implemented it in <Cite href={SOURCES.cmsCeIfr}>CMS-2454-IFC</Cite> (91 FR
              33348-33482, June 3, 2026), corrected at <Cite href={SOURCES.cmsCeIfrCorrection}>91 FR 39028</Cite> (June
              29, 2026), codified at <Cite href={cfr42('435.550')}>42 CFR 435.550</Cite> through{' '}
              <Cite href={cfr42('435.563')}>435.563</Cite> (effective July 31, 2026).
            </>,
          ],
          [
            'Jurisdictions and populations',
            <>
              Applies to the 50 States and the District of Columbia that cover the adult group (42 CFR 435.119) or an
              applicable section 1115(a)(2) minimum essential coverage demonstration (<Cite href={cfr42('435.550')}>42 CFR 435.550</Cite> and{' '}
              <Cite href={cfr42('435.551')}>435.551</Cite>). Does not apply to U.S. territories. Section 1115 cannot
              waive the requirement (<Cite href={cfr42('435.563')}>42 CFR 435.563</Cite>).
            </>,
          ],
          [
            'Qualifying monthly standard',
            <>
              Under <Cite href={cfr42('435.552')}>42 CFR 435.552</Cite>, an applicable individual meets the requirement
              in a month by completing at least 80 hours of work, community service, work program participation, or a
              combined 80 hours across those activities (including less-than-half-time education); enrolling at least
              half-time in an educational program; earning monthly MAGI household income of at least 80 times the
              federal minimum wage ($580/month at $7.25/hour); or, for seasonal workers under 26 U.S.C. 45R(d)(5)(B),
              averaging at least $580/month over the preceding 6 months.
            </>,
          ],
          [
            'Review periods',
            <>
              Under <Cite href={cfr42('435.556')}>42 CFR 435.556</Cite>, applicants must demonstrate compliance for 1 to
              3 consecutive months immediately preceding the application month (State plan option). At renewal, or at
              more frequent checks if elected, beneficiaries must demonstrate compliance for at least 1 month during the
              review period ending when the renewal or verification is due. For renewals scheduled on or after January
              1, 2027, adult-group enrollees renew every 6 months under{' '}
              <Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 71107</Cite>.
            </>,
          ],
          [
            'Key dates',
            <>
              Implementation is required no later than January 1, 2027 (<Cite href={cfr42('435.559', '(a)')}>42 CFR 435.559(a)</Cite>).
              CMS offers an optional hold harmless period through June 30, 2027 (<Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite>).
              Initial good faith effort exemptions run up to 6 months, may be extended while the State keeps showing
              good faith effort, and expire no later than December 31, 2028 with no renewal past that date (
              <Cite href={cfr42('435.560', '(c)')}>42 CFR 435.560(c)</Cite>).
            </>,
          ],
        ]}
      />

      <h2 id="exclusions-and-exceptions">Mandatory exclusions, deemed compliance, and hardship options</h2>
      <Rule>
        Under <Cite href={cfr42('435.554', '(b)')}>42 CFR 435.554(b)-(c)</Cite>, an individual in any of 10 specified
        excluded categories is not an applicable individual, and community engagement is not a condition of eligibility.
        Agencies must screen for these groups at application and renewal (<Cite href={SOURCES.cmsCeMacproGuide}>CMS MACPro Implementation Guide</Cite>).
      </Rule>
      <GuideTable
        caption="Ten specified excluded individual categories (42 CFR 435.554(c))"
        headers={['Category', 'Citation and rule standard']}
        rows={[
          ['Former foster care youth', <><Cite href={cfr42('435.554', '(c)(1)')}>42 CFR 435.554(c)(1)</Cite>: meets the sec. 1902(a)(10)(A)(i)(IX) definition regardless of whether the person turned 18 on or after January 1, 2023.</>],
          ['Indian', <><Cite href={cfr42('435.554', '(c)(2)')}>42 CFR 435.554(c)(2)</Cite>: meets the definition of Indian at 42 CFR 447.51.</>],
          ['Parent, guardian, caretaker relative, or family caregiver', <><Cite href={cfr42('435.554', '(c)(3)')}>42 CFR 435.554(c)(3)</Cite>: cares for a dependent child age 13 or under (435.554(a)) or a disabled individual (28 CFR 35.108). Unrelated non-resident family caregivers must provide at least 80 hours/month of non-incidental assistance. Multiple caregivers in one residence may qualify (435.554(c)(3)(ii)).</>],
          ['Veteran rated 100 percent disabled', <><Cite href={cfr42('435.554', '(c)(4)')}>42 CFR 435.554(c)(4)</Cite>: VA temporary or permanent disability rated 100 percent (total) under 38 U.S.C. 1155.</>],
          ['Medically frail or special medical needs', <><Cite href={cfr42('435.554', '(c)(5)')}>42 CFR 435.554(c)(5)</Cite>: meets one of five statutory categories described below after <em>Massachusetts v. Oz</em> and <em>Taylor v. Kennedy</em>.</>],
          ['TANF sec. 407 compliant', <><Cite href={cfr42('435.554', '(c)(6)')}>42 CFR 435.554(c)(6)</Cite>: compliant with requirements imposed under Social Security Act sec. 407.</>],
          ['Non-exempt SNAP work-rule household member', <><Cite href={cfr42('435.554', '(c)(7)')}>42 CFR 435.554(c)(7)</Cite>: member of a SNAP household under 7 U.S.C. 2015 who is not exempt from a SNAP work requirement.</>],
          ['Drug or alcohol treatment participant', <><Cite href={cfr42('435.554', '(c)(8)')}>42 CFR 435.554(c)(8)</Cite>: participating in a treatment and rehabilitation program defined at 7 U.S.C. 2012(h). States may set a clinically consistent minimum time commitment.</>],
          ['Inmate of a public institution', <><Cite href={cfr42('435.554', '(c)(9)')}>42 CFR 435.554(c)(9)</Cite>: defined at 42 CFR 435.1010.</>],
          ['Pregnant or postpartum', <><Cite href={cfr42('435.554', '(c)(10)')}>42 CFR 435.554(c)(10)</Cite>: pregnant or entitled to postpartum medical assistance under sec. 1902(e)(5) or (16).</>],
        ]}
      />
      <p>
        <strong>Mandatory exceptions (deemed compliance):</strong> Under <Cite href={cfr42('435.553')}>42 CFR 435.553</Cite>,
        a State must deem an applicable individual compliant for a month if, for part or all of that month, the person
        was under age 19, entitled to or enrolled in Medicare Part A or B, in a mandatory State-plan group under sec.
        1902(a)(10)(A)(i)(I)-(VII), or a specified excluded individual. A person is also deemed compliant if they were
        an inmate of a public institution at any point during the 3-month period ending on the first day of that month (
        <Cite href={cfr42('435.553', '(b)')}>42 CFR 435.553(b)</Cite>).
      </p>
      <p>
        <strong>Optional short-term hardship events:</strong> Under <Cite href={cfr42('435.555')}>42 CFR 435.555</Cite>,
        States that elect the hardship option must implement all four event types: (1) inpatient hospital, nursing
        facility, ICF-IID, inpatient psychiatric, or similar-acuity services (upon request); (2) residence in a
        federally declared emergency or disaster area; (3) residence in a high unemployment area; and (4) extended
        travel outside the community to obtain necessary medical care for the person or a dependent (upon request). For
        request-based hardships (items 1 and 4), the State must give notice of the request method and deadline, process
        requests timely, send a determination notice with the expected end date if granted, and provide an appeal
        process for adverse determinations (<Cite href={cfr42('435.555', '(c)(2)')}>42 CFR 435.555(c)(2)</Cite>).
      </p>

      <h2 id="medical-frailty-vacatur">Medical frailty after Massachusetts v. Oz and Taylor v. Kennedy</h2>
      <Rule>
        In <Cite href={SOURCES.massachusettsVOz}>Commonwealth of Massachusetts v. Oz</Cite> (No. 1:26-cv-12962-RGS, D.
        Mass. Oct. 29, 2026), the court vacated as ultra vires CMS's added requirement that a person's condition
        "significantly impairs the individual's ability to comply with the community engagement requirement." <Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006 (footnote 3)</Cite>{' '}
        confirms that States are not obligated to implement the vacated language. On December 22, 2026, federal
        defendants filed a notice of appeal to the First Circuit; no stay has been requested or entered, so the
        October 29 vacatur and injunction remain in effect.
      </Rule>
      <Rule>
        On December 28, 2026, in <Cite href={SOURCES.taylorVKennedy}>Taylor v. Kennedy</Cite> (No. 1:26-cv-03705-GLR,
        D. Md.), the court vacated four provisions of the interim final rule: the significant impairment requirement,
        the exclusion of people in stable recovery from substance use disorder (which CMS had defined as 5 or more
        years in recovery), the limit on self-attestation from January 1, 2028, and the limit of claims and encounter
        data to the preceding 12 months.
      </Rule>
      <p>
        Only the five statutory categories in <Cite href={cfr42('435.554', '(c)(5)(i)')}>42 CFR 435.554(c)(5)(i)(A)-(E)</Cite>{' '}
        govern medical frailty or special medical needs:
      </p>
      <ul>
        <li>Blind or disabled as defined in Social Security Act sec. 1614;</li>
        <li>Substance use disorder;</li>
        <li>Disabling mental disorder;</li>
        <li>Physical, intellectual, or developmental disability that significantly impairs one or more activities of daily living; or</li>
        <li>Serious or complex medical condition.</li>
      </ul>
      <p>
        Each State must maintain an auditable, justifiable list of conditions aligned with those five categories,
        revise it regularly based on experience, and operate reasonable processes for a person with an unlisted
        condition to request consideration (<Cite href={cfr42('435.554', '(c)(5)(ii)')}>42 CFR 435.554(c)(5)(ii)</Cite>).
      </p>
      <p>
        <strong>Claims-first verification:</strong> Under{' '}
        <Cite href={cfr42('435.557', '(f)(1)')}>42 CFR 435.557(f)(1)</Cite>, the agency must first check reliable
        information it already holds, including adjudicated Medicaid claims (paid, pended or denied) and encounter
        data. When no reliable data exists or it is not reasonably compatible, the State may accept a statement under
        penalty of perjury (<Cite href={cfr42('435.557', '(f)(1)(i)')}>435.557(f)(1)(i)</Cite>). Status verified through
        reliable data or documents must be reverified at least every 12 months (
        <Cite href={cfr42('435.557', '(f)(1)(iii)')}>435.557(f)(1)(iii)</Cite>). The published regulation text still shows
        the 12-month data limit and the 2028 attestation limit that <em>Taylor v. Kennedy</em> vacated.
      </p>
      <p>
        Use the <Link className="usa-link" to="/tools/medical-exemption-form-checker">Medical Exemption Form Checker</Link>{' '}
        to check whether a Medicaid or SNAP medical exemption form asks for more than the federal rule requires.
      </p>

      <h2 id="verification-and-noncompliance">Data-first verification, outreach, and the 30-day cure period</h2>
      <Rule>
        Under <Cite href={cfr42('435.557', '(c)(1)(i)(A)')}>42 CFR 435.557(c)(1)(i)(A)</Cite> (corrected at{' '}
        <Cite href={SOURCES.cmsCeIfrCorrection}>91 FR 39028</Cite>), an agency may request extra information or start
        noncompliance steps only after checking all reliable information available to the State for all relevant
        months. Agencies must use Federal Hub or designated Federal data sources where provided (or obtain a waiver
        for a direct connection or alternative mechanism under <Cite href={cfr42('435.557', '(e)(1)')}>42 CFR 435.557(e)(1)</Cite>)
        and accept submissions through every modality in 42 CFR 435.907(a) (<Cite href={SOURCES.cmsCeVerificationSupplement}>CMS MAGI Verification Plan Supplement</Cite>).
      </Rule>
      <Rule>
        When reliable data does not confirm compliance, an exception, or an exclusion, <Cite href={cfr42('435.558')}>42 CFR 435.558</Cite>{' '}
        requires a noncompliance notice giving 30 calendar days beginning on receipt. Receipt is presumed 5 days after
        the notice date unless the person shows later delivery (<Cite href={cfr42('435.558', '(c)(4)')}>435.558(c)(4)</Cite>),
        so with day 5 counting as day 1 of the 30-day period, the standard deadline is at least notice date plus 34 days, and coverage cannot end until after day 30.
        Before denying or terminating for noncompliance, the agency must consider all other bases of eligibility under
        42 CFR 435.911 and 435.916(f) (<Cite href={cfr42('435.558', '(d)(1)')}>435.558(d)(1)</Cite>).
      </Rule>
      <p>
        <strong>Outreach and federal monitoring:</strong> Initial outreach to enrolled applicable individuals must begin
        3 months plus the State's application look-back months before implementation (for a January 1, 2027 start or a
        later start under an approved good faith effort exemption), followed by periodic outreach
        covering how to comply, exceptions, and exclusions (<Cite href={cfr42('435.561')}>42 CFR 435.561</Cite>).
        States must also submit monitoring data to CMS (<Cite href={cfr42('435.562')}>42 CFR 435.562</Cite>). For
        cross-program verification sequencing, see{' '}
        <Link className="usa-link" to="/guides/verify-what-the-rules-require">Verification Requirements in SNAP and Medicaid</Link>{' '}
        and <Link className="usa-link" to="/guides/checks-to-write-into-a-vendor-contract">Vendor Contract Checks for SNAP and Medicaid Systems</Link>.
      </p>

      <h2 id="hold-harmless-and-mitigation">CMS hold harmless through June 30, 2027 and good faith effort exemptions</h2>
      <GuideTable
        caption="Comparison of federal transition pathways"
        headers={['Feature', 'Optional Hold Harmless (CMS SMD #26-006)', 'Good Faith Effort Exemption (42 CFR 435.560)']}
        rows={[
          [
            'Authority',
            <><Cite href={SOURCES.cmsSmd26006}>CMS SMD #26-006</Cite> (November 13, 2026) as part of a CMS-approved State mitigation plan.</>,
            <><Cite href={SOURCES.pl11921}>P.L. 119-21, sec. 71119(a)</Cite> and <Cite href={cfr42('435.560')}>42 CFR 435.560</Cite>.</>,
          ],
          [
            'Duration and hard end date',
            'Applications received and renewals initiated through June 30, 2027 (or a shorter period elected by the State). States using it from January 1, 2027 were asked to notify CMS by December 11, 2026.',
            'Initial approval up to 6 months; extendable while demonstrating good faith effort; expires no later than December 31, 2028 and may not be renewed beyond that date.',
          ],
          [
            'What is suspended',
            'Only eligibility denials and disenrollments solely for failure to demonstrate community engagement. Does not suspend income, age, or other eligibility denials.',
            'Compliance with the statutory/regulatory implementation requirement to the extent approved in the CMS exemption decision.',
          ],
          [
            'Mandatory operational conditions',
            'The State must still assess whether each relevant applicant or beneficiary meets the requirement, is deemed compliant, or is excluded, and keep working toward full compliance (excluding vacated language).',
            'The State must submit a formal request showing good faith effort and meet all CMS monitoring and milestone terms.',
          ],
          [
            'PERM, MEQC, and audits',
            'Non-denials documented under an approved mitigation plan during the hold harmless period are not counted as errors in PERM, MEQC, or other CMS eligibility audits.',
            'Governed by the terms of the approved exemption and applicable CMS compliance oversight.',
          ],
        ]}
      />

      <h2 id="readiness-checklist">Operational readiness checklist</h2>
      <GoodPractice>
        The seven checks below are our operational recommendations for testing readiness before denials take effect,
        grounded in the federal rules cited above.
      </GoodPractice>
      <CheckList
        items={[
          <><strong>Remove the vacated frailty test:</strong> Audit eligibility logic, paper forms, online screens, notices, and staff scripts to remove any requirement that a medical condition "significantly impairs the individual's ability to comply," leaving only the five categories in 42 CFR 435.554(c)(5)(i)(A)-(E).</>,
          <><strong>Verify claims and encounter matching:</strong> Confirm ex parte jobs scan paid, pended, and denied claims plus encounter data, without a 12-month cutoff, and test the request route for conditions not on the State's auditable list (42 CFR 435.554(c)(5)(ii), 435.557(f)(1)).</>,
          <><strong>Test 30-day notice math (day 5 receipt) and other-bases screening:</strong> Verify that adverse actions never trigger before day 30 starting on presumed receipt day 5 (notice date plus 34 days minimum, adjusted if late delivery is shown) and that all other eligibility bases under 42 CFR 435.911 and 435.916(f) are checked before denial or closure (42 CFR 435.558).</>,
          <><strong>Check edge-case exclusion logic:</strong> Write test cases for the 3-month reentry deemed-compliance rule (42 CFR 435.553(b)), multiple caregivers in one household (435.554(c)(3)(ii)), seasonal-worker 6-month income averaging (435.552(g)), and SNAP/TANF cross-program exclusions (435.554(c)(6)-(7)).</>,
          <><strong>Run shadow assessments during hold harmless:</strong> If operating under an approved CMS SMD #26-006 hold harmless period through June 30, 2027, log every assessment result, notice defect, and data-match failure so workflows are fixed before denials turn on.</>,
          <><strong>Remove the other vacated limits:</strong> Audit eligibility logic for a 5-year substance use recovery cutoff and a 2028 limit on signed statements for medical frailty, and remove both.</>,
          <><strong>Align front-line tools and test cases:</strong> Share the <Link className="usa-link" to="/tools/medical-exemption-form-checker">Medical Exemption Form Checker</Link> with navigators and providers, and pair system testing with <Link className="usa-link" to="/guides/sample-test-cases-for-missing-wages">Test Cases for Missing Wages in SNAP and Medicaid</Link> so blank income or hours fields never turn into zero.</>,
        ]}
      />
    </GuidePage>
  );
}
