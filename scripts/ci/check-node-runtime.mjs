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
const runtimeCase = process.argv[2];
const expectedMajor = {
  supported: declaredMajor,
  older: declaredMajor - 2,
  newer: declaredMajor + 1,
}[runtimeCase];
assert.ok(expectedMajor, "Pass supported, older, or newer.");
assert.equal(Number(process.versions.node.split(".")[0]), expectedMajor,
  `The ${runtimeCase} job must use a real Node ${expectedMajor} executable.`);
const supported = runtimeCase === "supported";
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
    assert.equal(result.status, supported ? 0 : 1, context);
    assert.equal(fs.existsSync(marker), supported, `Sentinel reachability: ${context}`);
    if (!supported) {
      assert.ok(result.stderr.includes(`Unsupported Node.js runtime "${process.versions.node}"`), context);
      assert.ok(result.stderr.includes(`requires Node ${declaredMajor} (${manifest.engines.node})`), context);
      assert.ok(result.stderr.includes(`nvm use ${declaredMajor}`), context);
    }
    console.log(`PASS: ${label} ${supported ? "ran" : "blocked"} the sentinel on Node ${process.versions.node}`);
  }
} finally {
  fs.rmSync(fixture, { recursive: true, force: true });
}
