---
name: Greenfield tooling scope
description: Owner-approved replacement scope when dependency chains create avoidable maintenance blockers.
---

The owner describes this project as greenfield and explicitly permits
replacing the affected build tooling rather than preserving a legacy stack.

**Why:** Retaining every existing tool prolonged an unresolved development-only
security blocker and encouraged an inappropriate matcher fork.

**How to apply:** Prefer maintained dependency replacements over unreviewed
security forks when tooling blocks safe progress. This does not authorize
redesigning the sites, changing business claims, removing product features or
altering Cloudflare integrations; verify those remain intact.
