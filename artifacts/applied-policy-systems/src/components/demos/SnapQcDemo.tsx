import { useState } from 'react';
import { QC_STAGES, newQc, qcTransition, type QcAction, type QcRole, type QcState } from '../../demos/workflows';
import { ErrorAlert, QC_REV, QC_SOURCES, RecordList, RoleSelector, SourceList, downloadJson } from './shared';

const P = 'qc';
const FINDINGS = [
  { value: 'no_error' as const, label: 'No error', rationale: 'Certified and reviewed amounts match in the fixed fixture ($144 and $144).' },
];
const ASSEMBLY_CHECKLIST = [
  'Field investigation narrative (fixed synthetic): household composition and income sources confirmed against the case file summary.',
  'Determination narrative (fixed synthetic): reviewed allotment of $144 equals certified allotment of $144; finding recorded as no error.',
  'Document checklist: pay stub summaries (4 weeks), lease summary ($850 rent), utility bill summary, comparison worksheet.',
];
const RETURN_COMMENTS = [
  'Re-check the shelter cost verification before finalizing.',
  'Document how the earned income was verified.',
];

export function SnapQcDemo() {
  const [state, setState] = useState<QcState>(newQc);
  const [role, setRole] = useState<QcRole>('reviewer');
  const finding = 'no_error' as const;
  const [comment, setComment] = useState('');
  const [fresh, setFresh] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const act = (action: QcAction) => {
    try {
      const next = qcTransition(state, role, action, fresh);
      setState(next); setError(null);
      if (action.type === 'return' || action.type === 'clear' || action.type === 'release') setFresh(false);
      setStatus(`${action.type} recorded. Stage: ${QC_STAGES[next.stage]}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'That action could not be completed.'); setStatus('');
    }
  };
  const reset = () => {
    setState(newQc()); setRole('reviewer'); setComment(''); setFresh(false);
    setError(null); setStatus('SNAP QC demo reset.');
  };
  const transmittal = { synthetic: true, notTransmitted: true, case: 'SYN-QC-001', finding: state.finding, certifiedAmount: 144, reviewedAmount: 144, stage: QC_STAGES[state.stage], supervisorComment: state.comment || null };
  const r = role === 'reviewer', s = role === 'supervisor', d = role === 'director';

  return (
    <div className="demo-widget sys-demo">
      <div className="sys-demo__bar">
        <RoleSelector name={`${P}-role`} legend="Act as" value={role} onChange={(v) => { setRole(v); setError(null); setFresh(false); }}
          roles={[{ value: 'reviewer', label: 'Reviewer' }, { value: 'supervisor', label: 'Supervisor' }, { value: 'director', label: 'Director' }]} />
        <dl className="sys-status">
          <div><dt>Fictional case</dt><dd>SYN-QC-001</dd></div>
          <div><dt>Stage</dt><dd>{QC_STAGES[state.stage]}</dd></div>
          <div><dt>Finding</dt><dd>{state.finding ? FINDINGS.find((f) => f.value === state.finding)?.label : 'None'}</dd></div>
        </dl>
      </div>
      <ol className="sys-stages" aria-label="Review stages">
        {QC_STAGES.map((st, i) => (
          <li key={st} className={i < state.stage ? 'is-done' : i === state.stage ? 'is-current' : ''} aria-current={i === state.stage ? 'step' : undefined}>
            <span>{i + 1}</span> {st}<span className="usa-sr-only">{i < state.stage ? ' (complete)' : i === state.stage ? ' (current)' : ''}</span>
          </li>
        ))}
      </ol>
      <p aria-live="polite" className="sys-live">{status}</p>
      <ErrorAlert id={`${P}-error`} message={error} />

      <details className="sys-details" open>
        <summary>Synthetic case file</summary>
        <ul className="usa-list">
          <li>Active SNAP case, household of 2 (fictional), sample month January 2026.</li>
          <li>Document summary: fictional pay stubs for 4 weeks; lease showing $850 rent; utility bill.</li>
          <li>Certified allotment: $144. Reviewed allotment (fixed fixture): $144.</li>
        </ul>
        <p className="usa-hint">The comparison uses a fixed fixture amount. It is not a recalculated official entitlement.</p>
      </details>

      {r && (
        <section aria-labelledby={`${P}-rev`}>
          <h3 id={`${P}-rev`}>Reviewer</h3>
          {state.comment && state.stage === 2 && <p className="sys-note">Returned by supervisor: {state.comment} The comparison, finding and file assembly were cleared. Repeat the comparison before recording a new finding.</p>}
          {state.stage === 1 && (
            <button type="button" className="usa-button usa-button--outline" disabled={state.evidence} onClick={() => { act({ type: 'evidence' }); }}>Record field investigation complete</button>
          )}
          {state.stage === 2 && (
            <fieldset className="usa-fieldset margin-top-2">
              <legend className="usa-legend">Determination</legend>
              <button type="button" className="usa-button usa-button--outline" disabled={state.comparison} onClick={() => { act({ type: 'compare' }); }}>Record fixed comparison ($144 certified vs $144 reviewed)</button>
              <p className="usa-hint">Human finding, never a model prediction. This fixture supports only a no-error finding: the amounts are equal, and the demo has no separate non-payment error scenario, inferred rules or tolerances.</p>
              {FINDINGS.map((f) => (
                <div className="usa-radio" key={f.value}>
                  <input className="usa-radio__input" id={`${P}-f-${f.value}`} type="radio" name={`${P}-finding`} checked readOnly />
                  <label className="usa-radio__label" htmlFor={`${P}-f-${f.value}`}>{f.label}<span className="usa-checkbox__label-description">{f.rationale}</span></label>
                </div>
              ))}
              <button type="button" className="usa-button usa-button--outline margin-top-1" disabled={!state.comparison || state.finding !== null} onClick={() => { act({ type: 'finding', value: finding }); }}>Record finding</button>
            </fieldset>
          )}
          {state.stage === 3 && (
            <fieldset className="usa-fieldset margin-top-2">
              <legend className="usa-legend">File assembly</legend>
              <ul className="usa-list">{ASSEMBLY_CHECKLIST.map((c) => <li key={c}>{c}</li>)}</ul>
              <button type="button" className="usa-button usa-button--outline" disabled={state.assembly} onClick={() => { act({ type: 'assemble' }); }}>Assemble review file</button>
            </fieldset>
          )}
          <button type="button" className="usa-button margin-top-2" disabled={state.stage >= 4} onClick={() => { act({ type: 'advance' }); }}>
            {state.stage === 3 ? 'Submit to supervisor' : 'Advance to next stage'}
          </button>
        </section>
      )}

      {(s || d) && (
        <div className="usa-checkbox margin-top-2">
          <input className="usa-checkbox__input" id={`${P}-fresh`} type="checkbox" checked={fresh}
            aria-describedby={error ? `${P}-error` : undefined}
            onChange={(e) => { setFresh(e.target.checked); setError(null); }} />
          <label className="usa-checkbox__label" htmlFor={`${P}-fresh`}>Simulate fresh authentication<span className="usa-checkbox__label-description">Simulated only. No real identity check or security takes place.</span></label>
        </div>
      )}

      {s && (
        <section aria-labelledby={`${P}-sup`}>
          <h3 id={`${P}-sup`}>Supervisor</h3>
          {state.stage !== 4 && <p className="sys-note">Nothing is awaiting supervisory review.</p>}
          <div className="usa-form-group">
            <label className="usa-label" htmlFor={`${P}-comment`}>Return comment (required to return)</label>
            <select className="usa-select" id={`${P}-comment`} value={comment}
              aria-describedby={error ? `${P}-error` : undefined}
              aria-invalid={Boolean(error && error.includes('comment'))}
              onChange={(e) => { setComment(e.target.value); setError(null); }}>
              <option value="">Choose a fixed comment</option>
              {RETURN_COMMENTS.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="sys-actions">
            <button type="button" className="usa-button usa-button--secondary" disabled={state.stage !== 4} onClick={() => { act({ type: 'return', comment }); }}>Return to reviewer</button>
            <button type="button" className="usa-button" disabled={state.stage !== 4} onClick={() => { act({ type: 'clear' }); }}>Clear finding</button>
          </div>
        </section>
      )}

      {d && (
        <section aria-labelledby={`${P}-dir`}>
          <h3 id={`${P}-dir`}>Director</h3>
          {state.stage < 5 && <p className="sys-note">The case must be cleared by a supervisor first.</p>}
          <div className="sys-actions">
            <button type="button" className="usa-button usa-button--outline" disabled={state.stage !== 5 || state.draft} onClick={() => { act({ type: 'draft' }); }}>Draft transmittal</button>
            <button type="button" className="usa-button" disabled={state.stage !== 5 || !state.draft} onClick={() => { act({ type: 'release' }); }}>Simulate release</button>
          </div>
        </section>
      )}

      {state.draft && (
        <section aria-labelledby={`${P}-tx`} className="margin-top-3">
          <h4 id={`${P}-tx`} className="margin-y-1">Transmittal preview (never sent)</h4>
          <pre className="demo-code" tabIndex={0} role="region" aria-label="Synthetic transmittal preview, never sent">{JSON.stringify(transmittal, null, 2)}</pre>
        </section>
      )}
      <RecordList id={`${P}-records`} records={state.records} />
      <div className="sys-actions">
        <button type="button" className="usa-button usa-button--outline" onClick={() => { downloadJson('synthetic-qc-review.json', { ...transmittal, records: state.records }); }}>Download synthetic records and transmittal</button>
        <button type="button" className="usa-button usa-button--unstyled sys-reset" onClick={reset}>Reset this demo only</button>
      </div>

      <details className="sys-details margin-top-3">
        <summary>Source boundaries and what this simulation does not do</summary>
        <ul className="usa-list">
          <li>Stages are condensed from the source workflow. This is not full statutory quality control.</li>
          <li>The source README says its thresholds are unverified placeholders.</li>
          <li>A newer REAL_DATA_READINESS record (2026-11-10) records checks of 16 figures, but Kansas applicability and agency scanner approval remain unresolved. There is no real-data authorization.</li>
          <li>Stages follow the source's fixed order: Open, Field investigation, Determination, File assembly, Supervisory review, Cleared, Transmitted.</li>
          <li>Findings are human choices with prescribed rationale. No learned second-look results are shown or invented.</li>
          <li>Role switching and fresh authentication are simulated. There is no identity, security, cryptographic audit or transmission.</li>
        </ul>
        <SourceList title="Source evidence (S14 to S17)" sources={QC_SOURCES} revision={QC_REV} />
      </details>
    </div>
  );
}
