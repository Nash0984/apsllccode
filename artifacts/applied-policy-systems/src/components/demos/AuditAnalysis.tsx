import { useState } from 'react';
import { useCase } from '../../context/CaseContext';

/** Optional AI review of the session log. Sends event contents to Gemini only when asked. */
export function AuditAnalysis() {
  const { sessionLog, performIntegrityCheck, integrityReport, isAnalyzingIntegrity } = useCase();
  const [error, setError] = useState<string | null>(null);
  const ready = sessionLog.length >= 2;

  const run = async () => {
    setError(null);
    try { await performIntegrityCheck(); }
    catch { setError('The review could not be completed. Try again.'); }
  };

  return (
    <div className="demo-widget">
      <div className="usa-alert usa-alert--info usa-alert--slim margin-bottom-2">
        <div className="usa-alert__body"><p className="usa-alert__text">Selecting the button sends the contents of your session events to Google’s Gemini model. Your case ID is not included. Nothing is sent unless you ask.</p></div>
      </div>
      <p>{sessionLog.length} session event{sessionLog.length === 1 ? '' : 's'} recorded. At least 2 are needed.</p>
      <button type="button" className="usa-button" disabled={!ready || isAnalyzingIntegrity} onClick={() => { void run(); }}>
        {isAnalyzingIntegrity ? 'Reviewing…' : 'Send events for an AI conflict draft'}
      </button>
      {error && <div className="usa-alert usa-alert--error usa-alert--slim" role="alert"><div className="usa-alert__body"><p className="usa-alert__text">{error}</p></div></div>}
      <div aria-live="polite">
        {integrityReport && (
          <div className="margin-top-2">
            <h3 className="margin-y-1">AI draft: possible conflicts</h3>
            {integrityReport.conflicts.length === 0 ? <p>The draft found no conflicts. Review the log yourself.</p> : (
              <ul className="usa-list">
                {integrityReport.conflicts.map((c, i) => <li key={i}><strong>{c.severity}:</strong> {c.description}</li>)}
              </ul>
            )}
            <p className="usa-hint">This is an AI draft that may be wrong. It is not an audit finding.</p>
          </div>
        )}
      </div>
    </div>
  );
}
