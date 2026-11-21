import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/uswds-theme.scss';
import '@trussworks/react-uswds/lib/index.css';
import './index.css';
import { ToastProvider } from './context/ToastContext';
import { CaseProvider } from './context/CaseContext';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <CaseProvider>
        <App />
      </CaseProvider>
    </ToastProvider>
  </StrictMode>,
);
