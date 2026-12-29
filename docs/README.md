# Applied Policy Systems sites

This workspace holds the LLC site and its contact mail Worker. The personal
portfolio moved to [its own repository](https://github.com/Nash0984/graham-oneill-website) on November 23, 2026.

| Location | Responsibility |
| --- | --- |
| `artifacts/applied-policy-systems` | **Applied Policy Systems LLC — Business Website**; USWDS interface and Cloudflare Pages Functions |
| `artifacts/api-server` | LLC Pages development gateway; separate Express service currently exposing only `/api/healthz` |
| `apps/mailer` | Contact email Worker |
| `apps/ai-rate-limits` | AI endpoint rate-limiter Cloudflare Worker |
| `packages/shared`, `lib` | Reusable code and shared factual claims |

## Pages in this guide

- [Getting started](getting-started.md): Node/pnpm requirements and managed previews.
- [Deployment](deployment.md): verified configuration, desired runtime and release precautions.
- [API reference](api.md): `/api` inputs and responses.
- [Demo tools](demos.md): current `/tools` overview and retired `/demos` archive.
- [Code quality](code-quality.md): repeatable checks and their limits.
- [Engineering quality review](engineering-quality-review.md): current release status, data flows, control applicability and unresolved gates.

The repository also retains detailed engineering, design and research records.
The current local/external reconciliation is in
`docs/repository-verification.md` in the repository; it is not automatically
included in the public documentation sync.
