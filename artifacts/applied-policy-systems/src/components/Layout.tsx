import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { GridContainer, Header, NavMenuButton, PrimaryNav, Title } from '@trussworks/react-uswds';
import FocusTrap from 'focus-trap-react';
import { BrandMark } from './BrandMark';
import { Breadcrumbs } from './Breadcrumbs';
import { RouteErrorBoundary } from './RouteErrorBoundary';
import { prefetchRoute } from '../routes/loaders';

export const NAV_ITEMS = [
  { to: '/services', label: 'Services' },
  { to: '/tools', label: 'Tools' },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const CONTACT_EMAIL = 'contact@appliedpolicysystems.com';

const PRACTICE_FOOTER_ITEMS = NAV_ITEMS;
const RESOURCE_FOOTER_ITEMS = [
  { to: '/tools/rules-api-guide', label: 'Rules API guide' },
  { to: '/tools/source-changes', label: 'Source changes' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/accessibility', label: 'Accessibility' },
  { to: '/terms', label: 'Terms' },
];

function SiteFooter() {
  return (
    <footer className="usa-footer site-footer">
      <div className="usa-footer__primary-section site-footer__primary">
        <GridContainer>
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link to="/" className="site-footer__brand-link">
                <BrandMark />
                <span className="site-brand__wordmark">
                  <span className="site-brand__name">Applied Policy</span>
                  <span className="site-brand__suffix">Systems LLC</span>
                </span>
              </Link>
              <p className="site-footer__summary">
                Vendor-independent consulting, browser-based tools and cited guides for benefit and tax agencies.
              </p>
              <address className="site-footer__address">
                <span>Philadelphia, Pennsylvania</span>
                <a className="site-footer__email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </address>
            </div>
            <nav className="site-footer__col" aria-label="Footer">
              <h2 className="site-footer__heading">Practice</h2>
              <ul className="site-footer__list">
                {PRACTICE_FOOTER_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      className="site-footer__link"
                      to={item.to}
                      onMouseEnter={() => { prefetchRoute(item.to); }}
                      onFocus={() => { prefetchRoute(item.to); }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="site-footer__col" aria-label="Resources and legal">
              <h2 className="site-footer__heading">Resources and legal</h2>
              <ul className="site-footer__list">
                {RESOURCE_FOOTER_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      className="site-footer__link"
                      to={item.to}
                      onMouseEnter={() => { prefetchRoute(item.to); }}
                      onFocus={() => { prefetchRoute(item.to); }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </GridContainer>
      </div>
      <div className="usa-footer__secondary-section site-footer__secondary">
        <GridContainer>
          <p className="margin-0">
            Copyright {new Date().getFullYear()} Applied Policy Systems LLC, Philadelphia, Pennsylvania
          </p>
        </GridContainer>
      </div>
    </footer>
  );
}

/** Shown while a page's code downloads. */
function PageLoading() {
  return (
    <GridContainer className="padding-y-6" data-page-loading="true">
      <p className="font-body-md" role="status">
        Loading the page...
      </p>
    </GridContainer>
  );
}

export function Layout() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const previousPath = useRef(location.pathname);
  const pendingRouteFocus = useRef(false);

  // After each page change (not the first load): close the mobile menu, scroll to top, and move
  // focus to the main content so screen reader users hear the new page.
  useEffect(() => {
    // Compare paths rather than mount count: StrictMode replays mount effects in development.
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    pendingRouteFocus.current = true;
    setExpanded(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    // Wait until the mobile trap has deactivated before moving focus outside it.
    if (expanded || !pendingRouteFocus.current) return;
    pendingRouteFocus.current = false;
    mainRef.current?.focus({ preventScroll: true });
  }, [expanded, location.pathname]);

  useEffect(() => {
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const desktop = window.matchMedia('(min-width: 64em)');
    const closeOnDesktop = () => {
      if (desktop.matches) setExpanded(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [expanded]);

  const navItems = NAV_ITEMS.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      className={({ isActive }) => `usa-nav__link${item.to === '/contact' ? ' site-nav__cta' : ''}${isActive ? ' usa-current' : ''}`}
      onMouseEnter={() => { prefetchRoute(item.to); }}
      onFocus={() => { prefetchRoute(item.to); }}
    >
      <span>{item.label}</span>
    </NavLink>
  ));

  return (
    <>
      <a className="usa-skipnav" href="#main-content">
        Skip to main content
      </a>
      <div
        className={`usa-overlay${expanded ? ' is-visible' : ''}`}
        aria-hidden="true"
        onClick={() => setExpanded(false)}
      />
      <Header basic className="site-header">
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <Title>
              <Link to="/" title="Applied Policy Systems home" className="site-brand">
                <BrandMark />
                <span className="site-brand__wordmark">
                  <span className="site-brand__name">Applied Policy</span>
                  <span className="site-brand__suffix">Systems LLC</span>
                </span>
              </Link>
            </Title>
            <NavMenuButton
              onClick={() => { setExpanded((open) => !open); }}
              label="Menu"
              aria-expanded={expanded}
              aria-controls="primary-navigation"
            />
          </div>
          <FocusTrap
            active={expanded}
            focusTrapOptions={{
              initialFocus: '#primary-navigation .usa-nav__close',
              escapeDeactivates: false,
              allowOutsideClick: true,
              preventScroll: true,
              // Route navigation already focuses main; do not undo that with delayed restoration.
              setReturnFocus: () => {
                if (mainRef.current?.contains(document.activeElement)) return false;
                // The menu button is hidden after a resize into the desktop layout.
                const selector = window.matchMedia('(min-width: 64em)').matches
                  ? '#primary-navigation a'
                  : '[aria-controls="primary-navigation"]';
                return document.querySelector<HTMLElement>(selector) ?? false;
              },
            }}
          >
            <div
              className="site-navigation"
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.preventDefault();
                  setExpanded(false);
                }
              }}
            >
              <PrimaryNav
                id="primary-navigation"
                aria-label="Primary"
                items={navItems}
                mobileExpanded={expanded}
                onToggleMobileNav={() => { setExpanded(false); }}
              />
            </div>
          </FocusTrap>
        </div>
      </Header>

      <Breadcrumbs />

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <RouteErrorBoundary resetKey={location.pathname}>
          {/* Every page except Home loads on demand, so the tools' code is not in the main bundle. */}
          <Suspense fallback={<PageLoading />}>
            <Outlet />
          </Suspense>
        </RouteErrorBoundary>
      </main>

      <SiteFooter />
    </>
  );
}
