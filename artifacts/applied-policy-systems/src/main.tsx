import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './styles/uswds-theme.scss';
import '@trussworks/react-uswds/lib/index.css';
import './index.css';
import { ToastProvider } from './context/ToastContext';
import { CaseProvider } from './context/CaseContext';
import App from './App.tsx';

// React supplies the active route's metadata once the client app starts.
document.head.querySelectorAll('[data-site-metadata-fallback]').forEach((tag) => tag.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <ToastProvider>
        <CaseProvider>
          <App />
        </CaseProvider>
      </ToastProvider>
    </HelmetProvider>
  </StrictMode>,
);
