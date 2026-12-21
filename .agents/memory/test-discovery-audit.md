---
name: Test coverage audit boundary
description: How to extend the pre-test audit without executing package test selection.
---

Keep test coverage discovery limited to supported static rules. The current
workspace audit checks `node --test` patterns against checked-in test files; it
uses workspace package discovery but does not run each package's test command
or import executable test-runner configuration to decide coverage.

**Why:** The audit runs before test suites and should detect unsafe assumptions
without executing package test code before the gate passes.

**How to apply:** Model explicitly supported command patterns. If a script uses
an unsupported runner or selection rule, report that coverage cannot be proven
instead of assuming the runner's defaults.
