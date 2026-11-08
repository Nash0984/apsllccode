import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Demos = lazy(() => import('./pages/Demos'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

/** Old URLs that people or search engines may still have, mapped to their new pages. */
export const REDIRECTS: Record<string, string> = {
  '/capabilities': '/services',
  '/capabilities/*': '/services',
  '/expertise': '/services',
  '/research': '/',
  '/research/*': '/',
  '/insights': '/',
  '/prototypes': '/demos',
  '/field': '/demos',
};

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="about" element={<About />} />
            <Route path="demos" element={<Demos />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="terms" element={<Terms />} />
            {Object.entries(REDIRECTS).map(([from, to]) => (
              <Route key={from} path={from.slice(1)} element={<Navigate to={to} replace />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
