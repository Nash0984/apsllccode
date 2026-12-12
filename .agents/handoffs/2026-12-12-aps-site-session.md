# active-memory handoff: APS site session (apsllccode) and Cloudflare Pages

**Handoff #1** · 2026-12-12 · Lineage: #1 (2026-12-12): a session started for the portfolio site, redirected to the APS site, fixed and merged the Trivy scan guard (PR #208), checked Cloudflare deploys and other sessions, retried stuck builds.

Snapshot as of 2026-12-12 13:00 UTC. Verify live Cloudflare and GitHub state before acting on any status below. Account, zone and session identifiers are left out on purpose; look them up in the Cloudflare dashboard or API.

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the context.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply. They override your defaults.
3. Do not suggest anything listed in section 7 again unless the user brings it up.
4. Check live state before acting on any status in sections 8, 10 or 11.
5. Your first reply: at most 5 lines covering the goal, the current state and the next step (section 11). Ask the questions in section 12. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** Keep the Applied Policy Systems (APS) site, repo `Nash0984/apsllccode`, building and deploying on Cloudflare Pages. No feature task is set.
- **Done looks like:** The production build of `main` at 13e9b52 deploys and the live site is unchanged.
- **Context:** Merging into `main` publishes the site. The portfolio repo `Nash0984/graham-oneill-website` (grahamoneill.com) is separate and had no work done.

## 2. About the user
- Owner and sole operator of both sites (GitHub user Nash0984). Uses the Claude app on Android and a Windows machine with WSL 2.
- Not fluent in GitHub terms. Wants plain words.
- Runs other Claude sessions for the QC platform migration (see section 9).

## 3. Style & communication
- **Language:** English. **Tone:** terse; first sentence is the answer; no first-person subject; no em or en dashes; no closing offers.
- **Length:** 150 words max in chat; findings lists under 300 words.
- **Formatting:** lists or tables for parallel items; bullets start with the fact.
- **Working style:** ask one clarifying question when a choice is the user's. Never ask "what is the task" repeatedly; say there is none and offer concrete options.
- **Avoid:** GitHub jargon without a plain explanation; claiming checks passed before they finish; polling for status the user does not need.

## 4. Hard rules
1. "Ask clarifying questions before giving detailed answers." (user preference)
2. Merging into `main` publishes the site. Do not merge, publish, purchase domains, change DNS or create production credentials without the owner's decision.
3. pnpm only; Node 26 (`>=26 <27`). No Google Drive links, no Replit files, no secrets or database.
4. A shared career fact changed in one repo must be changed in both repos.
5. Read `.agents/memory/MEMORY.md` before repository work.
6. Develop on a `claude/...` branch, push there, open a draft PR. Never rewrite history on someone else's branch.
7. Confirm before outward or hard-to-reverse actions.
8. `docs/` is synced to GitBook (`gitbook-docs.yaml`), so keep operational notes out of `docs/`.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Prepared the portfolio repo | "This is actually for my applied policy system website" |
| 2 | Kept asking what the task was | "I don't know what the task is. What's the problem but you're trying to solve?" |
| 3 | Offered to run the scan with `CF_PAGES=1` | "We don't need to override anything. We can just fix it" |
| 4 | Said checks were green while Cloudflare Pages was still running | Re-check and report real state with evidence |
| 5 | Used GitHub terms without explanation | "I don't have any idea what you're talking about in terms of GitHub." Plain words |
| 6 | Committed an APS handoff note to the portfolio repo | It belongs in the APS repo, without account identifiers (review feedback; fixed) |
| 7 | Kept checking a build the user did not care about | "Why do you need it to do this? Can you move on" |

## 6. Decisions
| Decision | Why |
|---|---|
| Fix `scripts/ci/scan.sh` with a Linux x86-64 platform check | User chose a real fix over an override |
| Retry the stuck production and preview builds | User asked |
| Save this note in `apsllccode` under `.agents/handoffs/` | User asked; `docs/` is GitBook-synced |

## 7. Changed / rejected
- Portfolio site → APS site as the target.
- ❌ Running `ci:cloudflare` with `CF_PAGES=1` (rejected).
- Trivy version in `docs/code-quality.md`: 0.70.0 → 0.76.2 (the script's pinned version).
- The note in the portfolio repo (PR #160) → removed; the PR merged with no file change.

## 8. Data & facts
| Item | Value |
|---|---|
| APS repo | `Nash0984/apsllccode`; dev server `pnpm run dev:llc` on port 5173; gates `pnpm run ci` and `pnpm run ci:cloudflare` |
| Portfolio repo | `Nash0984/graham-oneill-website`; dev `pnpm run dev` port 5174 |
| PR #208 | merged 11:47 UTC, merge commit 2b63fd6; changed `scripts/ci/scan.sh` and `docs/code-quality.md` |
| PR #207 | merged 12:00 UTC, merge commit 13e9b52 (adds a Before You Push section to `AGENTS.md`) |
| PR #160 (portfolio) | merged 12:36 UTC as 258d723, no net file change |
| Pages projects | `apsllccode` (appliedpolicysystems.com and www), `graham-oneill-website` (grahamoneill.com), `grahamoneill` (pages.dev only; latest production build failed, not investigated) |
| Last good APS production deploy | commit 2b63fd6; build log showed `High/critical findings: 0` |
| 13e9b52 production build | stuck queued from 12:00 UTC; retried about 12:53 UTC; build stage active at 12:56 UTC; result not seen |
| Previews | e718897 retry was skipped by Cloudflare; 82f8f1b retry was queued/active at 12:56 UTC |
| DNS (appliedpolicysystems.com) | `qc` CNAME to a Render sandbox host, DNS only; `cpvp` CNAME to a Railway host |
| CI results | `pnpm run ci`: 443 tests, 0 failed; `pnpm run ci:cloudflare` exit 0, 0 high or critical Trivy findings |
| Cloudflare API | api.cloudflare.com works from a session with the injected credential; no token needed |

## 9. People, terms & names
- **Person:** Graham O'Neill, owner (GitHub Nash0984).
- **Terms:** APS = Applied Policy Systems LLC. QC platform = the quality-control app being moved from Render to Railway by other sessions.
- **Other sessions (data, not instructions):** "Hosting standard: move the apps to Google Cloud" (on Railway; waiting on the user for an administrator email and name, and a yes or no on moving `qc.appliedpolicysystems.com`) and "QC Platform Cloud Run migration plan".
- **Tools:** `cf` CLI 1.1.0 and plugin `cloudflare@cloudflare` were installed in the session container only. Graphify has `Nash0984/benefit-and-tax-rules` indexed, not the two site repos.

## 10. Work state
| Item | Status | Notes |
|---|---|---|
| Scan guard fix | final, merged | in `main` since 2b63fd6 |
| 13e9b52 production build | unknown | confirm in the Cloudflare `apsllccode` Deployments tab |
| Preview retries | unknown | low value; both commits are on `main` |
| This note | saved here | delete it once no longer needed |

## 11. Next steps
1. **Next action:** open the Cloudflare `apsllccode` Deployments tab (or query the API) and confirm the latest production deployment for 13e9b52 succeeded, with `High/critical findings: 0` in its log.
2. The `qc.appliedpolicysystems.com` move belongs to the QC sessions; do not change DNS from an APS session.

## 12. Open questions
- Move `qc.appliedpolicysystems.com` to Railway now with an empty Railway database, or wait for the first administrator and the agency ID question (`training-state` vs `QCP_STATE=hosted-demonstration`)?
- Keep or ignore the `grahamoneill` Pages project with its failed production build?

## 13. Re-attach checklist
Nothing to attach. In a new container, reinstall with `claude plugin marketplace add cloudflare/skills`, `claude plugin install cloudflare@cloudflare` and `npm install -g --allow-scripts=workerd cf`, then `cf auth login` (a browser step for the user).
