import { Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { GridContainer, Header, NavMenuButton, PrimaryNav, Title } from '@trussworks/react-uswds';
import { BrandMark } from './BrandMark';

export const NAV_ITEMS = [
  { to: '/services', label: 'Services' },
  { to: '/demos', label: 'Demos' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const CONTACT_EMAIL = 'graham@appliedpolicysystems.com';

const FOOTER_ITEMS = [...NAV_ITEMS, { to: '/privacy', label: 'Privacy' }, { to: '/terms', label: 'Terms' }];

function SiteFooter() {
  return (
  <footer className="usa-footer usa-footer--slim">
    <div className="usa-footer__primary-section">
      <GridContainer>
        <div className="grid-row grid-gap">
          <div className="mobile-lg:grid-col-8">
            <nav className="usa-footer__nav" aria-label="Footer navigation">
              <ul className="grid-row grid-gap">
                {FOOTER_ITEMS.map((item) => (
                  <li key={item.to} className="mobile-lg:grid-col-auto usa-footer__primary-content">
                    <Link className="usa-footer__primary-link" to={item.to}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mobile-lg:grid-col-4">
            <address className="usa-footer__address">
              <div className="usa-footer__contact-info">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </address>
          </div>
        </div>
      </GridContainer>
    </div>
    <div className="usa-footer__secondary-section">
      <GridContainer>
        <p className="margin-0">
          © {new Date().getFullYear()} Applied Policy Systems LLC · Philadelphia, Pennsylvania
        </p>
      </GridContainer>
    </div>
  </footer>
  );
}

/** Shown while a page's code downloads. */
function PageLoading() {
  return (
    <GridContainer className="padding-y-6">
      <p className="font-body-md" role="status">
        Loading the page…
      </p>
    </GridContainer>
  );
}

export function Layout() {
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // After each page change (not the first load): close the mobile menu, scroll to top, and move
  // focus to the main content so screen reader users hear the new page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setExpanded(false);
    window.scrollTo(0, 0);
    mainRef.current?.focus();
  }, [location.pathname]);

  const navItems = NAV_ITEMS.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      className={({ isActive }) => `usa-nav__link${isActive ? ' usa-current' : ''}`}
    >
      <span>{item.label}</span>
    </NavLink>
  ));

  return (
    <>
      <a className="usa-skipnav" href="#main-content">
        Skip to main content
      </a>
      <div className={`usa-overlay${expanded ? ' is-visible' : ''}`} />
      <Header basic>
        <div className="usa-nav-container">
          <div className="usa-navbar">
            <Title>
              <Link to="/" title="Applied Policy Systems home" className="site-brand">
                <BrandMark />
                <span className="site-brand__wordmark">
                  <span>Applied Policy</span>
                  <span>Systems LLC</span>
                </span>
              </Link>
            </Title>
            <NavMenuButton onClick={() => { setExpanded((open) => !open); }} label="Menu" />
          </div>
          <PrimaryNav items={navItems} mobileExpanded={expanded} onToggleMobileNav={() => { setExpanded(false); }} />
        </div>
      </Header>

      <main id="main-content" ref={mainRef} tabIndex={-1} style={{ outline: 'none' }}>
        {/* Every page except Home loads on demand, so the demos' code is not in the main bundle. */}
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>

      <SiteFooter />
    </>
  );
}
