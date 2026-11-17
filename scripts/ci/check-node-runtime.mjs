// Dependency-free real-runtime check. Never install or build the application.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const declaredMajor = Number(fs.readFileSync(path.join(root, ".nvmrc"), "utf8").trim());
assert.equal(Number(process.versions.node.split(".")[0]), declaredMajor,
  `The Semaphore preflight must use the supported Node ${declaredMajor} executable.`);
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), "aps-runtime-ci-"));
try {
  fs.mkdirSync(path.join(fixture, "scripts"));
  fs.mkdirSync(path.join(fixture, "packages/child"), { recursive: true });
  fs.copyFileSync(path.join(root, "scripts/check-node-runtime.mjs"),
    path.join(fixture, "scripts/check-node-runtime.mjs"));
  const marker = path.join(fixture, "sentinel");
  const sentinel = `node -e "require('node:fs').writeFileSync('${marker}', 'ran')"`;
  // Preserve the actual root and filtered build preflight prefixes, replacing
  // only the application work with a sentinel in this isolated workspace.
  function guardedCommand(command, guard) {
    const prefix = `node ${guard} --preflight && `;
    assert.ok(command.startsWith(prefix), `Missing preflight prefix: ${command}`);
    return prefix + sentinel;
  }
  const rootCommand = guardedCommand(manifest.scripts.build, "scripts/check-node-runtime.mjs");
  const childManifest = JSON.parse(fs.readFileSync(
    path.join(root, "artifacts/api-server/package.json"), "utf8"));
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
    private: true, engines: manifest.engines, packageManager: manifest.packageManager,
    scripts: { build: rootCommand },
  }));
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"), "packages:\n  - 'packages/*'\n");
  fs.writeFileSync(path.join(fixture, "packages/child/package.json"), JSON.stringify({
    name: childManifest.name, private: true,
    scripts: {
      build: guardedCommand(childManifest.scripts.build, "../../scripts/check-node-runtime.mjs"),
    },
  }));
  const checks = [
    ["direct preflight", "sh", ["-c", rootCommand]],
    ["pnpm root build", "pnpm", ["run", "build"]],
    ["pnpm filtered build", "pnpm", ["--filter", childManifest.name, "run", "build"]],
  ];
  for (const [label, command, args] of checks) {
    fs.rmSync(marker, { force: true });
    const result = spawnSync(command, args, {
      cwd: fixture, encoding: "utf8", timeout: 30_000,
    });
    const context = `${label} on Node ${process.versions.node}\n${result.stdout}\n${result.stderr}`;
    assert.ifError(result.error);
    assert.equal(result.status, 0, context);
    assert.equal(fs.existsSync(marker), true, `Supported runtime should reach sentinel: ${context}`);
    console.log(`PASS: ${label} reached the sentinel on supported Node ${process.versions.node}`);
  }
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
