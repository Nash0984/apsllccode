#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

# Replit's base module can lag the repository's supported Node major.
if [[ "$(node --version)" != v"$(cat .nvmrc)".* ]]; then
  exec bash scripts/with-node-runtime.sh bash scripts/post-merge.sh "$@"
fi

# Restore the frozen dependency graph. Typecheck, lint, tests, and production
# builds are already separate managed workflows; repeating all of them here
# made post-merge setup slow and resource-intensive. Workflow reconciliation
# runs after this script and restarts the services that need the new install.
pnpm install --frozen-lockfile
