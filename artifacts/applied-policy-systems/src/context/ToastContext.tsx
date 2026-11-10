import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { newToastId } from './toastId';

type ToastType = 'success' | 'error' | 'info' | 'warning';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastContextType {
  showToast: (message: string, type: ToastType, duration?: number) => void;
  removeToast: (id: string) => void;
}

/** How long a message stays on screen unless the caller says otherwise. */
const DEFAULT_DURATION_MS = 5000;

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

/** Short status messages, drawn as USWDS slim alerts in the lower right. Errors are announced at once. */
export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastType, duration = DEFAULT_DURATION_MS) => {
    const id = newToastId();
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    if (duration !== Infinity) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div className="site-toasts" aria-live="polite">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`usa-alert usa-alert--${toast.type} usa-alert--slim site-toast`}
            role={toast.type === 'error' ? 'alert' : 'status'}
          >
            <div className="usa-alert__body">
              <p className="usa-alert__text">{toast.message}</p>
            </div>
            <button
              type="button"
              className="usa-button usa-button--unstyled site-toast__close"
              onClick={() => { removeToast(toast.id); }}
              aria-label="Close this message"
            >
              Close
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
