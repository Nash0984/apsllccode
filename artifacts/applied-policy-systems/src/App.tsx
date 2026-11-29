import { lazy, type ComponentType } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Seo } from './components/Seo';
import { REDIRECTS, type APS_METADATA } from './content/page-metadata';
import Home from './pages/Home';

const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Tools = lazy(() => import('./pages/Tools'));
const SnapPaymentAccuracyReview = lazy(() => import('./pages/SnapPaymentAccuracyReview'));
const TaxCreditsAndBenefitsScreening = lazy(() => import('./pages/TaxCreditsAndBenefitsScreening'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));

type PublicPath = keyof typeof APS_METADATA.pages;

const pages = {
  '/': Home,
  '/services': Services,
  '/about': About,
  '/tools': Tools,
  '/tools/snap-payment-accuracy-review': SnapPaymentAccuracyReview,
  '/tools/tax-credits-and-benefits-screening': TaxCreditsAndBenefitsScreening,
  '/contact': Contact,
  '/privacy': Privacy,
  '/terms': Terms,
} satisfies Record<PublicPath, ComponentType>;

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<><Seo path="/" /><Home /></>} />
          {(Object.keys(pages) as PublicPath[]).filter((path) => path !== '/').map((path) => {
            const Page = pages[path];
            return <Route key={path} path={path.slice(1)} element={<><Seo path={path} /><Page /></>} />;
          })}
          {Object.entries(REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from.slice(1)} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<><Seo path={null} /><NotFound /></>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
