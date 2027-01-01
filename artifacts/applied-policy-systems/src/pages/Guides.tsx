import './guides/guides.css';
import { useId, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { GridContainer } from '@trussworks/react-uswds';
import {
  GUIDES,
  GUIDE_TOPICS,
  guidePath,
  guideTopicCount,
  guideTopicLabel,
  type GuideTopicId,
} from '../content/guides';
import { BackToTop } from '../components/back-to-top';

function parseTopic(value: string | null): 'all' | GuideTopicId {
  return value === 'readiness' || value === 'contracts-ai' || value === 'verification-rules' ? value : 'all';
}

export default function Guides() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const topicLabelId = useId();
  const searchId = useId();
  const filtersPanelId = useId();

  const activeTopic = parseTopic(searchParams.get('topic'));
  const searchQuery = searchParams.get('q') ?? '';
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilter = activeTopic !== 'all' || trimmedQuery !== '';

  function updateFilters(nextTopic: 'all' | GuideTopicId, nextQuery: string) {
    const nextParams = new URLSearchParams();
    if (nextTopic !== 'all') nextParams.set('topic', nextTopic);
    if (nextQuery.trim() !== '') nextParams.set('q', nextQuery);
    setSearchParams(nextParams, { replace: true });
  }

  const visibleGuides = useMemo(() => GUIDES.filter((item) => {
    if (activeTopic !== 'all' && item.topic !== activeTopic) return false;
    if (trimmedQuery !== '') {
      const haystack = `${item.title} ${item.summary} ${item.forWhom} ${guideTopicLabel(item.topic)}`.toLowerCase();
      if (!haystack.includes(trimmedQuery)) return false;
    }
    return true;
  }), [activeTopic, trimmedQuery]);

  return (
    <>
      <section className="site-page-head" aria-labelledby="guides-title">
        <GridContainer>
          <p className="site-eyebrow site-eyebrow--dark">Guides</p>
          <h1 id="guides-title" className="font-heading-2xl margin-top-1">
            Guides for benefits and tax agencies
          </h1>
          <p className="usa-intro measure-5">
            Short guides for agencies deciding where AI fits in eligibility work, how to buy it and how to tell whether
            it keeps eligible people enrolled. Others cover what to put in a vendor contract, how to protect people's
            accounts and keep claims moving in an outage, verification order, test cases for missing wages, the choices
            each jurisdiction makes across benefit programs, PRWORA refundable tax credit readiness, Medicaid
            community engagement operational readiness, and SNAP fiscal year 2027 admin cost share and payment error
            rate triage.
          </p>
          <p className="measure-5 margin-bottom-0">
            Each point links to the rule or source behind it, and each guide gives the day we checked them.
          </p>
        </GridContainer>
      </section>
      <GridContainer className="padding-y-6">
        <search aria-label="Filter guides" className="guides-filter-bar" data-testid="guides-filter-bar">
          <button
            type="button"
            className="guides-filter-toggle"
            aria-expanded={mobileFiltersOpen}
            aria-controls={filtersPanelId}
            onClick={() => { setMobileFiltersOpen((open) => !open); }}
            data-testid="button-toggle-guide-filters"
          >
            <span>Filter and search guides</span>
            <span className="guides-filter-toggle-hint" aria-hidden="true">
              {hasActiveFilter ? 'Filters active' : 'Choose filters'}
            </span>
          </button>
          <div
            id={filtersPanelId}
            className={`guides-filter-controls${mobileFiltersOpen ? ' guides-filter-controls--open' : ''}`}
            data-testid="guides-filter-controls"
          >
            <div className="guides-filter-row" role="group" aria-labelledby={topicLabelId}>
              <p id={topicLabelId} className="guides-filter-label">Topic</p>
              {GUIDE_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className="guides-filter-chip"
                  aria-pressed={activeTopic === topic.id}
                  onClick={() => { updateFilters(topic.id, searchQuery); }}
                  data-testid={`button-guide-topic-${topic.id}`}
                >
                  {topic.label} ({guideTopicCount(topic.id)})
                </button>
              ))}
            </div>
            <div className="guides-filter-search">
              <label className="usa-label" htmlFor={searchId}>Search guides</label>
              <input
                id={searchId}
                type="search"
                className="usa-input"
                value={searchQuery}
                onChange={(event) => { updateFilters(activeTopic, event.target.value); }}
                data-testid="input-guides-search"
              />
            </div>
          </div>
          <div className="guides-filter-meta">
            <p role="status" aria-live="polite" data-testid="text-guides-count">
              Showing {visibleGuides.length} of {GUIDES.length} guides
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                className="usa-button usa-button--outline"
                onClick={() => { updateFilters('all', ''); }}
                data-testid="button-guides-reset-filters"
              >
                Show all guides
              </button>
            )}
          </div>
        </search>

        {visibleGuides.length === 0 ? (
          <div className="guides-empty" data-testid="guides-empty">
            <p>No guides match those filters.</p>
            <button
              type="button"
              className="usa-button usa-button--outline"
              onClick={() => { updateFilters('all', ''); }}
            >
              Show all guides
            </button>
          </div>
        ) : (
          <ul className="guides-card-grid" aria-label="Guides">
            {visibleGuides.map((item) => (
              <li key={item.slug} className="guides-card-item">
                <article className="guide-card">
                  <p className="guides-topic-tag">{guideTopicLabel(item.topic)}</p>
                  <h2 className="guide-card__title">
                    <Link className="usa-link card-link" to={guidePath(item.slug)}>{item.title}</Link>
                  </h2>
                  <p className="guide-card__summary">{item.summary}</p>
                  <p className="guide-card__for">
                    <strong>For:</strong> {item.forWhom}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
        <section className="guides-cta" aria-labelledby="guides-cta-title">
          <h2 id="guides-cta-title" className="font-heading-lg margin-top-0 margin-bottom-1">
            Need help applying a guide?
          </h2>
          <p className="measure-5 margin-top-0 text-base-dark">
            Tell us which program or deadline you are working on, or see how we start small projects with agencies.
          </p>
          <div className="guides-cta__actions">
            <Link className="usa-button" to="/contact">
              Talk about your project
            </Link>
            <Link className="usa-button usa-button--outline" to="/services#starting-options">
              See starting options
            </Link>
          </div>
        </section>
      </GridContainer>
      <GridContainer>
        <BackToTop />
      </GridContainer>
    </>
  );
}
