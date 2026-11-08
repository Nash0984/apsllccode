import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import '@trussworks/react-uswds/lib/uswds.css';
import '@trussworks/react-uswds/lib/index.css';
import './index.css';
import { ToastProvider } from './context/ToastContext';
import { CaseProvider } from './context/CaseContext';
import App from './App.tsx';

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
