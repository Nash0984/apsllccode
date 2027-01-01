import { Link, useLocation } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import { getBreadcrumbs } from '../content/breadcrumbs';
import { prefetchRoute } from '../routes/loaders';

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const items = getBreadcrumbs(pathname);

  if (!items) return null;

  return (
    <div className="site-breadcrumbs" data-testid="site-breadcrumbs">
      <GridContainer>
        <nav className="site-breadcrumbs__nav" aria-label="Breadcrumbs">
          <ol className="site-breadcrumbs__list">
            {items.map((item, index) => {
              const isCurrent = index === items.length - 1;
              return (
                <li
                  key={item.to}
                  className={`site-breadcrumbs__item${isCurrent ? ' site-breadcrumbs__item--current' : ''}`}
                >
                  {index > 0 && (
                    <span className="site-breadcrumbs__sep" aria-hidden="true">
                      /
                    </span>
                  )}
                  {isCurrent ? (
                    <span className="site-breadcrumbs__current" aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      className="site-breadcrumbs__link"
                      to={item.to}
                      onMouseEnter={() => { prefetchRoute(item.to); }}
                      onFocus={() => { prefetchRoute(item.to); }}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </GridContainer>
    </div>
  );
}
