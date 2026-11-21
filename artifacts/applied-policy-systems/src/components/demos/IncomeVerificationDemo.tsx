import { useState } from 'react';
import { calculateSnap, DEFAULT_FACTS, RULE_PERIOD, type HouseholdFacts } from '../../demos/snapCalculation';
import { incomeTransition, newIncome, type IncomeAction, type IncomeRole, type IncomeState } from '../../demos/workflows';
import { ErrorAlert, INCOME_REV, INCOME_SOURCES, RecordList, RoleSelector, SourceList, downloadJson } from './shared';

const P = 'income';
const PAY_STUBS = [
  { value: 1350, label: 'Pay stub A: $1,350 gross per month (passes the gross test for 1 person)' },
  { value: 1950, label: 'Pay stub B: $1,950 gross per month (fails the gross test for 1 person)' },
];
const AMOUNT_OPTIONS = [0, 100, 250, 500];
const SHELTER_OPTIONS = [0, 600, 900, 1400];
const DATES = [
  { value: '2025-10-01', label: 'October 1, 2025 (first day of FY2026 fixture)' },
  { value: '2026-01-15', label: 'January 15, 2026' },
  { value: '2026-09-30', label: 'September 30, 2026 (last day of FY2026 fixture)' },
  { value: '2026-10-15', label: 'October 15, 2026 (unsupported: no rule set)' },
];
const JURISDICTIONS = [
  { value: 'MD', label: 'Maryland (demo fixture)' },
  { value: 'PA', label: 'Pennsylvania (demo fixture)' },
  { value: 'VA', label: 'Virginia (unsupported: no fixture)' },
];
const REASONS: Record<string, string> = {
  escalate: 'Fixed synthetic reason: worker requests a second look at the synthetic evidence before deciding.',
  return: 'Fixed synthetic reason: supervisor reviewed the evidence and returns the case to the worker to finish.',
  reopen: 'Fixed synthetic reason: worker reopens the fictional case for another review of the recorded decision.',
};
const STATUS_LABEL: Record<string, string> = {
  awaiting_applicant: 'Awaiting applicant', needs_confirmation: 'Needs worker confirmation of income',
  ready: 'Ready for decision', with_supervisor: 'With supervisor', decided: 'Decided (simulated)',
};
const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export function IncomeVerificationDemo() {
  const [state, setState] = useState<IncomeState>(newIncome);
  const [role, setRole] = useState<IncomeRole>('applicant');
  const [source, setSource] = useState<'employer_record' | 'pay_stub'>('employer_record');
  const [stub, setStub] = useState(1350);
  const [facts, setFacts] = useState<HouseholdFacts>({ ...DEFAULT_FACTS });
  const [date, setDate] = useState('2026-01-15');
  const [jurisdiction, setJurisdiction] = useState('MD');
  const [confirmAmount, setConfirmAmount] = useState(1350);
  const [reasons, setReasons] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const act = (action: IncomeAction) => {
    try {
      const next = incomeTransition(state, role, action);
      setState(next);
      setError(null);
      if (REASONS[action.type]) setReasons((r) => [...r, `${action.type}: ${REASONS[action.type]}`]);
      setStatus(`${action.type} recorded. Status: ${STATUS_LABEL[next.status]}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That action could not be completed.');
      setStatus('');
    }
  };
  const reset = () => {
    setState(newIncome()); setRole('applicant'); setSource('employer_record'); setStub(1350);
    setFacts({ ...DEFAULT_FACTS }); setDate('2026-01-15'); setJurisdiction('MD'); setConfirmAmount(1350);
    setReasons([]); setError(null); setStatus('Income verification demo reset.');
  };
  const setNum = (key: keyof HouseholdFacts, v: string) => { setFacts((f) => ({ ...f, [key]: Number(v) })); };
  const setBool = (key: keyof HouseholdFacts, v: boolean) => { setFacts((f) => ({ ...f, [key]: v })); };

  let calc: ReturnType<typeof calculateSnap> | null = null;
  let calcError: string | null = null;
  if (state.source && state.confirmed) {
    try { calc = calculateSnap(state.facts, state.date, state.jurisdiction); }
    catch (e) { calcError = e instanceof Error ? e.message : 'Calculation unavailable.'; }
  }
  const reported = state.reportedMonthly === null ? 'Not submitted' : money(state.reportedMonthly);

  const numSelect = (key: keyof HouseholdFacts, label: string, options: number[]) => (
    <div className="usa-form-group">
      <label className="usa-label" htmlFor={`${P}-${key}`}>{label}</label>
      <select className="usa-select" id={`${P}-${key}`} value={String(facts[key])} onChange={(e) => { setNum(key, e.target.value); }}>
        {options.map((o) => <option key={o} value={o}>{money(o)}</option>)}
      </select>
    </div>
  );
  const check = (key: keyof HouseholdFacts, label: string) => (
    <div className="usa-checkbox">
      <input className="usa-checkbox__input" id={`${P}-${key}`} type="checkbox" checked={Boolean(facts[key])} onChange={(e) => { setBool(key, e.target.checked); }} />
      <label className="usa-checkbox__label" htmlFor={`${P}-${key}`}>{label}</label>
    </div>
  );

  return (
    <div className="demo-widget sys-demo">
      <div className="sys-demo__bar">
        <RoleSelector name={`${P}-role`} legend="View the case as" value={role} onChange={(r) => { setRole(r); setError(null); }}
          roles={[{ value: 'applicant', label: 'Applicant' }, { value: 'caseworker', label: 'Caseworker' }, { value: 'supervisor', label: 'Supervisor' }]} />
        <dl className="sys-status">
          <div><dt>Fictional case</dt><dd>SYN-INCOME-001</dd></div>
          <div><dt>Status</dt><dd data-testid="status-income">{STATUS_LABEL[state.status]}</dd></div>
          <div><dt>Evidence</dt><dd>{state.source === 'employer_record' ? 'Employer record fixture' : state.source === 'pay_stub' ? 'Pay stub fixture' : 'None yet'}</dd></div>
        </dl>
      </div>
      <p aria-live="polite" className="sys-live">{status}</p>
      <ErrorAlert id={`${P}-error`} message={error} />

      {role === 'applicant' && (
        <section aria-labelledby={`${P}-app-title`}>
          <h3 id={`${P}-app-title`} className="margin-top-2">Applicant: report income</h3>
          {state.status !== 'awaiting_applicant' && <p className="sys-note">The application is submitted. Switch to the caseworker view to continue, or reset the demo.</p>}
          <fieldset className="usa-fieldset" disabled={state.status !== 'awaiting_applicant'}>
            <legend className="usa-legend">Income evidence</legend>
            <div className="usa-radio">
              <input className="usa-radio__input" id={`${P}-src-employer`} type="radio" name={`${P}-src`} checked={source === 'employer_record'} onChange={() => { setSource('employer_record'); }} />
              <label className="usa-radio__label" htmlFor={`${P}-src-employer`}>Employer record fixture: $1,200 per month (fixed, no live lookup)</label>
            </div>
            <div className="usa-radio">
              <input className="usa-radio__input" id={`${P}-src-stub`} type="radio" name={`${P}-src`} checked={source === 'pay_stub'} onChange={() => { setSource('pay_stub'); }} />
              <label className="usa-radio__label" htmlFor={`${P}-src-stub`}>Synthetic pay stub fixture (a worker must confirm the monthly amount)</label>
            </div>
            {source === 'pay_stub' && (
              <div className="usa-form-group">
                <label className="usa-label" htmlFor={`${P}-stub`}>Pay stub fixture</label>
                <select className="usa-select" id={`${P}-stub`} value={stub} onChange={(e) => { setStub(Number(e.target.value)); setConfirmAmount(Number(e.target.value)); }}>
                  {PAY_STUBS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            )}
          </fieldset>
          <fieldset className="usa-fieldset margin-top-3" disabled={state.status !== 'awaiting_applicant'}>
            <legend className="usa-legend">Household facts (bounded choices only)</legend>
            <div className="sys-grid">
              <div className="usa-form-group">
                <label className="usa-label" htmlFor={`${P}-householdSize`}>Household size</label>
                <select className="usa-select" id={`${P}-householdSize`} value={facts.householdSize} onChange={(e) => { setNum('householdSize', e.target.value); }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              {numSelect('unearnedIncome', 'Unearned income per month', AMOUNT_OPTIONS)}
              {numSelect('dependentCare', 'Dependent care per month', AMOUNT_OPTIONS)}
              {numSelect('medicalExpenses', 'Medical expenses per month', AMOUNT_OPTIONS)}
              {numSelect('shelterCosts', 'Shelter costs per month', SHELTER_OPTIONS)}
            </div>
            {check('hasElderlyOrDisabledMember', 'Household has an elderly or disabled member')}
            {check('categoricallyEligible', 'Household is categorically eligible (fixture flag)')}
            {check('initialMonth', 'This is the initial month of benefits')}
          </fieldset>
          <fieldset className="usa-fieldset margin-top-3" disabled={state.status !== 'awaiting_applicant'}>
            <legend className="usa-legend">Rule date and jurisdiction</legend>
            <div className="sys-grid">
              <div className="usa-form-group">
                <label className="usa-label" htmlFor={`${P}-date`}>Benefit date</label>
                <select className="usa-select" id={`${P}-date`} value={date}
                  aria-describedby={`${P}-rule-hint${error ? ` ${P}-error` : ''}`}
                  aria-invalid={Boolean(error && error.includes('date'))}
                  onChange={(e) => { setDate(e.target.value); setError(null); }}>
                  {DATES.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
                </select>
              </div>
              <div className="usa-form-group">
                <label className="usa-label" htmlFor={`${P}-state`}>Jurisdiction</label>
                <select className="usa-select" id={`${P}-state`} value={jurisdiction}
                  aria-describedby={`${P}-rule-hint${error ? ` ${P}-error` : ''}`}
                  aria-invalid={Boolean(error && error.includes('jurisdiction'))}
                  onChange={(e) => { setJurisdiction(e.target.value); setError(null); }}>
                  {JURISDICTIONS.map((j) => <option key={j.value} value={j.value}>{j.label}</option>)}
                </select>
              </div>
            </div>
            <p className="usa-hint" id={`${P}-rule-hint`}>Unsupported dates and states stop with an error. The demo never falls back to another rule set.</p>
          </fieldset>
          <button type="button" className="usa-button margin-top-2" disabled={state.status !== 'awaiting_applicant'}
            onClick={() => { act({ type: 'submit', source, facts: { ...facts, earnedIncome: source === 'pay_stub' ? stub : facts.earnedIncome }, date, jurisdiction }); }}>
            Submit fictional application
          </button>
        </section>
      )}

      {role === 'caseworker' && (
        <section aria-labelledby={`${P}-cw-title`}>
          <h3 id={`${P}-cw-title`} className="margin-top-2">Caseworker: verify and decide</h3>
          {!state.source && <p className="sys-note">No application yet. Switch to the applicant view to submit one.</p>}
          {state.source && (
            <>
              <dl className="sys-compare">
                <div><dt>Reported income</dt><dd>{reported}</dd></div>
                <div><dt>Confirmed income</dt><dd>{!state.confirmed ? 'Awaiting worker confirmation' : money(state.facts.earnedIncome)}</dd></div>
                <div><dt>Rule set</dt><dd>{RULE_PERIOD.id}, {state.jurisdiction}, {state.date}</dd></div>
              </dl>
              <details className="sys-details">
                <summary>Inspect fixed fictional evidence</summary>
                {state.source === 'employer_record'
                  ? <p>Employer record fixture: Harbor Point Logistics (fictional), monthly gross wages $1,200. Fixed value, not a live employer or agency lookup.</p>
                  : <p>Synthetic pay stub fixture: Linden Street Bakery (fictional), monthly gross {money(state.evidenceMonthly!)}. The worker must confirm the whole monthly amount before a decision.</p>}
              </details>
              {state.status === 'needs_confirmation' && (
                <div className="usa-form-group">
                  <label className="usa-label" htmlFor={`${P}-confirm`}>Confirm the whole monthly amount from the pay stub fixture</label>
                  <p className="usa-hint" id={`${P}-confirm-hint`}>Match the submitted fixture exactly. Corrected evidence is not modeled in this demo.</p>
                  <select className="usa-select" id={`${P}-confirm`} value={confirmAmount}
                    aria-describedby={`${P}-confirm-hint${error ? ` ${P}-error` : ''}`}
                    aria-invalid={Boolean(error && error.includes('pay stub amount'))}
                    onChange={(e) => { setConfirmAmount(Number(e.target.value)); setError(null); }}>
                    {PAY_STUBS.map((s) => <option key={s.value} value={s.value}>{money(s.value)} per month</option>)}
                  </select>
                  <button type="button" className="usa-button margin-top-1" onClick={() => { act({ type: 'confirm', amount: confirmAmount }); }}>Confirm monthly amount</button>
                </div>
              )}
              {calcError && <ErrorAlert message={calcError} />}
              {calc && state.status !== 'needs_confirmation' && (
                <>
                  <p className="sys-result"><strong>Simulated result:</strong> {calc.eligible ? `Eligible in this fixture, ${money(calc.benefit)} per month.` : `Not eligible in this fixture. ${calc.reason}`} This is not an official decision.</p>
                  <div className="usa-table-container--scrollable" tabIndex={0} role="region" aria-label="Calculation steps">
                    <table className="usa-table usa-table--borderless usa-table--stacked sys-table">
                      <caption>Deterministic calculation, step by step</caption>
                      <thead><tr><th scope="col">Step</th><th scope="col">Rule</th><th scope="col">Calculation</th><th scope="col">Result</th><th scope="col">Citation</th></tr></thead>
                      <tbody>
                        {calc.steps.map((s, i) => (
                          <tr key={i}><th scope="row" data-label="Step">{i + 1}. {s.title}</th><td data-label="Rule">{s.rule}</td><td data-label="Calculation">{s.calculation}</td><td data-label="Result">{s.result}</td><td data-label="Citation">{s.cite}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              <div className="sys-actions">
                <button type="button" className="usa-button" disabled={state.status !== 'ready'} onClick={() => { act({ type: 'approve' }); }}>Approve (simulated)</button>
                <button type="button" className="usa-button usa-button--secondary" disabled={state.status !== 'ready'} onClick={() => { act({ type: 'deny' }); }}>Deny (simulated)</button>
                <button type="button" className="usa-button usa-button--outline" disabled={!['ready', 'needs_confirmation'].includes(state.status)} onClick={() => { act({ type: 'escalate' }); }}>Escalate to supervisor</button>
                <button type="button" className="usa-button usa-button--outline" disabled={state.status !== 'decided'} onClick={() => { act({ type: 'reopen' }); }}>Reopen</button>
              </div>
              <p className="usa-hint">The decision must agree with the fixture calculation; a mismatched choice is refused.</p>
            </>
          )}
        </section>
      )}

      {role === 'supervisor' && (
        <section aria-labelledby={`${P}-sup-title`}>
          <h3 id={`${P}-sup-title`} className="margin-top-2">Supervisor: review escalation</h3>
          {state.status === 'with_supervisor'
            ? <p>{REASONS.escalate}</p>
            : <p className="sys-note">No case is waiting. A caseworker must escalate first.</p>}
          <button type="button" className="usa-button" disabled={state.status !== 'with_supervisor'} onClick={() => { act({ type: 'return' }); }}>Return to caseworker</button>
        </section>
      )}

      {reasons.length > 0 && (
        <section aria-labelledby={`${P}-reasons`} className="margin-top-3">
          <h4 id={`${P}-reasons`} className="margin-y-1">Recorded reasons (fixed synthetic text)</h4>
          <ul className="usa-list">{reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </section>
      )}
      <RecordList id={`${P}-records`} records={state.records} />
      <div className="sys-actions">
        <button type="button" className="usa-button usa-button--outline" onClick={() => { downloadJson('synthetic-income-case.json', { synthetic: true, case: 'SYN-INCOME-001', state, reasons }); }}>Download synthetic case JSON</button>
        <button type="button" className="usa-button usa-button--unstyled sys-reset" onClick={reset}>Reset this demo only</button>
      </div>

      <details className="sys-details margin-top-3">
        <summary>Source boundaries and what this simulation does not do</summary>
        <ul className="usa-list">
          <li>Rule dates are the FY2026 fixture: {RULE_PERIOD.from} through {RULE_PERIOD.to}. Other dates stop with an error.</li>
          <li>This browser simulation accepts Maryland and Pennsylvania only. It doesn’t run the separately tested FY2026/FY2027 reference calculator, which uses federal tables for the 48 states and DC. That source check was not a state determination or a live demo.</li>
          <li>State rounding is simplified to the source's whole-dollar rules.</li>
          <li>Citations show which rule each step follows. They are not legal validation.</li>
          <li>No nonfinancial eligibility (identity, residency, work rules, citizenship) is checked.</li>
          <li>No live employer or agency data, authentication or network requests. Nothing is stored after you leave.</li>
          <li>Results are simulated and never an official decision.</li>
        </ul>
        <SourceList title="Source evidence (S11 to S13)" sources={INCOME_SOURCES} revision={INCOME_REV} />
      </details>
    </div>
  );
}
