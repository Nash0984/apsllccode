#!/usr/bin/env bash
# Source on Semaphore's Ubuntu runner; do not change the Replit shell runtime.
set -euo pipefail

if [[ "${CI:-}" != "true" || -z "${SEMAPHORE_JOB_ID:-}" ]]; then
  echo "This bootstrap is for Semaphore CI jobs only." >&2
  return 1
fi
if [[ "$(uname -s)-$(uname -m)" != "Linux-x86_64" ]]; then
  echo "This pipeline requires its declared Linux x86_64 runner." >&2
  return 1
fi

node_major="$(tr -d '[:space:]' < .nvmrc)"
[[ "$node_major" =~ ^[0-9]+$ ]] || { echo "Invalid .nvmrc major." >&2; return 1; }
ci_tools="$(mktemp -d "${TMPDIR:-/tmp}/aps-ci-node.XXXXXX")"
runtime_case="${1:-}"
case "$runtime_case" in
  ""|supported) ;;
  older) node_major="$((node_major - 2))" ;;
  newer) node_major="$((node_major + 1))" ;;
  *) echo "Unknown runtime test case: $runtime_case" >&2; return 1 ;;
esac
node_dist="https://nodejs.org/dist/latest-v${node_major}.x"
if [[ "$runtime_case" == "newer" ]]; then
  # The next major may only have prereleases. Test a real official executable,
  # not a forged process.versions value, and fail if no release is available.
  curl --fail --silent --show-error --location --retry 3 --proto '=https' --tlsv1.2 \
    https://nodejs.org/dist/index.json --output "$ci_tools/index.json"
  node_candidate="$(python3 - "$ci_tools/index.json" "$node_major" <<'PY'
import json, re, sys
with open(sys.argv[1]) as index:
    releases = json.load(index)
pattern = rf"v{int(sys.argv[2])}\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?"
matches = [release["version"] for release in releases
           if re.fullmatch(pattern, release["version"]) and "linux-x64" in release["files"]]
if not matches:
    sys.exit("No official next-major Linux x64 release is available.")
# Prefer stable releases; otherwise explicitly exercise a prerelease.
print(next((version for version in matches if "-" not in version), matches[0]))
PY
)"
  node_dist="https://nodejs.org/dist/$node_candidate"
fi
curl --fail --silent --show-error --location --retry 3 --proto '=https' --tlsv1.2 \
  "$node_dist/SHASUMS256.txt" \
  --output "$ci_tools/SHASUMS256.txt"
node_checksum="$(awk -v major="$node_major" \
  '$2 ~ ("^node-v" major "\\.[0-9]+\\.[0-9]+(-[0-9A-Za-z.-]+)?-linux-x64\\.tar\\.xz$") {print $1 "  " $2}' \
  "$ci_tools/SHASUMS256.txt")"
[[ "$(printf '%s\n' "$node_checksum" | wc -l)" -eq 1 && -n "$node_checksum" ]] \
  || { echo "Expected exactly one official Node archive checksum." >&2; return 1; }
read -r node_sha node_archive <<< "$node_checksum"
[[ "$node_sha" =~ ^[a-f0-9]{64}$ ]] || { echo "Invalid Node checksum." >&2; return 1; }
node_release="${node_archive#node-}"
node_release="${node_release%-linux-x64.tar.xz}"
curl --fail --silent --show-error --location --retry 3 --proto '=https' --tlsv1.2 \
  "https://nodejs.org/dist/$node_release/$node_archive" --output "$ci_tools/$node_archive"
(cd "$ci_tools" && printf '%s\n' "$node_checksum" | sha256sum --check --strict)
mkdir "$ci_tools/node"
tar -xJf "$ci_tools/$node_archive" -C "$ci_tools/node" --strip-components=1
export PATH="$ci_tools/node/bin:$PATH"

# Bootstrap the existing exact package-manager version outside the workspace.
# This does not modify package.json, pnpm-lock.yaml or the dependency graph.
pnpm_version="$(node -p "require('./package.json').packageManager.replace(/^pnpm@/, '')")"
[[ "$pnpm_version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] \
  || { echo "Expected an exact pnpm packageManager version." >&2; return 1; }
npm install --prefix "$ci_tools/pnpm" --ignore-scripts --no-audit --no-fund "pnpm@$pnpm_version"
export PATH="$ci_tools/pnpm/node_modules/.bin:$PATH"
node --version
pnpm --version
if [[ -z "$runtime_case" ]]; then
  node scripts/check-node-runtime.mjs
fi
