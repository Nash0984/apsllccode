import { useEffect, useState, type MouseEvent } from 'react';
import { Icon } from '@trussworks/react-uswds';

/**
 * A "Back to top" link that stays at the bottom of the screen once the reader has scrolled a full screen, as the
 * GOV.UK Design System's long pages do. It returns to the page heading, where the list of sections starts on a
 * phone. Put it last in the page's content, so a keyboard reaches it after the page and before the footer.
 * The same link as on grahamoneill.com, pointed at this site's main region.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const toTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  return (
    <div className="back-to-top" hidden={!shown}>
      <a href="#main-content" onClick={toTop} data-testid="link-back-to-top">
        <Icon.ArrowUpward aria-hidden={true} focusable={false} /> Back to top
      </a>
    </div>
  );
}
