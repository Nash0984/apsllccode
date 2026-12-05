# State access options guide: design

Status: draft for owner approval. Branch `claude/snap-bbce-states-1`. Nothing is built yet.

## Intent

Visitors and agency staff cannot see in one place which state choices raise or lower access to public benefits. SNAP broad-based categorical eligibility (BBCE) is the first example. Medicaid expansion, continuous eligibility, immigrant coverage options and TANF or WIC certification rules are others. The APS site gets a sourced, state-by-state reference that lists each choice, its value and the exact words of its source.

## Goals

- Cover 53 SNAP agencies (50 states, DC, Guam, US Virgin Islands) and, for non-SNAP programs, the same list with Puerto Rico added where its program exists.
- Cover about 8 to 10 options per agency across SNAP, Medicaid and CHIP, TANF and WIC.
- Cite every value with label, URL, exact quote and read date, in the shape used by `benefits-by-immigration-status/jurisdiction-rules.json`.
- Publish a guide page in company voice with a table, a filter by program and a source link per row.
- Fail the build when any value lacks a citation or read date.

## Non-goals

- No lookup tool, no rules-engine input and no change to `snap.json` in this change.
- No eligibility determination for a person. The page describes agency choices only.
- No values from memory. A value without a confirmed quote shows "not verified" and no number.

## Anti-goals

- A table that looks complete but carries unverified figures.
- A second copy of data the rules engine will later need.
- Plain-language glossary terms changing: the glossary rule "never say BBCE to residents" stays and applies to resident-facing tools only. This guide is for staff and policy readers and may use the term with its definition.

## Constraints

- Repository rules in `AGENTS.md`: no database, no Google Drive links, no Replit files, career facts untouched, no merge or publish without the owner.
- Sources are official: USDA FNS BBCE state table as the SNAP baseline, CMS and state Medicaid manuals, state agency policy pages. Each value is read on its page and dated.
- Puerto Rico runs the Nutrition Assistance Program, not SNAP, so it takes no SNAP rows.

## Approaches considered

1. Guide page plus sourced JSON data file (chosen by the owner as the scope, with option A: all listed program options).
2. Lookup tool first. It needs the same dataset and a new interface, so it comes second.
3. Extend `jurisdiction-rules.json`. It is scoped to immigration status answers, so mixing in access options would blur its purpose.

## Design

- Data file: `src/content/state-access-options.json`, one record per agency, each with a list of options: `program`, `option`, `value`, `status` (`verified` or `not_verified`), `sources[]` (label, url, quote, read).
- Loader and types: `src/content/state-access-options.ts`, validating the file at load.
- Guide: slug `state-access-options`, registered in `src/content/guides.ts`, page in `src/pages/guides/`, using the existing guide parts.
- Test: a script checks that each verified value has at least one source with a non-empty quote and a read date, and that each URL passes the existing citation link check.
- Research pass: fetch the sources per program, record quotes verbatim, mark every gap `not_verified`.

## Left to the builder

- Exact option list per program, chosen from what the official sources publish.
- Table layout, filter control and mobile behavior, following the frontend quality bar.
- Order of work: SNAP BBCE for all 53 agencies first, then the other programs.

## Process

`plan-change`, then `implement-change`, with `a11y-check` on the table, `verify-change`, `review-pr` and a draft pull request. The owner decides merge and publication.
