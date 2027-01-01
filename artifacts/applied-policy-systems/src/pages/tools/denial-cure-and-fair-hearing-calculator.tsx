import '../../styles/tool-shell';
import '../../styles/uswds-tools.css';
import './denial-cure-and-fair-hearing-calculator.css';
import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Sources, ToolAbout, ToolBar, ToolFacts } from '../../components/tool-parts';
import { downloadTextFile } from './download-text-file';
import {
  ALL_SOURCES,
  buildHearingRequestLines,
  calculateDeadlines,
  canRequestContinuation,
  getSource,
  parseIsoUtc,
  reasonsForProgram,
  writtenDate,
  type ActionType,
  type ProgramChoice,
} from '../../tools/denial-cure-and-fair-hearing/hearing-calculator.ts';

const TOOL_NAME = 'SNAP and Medicaid Denial and Hearing Deadlines';

const PROGRAMS = new Set<ProgramChoice>(['snap', 'medicaid', 'both']);
const ACTIONS = new Set<ActionType>(['reduction-or-termination', 'application-denial', 'renewal-termination']);

const twoDigits = (value: number) => String(value).padStart(2, '0');
const localTodayIso = () => {
  const now = new Date();
  return `${now.getFullYear()}-${twoDigits(now.getMonth() + 1)}-${twoDigits(now.getDate())}`;
};

function readInitialHearingParams(params: URLSearchParams): {
  program: ProgramChoice;
  actionType: ActionType;
  reasonId: string;
  handoffFrom: 'screening' | 'form-checker' | 'glossary' | null;
} {
  const rawProgram = params.get('program');
  const program: ProgramChoice = rawProgram && PROGRAMS.has(rawProgram as ProgramChoice) ? (rawProgram as ProgramChoice) : 'snap';
  const rawAction = params.get('action');
  const actionType: ActionType = rawAction && ACTIONS.has(rawAction as ActionType) ? (rawAction as ActionType) : 'reduction-or-termination';
  const validReasons = reasonsForProgram(program);
  const rawReason = params.get('reason');
  const reasonId = rawReason && validReasons.some((item) => item.id === rawReason) ? rawReason : validReasons[0].id;
  const rawFrom = params.get('from');
  const handoffFrom = rawFrom === 'screening' || rawFrom === 'form-checker' || rawFrom === 'glossary' ? rawFrom : null;
  return { program, actionType, reasonId, handoffFrom };
}

export default function DenialCureAndFairHearingCalculator() {
  const [searchParams] = useSearchParams();
  const [initial] = useState(() => readInitialHearingParams(searchParams));
  const [program, setProgram] = useState<ProgramChoice>(initial.program);
  const [actionType, setActionType] = useState<ActionType>(initial.actionType);
  const [noticeDate, setNoticeDate] = useState(localTodayIso);
  const [effectiveDate, setEffectiveDate] = useState('');
  const [applicationDate, setApplicationDate] = useState('');
  const [reasonId, setReasonId] = useState(initial.reasonId);
  const [handoffFrom, setHandoffFrom] = useState<'screening' | 'form-checker' | 'glossary' | null>(initial.handoffFrom);
  const [requestContinuation, setRequestContinuation] = useState(true);
  const [touchedNotice, setTouchedNotice] = useState(false);
  const [printingSheet, setPrintingSheet] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const programId = useId();
  const actionId = useId();
  const noticeDateId = useId();
  const effectiveDateId = useId();
  const appDateId = useId();
  const reasonIdAttr = useId();
  const continueId = useId();

  useEffect(() => {
    document.body.classList.toggle('tool-print-sheet', printingSheet);
    return () => { document.body.classList.remove('tool-print-sheet'); };
  }, [printingSheet]);

  useEffect(() => {
    const clearPrint = () => { setPrintingSheet(false); };
    window.addEventListener('afterprint', clearPrint);
    return () => { window.removeEventListener('afterprint', clearPrint); };
  }, []);

  useEffect(() => {
    if (copied === 'idle') return undefined;
    const timer = window.setTimeout(() => { setCopied('idle'); }, 2200);
    return () => { window.clearTimeout(timer); };
  }, [copied]);

  const noticeValid = Boolean(parseIsoUtc(noticeDate));
  const todayIso = useMemo(() => localTodayIso(), []);
  const availableReasons = useMemo(() => reasonsForProgram(program), [program]);
  const selectedReason = useMemo(
    () => availableReasons.find((item) => item.id === reasonId) ?? availableReasons[0],
    [availableReasons, reasonId],
  );
  const showContinuation = canRequestContinuation(program, actionType);
  const continuationHint = program === 'both' && actionType === 'renewal-termination'
    ? 'Applies to Medicaid only. If the agency wins, it may recover the cost of services received during the hearing period (42 CFR 431.230(b)).'
    : program === 'medicaid'
      ? 'If the agency wins, it may recover the cost of services received during the hearing period (42 CFR 431.230(b)).'
      : program === 'snap'
        ? 'If the agency wins, you may have to repay SNAP benefits received while waiting (7 CFR 273.15(k)(1)).'
        : 'If the agency wins, you may have to repay SNAP benefits or Medicaid service costs received while waiting (7 CFR 273.15(k)(1); 42 CFR 431.230(b)).';

  const deadlines = useMemo(() => {
    if (!noticeValid) return null;
    return calculateDeadlines({
      program,
      actionType,
      noticeDateIso: noticeDate,
      effectiveDateIso: effectiveDate.trim() || undefined,
      applicationDateIso: applicationDate.trim() || undefined,
      todayIso,
    });
  }, [program, actionType, noticeDate, effectiveDate, applicationDate, noticeValid, todayIso]);

  const letter = useMemo(() => {
    if (!deadlines) return null;
    return buildHearingRequestLines({
      program,
      actionType,
      noticeDateIso: deadlines.noticeDateIso,
      effectiveDateIso: deadlines.effectiveDateIso,
      reasonId: selectedReason.id,
      requestContinuation,
    });
  }, [program, actionType, deadlines, selectedReason.id, requestContinuation]);

  const onProgramChange = (nextProgram: ProgramChoice) => {
    setProgram(nextProgram);
    const valid = reasonsForProgram(nextProgram);
    if (!valid.some((item) => item.id === reasonId)) {
      setReasonId(valid[0].id);
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setTouchedNotice(true);
    setStatusMessage(noticeValid ? 'Deadlines and checklist updated.' : 'Enter a valid notice date.');
  };

  const printRequest = () => {
    setPrintingSheet(true);
    window.requestAnimationFrame(() => {
      window.print();
    });
  };

  const copyLetter = async () => {
    if (!letter) return;
    try {
      await navigator.clipboard.writeText(letter.plainText);
      setCopied('copied');
      setStatusMessage('Fair hearing letter text copied.');
    } catch {
      setCopied('failed');
      setStatusMessage('Could not copy automatically. Select and copy the letter text below.');
    }
  };

  const downloadLetter = () => {
    if (!letter) return;
    downloadTextFile('fair-hearing-request.txt', letter.plainText);
    setStatusMessage('Fair hearing request downloaded.');
  };

  const countdownLabel = (days: number | null) => {
    if (days === null) return '';
    if (days === 0) return 'Due today';
    if (days > 0) return `${days} ${days === 1 ? 'day' : 'days'} from today`;
    const past = Math.abs(days);
    return `${past} ${past === 1 ? 'day' : 'days'} past (check notice and still ask if good cause applies)`;
  };

  return (
    <div className="hearing-tool tool-page uswds-tool">
      <ToolBar
        name={TOOL_NAME}
        links={[
          { href: '#hearing-inputs', label: 'Inputs' },
          { href: '#hearing-deadlines', label: 'Deadlines' },
          { href: '#hearing-letter', label: 'Letter' },
          { href: '#tool-about-title', label: 'How it works' },
          { href: '/tools', label: 'All tools' },
        ]}
      />

      <header className="page-head">
        <p className="eyebrow"><Link to="/tools">Tools</Link></p>
        <h1>{TOOL_NAME}</h1>
        <p className="lede">
          Enter the date on a SNAP or Medicaid notice to see federal aid-paid-pending, reopening and 90-day fair hearing
          windows, the alternative documents that can cure a procedural denial, and a plain-language request letter to
          print. Always follow the exact date printed on your notice if your State sets a shorter deadline.
        </p>
      </header>

      {handoffFrom && (
        <div className="usa-alert usa-alert--info usa-alert--slim hearing-handoff no-print" role="status" data-testid="banner-hearing-handoff">
          <div className="usa-alert__body">
            <p className="usa-alert__text">
              {handoffFrom === 'form-checker' ? (
                'Pre-filled from the Medical Exemption Form Checker. Enter the notice date printed near the top of your letter to calculate federal deadlines. '
              ) : handoffFrom === 'glossary' ? (
                <>
                  Pre-filled from the{' '}
                  <Link to="/tools/plain-language-public-benefits-glossary?view=decode">Plain Language Benefits Glossary</Link>.{' '}
                  Enter the notice date printed near the top of your letter to calculate federal deadlines.{' '}
                </>
              ) : (
                'Pre-filled from Tax Help and Benefits in One Visit. Enter the notice date printed near the top of your letter to calculate federal deadlines. '
              )}
              <button
                type="button"
                className="usa-button usa-button--unstyled"
                onClick={() => { setHandoffFrom(null); }}
              >
                Dismiss
              </button>
            </p>
          </div>
        </div>
      )}

      <div className="hearing-layout" id="hearing-inputs">
        <form onSubmit={onSubmit} noValidate aria-label="Notice and deadline inputs">
          <div className="hearing-field">
            <label className="usa-label" htmlFor={programId}>Program on the notice</label>
            <select
              id={programId}
              className="usa-select"
              value={program}
              onChange={(event) => { onProgramChange(event.target.value as ProgramChoice); }}
              data-testid="select-hearing-program"
            >
              <option value="snap">SNAP</option>
              <option value="medicaid">Medicaid</option>
              <option value="both">Both SNAP and Medicaid</option>
            </select>
          </div>

          <div className="hearing-field">
            <label className="usa-label" htmlFor={actionId}>Type of notice</label>
            <select
              id={actionId}
              className="usa-select"
              value={actionType}
              onChange={(event) => { setActionType(event.target.value as ActionType); }}
              data-testid="select-hearing-action"
            >
              <option value="reduction-or-termination">Cut or ended benefits</option>
              <option value="application-denial">Denied new application</option>
              <option value="renewal-termination">Ended at renewal</option>
            </select>
          </div>

          <div className="hearing-field">
            <label className="usa-label" htmlFor={noticeDateId}>Notice date (date mailed)</label>
            <span className="usa-hint" id={`${noticeDateId}-hint`}>Printed near the top of the letter.</span>
            <input
              id={noticeDateId}
              type="date"
              className="usa-input"
              value={noticeDate}
              aria-invalid={touchedNotice && !noticeValid ? true : false}
              aria-describedby={touchedNotice && !noticeValid ? `${noticeDateId}-hint ${noticeDateId}-error` : `${noticeDateId}-hint`}
              onBlur={() => { setTouchedNotice(true); }}
              onChange={(event) => { setNoticeDate(event.target.value); }}
              data-testid="input-hearing-notice-date"
            />
            {touchedNotice && !noticeValid && (
              <span className="hearing-error" id={`${noticeDateId}-error`}>Enter a valid notice date (YYYY-MM-DD).</span>
            )}
          </div>

          {actionType !== 'application-denial' && (
            <div className="hearing-field">
              <label className="usa-label" htmlFor={effectiveDateId}>Effective date on notice (optional)</label>
              <span className="usa-hint" id={`${effectiveDateId}-hint`}>Leave blank to use the 10-day federal advance notice floor.</span>
              <input
                id={effectiveDateId}
                type="date"
                className="usa-input"
                value={effectiveDate}
                aria-describedby={`${effectiveDateId}-hint`}
                onChange={(event) => { setEffectiveDate(event.target.value); }}
                data-testid="input-hearing-effective-date"
              />
            </div>
          )}

          {actionType === 'application-denial' && (program === 'snap' || program === 'both') && (
            <div className="hearing-field">
              <label className="usa-label" htmlFor={appDateId}>SNAP application date (needed for 60-day reopen date)</label>
              <span className="usa-hint" id={`${appDateId}-hint`}>Starts the 60-day reopen window under 7 CFR 273.2(h).</span>
              <input
                id={appDateId}
                type="date"
                className="usa-input"
                value={applicationDate}
                aria-describedby={`${appDateId}-hint`}
                onChange={(event) => { setApplicationDate(event.target.value); }}
                data-testid="input-hearing-app-date"
              />
            </div>
          )}

          <div className="hearing-field">
            <label className="usa-label" htmlFor={reasonIdAttr}>Reason given on the notice</label>
            <select
              id={reasonIdAttr}
              className="usa-select"
              value={selectedReason.id}
              onChange={(event) => { setReasonId(event.target.value); }}
              data-testid="select-hearing-reason"
            >
              {availableReasons.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
          </div>

          {showContinuation && (
            <div className="hearing-field">
              <div className="usa-checkbox">
                <input
                  id={continueId}
                  type="checkbox"
                  className="usa-checkbox__input"
                  checked={requestContinuation}
                  aria-describedby={`${continueId}-hint`}
                  onChange={(event) => { setRequestContinuation(event.target.checked); }}
                />
                <label className="usa-checkbox__label" htmlFor={continueId}>
                  {program === 'both' && actionType === 'renewal-termination'
                    ? 'Ask to keep Medicaid coverage during the hearing'
                    : 'Ask to keep benefits at the current level during the hearing'}
                </label>
              </div>
              <span className="usa-hint" id={`${continueId}-hint`}>{continuationHint}</span>
            </div>
          )}

          <button type="submit" className="usa-button">Update deadlines</button>
          <p className="hearing-private">Runs in your browser. Nothing you type is sent or saved.</p>
          <p className="sr-only" role="status" aria-live="polite">{statusMessage}</p>
        </form>

        <section className="hearing-results" id="hearing-deadlines" aria-live="polite">
          <h2>Key federal deadlines</h2>
          {!deadlines ? (
            <p className="usa-alert usa-alert--warning" role="alert">Enter a valid notice date to calculate deadlines.</p>
          ) : (
            <>
              {deadlines.usedDefaultEffectiveDate && actionType !== 'application-denial' && (
                <p>
                  Using <strong>{writtenDate(deadlines.effectiveDateIso)}</strong> as the effective date (10 days after
                  the notice date, the federal advance notice floor under 7 CFR 273.13 and 42 CFR 431.211). Enter the
                  exact effective date printed on your notice if it is later.
                </p>
              )}

              <ul className="hearing-deadline-grid">
                {deadlines.items.map((item) => (
                  <li
                    key={item.id}
                    className={`hearing-card ${item.urgent ? 'hearing-card-urgent' : ''}`}
                    data-testid={`card-deadline-${item.id}`}
                  >
                    <p className="hearing-card-program">{item.program}</p>
                    <h3 className="hearing-card-title">{item.title}</h3>
                    <p className="hearing-card-date">{item.dateIso ? writtenDate(item.dateIso) : 'Enter application date'}</p>
                    {item.daysLeft !== null && <p className="hearing-card-countdown">{countdownLabel(item.daysLeft)}</p>}
                    <p className="hearing-card-detail">{item.detail}</p>
                    <p className="hearing-card-sources"><Sources sources={item.sourceKeys.map(getSource)} /></p>
                  </li>
                ))}
              </ul>

              <ul className="hearing-ref-notes">
                {deadlines.referenceNotes.map((note) => <li key={note}>{note}</li>)}
              </ul>

              <h3>How to cure: {selectedReason.label}</h3>
              <div className="hearing-cure-box" data-testid="panel-cure-guidance">
                <p>{selectedReason.summary}</p>
                <h4>Three steps right now</h4>
                <ol>
                  {selectedReason.threeSteps.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <h4>Acceptable documents or proof</h4>
                <ul>
                  {selectedReason.acceptableProofs.map((proof) => <li key={proof}>{proof}</li>)}
                </ul>
                <h4>What the agency must do</h4>
                <p>{selectedReason.agencyDuty}</p>
                {selectedReason.formCheckerLink && (
                  <p>
                    Compare your form against the federal minimum with the{' '}
                    <Link to="/tools/medical-exemption-form-checker">Medical Exemption Form Checker</Link>.
                  </p>
                )}
                <p><Sources sources={selectedReason.sourceKeys.map(getSource)} /></p>
              </div>

              <div className="hearing-actions no-print">
                <button
                  type="button"
                  className="usa-button"
                  onClick={printRequest}
                  data-testid="button-print-hearing-request"
                >
                  Print fair hearing request
                </button>
                <button
                  type="button"
                  className="usa-button usa-button--outline"
                  onClick={() => { void copyLetter(); }}
                  data-testid="button-copy-hearing-request"
                >
                  {copied === 'copied' ? 'Copied letter text' : copied === 'failed' ? 'Copy failed' : 'Copy letter text'}
                </button>
                <button
                  type="button"
                  className="usa-button usa-button--outline"
                  onClick={downloadLetter}
                  data-testid="button-download-hearing-request"
                >
                  Download letter (.txt)
                </button>
              </div>
            </>
          )}
        </section>
      </div>

      {letter && deadlines && (
        <section
          className="hearing-letter"
          id="hearing-letter"
          aria-labelledby="hearing-letter-title"
          data-testid="section-printable-hearing-request"
          data-print-target={printingSheet ? 'true' : undefined}
        >
          <h2 id="hearing-letter-title">{letter.subject}</h2>
          <div className="hearing-letter-lines" aria-hidden="true">
            <div className="hearing-letter-line">Date written:</div>
            <div className="hearing-letter-line">Name (write on paper only):</div>
            <div className="hearing-letter-line">Case / ID number:</div>
            <div className="hearing-letter-line">Mailing address and phone:</div>
          </div>

          {letter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

          <div className="hearing-letter-lines" aria-hidden="true">
            <div className="hearing-letter-line">Language interpretation or disability accommodation needed:</div>
          </div>
          <div className="hearing-letter-sign" aria-hidden="true">
            <div className="hearing-letter-line">Signature:</div>
            <div className="hearing-letter-line">Date:</div>
          </div>
        </section>
      )}

      <ToolAbout>
        <ToolFacts
          facts={[
            { term: 'Sources checked', detail: <><Sources sources={ALL_SOURCES} /></> },
            { term: 'Covers', detail: 'Federal SNAP and Medicaid advance notice, aid-paid-pending, reopening and fair hearing rules' },
            { term: 'Leaves out', detail: 'State holidays, shorter State Medicaid hearing windows (30 or 60 days), and legal advice' },
            { term: 'Privacy', detail: 'Do not enter names or case numbers. Nothing typed here is saved or sent.' },
          ]}
        />
        <h3>Why we built it</h3>
        <p>
          Many families lose SNAP or Medicaid over missing paperwork because the deadline to keep benefits
          running passes before they know what alternative proof the office must accept. Putting the exact federal
          clocks and a blank letter template on one screen helps residents and navigators act right away.
        </p>
        <h3>Important limits</h3>
        <ul>
          <li>State holidays are not modeled; if a deadline falls on a State holiday, ask the office for the next business day.</li>
          <li>Medicaid allows States to set a hearing window shorter than 90 days (often 30 or 60 days). Always follow the date printed on your notice.</li>
          <li>This tool provides general federal rule information, not legal advice. For free help in your area, contact local legal aid or your agency ombudsman.</li>
        </ul>
      </ToolAbout>
    </div>
  );
}
