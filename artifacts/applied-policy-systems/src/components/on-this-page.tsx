import { useEffect, useState, type ReactNode } from 'react';

/** How close to the foot of the page, in pixels, counts as having reached it. */
const FOOT_SLACK_PX = 4;

export type PageIndexItem = {
  /** The id of the heading the link jumps to. */
  id: string;
  label: ReactNode;
  /** A short mark before the label, such as the case number on Work. */
  mark?: string;
  /** A small count after the label, such as how many entries a Publications section holds. */
  count?: number;
  testId?: string;
};

/** The id in the address's fragment, or nothing when the fragment can't be read. */
function hashTarget() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return '';
  }
}

/**
 * Which section the reader is on: the first one that crosses a band one third down the screen, as the USWDS
 * in-page navigation marks it. A section is the nearest element marked data-page-section around the heading,
 * or the heading itself. At the foot of the page the last section counts, because it may never reach the band.
 */
function useCurrentSection(ids: readonly string[]) {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join(' ');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sections = key.split(' ').filter(Boolean)
      .map((id) => {
        const heading = document.getElementById(id);
        return heading ? { id, element: heading.closest<HTMLElement>('[data-page-section]') ?? heading } : null;
      })
      .filter((entry): entry is { id: string; element: HTMLElement } => entry !== null);
    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = sections.find((section) => section.element === entry.target)?.id;
          if (!id) return;
          if (entry.isIntersecting) inBand.add(id);
          else inBand.delete(id);
        });
        // Two sections side by side (Resume's focus and education) enter the band together; the one the reader
        // jumped to wins, and otherwise the first in page order.
        const inView = sections.filter((section) => inBand.has(section.id));
        const jumpedTo = hashTarget();
        const first = inView.find((section) => section.id === jumpedTo) ?? inView[0];
        if (first) setCurrent(first.id);
      },
      { rootMargin: '-30% 0px -60% 0px' },
    );
    sections.forEach((section) => observer.observe(section.element));
    const atFoot = () => {
      const scroller = document.documentElement;
      if (sections.length > 0 && scroller.scrollHeight - (window.scrollY + window.innerHeight) < FOOT_SLACK_PX) {
        setCurrent(sections[sections.length - 1].id);
      }
    };
    window.addEventListener('scroll', atFoot, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', atFoot);
    };
  }, [key]); // The ids arrive as a new array on every render; their joined text says when they really change.
  return current;
}

/** How long, in milliseconds, a link to a section waits for a lazily loaded page to draw that section. */
const SECTION_WAIT_MS = 5000;

/**
 * Opens a shared link to a section, such as /guides/guardrails-that-protect-access#seven-guardrails, at that section.
 * The browser looks for the section once, before a lazily loaded page has drawn it, so the reader lands at
 * the top instead. This waits for the section to appear and scrolls to it. While the rest of the page is
 * still loading, such as a guide's table above the section or its web fonts, it keeps the section in place. The reader
 * scrolling, swiping, pressing a key, clicking or following another link ends the wait at once.
 */
function useScrollToLinkedSection() {
  useEffect(() => {
    const id = hashTarget();
    if (!id || !('MutationObserver' in window)) return undefined;
    let observer: MutationObserver | undefined;
    let resizes: ResizeObserver | undefined;
    let timer: number | undefined;
    const readerEvents = ['wheel', 'touchmove', 'keydown', 'pointerdown', 'hashchange'] as const;
    const stop = () => {
      observer?.disconnect();
      resizes?.disconnect();
      window.clearTimeout(timer);
      readerEvents.forEach((name) => window.removeEventListener(name, stop));
    };
    const align = () => {
      const target = document.getElementById(id);
      if (target && Math.abs(target.getBoundingClientRect().top) > 1) target.scrollIntoView();
    };
    align();
    observer = new MutationObserver(align);
    observer.observe(document.body, { childList: true, subtree: true });
    // Web fonts and images move the section without changing the page's elements, so a change in the page's
    // size re-aligns it too.
    if ('ResizeObserver' in window) {
      resizes = new ResizeObserver(align);
      resizes.observe(document.body);
    }
    timer = window.setTimeout(stop, SECTION_WAIT_MS);
    // The reader moving the page or choosing another section themselves wins over the wait.
    readerEvents.forEach((name) => window.addEventListener(name, stop, { passive: true }));
    return stop;
  }, []);
}

/**
 * A long page's section list, after the USWDS in-page navigation and the GOV.UK contents list. On a phone it
 * opens from a compact button; on a wide screen it stays beside the content and marks the section in view.
 */
export function OnThisPage({ items, testId, title = 'On this page' }: { items: readonly PageIndexItem[]; testId?: string; title?: string }) {
  const current = useCurrentSection(items.map((item) => item.id));
  const [expanded, setExpanded] = useState(false);
  useScrollToLinkedSection();
  const titleId = `${testId ?? 'page-index'}-title`;
  return (
    <>
      <button
        type="button"
        className="page-index-toggle"
        aria-controls="on-this-page"
        aria-expanded={expanded}
        data-testid={testId ? `${testId}-toggle` : undefined}
        onClick={() => setExpanded((open) => !open)}
      >
        <span>{title}</span>
        <span className="page-index-toggle-icon" aria-hidden="true" />
      </button>
      <nav
        className={`page-index${expanded ? ' page-index--open' : ''}`}
        id="on-this-page"
        aria-labelledby={titleId}
        data-testid={testId}
      >
      <h2 id={titleId} className="page-index-title">{title}</h2>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={current === item.id ? 'location' : undefined} data-testid={item.testId}>
              {item.mark && <span className="page-index-mark" aria-hidden="true">{item.mark}</span>}
              <span>{item.label}</span>
              {item.count !== undefined && <span className="page-index-count">{item.count}</span>}
            </a>
          </li>
        ))}
      </ol>
      </nav>
    </>
  );
}

/** A long page's content with its list of sections: beside it on a wide screen, above it on a phone. */
export function PageWithIndex({ items, testId, title, children }: {
  items: readonly PageIndexItem[];
  testId?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="page-index-layout">
      <OnThisPage items={items} testId={testId} title={title} />
      <div className="page-index-main">{children}</div>
    </div>
  );
}
