#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."
# The bootstrap downloads the Linux x86-64 Trivy release, so it runs on Cloudflare
# Pages, in WSL 2 and in a Claude Code cloud session, and stops elsewhere.
if [[ "$(uname -s)" != "Linux" || "$(uname -m)" != "x86_64" ]]; then
  echo "This scanner bootstrap needs Linux x86-64 (WSL 2 on Windows)." >&2
  exit 1
fi

# Apache-2.0. Matches the scanner shipped by the reviewed Trivy action update.
version="0.77.0"
archive="trivy_${version}_Linux-64bit.tar.gz"
tools="$(mktemp -d "${TMPDIR:-/tmp}/aps-ci-trivy.XXXXXX")"
trap 'rm -rf "$tools"' EXIT
base="https://github.com/aquasecurity/trivy/releases/download/v$version"
for file in "$archive" "trivy_${version}_checksums.txt"; do
  curl --fail --silent --show-error --location --retry 3 --proto '=https' --tlsv1.2 \
    "$base/$file" --output "$tools/$file"
done
(cd "$tools" && grep -E "^[a-f0-9]{64}  ${archive//./\\.}$" \
  "trivy_${version}_checksums.txt" | sha256sum --check --strict)
tar -xzf "$tools/$archive" -C "$tools" trivy
mkdir -p generated-artifacts/quality

# Never publish raw secret matches, source snippets or application credentials.
report="generated-artifacts/quality/trivy-private.json"
cache_dir="$tools/trivy-cache"
mkdir -p "$cache_dir"
# Pre-download the vulnerability DB across official Aqua mirrors because Trivy
# does not fall back from mirror.gcr.io on a plain HTTP 404.
db_downloaded=0
for repo in \
  "ghcr.io/aquasecurity/trivy-db:2" \
  "public.ecr.aws/aquasecurity/trivy-db:2" \
  "mirror.gcr.io/aquasec/trivy-db:2"; do
  for attempt in 1 2 3; do
    if "$tools/trivy" fs --cache-dir "$cache_dir" --download-db-only --no-progress --db-repository "$repo"; then
      db_downloaded=1
      break 2
    fi
    echo "Failed to download Trivy vulnerability DB from $repo (attempt $attempt of 3)." >&2
    if [[ "$attempt" -lt 3 ]]; then
      sleep $((attempt * 10))
    fi
  done
done
if [[ "$db_downloaded" -ne 1 ]]; then
  echo "Failed to download Trivy vulnerability DB from all configured mirrors." >&2
  exit 1
fi

status=0
"$tools/trivy" fs --cache-dir "$cache_dir" --skip-db-update \
  --scanners vuln,secret,misconfig --severity HIGH,CRITICAL \
  --exit-code 1 --ignore-unfixed=false --format json --output "$report" \
  --skip-dirs .git,node_modules,generated-artifacts,.local,.cache . || status=$?
if [[ -f "$report" ]]; then
  python3 - "$report" <<'PY'
import json
import sys
with open(sys.argv[1], encoding="utf-8") as source:
    report = json.load(source)
total = 0
for result in report.get("Results", []):
    for group in ("Vulnerabilities", "Secrets", "Misconfigurations"):
        for finding in result.get(group, []) or []:
            if finding.get("Severity") not in ("HIGH", "CRITICAL"):
                continue
            total += 1
            identifier = finding.get("VulnerabilityID") or finding.get("RuleID") or finding.get("ID")
            print(json.dumps({"category": group, "id": identifier,
                              "severity": finding.get("Severity"),
                              "target": result.get("Target")}))
print(f"High/critical findings: {total}. Raw matches are not uploaded.")
PY
  rm -f "$report"
fi
exit "$status"
