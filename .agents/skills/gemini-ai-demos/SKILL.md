---
name: gemini-ai-demos
description: >-
  Use this skill when modifying or testing Gemini-powered Pages Functions
  (artifacts/applied-policy-systems/functions/api/ai/* and server/gemini.ts),
  choosing Google skills or SDK guidance (gemini-api-dev and
  finding-google-skills), or reviewing AI security and rate-limit boundaries.
---

# Gemini AI Demos & Google Skill Discovery

## Companion Google Skills & Stack Boundary

- Load `gemini-api-dev` when changing `@google/genai` SDK calls, model IDs, structured JSON output, or error handling against the **Gemini Developer API** (`GEMINI_API_KEY`).
- Load `finding-google-skills` when evaluating another Google product/API or fetching guidance from Google's online catalog (`github.com/google/skills/main/index.json`), such as `retrieving-developer-knowledge` for official Google developer docs across Gemini, Chrome, and Web.
- **Stay on the settled architecture**: `apsllccode` runs on Cloudflare Pages with **no database** and calls the Gemini Developer API via `GEMINI_API_KEY`. Do not migrate endpoints to Vertex AI / Gemini platform (`aiplatform.googleapis.com` or the cloud `gemini-api` skill), Firebase, Cloud Run, or a GCP database unless the owner explicitly directs it.

## Codebase Map

- Client, model default, schema parser, and safety boundary: `artifacts/applied-policy-systems/server/gemini.ts` (`GoogleGenAI`, `DEFAULT_MODEL`, `getGemini`, `getModel`, `parseGeminiJson`, `BASE_SYSTEM_INSTRUCTION`).
- Rate-limit middleware: `artifacts/applied-policy-systems/functions/api/ai/_middleware.ts` (`AI_RATE_LIMITER`, `AI_LIGHTWEIGHT_RATE_LIMITER`, `AI_EXPENSIVE_RATE_LIMITER` backed by `aps-ai-rate-limits`).
- Endpoints under `artifacts/applied-policy-systems/functions/api/ai/`:
  - `route.ts`
  - `evaluate.ts`
  - `extract-logic.ts`
  - `analyze-audit.ts`
  - `chat-detailed.ts`

## Non-Negotiable Invariants

1. Missing `GEMINI_API_KEY` or missing rate-limiter bindings must return explicit HTTP `503`.
2. Forward only `GEMINI_API_KEY` through the Pages binding allow-list. Never log secrets, write them to files, or commit `.dev.vars` (keep only `.dev.vars.example` with variable names).
3. Keep `BASE_SYSTEM_INSTRUCTION` untrusted-input boundaries and Zod validation via `parseGeminiJson` intact on every endpoint.
4. Keep `Retry-After` in `_middleware.ts` aligned with the 60-second periods in `apps/ai-rate-limits/wrangler.toml`.
5. Use strictly synthetic inputs in demos and tests; never make live paid Gemini API calls in automated tests or CI.

## Targeted Verification

```bash
pnpm --filter @workspace/applied-policy-systems exec node --test --experimental-strip-types \
  tests/functions/ai.test.ts \
  tests/functions/ai-gemini.test.ts \
  tests/functions/ai-rate-limit.test.ts
```

Run `pnpm run lint` and `pnpm test` before pushing so `lint:security`, typechecks, and boundary tests all pass.
