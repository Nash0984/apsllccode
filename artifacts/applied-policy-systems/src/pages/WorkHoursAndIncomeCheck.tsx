import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { GridContainer, StepIndicator, StepIndicatorStep } from '@trussworks/react-uswds';
import { STEP, STEP_NAMES, useWorkHoursAndIncomeCheck, type SourceKind } from '../tools/work-hours-and-income-check/use-work-hours-and-income-check';
import {
  DECISION_RECORD_INDENT, EVIDENCE_STATUS, JURISDICTION_NAMES, LIMITS, MEDICAID_STATUS, PAY_FREQUENCY_WORDS, SNAP_MONTH_STATUS, TRACE,
  centsAsDollars, codeWords, dateName, dollars, holdHarmlessText, medicaidMonthHow, monthName, shortCommit, shortHash, snapMonthWhy, stepState,
} from '../tools/work-hours-and-income-check/result-text.js';

type Tone = 'good' | 'bad' | 'warn' | 'neutral';

/** A status is always a dot and a word, never color alone (WCAG 1.4.1). */
function Status({ word, tone }: { word: string; tone: Tone }) {
  return (
    <span className={`tool-status tool-status--${tone}`}>
      <span className="tool-status__dot" aria-hidden="true" />
      {word}
    </span>
  );
}

function TraceTheCode({ files }: { files: string[] }) {
  const rows = TRACE.engineFiles.filter((item) => files.includes(item.file));
  return (
    <details className="tool-trace">
      <summary>Trace the code</summary>
      <p>
        From <strong>{TRACE.sourceRepository}</strong> at commit <code>{shortCommit(TRACE.sourceCommit)}</code>, copied
        unchanged. The copy passes its original {TRACE.testsRun} tests on this site.
      </p>
      <ul>
        {rows.map((item) => (
          <li key={item.file}><code>{item.file}</code>: {item.does}</li>
        ))}
      </ul>
    </details>
  );
}

const sourceName = (kind: SourceKind) => (kind === 'employerRecord' ? 'Sample employer record' : 'Sample pay stubs');

export default function WorkHoursAndIncomeCheck() {
  const check = useWorkHoursAndIncomeCheck();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [amount, setAmount] = useState('');
  const [reason, setReason] = useState('');
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [check.step]);

  useEffect(() => {
    setAmount(check.evidence?.recordMonthlyIncome == null ? '' : String(check.evidence.recordMonthlyIncome));
    setReason('');
  }, [check.evidence]);

  const onConfirm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await check.confirm(Number(amount.trim() === '' ? Number.NaN : amount), reason);
  };

  const download = () => {
    const record = check.decisionRecord();
    if (!record) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(record, null, DECISION_RECORD_INDENT)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `decision-record-${record.sampleCase}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const { sampleCase, evidence, results } = check;
  const snap = results?.snapTimeLimit.structured;
  const medicaid = results?.medicaid.structured;
  const benefit = results?.snapBenefit.structured;

  return (
    <>
      <section className="site-page-head" aria-labelledby="tool-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark"><Link className="usa-link" to="/tools">Tools</Link></p>
          <h1 id="tool-title" className="font-heading-2xl margin-top-1">Work hours and income check</h1>
          <p className="usa-intro measure-5">
            Check a fictional person’s pay and hours against the SNAP time limit and the Medicaid work rule, month by
            month. Each answer cites its rule. A caseworker confirms the income before the rules run.
          </p>
          <section className="usa-alert usa-alert--info usa-alert--slim" aria-labelledby="tool-limits-title">
            <div className="usa-alert__body">
              <h2 id="tool-limits-title" className="usa-alert__heading font-heading-sm">What this tool does not do</h2>
              <ul className="usa-alert__text margin-y-0">
                {LIMITS.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          </section>
          <p className="margin-bottom-0">Sample cases only. Nothing you choose here leaves this browser.</p>
        </GridContainer>
      </section>

      <GridContainer className="padding-y-4">
        <StepIndicator headingLevel="h2" ofText="of" stepText="Step" className="tool-steps">
          {STEP_NAMES.map((name, index) => (
            <StepIndicatorStep
              key={name}
              label={name}
              status={stepState(index, check.step, check.canOpen(index))}
            />
          ))}
        </StepIndicator>

        <div className="tool-screen">
          <h2 ref={headingRef} tabIndex={-1} className="font-heading-lg">{STEP_NAMES[check.step]}</h2>

          {check.step === STEP.start && (
            <>
              <p>Choose a fictional person. Each case runs the same rules engine.</p>
              <ul className="site-cards" aria-label="Sample cases">
                {check.cases.map((item) => (
                  <li key={item.id} className="site-card">
                    <h3 className="font-heading-md margin-top-0 margin-bottom-1">{item.title}</h3>
                    <p className="margin-top-0">{item.summary}</p>
                    <button className="usa-button" type="button" onClick={() => { void check.chooseCase(item.id); }}>
                      Use this case<span className="usa-sr-only">: {item.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {check.step === STEP.income && sampleCase && (
            <>
              <p>
                {sampleCase.title} reported <strong>{dollars(sampleCase.reportedMonthlyIncome)}</strong> a month.
                Choose where the check gets the pay record.
              </p>
              <div className="usa-button-group">
                {(['employerRecord', 'payStubs'] as SourceKind[]).filter((kind) => sampleCase.income[kind]).map((kind) => (
                  <button key={kind} className="usa-button usa-button--outline" type="button" onClick={() => { void check.chooseSource(kind); }}>
                    {kind === 'employerRecord' ? 'Check my income for me' : 'Use my pay stubs'}
                  </button>
                ))}
              </div>
              <p className="text-base-dark">
                The employer record is a sample record. This site has no live payroll connection. Pay stub amounts count
                as read but not confirmed until a caseworker checks them.
              </p>
            </>
          )}

          {check.step === STEP.evidence && sampleCase && evidence && (
            <>
              <p>{sourceName(evidence.sourceKind as SourceKind)} from {evidence.employer}, paid {PAY_FREQUENCY_WORDS[evidence.payFrequency as keyof typeof PAY_FREQUENCY_WORDS]}.</p>
              <table className="usa-table usa-table--borderless usa-table--stacked">
                <caption className="usa-sr-only">Pay records</caption>
                <thead><tr><th scope="col">Pay date</th><th scope="col">Pay period</th><th scope="col">Gross pay</th><th scope="col">Hours</th></tr></thead>
                <tbody>
                  {evidence.payments.map((payment) => (
                    <tr key={payment.payDate}>
                      <td data-label="Pay date">{dateName(payment.payDate)}</td>
                      <td data-label="Pay period">{dateName(payment.periodStart)} to {dateName(payment.periodEnd)}</td>
                      <td data-label="Gross pay">{centsAsDollars(payment.grossCents)}</td>
                      <td data-label="Hours">{payment.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <table className="usa-table usa-table--stacked">
                <caption>Monthly income</caption>
                <thead><tr><th scope="col">You reported</th><th scope="col">Record shows</th><th scope="col">Difference</th><th scope="col">Status</th></tr></thead>
                <tbody>
                  <tr>
                    <td data-label="You reported">{dollars(evidence.reportedMonthlyIncome)}</td>
                    <td data-label="Record shows">{evidence.recordMonthlyIncome == null ? 'Not worked out' : dollars(evidence.recordMonthlyIncome)}</td>
                    <td data-label="Difference">{evidence.difference == null ? 'Not worked out' : dollars(evidence.difference)}</td>
                    <td data-label="Status"><Status {...EVIDENCE_STATUS[evidence.status as keyof typeof EVIDENCE_STATUS] as { word: string; tone: Tone }} /></td>
                  </tr>
                </tbody>
              </table>
              <p>{evidence.reason}</p>
              {evidence.conversionCitation && <p className="text-base-dark">Monthly amount from pay received {PAY_FREQUENCY_WORDS[evidence.payFrequency as keyof typeof PAY_FREQUENCY_WORDS]} [{evidence.conversionCitation}].</p>}
              <TraceTheCode files={['src/income/incomeEvidence.js', 'src/income/convertIncomeToMonthly.js']} />
              <div className="usa-button-group margin-top-3">
                <button className="usa-button usa-button--outline" type="button" onClick={() => { check.goTo(STEP.income); }}>Back</button>
                <button className="usa-button" type="button" onClick={() => { check.goTo(STEP.confirm); }}>Switch to the caseworker</button>
              </div>
            </>
          )}

          {check.step === STEP.confirm && evidence && (
            <form className="usa-form usa-form--large" onSubmit={(event) => { void onConfirm(event); }} noValidate>
              <p>You are now the caseworker. The rules run only on an amount you confirm. A changed amount needs a reason.</p>
              <div className={`usa-form-group${check.confirmError ? ' usa-form-group--error' : ''}`}>
                <label className="usa-label" htmlFor="confirmed-amount">Monthly income to use, in whole dollars</label>
                {check.confirmError && <span className="usa-error-message" id="confirm-error" role="alert">{check.confirmError}</span>}
                <input
                  className={`usa-input${check.confirmError ? ' usa-input--error' : ''}`}
                  id="confirmed-amount"
                  inputMode="numeric"
                  value={amount}
                  aria-describedby={check.confirmError ? 'confirm-error' : undefined}
                  onChange={(event) => { setAmount(event.target.value); }}
                />
                <label className="usa-label" htmlFor="confirm-reason">Reason for a change (needed only if you change the record’s amount)</label>
                <textarea className="usa-textarea" id="confirm-reason" value={reason} onChange={(event) => { setReason(event.target.value); }} />
              </div>
              <div className="usa-button-group">
                <button className="usa-button usa-button--outline" type="button" onClick={() => { check.goTo(STEP.evidence); }}>Back</button>
                <button className="usa-button" type="submit">Confirm and run the rules</button>
              </div>
            </form>
          )}

          {check.step === STEP.status && sampleCase && snap && medicaid && (
            <>
              <p aria-live="polite">Rule sets: {check.ruleSets.map((set) => `${set.id} (${dateName(set.from)} to ${dateName(set.to)})`).join('; ')}.</p>
              <div className="grid-row grid-gap-lg">
                <section className="tablet-lg:grid-col-6" aria-labelledby="snap-limit-title">
                  <h3 id="snap-limit-title" className="font-heading-md">SNAP time limit</h3>
                  <table className="usa-table usa-table--stacked">
                    <thead><tr><th scope="col">Month</th><th scope="col">Status</th><th scope="col">Why</th></tr></thead>
                    <tbody>
                      {snap.months.map((month) => (
                        <tr key={month.month}>
                          <td data-label="Month">{monthName(month.month)}</td>
                          <td data-label="Status"><Status {...(SNAP_MONTH_STATUS[month.status as keyof typeof SNAP_MONTH_STATUS] as { word: string; tone: Tone })} /></td>
                          <td data-label="Why">{snapMonthWhy(month, snap)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p><strong>Short months: {snap.shortMonths} of {snap.countableMonthsAllowed}</strong> countable months allowed in {snap.periodMonths} (7 CFR 273.24(b)).</p>
                  <p className="text-base-dark">A short month counts only if the person got SNAP that month. The agency decides that from the case file.</p>
                </section>
                <section className="tablet-lg:grid-col-6" aria-labelledby="medicaid-title">
                  <h3 id="medicaid-title" className="font-heading-md">Medicaid work rule</h3>
                  <p>
                    Overall: <Status {...(MEDICAID_STATUS[medicaid.status as keyof typeof MEDICAID_STATUS] as { word: string; tone: Tone })} />
                  </p>
                  {medicaid.startDate && <p>{JURISDICTION_NAMES[sampleCase.jurisdiction as keyof typeof JURISDICTION_NAMES]}: the rule applies from {dateName(medicaid.startDate)}. Source: {medicaid.startDateSource}.</p>}
                  {(medicaid.reasons ?? []).length > 0 && (
                    <ul>{(medicaid.reasons ?? []).map((item) => <li key={item.code}>{codeWords(item.code)} [{item.citation}]</li>)}</ul>
                  )}
                  {(medicaid.months ?? []).length > 0 && (
                    <table className="usa-table usa-table--stacked">
                      <thead><tr><th scope="col">Month</th><th scope="col">Status</th><th scope="col">How</th></tr></thead>
                      <tbody>
                        {(medicaid.months ?? []).map((month) => (
                          <tr key={month.month}>
                            <td data-label="Month">{monthName(month.month)}</td>
                            <td data-label="Status"><Status {...(MEDICAID_STATUS[month.status as keyof typeof MEDICAID_STATUS] as { word: string; tone: Tone })} /></td>
                            <td data-label="How">{medicaidMonthHow(month)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                  {(medicaid.notes ?? []).map((note) => <p key={note} className="text-base-dark">{note}</p>)}
                  {holdHarmlessText(medicaid.holdHarmless) && <p>{holdHarmlessText(medicaid.holdHarmless)}</p>}
                  <p className="text-base-dark">This is not a decision. The agency decides from its own records.</p>
                </section>
              </div>
              <TraceTheCode files={['src/mcp/tools.js', 'src/partners/abawdRules.js', 'src/calculation/checkMedicaidCommunityEngagement.js']} />
              <div className="usa-button-group margin-top-3">
                <button className="usa-button" type="button" onClick={() => { check.goTo(STEP.benefit); }}>See the SNAP benefit</button>
              </div>
            </>
          )}

          {check.step === STEP.benefit && benefit && (
            <>
              <p aria-live="polite">
                <strong>Monthly SNAP benefit: {dollars(benefit.benefit)}</strong> on {dateName(benefit.date)}, using the
                monthly income the caseworker confirmed. Rule set {benefit.ruleSetId}.
              </p>
              <table className="usa-table usa-table--stacked">
                <thead><tr><th scope="col">Step</th><th scope="col">Calculation</th><th scope="col">Result</th><th scope="col">Rule</th></tr></thead>
                <tbody>
                  {benefit.steps.map((step) => (
                    <tr key={step.number}>
                      <td data-label="Step">{step.number}. {step.title}</td>
                      <td data-label="Calculation">{step.calculation}</td>
                      <td data-label="Result">{step.result}</td>
                      <td data-label="Rule">{step.cite}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-base-dark">
                Covers a full month with no homeless shelter deduction, child support or utility allowance. Each deduction
                is rounded to the dollar, so a jurisdiction that keeps cents can differ by $1.
              </p>
              <TraceTheCode files={['src/calculation/calculateSnapBenefit.js', 'src/mcp/tools.js']} />
              <div className="usa-button-group margin-top-3">
                <button className="usa-button usa-button--outline" type="button" onClick={() => { check.goTo(STEP.status); }}>Back</button>
                <button className="usa-button" type="button" onClick={() => { check.goTo(STEP.record); }}>See the case record</button>
              </div>
            </>
          )}

          {check.step === STEP.record && (
            <>
              <p>Every action, in order. Each row stores the hash of the row before it, so a changed row shows up.</p>
              <ol className="tool-record">
                {check.rows.map((row) => (
                  <li key={row.seq}>
                    <strong>{row.event}</strong> by {row.actor} <code>{shortHash(row.hash)}</code>
                    <span className="display-block text-base-dark">{row.detailsJson}</span>
                  </li>
                ))}
              </ol>
              <div className="usa-button-group">
                <button className="usa-button" type="button" onClick={() => { void check.checkRecord(); }}>Check this record</button>
                <button className="usa-button usa-button--outline" type="button" disabled={check.tampered} onClick={() => { void check.changePastRow(); }}>Change a past row</button>
                <button className="usa-button usa-button--outline" type="button" onClick={download}>Download the decision record</button>
              </div>
              <div aria-live="polite">
                {check.recordCheck?.ok && <p><Status word="Record intact" tone="good" /> {check.recordCheck.checked} rows checked.</p>}
                {check.recordCheck && !check.recordCheck.ok && <p role="alert"><Status word="Record changed" tone="bad" /> Row {check.recordCheck.firstBadSequence} no longer matches its hash.</p>}
              </div>
              <p className="text-base-dark">This check cannot tell if rows were cut from the end.</p>
              <button className="usa-button usa-button--unstyled" type="button" onClick={check.reset}>Start over with another case</button>
            </>
          )}
        </div>
      </GridContainer>
    </>
  );
}
