---
name: Engineering review lessons
description: Non-obvious security, tool compatibility and browser-output evidence limits.
---

Do not infer that security lint works from accepted peer dependencies or a
successful tool installation. Exercise an intentionally unsafe TypeScript
fixture and require the expected rules to reject it.

**Why:** A supported ESLint engine and accepted parser peers still encountered
a security plugin using removed rule-context methods. The official compatibility
layer worked, but only an executing rule regression established that the checks
were actually functioning.

**How to apply:** When upgrading the engine/parser/security-plugin combination,
retain the deliberately unsafe fixture check alongside linting the real code.
Prefer supported tooling plus its official adapter to silently downgrading to
an unsupported engine or disabling failing security rules.

Verify browser exports by observing a real download and inspecting its payload,
not by asserting that the interface displayed a success message.

**Why:** A dialog could display success while its focus protection suppressed
the programmatic download. Rendering, state and even Blob creation all worked;
only the missing browser download exposed the user-visible failure.

**How to apply:** For changed export flows, assert the browser download event,
filename and meaningful file contents in the actual surrounding UI. Preserve
modal keyboard/focus protections rather than disabling them to make an export
test pass.

Treat audit paths as representative rather than exhaustive, and do not interpret
a clean registry scan as proof that local workspace source is safe.

**Why:** A local package override made the registry audit report no findings,
but that scanner result did not independently review the fork's security or
glob-compatibility behavior.

**How to apply:** Compare `pnpm audit` with `pnpm why -r <package>`, inspect the
lockfile, and treat any unreviewed local patch as unresolved until its source
and consumer compatibility receive independent review.

Validate AI safety and assurance language in the final assembled provider
request, not only in a base instruction or the public disclaimer.

**Why:** Appended persona and topic instructions can contradict a corrected
base instruction, leaving the behavior the visitor exercises unchanged.

**How to apply:** Exercise every relevant persona/topic combination at the
provider boundary. Include response labels in the same review; a caution in
one paragraph does not neutralize a definitive label elsewhere.
