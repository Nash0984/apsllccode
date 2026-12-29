import { Component, type ReactNode } from 'react';
import { Link } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';

const FALLBACK_EMAIL = 'contact@appliedpolicysystems.com';

interface RouteErrorBoundaryProps {
  resetKey: string;
  children: ReactNode;
}

interface RouteErrorBoundaryState {
  hasError: boolean;
  lastResetKey: string;
}

/** Catches runtime and lazy-chunk failures inside the route outlet and shows a USWDS recovery view. */
export class RouteErrorBoundary extends Component<RouteErrorBoundaryProps, RouteErrorBoundaryState> {
  static getDerivedStateFromError(): Partial<RouteErrorBoundaryState> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: RouteErrorBoundaryProps,
    state: RouteErrorBoundaryState,
  ): Partial<RouteErrorBoundaryState> | null {
    if (props.resetKey !== state.lastResetKey) {
      return { hasError: false, lastResetKey: props.resetKey };
    }
    return null;
  }

  constructor(props: RouteErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, lastResetKey: props.resetKey };
  }

  render() {
    if (this.state.hasError) {
      return (
        <GridContainer className="padding-y-6">
          <h1 className="font-heading-2xl margin-top-0">This page could not load</h1>
          <div className="usa-alert usa-alert--error margin-y-3" role="alert">
            <div className="usa-alert__body">
              <p className="usa-alert__text">
                A browser error or updated site file kept this view from opening. Reload the page to try again, return
                home, or email <a className="usa-link" href={`mailto:${FALLBACK_EMAIL}`}>{FALLBACK_EMAIL}</a>.
              </p>
            </div>
          </div>
          <div className="site-actions">
            <button
              className="usa-button"
              type="button"
              onClick={() => { window.location.reload(); }}
            >
              Reload page
            </button>
            <Link className="usa-button usa-button--outline" to="/">
              Go to the home page
            </Link>
          </div>
        </GridContainer>
      );
    }
    return this.props.children;
  }
}
