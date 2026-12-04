#!/bin/bash
set -euo pipefail

# Cloud sessions only.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-.}"

NODE_DIR=/opt/node26
NODE_VERSION=26.14.0
NODE_SHA256=9d71dc178e15eb59247e7acfc863b1ad501d0c8feffbec81ff775d43cfb0e8f1

# The repository requires Node 26 (engines >=26 <27); the image ships Node 22.
if [ "$("$NODE_DIR/bin/node" -v 2>/dev/null || true)" != "v$NODE_VERSION" ]; then
  tmp="$(mktemp -d)"
  tarball="node-v$NODE_VERSION-linux-x64.tar.xz"
  curl -sSfo "$tmp/$tarball" "https://nodejs.org/dist/v$NODE_VERSION/$tarball"
  echo "$NODE_SHA256  $tmp/$tarball" | sha256sum --check --status
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  tar -xJf "$tmp/$tarball" -C "$NODE_DIR" --strip-components=1
  rm -rf "$tmp"
fi
export PATH="$NODE_DIR/bin:$PATH"

# pnpm 10.26.1 comes from corepack (root packageManager field).
corepack enable --install-directory "$NODE_DIR/bin"

# Reinstall when the lockfile, manifests or this script change.
hashes=node_modules/.session-start.sha256
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  pnpm install --frozen-lockfile
  # Browser matching the locked Playwright version (browser tests).
  pnpm --filter @workspace/applied-policy-systems exec playwright install chromium
  sha256sum .claude/hooks/session-start.sh package.json pnpm-lock.yaml pnpm-workspace.yaml \
    artifacts/*/package.json apps/*/package.json packages/*/package.json lib/*/package.json scripts/package.json \
    2>/dev/null > "$hashes" || rm -f "$hashes"
fi

# Make Node 26 the default for every command in the session.
if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo "export PATH=\"$NODE_DIR/bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi
