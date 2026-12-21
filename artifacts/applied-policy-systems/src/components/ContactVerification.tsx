import { useEffect, useRef, useState } from 'react';
import { CONTACT_EMAIL } from './Layout';

interface Turnstile {
  render(container: HTMLElement, options: {
    sitekey: string;
    action: string;
    size: string;
    callback(token: string): void;
    'expired-callback'(): void;
    'error-callback'(): void;
    'timeout-callback'(): void;
  }): string;
  remove(id: string): void;
}
declare global {
  interface Window { turnstile?: Turnstile }
}

let loading: Promise<Turnstile> | undefined;
function loadWidget(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (loading) return loading;
  loading = new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement('script');
    const timer = window.setTimeout(failed, 15_000);
    function failed() {
      window.clearTimeout(timer);
      script.remove();
      loading = undefined;
      reject(new Error('Verification unavailable'));
    }
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onerror = failed;
    script.onload = () => {
      window.clearTimeout(timer);
      if (window.turnstile) resolve(window.turnstile);
      else failed();
    };
    document.head.append(script);
  });
  return loading;
}

export interface VerificationState { ready: boolean; token: string }

/** Uses only public config. Failure never clears the visitor's typed message. */
export function ContactVerification({ onChange }: { onChange(state: VerificationState): void }) {
  const container = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('Loading bot verification...');
  const [retry, setRetry] = useState(false);
  useEffect(() => {
    let active = true;
    let widget: { api: Turnstile; id: string } | undefined;
    const abort = new AbortController();
    const timer = window.setTimeout(() => {
      abort.abort();
      fail();
    }, 25_000);
    function fail() {
      if (!active) return;
      window.clearTimeout(timer);
      onChange({ ready: false, token: '' });
      setStatus('Bot verification could not finish. Retry verification or email us directly.');
      setRetry(true);
    }
    onChange({ ready: false, token: '' });
    setStatus('Loading bot verification...');
    setRetry(false);
    void (async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}api/contact`, { signal: abort.signal, cache: 'no-store' });
        const config = await response.json() as { mode?: string; siteKey?: string };
        if (!active || abort.signal.aborted) return;
        if (!response.ok) { fail(); return; }
        if (config.mode === 'development') {
          window.clearTimeout(timer);
          setStatus('Development preview: Cloudflare verification is not used.');
          onChange({ ready: true, token: '' });
          return;
        }
        if (config.mode !== 'turnstile' || !config.siteKey) { fail(); return; }
        const api = await loadWidget();
        if (!active || abort.signal.aborted || !container.current) return;
        setStatus('Complete the bot verification before sending.');
        const id = api.render(container.current, {
          sitekey: config.siteKey, action: 'contact', size: 'flexible',
          callback: (token) => {
            if (!active || abort.signal.aborted) return;
            window.clearTimeout(timer);
            setStatus('Bot verification complete.');
            setRetry(false);
            onChange({ ready: true, token });
          },
          'expired-callback': fail,
          'error-callback': fail,
          'timeout-callback': fail,
        });
        widget = { api, id };
      } catch { fail(); }
    })();
    return () => {
      active = false;
      abort.abort();
      window.clearTimeout(timer);
      if (widget) widget.api.remove(widget.id);
    };
  }, [attempt, onChange]);

  return (
    <section className="margin-top-3" aria-label="Bot verification">
      <p role="status">{status}</p>
      <div ref={container} />
      {retry && <button className="usa-button usa-button--outline" type="button" onClick={() => setAttempt((value) => value + 1)}>Retry verification</button>}
      <p className="usa-hint">If verification is blocked or inaccessible, <a href={`mailto:${CONTACT_EMAIL}`}>email us directly</a>.</p>
    </section>
  );
}
