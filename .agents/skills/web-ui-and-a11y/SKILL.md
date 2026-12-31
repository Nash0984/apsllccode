---
name: web-ui-and-a11y
description: >-
  Use this skill when building, reviewing, or auditing frontend UI changes on
  appliedpolicysystems.com (USWDS, React 19, Vite, Tailwind 4, accessibility,
  Core Web Vitals, SPA metadata, company voice, or manual tool walkthrough
  videos).
---

# Web UI, Accessibility, Performance & Tool Videos

## Companion Plugin Skills

Load the matching plugin skill alongside this runbook:

- `modern-web-guidance` — mandatory first lookup for HTML, CSS, DOM, and browser API patterns.
- `a11y-debugging` and `chrome-devtools` — semantic HTML, ARIA, keyboard navigation, focus states, and contrast audits.
- `web-perf` and `debug-optimize-lcp` — Core Web Vitals, LCP, and font/asset loading.

## Repository Frontend Standards

- **Company voice**: Follow `docs/website-voice.md` (Applied Policy Systems LLC company voice, distinct from Graham's first-person portfolio and separate JAWN brand proposals). Verified by `artifacts/applied-policy-systems/tests/copy-voice.test.ts`.
- **USWDS & keyboard accessibility**: Preserve a single `<main>`, a single `<h1>`, skip links, and keyboard-accessible controls (including Turnstile retry on the contact page).
- **React Strict Mode modal focus**: Avoid closing a focus-trapped modal (`focus-trap-react`) from its deactivation callback; React Strict Mode cleanup triggers deactivation during development (`.agents/memory/react-strictmode-modal-focus.md`).
- **Assets under base paths**: Bundle fonts and icons through Vite rather than fragile root-relative paths.
- **SPA metadata**: Test static fallback metadata and rendered route metadata separately (`lib/website-metadata`, `artifacts/applied-policy-systems/tests/link-metadata.test.ts`).
- **Fragment navigation**: Test delayed font-swap layout shifts and never override subsequent visitor scrolling.

## Browser Verification

```bash
pnpm --filter @workspace/applied-policy-systems exec node --test --test-concurrency=1 --experimental-strip-types tests/browser-pages.test.mjs
```

Covers public routes at `390px`, `768px`, and `1280px` viewports, heading/main structure, runtime errors, and horizontal overflow. Always wait for page content (such as the heading) before scrolling or pressing keys.

## Tool Walkthrough Videos (Manual Only)

Record tool videos only on a branch cut from current `main`, after pull requests changing their source tools have merged (`.agents/memory/tool-video-recording.md`). Video checks never run in `pnpm test` or CI:

```bash
pnpm --dir artifacts/applied-policy-systems run videos:test
pnpm --dir artifacts/applied-policy-systems run videos:check-fresh
```
