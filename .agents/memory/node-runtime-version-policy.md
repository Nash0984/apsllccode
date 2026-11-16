---
name: Node runtime version policy
description: The workspace's preference for using the current supported Node.js LTS across environments.
---

Prefer the current supported Node.js LTS major across local development, CI, and hosted builds. Do not retain an older major merely because the application code is identical between environments; update dependencies when compatibility requires it.

**Why:** The owner wants the whole application on the newest suitable LTS and explicitly permits dependency changes. Exact patch pins are also unnecessary when the platform only needs a major version.

**How to apply:** Target the current LTS major consistently. If Replit's supported runtime catalog cannot provide it, do not accept a local-versus-hosted runtime split without the owner's direction.

**Replit Nix note:** Replit documents Node 26 through `pkgs.nodejs-26_x` in `replit.nix` with `.replit` channel `stable-26_05`. Nix changes sync after shell reload; if they do not, restart compute. The managed package installer may not have newer packages in its rippkgs index, so a missing-index result does not mean the Nix package is invalid.

**Activation check:** Changing validated `.replit` Nix packages and restarting an artifact workflow did not change the active shell's Node 24.22.1; the package module remained visible in `.replit`. A shell/compute reload is required before treating Node 26 as active. Verify `node --version` and rerun the guarded checks after reload; do not count checks run under Node 24 as Node 26 verification.

**Deferred setup:** If Replit blocks the runtime package, revisit the Replit Nix change after migrating away from Replit, or have the owner's Gemini/Claude coding agent apply and validate it.