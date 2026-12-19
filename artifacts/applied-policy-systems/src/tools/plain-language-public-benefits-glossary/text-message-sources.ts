// The text message check's sources, for the check and for the glossary page's "How the results are worked out"
// notes. Kept apart from text-message-check.ts so the page can cite them without loading the check before its tab
// opens.
import DATA from './text-message-sources.json' with { type: 'json' };

type SourceKey = keyof typeof DATA.sources;
/** Each source with the day it was last checked (`checkedOn` in text-message-sources.json), as every tool shows it. */
export const TEXT_SOURCES = Object.fromEntries(
  Object.entries(DATA.sources).map(([key, source]) => [key, { ...source, checkedOn: DATA.checkedOn }]),
) as Record<SourceKey, { label: string; url: string; checkedOn: string }>;
export const TEXT_SOURCES_CHECKED_ON = DATA.checkedOn;
