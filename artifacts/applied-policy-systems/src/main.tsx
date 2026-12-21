import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/uswds-theme.scss';
import './styles/responsive-layout.css';
import '@trussworks/react-uswds/lib/index.css';
import './index.css';
import './styles/tool-pages.css';
import { ToastProvider } from './context/ToastContext';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
