import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/uswds-theme.scss';
import './styles/responsive-layout.css';
import '@trussworks/react-uswds/lib/index.css';
import './index.css';
import './styles/tool-pages.css';
import { ToastProvider } from './context/ToastContext';
import App from './App.tsx';

const root = document.getElementById('root');
if (!root) throw new Error('The app root element is missing.');

function AppMountedMarker({ element }: { element: HTMLElement }) {
  useEffect(() => {
    element.dataset.appMounted = 'true';
    return () => {
      delete element.dataset.appMounted;
    };
  }, [element]);
  return null;
}

createRoot(root).render(
  <StrictMode>
    <ToastProvider>
      <App />
      <AppMountedMarker element={root} />
    </ToastProvider>
  </StrictMode>,
);
