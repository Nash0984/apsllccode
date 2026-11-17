---
name: Node worker launch context
description: Expanded Node startup flags can break original-app solver workers during isolated verification.
---

A local Node 26 process can expose expanded startup defaults in
`process.execArgv` that Node rejects when explicitly passed to a Worker.
An original application that forwards those flags may return a generic solver
unavailable response even though the solver and its dependency are functional.

**Why:** An isolated original-source journey failed at evaluation; a direct
solver test exposed `ERR_WORKER_INVALID_EXEC_ARGV`. The same unchanged source
and installed solver passed after a test-process preload cleared inherited
startup flags.

**How to apply:** Diagnose worker startup separately from domain calculations.
A bounded clean-launch harness can establish behavior without editing the
original software, but disclose it with the result and preserve the initial
failure. Do not claim ordinary startup passed, infer the live instance has the
same issue, or silently alter application worker options under a website task.
