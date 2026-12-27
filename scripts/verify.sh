#!/usr/bin/env bash
set -euo pipefail

# Unified local and CI verification script for Nash0984/apsllccode.
# Usage: ./scripts/verify.sh [--full]

FULL=0
for arg in "$@"; do
  case "$arg" in
    --full) FULL=1 ;;
    -h|--help) echo "Usage: ./scripts/verify.sh [--full]"; exit 0 ;;
    *) echo "Unknown option: $arg" >&2; exit 1 ;;
  esac
done

cd "$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [[ "$FULL" -eq 1 ]]; then
  node scripts/check-node-runtime.mjs --preflight
  pnpm --filter @workspace/applied-policy-systems exec playwright install chromium
  pnpm run ci
  pnpm run check:dependencies
  bash scripts/ci/scan.sh
else
  pnpm run ci
fi
echo "==> apsllccode verification passed." 
