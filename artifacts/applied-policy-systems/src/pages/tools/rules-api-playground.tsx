import './rules-api-playground.css';
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router';
import { downloadTextFile } from './download-text-file';
import {
  PLAYGROUND_PRESETS,
  buildPlaygroundRequest,
  executePlaygroundRequest,
  extractSearchRuleHits,
  readPlaygroundParams,
  writePlaygroundParams,
  type PlaygroundInput,
  type PlaygroundMode,
  type PlaygroundResult,
} from './rules-api-playground.ts';

type CopySlot = 'curl' | 'response' | 'link';
type CopyState = { slot: CopySlot; ok: boolean; text: string } | null;

const COPY_CLEAR_MS = 2200;

export function RulesApiPlayground() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [input, setInput] = useState<PlaygroundInput>(() => readPlaygroundParams(searchParams));
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<PlaygroundResult | null>(null);
  const [requestError, setRequestError] = useState('');
  const [copyState, setCopyState] = useState<CopyState>(null);
  const [downloadStatus, setDownloadStatus] = useState('');
  const lastCopyTextRef = useRef('');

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
  const hitsHeadingId = useId();

  useEffect(() => {
    if (!copyState) return undefined;
    const timer = window.setTimeout(() => { setCopyState(null); }, COPY_CLEAR_MS);
    return () => { window.clearTimeout(timer); };
  }, [copyState]);

  useEffect(() => {
    if (!downloadStatus) return undefined;
    const timer = window.setTimeout(() => { setDownloadStatus(''); }, COPY_CLEAR_MS);
    return () => { window.clearTimeout(timer); };
  }, [downloadStatus]);

  const built = useMemo(() => buildPlaygroundRequest(input), [input]);
  const searchHits = useMemo(() => (
    result?.ok && input.mode === 'search' ? extractSearchRuleHits(result.bodyText) : []
  ), [result, input.mode]);

  function updateInput(next: PlaygroundInput) {
    setInput(next);
    setSearchParams(writePlaygroundParams(next), { replace: true });
  }

  function announceCopy(slot: CopySlot, ok: boolean) {
    let text = ok ? 'Copied' : 'Copy failed';
    if (text === lastCopyTextRef.current) text += '\u00A0';
    lastCopyTextRef.current = text;
    setCopyState({ slot, ok, text });
  }

  async function copyText(slot: CopySlot, value: string) {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      announceCopy(slot, true);
    } catch {
      announceCopy(slot, false);
    }
  }

  async function executeForInput(nextInput: PlaygroundInput) {
    const nextBuilt = buildPlaygroundRequest(nextInput);
    if (!nextBuilt.ok) {
      setRequestError(nextBuilt.error);
      setResult(null);
      return;
    }
    if (!nextBuilt.browserExecutable) {
      setRequestError('');
      setResult(null);
      return;
    }
    setRequestError('');
    setRunning(true);
    const outcome = await executePlaygroundRequest(nextBuilt);
    setResult(outcome);
    setRunning(false);
  }

  async function handleRun(event: FormEvent) {
    event.preventDefault();
    if (running) return;
    await executeForInput(input);
  }

  function applyPreset(presetInput: PlaygroundInput) {
    updateInput(presetInput);
    setRequestError('');
    setResult(null);
  }

  function handleInspectHit(ruleId: string, mode: 'explain' | 'rule') {
    const nextInput: PlaygroundInput = { ...input, mode, ruleId };
    updateInput(nextInput);
    void executeForInput(nextInput);
  }

  function handleDownloadResponse() {
    if (!result?.bodyText) return;
    const base = input.mode === 'release'
      ? 'rules-api-latest-release'
      : input.mode === 'decisions'
        ? 'rules-api-decisions'
        : input.mode === 'search'
          ? 'rules-api-search'
          : `rules-api-${input.ruleId.trim().replace(/[^a-z0-9._-]+/gi, '-') || 'rule'}-${input.mode}`;
    downloadTextFile(`${base}.json`, result.bodyText);
    setDownloadStatus('Downloaded JSON');
  }

  function settingsShareUrl(): string {
    const qs = writePlaygroundParams(input).toString();
    return `${window.location.origin}${window.location.pathname}${qs ? `?${qs}` : ''}#try-live`;
  }

  const needsRuleFields = input.mode === 'explain' || input.mode === 'rule' || input.mode === 'evaluate';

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
                updateInput({ ...input, mode: event.target.value as PlaygroundMode });
                setRequestError('');
                setResult(null);
              }}
              data-testid="select-playground-mode"
            >
              <option value="explain">Explain a rule (GET)</option>
              <option value="rule">Inspect full rule record (GET)</option>
              <option value="search">Search rules (GET)</option>
              <option value="release">Latest release metadata (GET)</option>
              <option value="decisions">Program and jurisdiction coverage (GET)</option>
              <option value="evaluate">Build evaluate request (POST, server-side curl)</option>
            </select>
          </div>
          {needsRuleFields && (
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={dateId}>Effective day (YYYY-MM-DD)</label>
              <input
                id={dateId}
                type="date"
                className="usa-input"
                value={input.onDate}
                onChange={(event) => { updateInput({ ...input, onDate: event.target.value }); }}
                data-testid="input-playground-date"
              />
            </div>
          )}
        </div>

        {needsRuleFields && (
          <div className="rules-playground__field margin-top-2">
            <label className="usa-label" htmlFor={ruleIdAttr}>Rule id</label>
            <input
              id={ruleIdAttr}
              type="text"
              className="usa-input"
              value={input.ruleId}
              onChange={(event) => { updateInput({ ...input, ruleId: event.target.value }); }}
              data-testid="input-playground-rule-id"
            />
          </div>
        )}

        {input.mode === 'search' && (
          <div className="rules-playground__grid rules-playground__grid--three">
            <div className="rules-playground__field">
              <label className="usa-label" htmlFor={programId}>Program code</label>
              <input
                id={programId}
                type="text"
                className="usa-input"
                value={input.program}
                onChange={(event) => { updateInput({ ...input, program: event.target.value }); }}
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
                onChange={(event) => { updateInput({ ...input, jurisdiction: event.target.value }); }}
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
                onChange={(event) => { updateInput({ ...input, limit: Number(event.target.value) }); }}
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
                onChange={(event) => { updateInput({ ...input, query: event.target.value }); }}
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
          <span className="rules-playground__copy-wrap">
            <button
              type="button"
              className={input.mode === 'evaluate' ? 'usa-button' : 'usa-button usa-button--outline'}
              disabled={!built.ok}
              onClick={() => { if (built.ok) void copyText('curl', built.curl); }}
              data-testid="button-playground-copy-curl"
            >
              Copy curl command
            </button>
            <span className="rules-playground__copy-status" role="status">
              {copyState?.slot === 'curl' ? copyState.text : ''}
            </span>
          </span>
          {input.mode !== 'evaluate' && (
            <span className="rules-playground__copy-wrap">
              <button
                type="button"
                className="usa-button usa-button--outline"
                onClick={() => { void copyText('link', settingsShareUrl()); }}
                data-testid="button-playground-copy-link"
              >
                Copy settings link
              </button>
              <span className="rules-playground__copy-status" role="status">
                {copyState?.slot === 'link' ? copyState.text : ''}
              </span>
            </span>
          )}
        </div>
        <p className="rules-playground__privacy">
          {input.mode === 'evaluate'
            ? 'Validates sample JSON in your browser and builds a curl command without sending a network request. Facts JSON is never written to the URL. Do not enter real names, Social Security numbers or case numbers.'
            : input.mode === 'search'
              ? 'Sends a read-only GET request to rules.appliedpolicysystems.com from appliedpolicysystems.com only when you select Run. Typed search text is not included in the address or copied settings links. Do not enter real names, Social Security numbers or case numbers.'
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

      {searchHits.length > 0 && (
        <section className="rules-playground__hits" aria-labelledby={hitsHeadingId} data-testid="list-playground-search-hits">
          <h3 id={hitsHeadingId} className="rules-playground__hits-title">Matching rules</h3>
          <ul className="usa-list usa-list--unstyled margin-0">
            {searchHits.map((hit) => (
              <li key={hit.id} className="rules-playground__hit">
                <div className="rules-playground__hit-copy">
                  <code className="rules-playground__hit-id">{hit.id}</code>
                  <span className="rules-playground__hit-title">{hit.title}</span>
                </div>
                <div className="rules-playground__hit-actions">
                  <button
                    type="button"
                    className="usa-button usa-button--outline"
                    onClick={() => { handleInspectHit(hit.id, 'explain'); }}
                    data-testid={`button-hit-explain-${hit.id}`}
                  >
                    Explain
                  </button>
                  <button
                    type="button"
                    className="usa-button usa-button--outline"
                    onClick={() => { handleInspectHit(hit.id, 'rule'); }}
                    data-testid={`button-hit-rule-${hit.id}`}
                  >
                    Inspect
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {result && result.bodyText && (
        <figure className="margin-0">
          <div className="rules-playground__response-bar">
            <figcaption id={responseCaptionId} className="usa-hint margin-0">Response body</figcaption>
            <div className="rules-playground__response-actions">
              <span className="rules-playground__copy-wrap">
                <button
                  type="button"
                  className="usa-button usa-button--outline"
                  onClick={() => { void copyText('response', result.bodyText); }}
                  data-testid="button-playground-copy-response"
                >
                  Copy response JSON
                </button>
                <span className="rules-playground__copy-status" role="status">
                  {copyState?.slot === 'response' ? copyState.text : ''}
                </span>
              </span>
              <span className="rules-playground__copy-wrap">
                <button
                  type="button"
                  className="usa-button usa-button--outline"
                  onClick={handleDownloadResponse}
                  data-testid="button-playground-download-response"
                >
                  Download JSON (.json)
                </button>
                <span className="rules-playground__copy-status" role="status">{downloadStatus}</span>
              </span>
            </div>
          </div>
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
