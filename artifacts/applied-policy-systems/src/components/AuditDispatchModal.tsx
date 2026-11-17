import React, { useEffect, useRef, useState } from 'react';
import { FocusTrap } from 'focus-trap-react';
import { useCase } from '../context/CaseContext';

interface AuditDispatchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** How long the "downloaded" message stays before the dialog closes. */
const CLOSE_AFTER_SUCCESS_MS = 2500;

/** USWDS modal that saves the session log as a JSON file in the browser. */
export function AuditDispatchModal({ isOpen, onClose }: AuditDispatchModalProps) {
  const { activeCaseId, dispatchAuditTrail, isDispatching } = useCase();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const downloadContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setStatus('idle');
      setErrorMessage('');
    }
    return () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setStatus('idle');
      if (!downloadContainer.current) throw new Error('Reopen the download window and try again.');
      await dispatchAuditTrail(downloadContainer.current);
      setStatus('success');
      closeTimer.current = setTimeout(() => {
        onClose();
      }, CLOSE_AFTER_SUCCESS_MS);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error && err.message ? err.message : 'The download failed.');
    }
  };

  return (
    <FocusTrap focusTrapOptions={{
      // StrictMode intentionally deactivates and reactivates effects on mount.
      // Closing from onDeactivate immediately dismissed a newly opened dialog.
      initialFocus: '#audit-modal-title',
      escapeDeactivates: false,
      clickOutsideDeactivates: false,
    }}>
      <div
        className="usa-modal-wrapper is-visible"
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            onClose();
          }
        }}
      >
        <div className="usa-modal-overlay" onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}>
          <div className="usa-modal">
            <div className="usa-modal__content">
              <div className="usa-modal__main" ref={downloadContainer}>
                <h2 className="usa-modal__heading" id="audit-modal-title" tabIndex={-1}>
                  Download the session log
                </h2>
                {status === 'success' ? (
                  <div className="usa-prose" aria-live="polite">
                    <p>Download requested. Check your browser’s downloads.</p>
                  </div>
                ) : (
                  <form onSubmit={(e) => { void handleSubmit(e); }}>
                    <div className="usa-prose">
                      <p>
                        File name: <code>APS_AUDIT_LOG_{activeCaseId}.json</code>
                      </p>
                      <p>The file stays on your device.</p>
                    </div>
                    {status === 'error' && (
                      <div className="usa-alert usa-alert--error usa-alert--slim" role="alert">
                        <div className="usa-alert__body">
                          <p className="usa-alert__text">{errorMessage}</p>
                        </div>
                      </div>
                    )}
                    <div className="usa-modal__footer">
                      <ul className="usa-button-group">
                        <li className="usa-button-group__item">
                          <button type="submit" className="usa-button" disabled={isDispatching}>
                            {isDispatching ? 'Preparing file…' : 'Download the file'}
                          </button>
                        </li>
                        <li className="usa-button-group__item">
                          <button type="button" className="usa-button usa-button--outline" onClick={onClose}>
                            Cancel
                          </button>
                        </li>
                      </ul>
                    </div>
                  </form>
                )}
              </div>
              <button type="button" className="usa-button usa-modal__close" aria-label="Close this window" onClick={onClose}>
                <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </FocusTrap>
  );
}
