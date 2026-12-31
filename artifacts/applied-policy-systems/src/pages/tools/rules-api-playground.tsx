import './rules-api-playground.css';
import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import {
  PLAYGROUND_PRESETS,
  buildPlaygroundRequest,
  executePlaygroundRequest,
  type PlaygroundInput,
  type PlaygroundMode,
  type PlaygroundResult,
} from './rules-api-playground.ts';

export function RulesApiPlayground() {
  const [input, setInput] = useState<PlaygroundInput>(PLAYGROUND_PRESETS[0].input);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [requestError, setRequestError] = useState('');
  const [copied, setCopied] = useState<'idle' | 'copied' | 'failed'>('idle');

  const headingId = useId();
  const modeId = useId();
  const ruleIdAttr = useId();
  const dateId = useId();
  const factsId = useId();
  const programId = useId();
  const jurisdictionId = useId();
  const queryId = useId();
  const limitId = useId();
  const responseCaptionId = useId();
  const curlCaptionId = useId();

  useEffect(() => {
    if (copied === 'idle') return undefined;
    const timer = window.setTimeout(() => { setCopied('idle'); }, 2200);
    return () => { window.clearTimeout(timer); };
  }, [copied]);

  const built = useMemo(() => buildPlaygroundRequest(input), [input]);

  async function handleRun(event: FormEvent) {
    event.preventDefault();
    if (running) return;
    if (!built.ok) {
      setRequestError(built.error);
      setResult(null);
      return;
    }
    if (!built.browserExecutable) {
      setRequestError('');
      setResult(null);
      return;
    }
    setRequestError('');
    setRunning(true);
    const outcome = await executePlaygroundRequest(built);
    setResult(outcome);
    setRunning(false);
  }

  async function handleCopyCurl() {
    if (!built.ok) return;
    try {
      await navigator.clipboard.writeText(built.curl);
      setCopied('copied');
    } catch {
      setCopied('failed');
    }
  }

  function applyPreset(presetInput: PlaygroundInput) {
    setInput(presetInput);
    setRequestError('');
    setResult(null);
  }

  return (
    <section
      id="try-live"
      aria-labelledby={headingId}
      className="rules-playground"
      data-testid="section-rules-playground"
    >
      <h2 id={headingId}>Try the live rules API</h2>
      <p>
        Pick a sample request or edit the fields, then select <strong>Run live request</strong> to send a read-only
        GET request from your browser. Evaluation examples validate JSON locally and build a <code>curl</code> command
        for server-side use. Nothing runs automatically when this page opens.
      </p>

      <div className="rules-playground__presets" role="group" aria-label="Sample API requests">
        {PLAYGROUND_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="usa-button usa-button--outline"
            onClick={() => { applyPreset(preset.input); }}
            data-testid={`button-preset-${preset.id}`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <form
        onSubmit={(event) => { void handleRun(event); }}
        noValidate
        aria-label="Rules API request builder"
      >
        <div className="rules-playground__grid rules-playground__grid--two">
          <div className="rules-playground__field">
            <label className="usa-label" htmlFor={modeId}>Request type</label>
            <select
              id={modeId}
              className="usa-select"
              value={input.mode}
              onChange={(event) => {
                setInput((prev) => ({ ...prev, mode: event.target.value as PlaygroundMode }));
                setRequestError('');
                setResult(null);
              }}
              data-testid="select-playground-mode"
            >
              <option value="explain">Explain a rule (GET)</option>
              <option value="rule">Inspect full rule record (GET)</option>
              <option value="search">Search rules (GET)</option>
              <option value="evaluate">Build evaluate request (POST, server-side curl)</option>
            </select>
          </div>
          {input.mode !== 'search' && (
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={dateId}>Effective day (YYYY-MM-DD)</label>
              <input
                id={dateId}
                type="date"
                className="usa-input"
                value={input.onDate}
                onChange={(event) => { setInput((prev) => ({ ...prev, onDate: event.target.value })); }}
                data-testid="input-playground-date"
              />
            </div>
          )}
        </div>

        {input.mode !== 'search' ? (
          <div className="rules-playground__field margin-top-2">
            <label className="usa-label" htmlFor={ruleIdAttr}>Rule id</label>
            <input
              id={ruleIdAttr}
              type="text"
              className="usa-input"
              value={input.ruleId}
              onChange={(event) => { setInput((prev) => ({ ...prev, ruleId: event.target.value })); }}
              data-testid="input-playground-rule-id"
            />
          </div>
        ) : (
          <div className="rules-playground__grid rules-playground__grid--three">
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={programId}>Program code</label>
              <input
                id={programId}
                type="text"
                className="usa-input"
                value={input.program}
                onChange={(event) => { setInput((prev) => ({ ...prev, program: event.target.value })); }}
                data-testid="input-playground-program"
              />
            </div>
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={jurisdictionId}>Jurisdiction code</label>
              <input
                id={jurisdictionId}
                type="text"
                className="usa-input"
                value={input.jurisdiction}
                onChange={(event) => { setInput((prev) => ({ ...prev, jurisdiction: event.target.value })); }}
                data-testid="input-playground-jurisdiction"
              />
            </div>
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={limitId}>Limit (1 to 25)</label>
              <input
                id={limitId}
                type="number"
                min={1}
                max={25}
                className="usa-input"
                value={input.limit}
                onChange={(event) => { setInput((prev) => ({ ...prev, limit: Number(event.target.value) })); }}
                data-testid="input-playground-limit"
              />
            </div>
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={queryId}>Search words</label>
              <input
                id={queryId}
                type="search"
                className="usa-input"
                value={input.query}
                onChange={(event) => { setInput((prev) => ({ ...prev, query: event.target.value })); }}
                data-testid="input-playground-query"
              />
            </div>
          </div>
        )}

        {input.mode === 'evaluate' && (
          <>
            <div
              className="usa-alert usa-alert--info usa-alert--slim margin-top-2"
              role="status"
              data-testid="alert-playground-server-only"
            >
              <div className="usa-alert__body">
                <p className="usa-alert__text">
                  <code>POST /evaluate</code> is server-side only because the Rules API allows <code>GET</code> requests
                  from browsers on appliedpolicysystems.com and requires server-side calls for <code>POST</code> so
                  household facts are not sent cross-origin from web pages. Copy the <code>curl</code> command below to
                  run it from a terminal or backend.
                </p>
              </div>
            </div>
            <div className="rules-playground__field margin-top-2">
              <label className="usa-label" htmlFor={factsId}>Facts JSON object (money in cents)</label>
              <span className="usa-hint" id={`${factsId}-hint`}>
                Use sample figures only. The API returns missingFacts if a required fact is omitted.
              </span>
              <textarea
                id={factsId}
                className="usa-textarea rules-playground__json"
                value={input.factsJson}
                aria-describedby={`${factsId}-hint`}
                onChange={(event) => { setInput((prev) => ({ ...prev, factsJson: event.target.value })); }}
                data-testid="textarea-playground-facts"
              />
            </div>
          </>
        )}

        <div className="rules-playground__actions">
          {input.mode !== 'evaluate' && (
            <button
              type="submit"
              className="usa-button"
              disabled={running}
              data-testid="button-playground-run"
            >
              {running ? 'Running request...' : 'Run live request'}
            </button>
          )}
          <button
            type="button"
            className={input.mode === 'evaluate' ? 'usa-button' : 'usa-button usa-button--outline'}
            disabled={!built.ok}
            onClick={() => { void handleCopyCurl(); }}
            data-testid="button-playground-copy-curl"
          >
            {copied === 'copied' ? 'Copied curl command' : copied === 'failed' ? 'Copy failed' : 'Copy curl command'}
          </button>
        </div>
        <p className="rules-playground__privacy">
          {input.mode === 'evaluate'
            ? 'Validates sample JSON in your browser and builds a curl command without sending a network request. Do not enter real names, Social Security numbers or case numbers.'
            : 'Sends a read-only GET request to rules.appliedpolicysystems.com from appliedpolicysystems.com. Do not enter real names, Social Security numbers or case numbers.'}
        </p>
      </form>

      <div aria-live="polite" className="rules-playground__status">
        {requestError && (
          <div className="usa-alert usa-alert--error" role="alert" data-testid="alert-playground-error">
            <div className="usa-alert__body">
              <p className="usa-alert__text">{requestError}</p>
            </div>
          </div>
        )}
        {result?.error && (
          <div className="usa-alert usa-alert--error" role="alert" data-testid="alert-playground-network">
            <div className="usa-alert__body">
              <p className="usa-alert__text">{result.error}</p>
            </div>
          </div>
        )}
        {result && result.status !== null && (
          <p role="status" className="rules-playground__meta" data-testid="text-playground-meta">
            <span><strong>Status:</strong> {result.status}</span>
            <span><strong>Time:</strong> {result.elapsedMs} ms</span>
            {result.releaseCommit && (
              <span><strong>Release:</strong> <code>{result.releaseCommit.slice(0, 8)}</code></span>
            )}
          </p>
        )}
      </div>

      {result && result.bodyText && (
        <figure className="margin-0">
          <figcaption id={responseCaptionId} className="usa-hint">Response body</figcaption>
          <pre
            className="rules-api-code rules-playground__pre"
            role="region"
            aria-labelledby={responseCaptionId}
            tabIndex={0}
            data-testid="pre-playground-response"
          >
            <code>{result.bodyText}</code>
          </pre>
        </figure>
      )}

      {built.ok && (
        <figure className="margin-top-3 margin-bottom-0">
          <figcaption id={curlCaptionId} className="usa-hint">Equivalent curl command</figcaption>
          <pre
            className="rules-api-code rules-playground__pre"
            role="region"
            aria-labelledby={curlCaptionId}
            tabIndex={0}
            data-testid="pre-playground-curl"
          >
            <code>{built.curl}</code>
          </pre>
        </figure>
      )}
    </section>
  );
}
