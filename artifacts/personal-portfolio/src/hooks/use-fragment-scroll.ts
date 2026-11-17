import { useEffect } from 'react';

/** Keep fragment targets visible through font swaps without overriding user input. */
export function useFragmentScroll(location: string) {
  useEffect(() => {
    let cancelPending = () => {};

    const alignFragment = () => {
      cancelPending();
      const hash = window.location.hash;
      let id: string;
      try { id = decodeURIComponent(hash.slice(1)); }
      catch { return; }
      const target = document.getElementById(id);
      if (!target) return;

      let active = true;
      let frame = 0;
      const align = () => {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          if (active && window.location.hash === hash && target.isConnected) {
            // Initial fragment placement and post-font correction must not race
            // an in-progress native smooth scroll.
            target.scrollIntoView({ block: 'start', behavior: 'instant' });
          }
        });
      };
      const cancelAlignment = () => {
        active = false;
        window.cancelAnimationFrame(frame);
      };
      const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
      for (const event of events) {
        window.addEventListener(event, cancelAlignment, { passive: true });
      }
      cancelPending = () => {
        cancelAlignment();
        for (const event of events) window.removeEventListener(event, cancelAlignment);
      };

      align();
      // Native fragment scrolling can precede a font swap that changes wrapping
      // and section positions. Correct once fonts settle, unless the visitor has
      // interacted or navigation has moved elsewhere.
      void document.fonts.ready.then(() => {
        if (active) align();
      });
    };

    alignFragment();
    window.addEventListener('hashchange', alignFragment);
    return () => {
      cancelPending();
      window.removeEventListener('hashchange', alignFragment);
    };
  }, [location]);
}
