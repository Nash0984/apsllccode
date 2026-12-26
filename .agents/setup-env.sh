#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

NODE_DIR="$HOME/.local/node26"
NODE_VERSION="26.14.0"
NODE_SHA256="9d71dc178e15eb59247e7acfc863b1ad501d0c8feffbec81ff775d43cfb0e8f1"

# The repository requires Node 26 (engines >=26 <27).
if [[ "$("$NODE_DIR/bin/node" -v 2>/dev/null || true)" != "v$NODE_VERSION" ]]; then
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  tarball="node-v$NODE_VERSION-linux-x64.tar.xz"
  curl -fsSL --proto '=https' --tlsv1.2 "https://nodejs.org/dist/v$NODE_VERSION/$tarball" -o "$tmp/$tarball"
  echo "$NODE_SHA256  $tmp/$tarball" | sha256sum --check --status
  rm -rf "$NODE_DIR"
  mkdir -p "$NODE_DIR"
  tar -xJf "$tmp/$tarball" -C "$NODE_DIR" --strip-components=1
  rm -rf "$tmp"
  trap - EXIT
fi

export PATH="$NODE_DIR/bin:$PATH"

# Install the exact pnpm version declared in package.json (packageManager).
if [[ "$("$NODE_DIR/bin/pnpm" -v 2>/dev/null || true)" != "10.26.1" ]]; then
  "$NODE_DIR/bin/npm" install -g --no-audit --no-fund pnpm@10.26.1
fi

# Ensure non-interactive bash shells (which source ~/.bashrc via BASH_ENV) pick up Node 26.
sed -i '/case \$- in/,/esac/d' "$HOME/.bashrc" 2>/dev/null || true
grep -qxF 'export PATH="$HOME/.local/node26/bin:$PATH"' "$HOME/.bashrc" \
  || echo 'export PATH="$HOME/.local/node26/bin:$PATH"' >> "$HOME/.bashrc"

# Reinstall workspace packages and Playwright Chromium only when manifests or this script change.
hashes="node_modules/.antigravity-setup.sha256"
if ! sha256sum --check --status "$hashes" 2>/dev/null; then
  rm -f "$hashes"
  pnpm install --frozen-lockfile
  pnpm --filter @workspace/applied-policy-systems exec playwright install chromium
  sha256sum .agents/setup-env.sh package.json pnpm-lock.yaml pnpm-workspace.yaml \
    artifacts/*/package.json apps/*/package.json packages/*/package.json lib/*/package.json scripts/package.json \
    2>/dev/null > "$hashes" || rm -f "$hashes"
fi
