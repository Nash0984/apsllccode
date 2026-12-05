# State Access Options Guide Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a guide that lists, per program and per jurisdiction, the choices that raise or lower access to SNAP, Medicaid and CHIP, TANF and WIC, each value cited with its exact source words.

**Architecture:** One JSON dataset grouped by program, each program with its own jurisdiction roster. A pure validator enforces citations and roster membership and runs in the test suite. A guide page renders one table per program from the dataset.

**Tech Stack:** TypeScript (run by `node --experimental-strip-types`), React 18 with USWDS classes, `node:test`, existing `GuidePage` and `GuideTable` in `src/pages/guides/guide-parts.tsx`.

**Spec:** `docs/superpowers/specs/2026-12-05-state-access-options-design.md`

## Global Constraints

All paths are relative to `artifacts/applied-policy-systems/` unless they start with `docs/` or `scripts/`.

- No database, no Google Drive links, no Replit files (`AGENTS.md`).
- Page copy says "jurisdiction", never "state" (`tests/copy-voice.test.ts:118`).
- Every value carries `label`, `url`, `quote`, `read` (YYYY-MM-DD) per source, the shape in `src/tools/benefits-by-immigration-status/jurisdiction-rules.json`.
- A value with no confirmed quote has `status: "not_verified"` and `value: null`. Never fill a value from memory.
- SNAP roster has 53 agencies (50 states, DC, Guam, US Virgin Islands) and excludes Puerto Rico, which runs the Nutrition Assistance Program.
- Do not merge, publish or change DNS. Open a draft pull request only.

## Review Focus

- Maryland appears in the data. The owner does not want Maryland used as an example or sample (`.agents/memory/aps-demo-fidelity.md:64`), so it appears only as an ordinary row in alphabetical order with no emphasis. Test: no copy outside the table cells names Maryland.
- A jurisdiction on one roster and not another renders "Does not run this program", never an empty cell. Test in Task 3.
- A value with a scope (county, population group, Medicaid versus CHIP, date range) renders the scope next to the value. Test in Task 3.
- A `not_verified` row renders "Not verified" and no number. Test in Task 3.
- Tribal agencies on WIC and TANF rosters use ids prefixed `tribal-` and never collide with a state id. Test in Task 1.

---

### Task 1: Types and validator

**Files:**
- Create: `src/content/state-access-options.ts`
- Test: `tests/state-access-options.test.ts`

**Interfaces:**
- Produces:
  - `type Status = 'verified' | 'not_verified'`
  - `interface Source { label: string; url: string; quote: string; read: string }`
  - `interface Exception { scope: string; value: string; sources: Source[] }`
  - `interface OptionValue { jurisdiction: string; value: string | null; status: Status; scope: string; exceptions: Exception[]; sources: Source[] }`
  - `interface Option { id: string; label: string; definition: string; values: OptionValue[] }`
  - `interface RosterEntry { id: string; name: string; kind: 'state' | 'district' | 'territory' | 'tribal' }`
  - `interface Program { id: 'snap' | 'mcd' | 'tanf' | 'wic'; label: string; roster: RosterEntry[]; rosterSource: Source; options: Option[] }`
  - `interface Dataset { asOf: string; programs: Program[] }`
  - `validateDataset(dataset: Dataset, isOfficialHost: (hostname: string) => boolean): string[]` returns error messages, empty when valid.
  - `isOfficialHost(hostname: string): boolean` returns true for hostnames ending `.gov` or `.us`, or `www.medicaid.gov`-style federal hosts already covered by `.gov`.
  - `STATE_ACCESS_OPTIONS: Dataset` imported from `./state-access-options.json`.

- [ ] **Step 1: Write the failing tests** in `tests/state-access-options.test.ts`, each building a minimal one-program dataset inline:
  - `accepts a fully cited verified value` expects `validateDataset(...)` to equal `[]`.
  - `rejects a verified value with no sources` expects one error containing `no source`.
  - `rejects a source with an empty quote` expects an error containing `quote`.
  - `rejects a source with a read date that is not YYYY-MM-DD` expects an error containing `read`.
  - `rejects a value for a jurisdiction not in the program roster` expects an error containing `roster`.
  - `rejects a not_verified value that carries a number` expects an error containing `not_verified`.
  - `rejects a source URL that is not https or not an official host` expects an error containing `official`.
  - `rejects duplicate roster ids and a tribal id that lacks the tribal- prefix` expects an error containing `roster id`.
  - `rejects two values for one jurisdiction and scope in the same option` expects an error containing `duplicate`.
  - `the committed dataset is valid` expects `validateDataset(STATE_ACCESS_OPTIONS, isOfficialHost)` to equal `[]`.

- [ ] **Step 2: Run to verify failure.**
  Run: `node --test --experimental-strip-types tests/state-access-options.test.ts`
  Expected: FAIL, module `../src/content/state-access-options.ts` not found.

- [ ] **Step 3: Implement the types, `isOfficialHost` and `validateDataset`** in `src/content/state-access-options.ts`. Create `src/content/state-access-options.json` as `{ "asOf": "2026-12-05", "programs": [] }` so the import resolves. Use `new URL(...)` for host checks and a `/^\d{4}-\d{2}-\d{2}$/` check for read dates.

- [ ] **Step 4: Run to verify pass.**
  Run: `node --test --experimental-strip-types tests/state-access-options.test.ts`
  Expected: PASS, all tests.

- [ ] **Step 5: Commit** `git add src/content tests/state-access-options.test.ts && git commit -m "Add the state access options types and validator"`.

### Task 2: SNAP rosters and BBCE data

**Files:**
- Modify: `src/content/state-access-options.json`
- Test: `tests/state-access-options.test.ts`

**Interfaces:**
- Consumes: `STATE_ACCESS_OPTIONS`, `validateDataset`, `isOfficialHost` from Task 1.
- Produces: program `snap` with roster of 53 ids (USPS lowercase: `al` … `wy`, `dc`, `gu`, `vi`) and options `bbce-status`, `bbce-gross-income-limit`, `bbce-asset-test`.

- [ ] **Step 1: Add failing tests:**
  - `the SNAP roster has 53 agencies, includes dc, gu and vi, and excludes pr`.
  - `every SNAP roster jurisdiction has a value in each BBCE option`.
  - `the SNAP roster source is an official page read on a real date`.
  - `no value text outside the table data names a sample jurisdiction` is covered in Task 3.

- [ ] **Step 2: Run to verify failure.** Same command as Task 1. Expected: FAIL, SNAP program missing.

- [ ] **Step 3: Research and fill the data.** Read the USDA FNS BBCE state table for the roster and baseline values, then confirm each jurisdiction on its own agency page. Record the quote verbatim and the read date. Any jurisdiction without a confirmed quote gets `status: "not_verified"`, `value: null`. Record county or population differences as `exceptions`. Dispatch one research subagent per 10 to 14 jurisdictions and have a fresh reviewer re-open a random 5 quotes per batch.

- [ ] **Step 4: Run to verify pass.** Expected: PASS, including `the committed dataset is valid`.

- [ ] **Step 5: Commit** `git commit -am "Add SNAP rosters and BBCE values for 53 agencies"`.

### Task 3: Guide page and registration

**Files:**
- Create: `src/pages/guides/state-access-options.tsx`
- Modify: `src/content/guides.ts` (add the guide to `GUIDES`), `src/App.tsx` (lazy import and route `'/guides/state-access-options'`), `src/content/page-metadata.ts`, `public/sitemap.xml`, `tests/browser-pages.test.mjs:57`, `tests/link-metadata.test.mjs:17`, `tests/guides.test.ts`
- Test: `tests/state-access-options.test.ts`, `tests/guides.test.ts`

**Interfaces:**
- Consumes: `STATE_ACCESS_OPTIONS`, `Program`, `OptionValue` from Task 1; `GuidePage`, `GuideTable`, `Cite` from `src/pages/guides/guide-parts.tsx`.
- Produces: `export default function StateAccessOptions()`; `valueCell(value: OptionValue | undefined): string` exported from `src/content/state-access-options.ts` returning `"Not verified"`, `"Does not run this program"` or the value followed by ` (scope)` when `scope` is not statewide.

- [ ] **Step 1: Write failing tests:**
  - `valueCell` returns `Not verified` for a not_verified value, `Does not run this program` for `undefined`, and `Yes (Medicaid only)` for a value `Yes` with scope `Medicaid only`.
  - `guides.test.ts`: the new slug has a route, metadata, sitemap entry and page; the guide's page text never names Maryland; table cell data is exempt from the Maryland ban and from the federal-host list, with state hosts checked by `isOfficialHost` instead.
  - `copy-voice` still passes: the page source contains no standalone word `state` or `states` outside data.

- [ ] **Step 2: Run to verify failure.**
  Run: `pnpm test` from this directory.
  Expected: FAIL on the new tests.

- [ ] **Step 3: Implement.** Add `valueCell`. The page uses one `GuideTable` per program with a row per roster jurisdiction and a column per option, an in-page list of anchor links to each program table (the program filter, a call made to stay accessible without script), and a Sources list from each roster source. Register the guide in `guides.ts` with `forWhom` set to policy staff and eligibility supervisors, then add route, metadata (description under the length the `meta-description-length` test allows), sitemap entry and both route lists. Narrow the Maryland and host rules in `tests/guides.test.ts` to the page's prose, not the dataset.

- [ ] **Step 4: Run to verify pass.**
  Run: `pnpm test && pnpm typecheck`
  Expected: PASS.

- [ ] **Step 5: Commit** `git commit -am "Add the state access options guide"`.

### Task 4: Medicaid and CHIP data

**Files:** Modify `src/content/state-access-options.json`; test `tests/state-access-options.test.ts`.

**Interfaces:** Consumes Task 1 types. Produces program `mcd` with its own roster (50 states, DC, Puerto Rico, Guam, US Virgin Islands, American Samoa, Northern Mariana Islands, each confirmed on the CMS page) and options chosen from official publications, at least: `expansion-adult-group`, `continuous-eligibility-children`, `continuous-eligibility-postpartum`, `immigrant-children-option`, `immigrant-pregnant-option`. Use `scope` for Medicaid versus CHIP and for effective-date ranges.

- [ ] **Step 1: Add failing tests:** `the Medicaid roster includes pr and as and the SNAP roster does not`; `every Medicaid option has a value for every Medicaid roster jurisdiction`.
- [ ] **Step 2: Run to verify failure.** Expected: FAIL.
- [ ] **Step 3: Research and fill the data** with the same batching and re-check rule as Task 2.
- [ ] **Step 4: Run to verify pass.** `pnpm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -am "Add Medicaid and CHIP options by jurisdiction"`.

### Task 5: TANF data

**Files:** Modify `src/content/state-access-options.json`; test `tests/state-access-options.test.ts`.

**Interfaces:** Produces program `tanf`. Roster from the ACF TANF grantee list, including tribal grantees with ids `tribal-<slug>`. Options chosen from official publications, at least `asset-limit`, `gross-income-limit-family-of-three`, `time-limit-months`, `immigrant-eligibility-option`.

- [ ] **Step 1: Add failing tests:** `the TANF roster contains at least one tribal- id and no tribal id appears in the SNAP roster`; `every TANF option has a value for every TANF roster jurisdiction`.
- [ ] **Step 2: Run to verify failure.** Expected: FAIL.
- [ ] **Step 3: Research and fill the data**, same rules.
- [ ] **Step 4: Run to verify pass.** `pnpm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -am "Add TANF options by jurisdiction"`.

### Task 6: WIC data

**Files:** Modify `src/content/state-access-options.json`; test `tests/state-access-options.test.ts`.

**Interfaces:** Produces program `wic`. Roster from the USDA FNS WIC state agency list, including Indian tribal organizations with `tribal-` ids. Options chosen from official publications, at least `adjunctive-eligibility-medicaid`, `adjunctive-eligibility-snap`, `adjunctive-eligibility-tanf`, `certification-period-infants`, `remote-certification-option`.

- [ ] **Step 1: Add failing tests:** `every WIC option has a value for every WIC roster jurisdiction`; `the four program rosters differ`.
- [ ] **Step 2: Run to verify failure.** Expected: FAIL.
- [ ] **Step 3: Research and fill the data**, same rules.
- [ ] **Step 4: Run to verify pass.** `pnpm test`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -am "Add WIC options by jurisdiction"`.

### Task 7: Verification and draft pull request

**Files:** none new.

- [ ] **Step 1: Run the full checks.** `pnpm test && pnpm typecheck && pnpm build`. Expected: all pass.
- [ ] **Step 2: Run the accessibility check** with the `a11y-enforcer:a11y-check` skill on the guide's tables at 320 px and 1280 px. Expected: no failures.
- [ ] **Step 3: Check citation links.** Run `node ../../scripts/check-citation-links.mjs`. Expected: no `unreachable` result for the new URLs; an `inconclusive` result is retried once.
- [ ] **Step 4: Review.** Run the `agent-engineering:verify-change` and `pr-review-toolkit:review-pr` skills. Fix findings.
- [ ] **Step 5: Push and open a draft pull request** from `claude/snap-bbce-states-1`. State in the body how many values are `not_verified`. Do not merge.
