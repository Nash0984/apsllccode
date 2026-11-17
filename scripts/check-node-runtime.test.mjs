import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  NODE_VERSION_FILES,
  validateActiveNodeRuntime,
  validateNodeRuntime,
} from "./check-node-runtime.mjs";
import { findWorkspacePackagesWithoutTestScript } from "./check-workspace-tests.mjs";
import { findUncoveredTests } from "./check-test-coverage.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
function discoverManifests(workspaceDir) {
  // Let pnpm interpret its own configuration (including glob negations), rather
  // than duplicating the workspace list or maintaining a partial YAML parser.
  const result = spawnSync("pnpm", ["list", "--recursive", "--depth", "-1", "--json"], {
    cwd: workspaceDir,
    encoding: "utf8",
    timeout: 15_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, `Workspace discovery failed:\n${result.stderr}`);
  const ignoredDirectories = new Set([
    "node_modules", "dist", "build", "coverage", "generated-artifacts",
    "out-tsc", "tmp", ".git", ".cache", ".next", ".nuxt", ".output",
    ".svelte-kit", ".turbo", ".vercel", ".expo", ".expo-shared", ".wrangler",
  ]);
  const discovered = JSON.parse(result.stdout)
    .map((pkg) => path.relative(workspaceDir, pkg.path).split(path.sep).join("/"))
    .filter((directory) => !directory.split("/").some((part) => ignoredDirectories.has(part)))
    .map((directory) => path.posix.join(directory, "package.json"));
  // Root scripts are part of the contract even if pnpm changes whether it
  // includes the workspace root in recursive list output.
  return [...new Set(["package.json", ...discovered])].sort();
}

function isMaintenanceCommand(name) {
  // The runtime diagnostic checks itself; adding a preflight would duplicate it.
  return name !== "check:node-runtime" &&
    /^(?:check|claims|licenses|smoke|docs|resume)(?::|$)/u.test(name);
}

function assertCommandPreflights(workspaceDir, manifests) {
  for (const manifest of manifests) {
    const { scripts = {} } = JSON.parse(fs.readFileSync(path.join(workspaceDir, manifest), "utf8"));
    const relativeGuard = path.posix.relative(
      path.posix.dirname(manifest), "scripts/check-node-runtime.mjs",
    );
    const guard = relativeGuard.includes("/") ? relativeGuard : `./${relativeGuard}`;
    for (const [name, command] of Object.entries(scripts)) {
      if (!/^(?:dev|test|build|lint|typecheck)(?::|$)|^(?:ci|coverage|codegen)$/u.test(name) &&
          !isMaintenanceCommand(name)) continue;
      assert.ok(
        command.startsWith(`node ${guard} --preflight && `),
        `${manifest} script "${name}" must start with "node ${guard} --preflight && " to stop before running tools on an unsupported Node version`,
      );
    }
  }
}

const manifests = discoverManifests(rootDir);
const checkCommands = manifests.flatMap((manifest) => {
  const { name: packageName, scripts = {} } = JSON.parse(
    fs.readFileSync(path.join(rootDir, manifest), "utf8"),
  );
  return Object.keys(scripts)
    .filter((name) => /^(?:lint|typecheck)(?::|$)|^codegen$/u.test(name) ||
      isMaintenanceCommand(name))
    .map((name) => ({
      manifest,
      name,
      args: manifest === "package.json"
        ? ["run", name]
        : ["--filter", packageName ?? `./${path.posix.dirname(manifest)}`, "run", name],
    }));
});

// Only child processes receive the simulated version; production has no override.
function versionArgs(version) {
  const source = `Object.defineProperty(process.versions, "node", { value: ${JSON.stringify(version)} });`;
  return ["--import", `data:text/javascript,${encodeURIComponent(source)}`];
}

function makeFixture(t, { engine = ">=24 <25", versions = {} } = {}) {
  const rootDir = fs.mkdtempSync(path.join(os.tmpdir(), "node-runtime-check-"));
  t.after(() => fs.rmSync(rootDir, { recursive: true, force: true }));
  fs.writeFileSync(
    path.join(rootDir, "package.json"),
    JSON.stringify({ engines: { node: engine } }),
  );

  for (const relativePath of NODE_VERSION_FILES) {
    const filePath = path.join(rootDir, relativePath);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, `${versions[relativePath] ?? "24"}\n`);
  }
  return rootDir;
}

test("the current workspace version files match the declared engine major", () => {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  assert.deepEqual(validateNodeRuntime(rootDir), []);
});

test("the runtime launcher runs pnpm itself on the declared Node major", () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const major = fs.readFileSync(path.join(rootDir, ".nvmrc"), "utf8").trim();
  const assertion = `if (process.versions.node.split(".")[0] !== ${JSON.stringify(major)}) throw new Error("Wrong package-manager runtime");`;
  const result = spawnSync("bash", ["scripts/with-node-runtime.sh", "pnpm", "--version"], {
    cwd: rootDir,
    encoding: "utf8",
    timeout: 15_000,
    env: { ...process.env, NODE_OPTIONS: `--import=data:text/javascript,${encodeURIComponent(assertion)}` },
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), manifest.packageManager.split("@").at(-1));
});

test("accepts a major-wide range and patch-specific version files", (t) => {
  const rootDir = makeFixture(t, {
    engine: ">=24.0.0 <25.0.0",
    versions: { ".nvmrc": "v24.12.3" },
  });
  assert.deepEqual(validateNodeRuntime(rootDir), []);
});

test("reports an engine range that does not cover the full expected major", (t) => {
  const rootDir = makeFixture(t, { engine: "24.0.0" });
  assert.match(validateNodeRuntime(rootDir).join("\n"), /engines\.node/u);
});

test("reports a version file on a different major", (t) => {
  const rootDir = makeFixture(t, {
    versions: { "apps/portfolio/.nvmrc": "26" },
  });
  assert.match(
    validateNodeRuntime(rootDir).join("\n"),
    /apps\/portfolio\/\.nvmrc must specify Node 24/u,
  );
});

test("accepts the full supported major, not just one patch", (t) => {
  const fixture = makeFixture(t);
  for (const version of ["24.0.0", "24.22.1", "24.99.99"]) {
    assert.deepEqual(validateActiveNodeRuntime(fixture, version), []);
  }
});

test("rejects older, newer, and unrecognized active versions clearly", (t) => {
  const fixture = makeFixture(t);
  for (const version of ["22.22.0", "23.0.0", "25.0.0", "26.0.0", "unknown"]) {
    const errors = validateActiveNodeRuntime(fixture, version);
    assert.equal(errors.length, 1);
    assert.ok(errors[0].includes(version));
    assert.match(errors[0], /requires Node 24 \(>=24 <25\)/u);
    assert.match(errors[0], /nvm use 24/u);
  }
});

test("reads the supported major from engines.node rather than hardcoding it", (t) => {
  const fixture = makeFixture(t, { engine: ">=26.0.0 <27.0.0" });
  assert.deepEqual(validateActiveNodeRuntime(fixture, "26.1.0"), []);
  assert.match(validateActiveNodeRuntime(fixture, "24.22.1")[0], /requires Node 26/u);
  for (const relativePath of NODE_VERSION_FILES) {
    fs.writeFileSync(path.join(fixture, relativePath), "26\n");
  }
  assert.deepEqual(validateNodeRuntime(fixture), []);
});

test("fails closed when the declared runtime is missing, invalid, or unreadable", (t) => {
  for (const engine of [null, "", "24", ">=24 <26", ">=24.1.0 <25"]) {
    const fixture = makeFixture(t, { engine });
    assert.match(validateActiveNodeRuntime(fixture, "24.22.1")[0], /Cannot check/u);
  }
  const fixture = makeFixture(t);
  fs.writeFileSync(path.join(fixture, "package.json"), "{");
  assert.match(validateActiveNodeRuntime(fixture)[0], /Could not read package.json/u);
  fs.rmSync(path.join(fixture, "package.json"));
  assert.match(validateActiveNodeRuntime(fixture)[0], /Could not read package.json/u);
});

test("the preflight CLI is silent on success and exits before the next command on failure", (t) => {
  const fixture = makeFixture(t);
  fs.mkdirSync(path.join(fixture, "scripts"));
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-node-runtime.mjs"),
    path.join(fixture, "scripts/check-node-runtime.mjs"),
  );
  for (const version of ["24.0.0", "24.22.1", "22.22.0", "26.0.0"]) {
    const result = spawnSync(process.execPath, [
      ...versionArgs(version), "scripts/check-node-runtime.mjs", "--preflight",
    ], { cwd: fixture, encoding: "utf8" });
    assert.equal(result.status, version.startsWith("24.") ? 0 : 1, result.stderr);
    assert.equal(result.stdout, "");
    if (result.status === 0) assert.equal(result.stderr, "");
    else assert.match(result.stderr, /Unsupported Node.js runtime/u);
  }
  const marker = path.join(fixture, "command-ran");
  for (const version of ["22.22.0", "24.22.1"]) {
    const preloader = path.join(fixture, "version.mjs");
    fs.writeFileSync(preloader, `Object.defineProperty(process.versions, "node", { value: "${version}" });`);
    const result = spawnSync("sh", ["-c",
      'node scripts/check-node-runtime.mjs --preflight && node -e "require(\'node:fs\').writeFileSync(\'command-ran\', \'yes\')"',
    ], {
      cwd: fixture,
      encoding: "utf8",
      env: { ...process.env, NODE_OPTIONS: `--import=${preloader}` },
    });
    assert.equal(result.status, version.startsWith("24.") ? 0 : 1, result.stderr);
    assert.equal(fs.existsSync(marker), version.startsWith("24."));
  }
});

test("every development, test, build, lint, typecheck, codegen, and maintenance command starts with the preflight", () => {
  assertCommandPreflights(rootDir, manifests);
});

test("the pnpm bootstrap hook remains usable on an unsupported active Node", (t) => {
  const fixture = makeFixture(t);
  const { scripts } = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const preloader = path.join(fixture, "version.mjs");
  fs.writeFileSync(preloader,
    'Object.defineProperty(process.versions, "node", { value: "22.22.0" });');
  fs.writeFileSync(path.join(fixture, "package-lock.json"), "{}");
  const result = spawnSync("sh", ["-c", scripts.preinstall], {
    cwd: fixture,
    encoding: "utf8",
    env: {
      ...process.env,
      NODE_OPTIONS: `--import=${preloader}`,
      npm_config_user_agent: "pnpm/10.26.1",
    },
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(fs.existsSync(path.join(fixture, "package-lock.json")), false);
});

test("workspace discovery follows configured globs and exclusions without checking generated manifests", (t) => {
  const fixture = makeFixture(t);
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"), [
    "packages:",
    "  - 'modules/**'",
    "  - '!modules/excluded'",
    "  - 'single-package'",
    "",
  ].join("\n"));
  const included = [
    "modules/new-package", "modules/integrations/nested", "single-package",
  ];
  const excluded = [
    "modules/excluded", "unconfigured/package",
    ...["node_modules", "dist", "build", "coverage", "generated-artifacts", "out-tsc", "tmp", ".next"]
      .map((directory) => `modules/${directory}/generated-package`),
  ];
  for (const directory of [...included, ...excluded]) {
    fs.mkdirSync(path.join(fixture, directory), { recursive: true });
    fs.writeFileSync(path.join(fixture, directory, "package.json"), JSON.stringify({
      name: `fixture-${directory.replaceAll("/", "-")}`,
      // Included packages deliberately have no scripts.
      ...(!included.includes(directory) ? { scripts: { lint: "eslint ." } } : {}),
    }));
  }
  const discovered = discoverManifests(fixture);
  assert.deepEqual(discovered, [
    "package.json", ...included.map((directory) => `${directory}/package.json`),
  ].sort());
  assertCommandPreflights(fixture, discovered);
});

test("test coverage matching detects a file omitted by a package command", (t) => {
  const fixture = makeFixture(t);
  const packageDir = path.join(fixture, "package");
  fs.mkdirSync(path.join(packageDir, "tests", "nested"), { recursive: true });
  fs.mkdirSync(path.join(packageDir, "misc"), { recursive: true });
  for (const file of [
    "tests/unit.test.mjs",
    "tests/nested/omitted.test.mjs",
    "misc/another-omitted.test.mjs",
  ]) {
    fs.writeFileSync(path.join(packageDir, file), "");
  }

  assert.deepEqual(
    findUncoveredTests(packageDir, 'node --test "tests/*.test.mjs"'),
    ["misc/another-omitted.test.mjs", "tests/nested/omitted.test.mjs"],
  );
  assert.deepEqual(
    findUncoveredTests(packageDir, 'node --test "tests/**/*.test.mjs"'),
    ["misc/another-omitted.test.mjs"],
  );
  assert.deepEqual(
    findUncoveredTests(packageDir, 'node --test "tests/**/*.test.mjs"', { commandScoped: true }),
    [],
  );
  assert.deepEqual(
    findUncoveredTests(packageDir, "vitest run"),
    [],
    "package-specific runners without Node's explicit test globs remain unchanged",
  );
});

test("test coverage check reports only configured packages with test files but no test script", (t) => {
  const fixture = makeFixture(t);
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"), [
    "packages:",
    "  - 'packages/*'",
    "  - 'packages/container/nested'",
    "  - '!packages/excluded'",
    "  - '!packages/container/nested'",
    "",
  ].join("\n"));

  const createPackage = (directory, { name, scripts } = {}) => {
    const packageDir = path.join(fixture, directory);
    fs.mkdirSync(packageDir, { recursive: true });
    fs.writeFileSync(path.join(packageDir, "package.json"), JSON.stringify({
      name: name ?? `@fixture/${directory.replaceAll("/", "-")}`,
      scripts: scripts ?? {},
    }));
    return packageDir;
  };
  const missingScript = createPackage("packages/missing-script");
  fs.mkdirSync(path.join(missingScript, "tests"));
  fs.writeFileSync(path.join(missingScript, "tests", "smoke.mjs"), "");

  const withScript = createPackage("packages/with-script", {
    scripts: { test: "node --test" },
  });
  fs.writeFileSync(path.join(withScript, "suite.test.mjs"), "");
  createPackage("packages/no-tests");

  const excluded = createPackage("packages/excluded");
  fs.writeFileSync(path.join(excluded, "hidden.test.mjs"), "");
  createPackage("packages/container");
  const nestedExcluded = createPackage("packages/container/nested");
  fs.mkdirSync(path.join(nestedExcluded, "tests"));
  fs.writeFileSync(path.join(nestedExcluded, "tests", "hidden.mjs"), "");
  const unconfigured = createPackage("outside/unconfigured");
  fs.writeFileSync(path.join(unconfigured, "hidden.test.mjs"), "");

  const missing = findWorkspacePackagesWithoutTestScript(fixture);
  assert.deepEqual(missing, [{
    name: "@fixture/packages-missing-script",
    manifest: "packages/missing-script/package.json",
    testFile: "packages/missing-script/tests/smoke.mjs",
  }]);

  fs.mkdirSync(path.join(fixture, "scripts"));
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-workspace-tests.mjs"),
    path.join(fixture, "scripts/check-workspace-tests.mjs"),
  );
  const result = spawnSync(process.execPath, ["scripts/check-workspace-tests.mjs"], {
    cwd: fixture,
    encoding: "utf8",
  });
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stdout);
  assert.match(
    result.stderr,
    /@fixture\/packages-missing-script .*contains packages\/missing-script\/tests\/smoke\.mjs/u,
  );
  assert.doesNotMatch(result.stderr, /packages\/excluded|outside\/unconfigured/u);
});

test("the test coverage check reports omitted package tests and honors workspace exclusions", (t) => {
  const fixture = makeFixture(t);
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"), [
    "packages:",
    "  - 'packages/*'",
    "  - '!packages/excluded'",
    "",
  ].join("\n"));
  const checker = path.join(fixture, "scripts", "check-test-coverage.mjs");
  fs.mkdirSync(path.dirname(checker), { recursive: true });
  fs.copyFileSync(path.join(rootDir, "scripts/check-test-coverage.mjs"), checker);

  const addPackage = (directory, command) => {
    const packageDir = path.join(fixture, directory);
    fs.mkdirSync(path.join(packageDir, "tests"), { recursive: true });
    fs.writeFileSync(path.join(packageDir, "package.json"), JSON.stringify({
      name: `@fixture/${directory.replaceAll("/", "-")}`,
      scripts: { test: command },
    }));
    fs.writeFileSync(path.join(packageDir, "tests", "included.test.mjs"), "");
    fs.writeFileSync(path.join(packageDir, "tests", "omitted.test.mjs"), "");
  };

  addPackage("packages/audited", "node --test tests/included.test.mjs");
  addPackage("packages/excluded", "node --test tests/included.test.mjs");
  addPackage("outside-workspace", "node --test tests/included.test.mjs");
  const runCheck = () => spawnSync(process.execPath, [checker], {
    cwd: fixture,
    encoding: "utf8",
    timeout: 15_000,
  });

  const failed = runCheck();
  assert.equal(failed.status, 1, `${failed.stdout}\n${failed.stderr}`);
  assert.match(failed.stderr, /packages\/audited\/package\.json: test file "tests\/omitted\.test\.mjs"/u);
  assert.doesNotMatch(failed.stderr, /packages\/excluded|outside-workspace/u);

  const auditedManifest = path.join(fixture, "packages/audited/package.json");
  const audited = JSON.parse(fs.readFileSync(auditedManifest, "utf8"));
  audited.scripts.test = "node --test tests/*.test.mjs";
  fs.writeFileSync(auditedManifest, JSON.stringify(audited));
  const passed = runCheck();
  assert.equal(passed.status, 0, `${passed.stdout}\n${passed.stderr}`);
  assert.equal(passed.stderr, "");
});

test("a newly discovered package makes the command-wiring regression fail for unguarded checks", (t) => {
  const fixture = makeFixture(t);
  fs.copyFileSync(path.join(rootDir, "pnpm-workspace.yaml"), path.join(fixture, "pnpm-workspace.yaml"));
  const manifest = "packages/new-runtime-check/package.json";
  fs.mkdirSync(path.dirname(path.join(fixture, manifest)), { recursive: true });
  const writeScripts = (scripts) => fs.writeFileSync(path.join(fixture, manifest), JSON.stringify({
    name: "@fixture/new-runtime-check", scripts,
  }));
  writeScripts({});
  const discovered = discoverManifests(fixture);
  assert.ok(discovered.includes(manifest), "New packages must be found without lockfile or manifest-list edits");
  for (const name of [
    "lint", "lint:security", "typecheck", "typecheck:libs", "codegen",
    "check:dependencies", "check:licenses", "check:agent-memory",
    "licenses:report", "claims:check-links", "smoke:aps-domains", "docs:sync",
    "resume:generate", "resume:check-evidence", "resume:evidence-report", "claims:check",
  ]) {
    for (const command of [
      "eslint .",
      "node ../scripts/check-node-runtime.mjs --preflight && eslint .",
      "eslint . && node ../../scripts/check-node-runtime.mjs --preflight",
      "node ../../scripts/check-node-runtime.mjs --preflight; eslint .",
    ]) {
      writeScripts({ [name]: command });
      assert.throws(() => assertCommandPreflights(fixture, discovered),
        { message: new RegExp(`${manifest} script "${name}" must start with`, "u") });
    }
    writeScripts({ [name]: "node ../../scripts/check-node-runtime.mjs --preflight && eslint ." });
    assertCommandPreflights(fixture, discovered);
  }

  // Exercise the real regression in a child test runner, not just the helper.
  fs.mkdirSync(path.join(fixture, "scripts"));
  for (const file of ["check-node-runtime.mjs", "check-node-runtime.test.mjs"]) {
    fs.copyFileSync(path.join(rootDir, "scripts", file), path.join(fixture, "scripts", file));
  }
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-workspace-tests.mjs"),
    path.join(fixture, "scripts/check-workspace-tests.mjs"),
  );
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-test-coverage.mjs"),
    path.join(fixture, "scripts/check-test-coverage.mjs"),
  );
  writeScripts({ lint: "eslint ." });
  const env = { ...process.env };
  // The child must be an independent runner, not an inherited test worker.
  delete env.NODE_TEST_CONTEXT;
  const result = spawnSync(process.execPath, [
    "--test", "--test-reporter=tap", "--test-name-pattern=^every development,",
    "scripts/check-node-runtime.test.mjs",
  ], { cwd: fixture, encoding: "utf8", timeout: 15_000, env });
  assert.ifError(result.error);
  assert.equal(result.status, 1, `${result.stdout}\n${result.stderr}`);
  assert.match(result.stdout, /packages\/new-runtime-check\/package\.json script "lint" must start with/u);
});

function makeQualityCommandFixture(t) {
  const rootManifest = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const fixture = makeFixture(t, { engine: rootManifest.engines.node });
  const marker = path.join(fixture, "checks-ran");
  const fallbackManifest = "artifacts/personal-portfolio/package.json";
  const expected = { lint: [], typecheck: [] };
  const recordCommand = (id) =>
    `node -e 'require("node:fs").appendFileSync(${JSON.stringify(marker)}, ${JSON.stringify(`${id}\n`)})'`;

  // Use the actual root commands and package discovery configuration. Replace
  // only package tools, so a stale root filter cannot be hidden by the fixture.
  for (const manifest of manifests) {
    const source = JSON.parse(fs.readFileSync(path.join(rootDir, manifest), "utf8"));
    const destination = path.join(fixture, manifest);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    if (manifest === "package.json") {
      fs.writeFileSync(destination, JSON.stringify(source));
      continue;
    }
    const scripts = {};
    for (const name of ["lint", "typecheck"]) {
      if (!source.scripts?.[name]) continue;
      const id = `${manifest}:${name}`;
      const guard = path.posix.relative(path.posix.dirname(manifest), "scripts/check-node-runtime.mjs");
      scripts[name] = `node ./${guard} --preflight && ${recordCommand(id)}`;
      expected[name].push(id);
      if (manifest === fallbackManifest && name === "typecheck") expected.lint.push(id);
    }
    fs.writeFileSync(destination, JSON.stringify({ name: source.name, private: true, scripts }));
  }
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-node-runtime.mjs"),
    path.join(fixture, "scripts/check-node-runtime.mjs"),
  );
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-test-coverage.mjs"),
    path.join(fixture, "scripts/check-test-coverage.mjs"),
  );
  const workspaceConfig = fs.readFileSync(path.join(rootDir, "pnpm-workspace.yaml"), "utf8");
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"),
    workspaceConfig.replace("packages:\n", "packages:\n  - '!packages/excluded-quality-check'\n"));

  const newManifest = "packages/new-quality-check/package.json";
  const newScripts = {};
  for (const name of ["lint", "typecheck"]) {
    const id = `${newManifest}:${name}`;
    newScripts[name] = `node ../../scripts/check-node-runtime.mjs --preflight && ${recordCommand(id)}`;
    // Suffixed checks are intentionally not independent root entry points.
    newScripts[`${name}:extra`] = recordCommand(`unexpected:${name}:extra`);
    expected[name].push(id);
  }
  for (const [manifest, scripts] of [
    [newManifest, newScripts],
    ["packages/excluded-quality-check/package.json", {
      lint: recordCommand("unexpected:excluded:lint"),
      typecheck: recordCommand("unexpected:excluded:typecheck"),
    }],
    ["outside-workspace/quality-check/package.json", {
      lint: recordCommand("unexpected:unconfigured:lint"),
      typecheck: recordCommand("unexpected:unconfigured:typecheck"),
    }],
    ["packages/no-quality-scripts/package.json", {}],
  ]) {
    const destination = path.join(fixture, manifest);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, JSON.stringify({ name: `@fixture/${path.posix.dirname(manifest).replaceAll("/", "-")}`, scripts }));
  }
  const discovered = discoverManifests(fixture);
  assert.ok(discovered.includes(newManifest), "New package must be discovered without installation");
  assert.ok(!discovered.includes("packages/excluded-quality-check/package.json"));
  assert.ok(!discovered.includes("outside-workspace/quality-check/package.json"));

  const binDir = path.join(fixture, "bin");
  fs.mkdirSync(binDir);
  for (const [tool, id] of [["tsc", "root:typecheck:libs"], ["eslint", "root:lint:security"]]) {
    fs.writeFileSync(path.join(binDir, tool), `#!/bin/sh\n${recordCommand(id)}\n`, { mode: 0o755 });
  }
  expected.typecheck.unshift("root:typecheck:libs");
  expected.lint.push("root:lint:security");
  const runRootCommand = (name) => {
    fs.rmSync(marker, { force: true });
    const result = spawnSync("pnpm", ["run", name], {
      cwd: fixture,
      encoding: "utf8",
      timeout: 30_000,
      env: { ...process.env, PATH: `${binDir}${path.delimiter}${process.env.PATH}` },
    });
    assert.ifError(result.error);
    assert.equal(result.signal, null, "Root check must exit normally, not be killed");
    return result;
  };
  const readChecks = () => fs.existsSync(marker)
    ? fs.readFileSync(marker, "utf8").trim().split("\n")
    : [];
  const assertRootCoverage = (name) => {
    const result = runRootCommand(name);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    const ran = readChecks();
    if (name === "typecheck") {
      assert.equal(ran[0], "root:typecheck:libs", "Build library references before package checks");
    }
    assert.deepEqual(ran.toSorted(), expected[name].toSorted(),
      `${name} must reach every selected script exactly once, without excluded or suffixed checks`);
  };
  return {
    fixture, rootManifest, newManifest, binDir, expected, recordCommand,
    runRootCommand, readChecks, assertRootCoverage,
  };
}

test("root quality commands reach new workspace checks exactly once and honor exclusions", (t) => {
  const { fixture, rootManifest, assertRootCoverage } = makeQualityCommandFixture(t);
  for (const name of ["lint", "typecheck"]) assertRootCoverage(name);

  // Mutation control: the previous selectors succeed but omit the guarded new
  // package. The same coverage assertion must detect that silent omission.
  const oldCommands = {
    lint: "node scripts/check-node-runtime.mjs --preflight && pnpm --filter @workspace/applied-policy-systems run lint && pnpm --filter @aps/mailer run lint && pnpm --filter @workspace/personal-portfolio run typecheck && pnpm run lint:security",
    typecheck: 'node scripts/check-node-runtime.mjs --preflight && pnpm run typecheck:libs && pnpm -r --filter "./artifacts/**" --filter "./scripts" --if-present run typecheck',
  };
  for (const [name, command] of Object.entries(oldCommands)) {
    fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
      ...rootManifest, scripts: { ...rootManifest.scripts, [name]: command },
    }));
    assert.throws(() => assertRootCoverage(name),
      { message: new RegExp(`${name} must reach every selected script exactly once`, "u") });
  }
});

for (const name of ["lint", "typecheck"]) {
  test(`root ${name} fails when a newly discovered workspace package fails`, (t) => {
    const {
      fixture, rootManifest, newManifest, recordCommand, runRootCommand, readChecks,
    } = makeQualityCommandFixture(t);
    const destination = path.join(fixture, newManifest);
    const manifest = JSON.parse(fs.readFileSync(destination, "utf8"));
    const failureId = `deliberate-package-failure:${name}`;
    const failureMessage = `Intentional fixture ${name} failure`;
    manifest.scripts[name] = [
      "node ../../scripts/check-node-runtime.mjs --preflight",
      recordCommand(failureId),
      `node -e 'console.error(${JSON.stringify(failureMessage)}); process.exit(23)'`,
    ].join(" && ");
    fs.writeFileSync(destination, JSON.stringify(manifest));

    const assertFailurePropagates = () => {
      const result = runRootCommand(name);
      const output = `${result.stdout}\n${result.stderr}`;
      // Prove the intended package ran, rather than passing because of an
      // unrelated runtime, command-discovery, or tool failure.
      assert.equal(readChecks().filter((id) => id === failureId).length, 1, output);
      assert.match(output, new RegExp(failureMessage, "u"));
      assert.ok(Number.isInteger(result.status) && result.status > 0,
        `Root ${name} must report the package failure:\n${output}`);
      if (name === "typecheck") {
        assert.equal(readChecks()[0], "root:typecheck:libs", output);
      } else {
        assert.ok(!readChecks().includes("root:lint:security"), output);
        assert.ok(!readChecks().includes("artifacts/personal-portfolio/package.json:typecheck"), output);
      }
    };
    assertFailurePropagates();

    // Mutation control: a root command that swallows the real package failure
    // must be rejected by this same assertion.
    fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
      ...rootManifest,
      scripts: { ...rootManifest.scripts, [name]: `${rootManifest.scripts[name]} || true` },
    }));
    assert.throws(assertFailurePropagates,
      { message: new RegExp(`Root ${name} must report the package failure`, "u") });
  });
}

test("root lint stops before security lint when the portfolio typecheck fallback fails", (t) => {
  const {
    fixture, rootManifest, expected, recordCommand, runRootCommand, readChecks,
  } = makeQualityCommandFixture(t);
  const fallbackManifestPath = path.join(fixture, "artifacts/personal-portfolio/package.json");
  const fallbackManifest = JSON.parse(fs.readFileSync(fallbackManifestPath, "utf8"));
  const failureId = "deliberate-portfolio-typecheck-failure";
  const failureMessage = "Intentional fixture portfolio typecheck failure";
  fallbackManifest.scripts.typecheck = [
    "node ../../scripts/check-node-runtime.mjs --preflight",
    recordCommand(failureId),
    `node -e 'console.error(${JSON.stringify(failureMessage)}); process.exit(31)'`,
  ].join(" && ");
  fs.writeFileSync(fallbackManifestPath, JSON.stringify(fallbackManifest));

  const assertFailureStopsSecurity = () => {
    const result = runRootCommand("lint");
    const output = `${result.stdout}\n${result.stderr}`;
    const ran = readChecks();
    assert.equal(ran.filter((id) => id === failureId).length, 1, output);
    assert.match(output, new RegExp(failureMessage, "u"));
    assert.ok(Number.isInteger(result.status) && result.status > 0,
      `Root lint must report the portfolio typecheck failure:\n${output}`);
    assert.ok(!ran.includes("root:lint:security"),
      "Failed portfolio typecheck must prevent the later security lint");
    assert.deepEqual(ran.toSorted(), expected.lint
      .filter((id) => id !== "root:lint:security")
      .map((id) => id === "artifacts/personal-portfolio/package.json:typecheck" ? failureId : id)
      .toSorted(),
      "All earlier package lint checks must complete, then stop at the failing fallback");
  };
  assertFailureStopsSecurity();

  // Mutation control: swallowing the fallback failure must be caught by the
  // same assertion, even though the security lint then runs successfully.
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
    ...rootManifest,
    scripts: { ...rootManifest.scripts, lint: `${rootManifest.scripts.lint} || true` },
  }));
  assert.throws(assertFailureStopsSecurity,
    { message: /Root lint must report the portfolio typecheck failure/u });
});

test("root lint reports a failing security tool and stops subsequent checks", (t) => {
  const {
    fixture, rootManifest, binDir, expected, recordCommand, runRootCommand, readChecks,
  } = makeQualityCommandFixture(t);
  const failureId = "deliberate-root-security-lint-failure";
  const failureMessage = "Intentional fixture root security lint failure";
  fs.writeFileSync(path.join(binDir, "eslint"), [
    "#!/bin/sh",
    recordCommand(failureId),
    `echo ${JSON.stringify(failureMessage)} >&2`,
    "exit 37",
    "",
  ].join("\n"), { mode: 0o755 });

  // The actual root lint command ends at security lint. Append a harmless
  // sentinel in the fixture to prove a failing final stage cannot continue.
  const laterStageId = "unexpected:after-root-security-lint";
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
    ...rootManifest,
    scripts: {
      ...rootManifest.scripts,
      lint: `${rootManifest.scripts.lint} && ${recordCommand(laterStageId)}`,
    },
  }));

  const result = runRootCommand("lint");
  const output = `${result.stdout}\n${result.stderr}`;
  const ran = readChecks();
  assert.equal(ran.filter((id) => id === failureId).length, 1, output);
  assert.match(output, new RegExp(failureMessage, "u"));
  assert.ok(Number.isInteger(result.status) && result.status > 0,
    `Root lint must report the security lint failure:\n${output}`);
  assert.ok(ran.includes("artifacts/personal-portfolio/package.json:typecheck"),
    "The portfolio typecheck fallback must finish before security lint");
  assert.ok(!ran.includes(laterStageId),
    "The command after a failed final security lint must not run");
  assert.deepEqual(ran.toSorted(), expected.lint
    .map((id) => id === "root:lint:security" ? failureId : id)
    .toSorted(),
    "Security lint must be the only failure-stage marker and no later stage may run",
  );
});

test("a failed library-reference build stops root typecheck before any leaf checks", (t) => {
  const {
    fixture, rootManifest, binDir, recordCommand, runRootCommand, readChecks,
  } = makeQualityCommandFixture(t);
  fs.writeFileSync(path.join(binDir, "tsc"), [
    "#!/bin/sh",
    recordCommand("deliberate-library-build-failure"),
    'echo "Intentional fixture library-reference failure" >&2',
    "exit 29",
    "",
  ].join("\n"), { mode: 0o755 });

  const assertBuildStopsLeaves = () => {
    const result = runRootCommand("typecheck");
    const output = `${result.stdout}\n${result.stderr}`;
    assert.match(output, /Intentional fixture library-reference failure/u);
    assert.deepEqual(readChecks(), ["deliberate-library-build-failure"],
      "Failed library build must prevent every leaf typecheck");
    assert.ok(Number.isInteger(result.status) && result.status > 0,
      `Root typecheck must report the library build failure:\n${output}`);
  };
  assertBuildStopsLeaves();

  // Mutation control: continuing after the failed prerequisite must be caught,
  // even though the harmless leaf checks can all succeed.
  assert.ok(rootManifest.scripts.typecheck.includes("pnpm run typecheck:libs &&"));
  fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
    ...rootManifest,
    scripts: {
      ...rootManifest.scripts,
      typecheck: rootManifest.scripts.typecheck.replace(
        "pnpm run typecheck:libs &&", "pnpm run typecheck:libs;",
      ),
    },
  }));
  assert.throws(assertBuildStopsLeaves,
    { message: /Failed library build must prevent every leaf typecheck/u });
});

test("root tests reach new workspace tests and the scripts suite exactly once while honoring exclusions", (t) => {
  const rootManifest = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const fixture = makeFixture(t, { engine: rootManifest.engines.node });
  const marker = path.join(fixture, "tests-ran");
  const expected = [];
  const recordCommand = (id) =>
    `node -e 'require("node:fs").appendFileSync(${JSON.stringify(marker)}, ${JSON.stringify(`${id}\n`)})'`;

  // Preserve actual discovery and root orchestration, replacing package test
  // tools only. Never copy this test file: doing so would recursively launch
  // fixtures when the child reaches the scripts workspace package.
  for (const manifest of manifests) {
    const source = JSON.parse(fs.readFileSync(path.join(rootDir, manifest), "utf8"));
    const destination = path.join(fixture, manifest);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    const scripts = {};
    if (manifest !== "package.json" && source.scripts?.test) {
      const id = `${manifest}:test`;
      const guard = path.posix.relative(path.posix.dirname(manifest), "scripts/check-node-runtime.mjs");
      if (manifest === "scripts/package.json") {
        scripts.test = `node ./${guard} --preflight && node --test *.test.mjs`;
      } else {
        scripts.test = `node ./${guard} --preflight && ${recordCommand(id)}`;
        expected.push(id);
      }
    }
    fs.writeFileSync(destination, JSON.stringify(
      manifest === "package.json" ? source : { name: source.name, private: true, scripts },
    ));
  }
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-node-runtime.mjs"),
    path.join(fixture, "scripts/check-node-runtime.mjs"),
  );
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-workspace-tests.mjs"),
    path.join(fixture, "scripts/check-workspace-tests.mjs"),
  );
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-test-coverage.mjs"),
    path.join(fixture, "scripts/check-test-coverage.mjs"),
  );
  const workspaceConfig = fs.readFileSync(path.join(rootDir, "pnpm-workspace.yaml"), "utf8");
  fs.writeFileSync(path.join(fixture, "pnpm-workspace.yaml"),
    workspaceConfig.replace("packages:\n", "packages:\n  - '!packages/excluded-test-check'\n"));

  const newManifest = "packages/new-test-check/package.json";
  const newId = `${newManifest}:test`;
  expected.push(newId);
  for (const [manifest, scripts] of [
    [newManifest, {
      test: `node ../../scripts/check-node-runtime.mjs --preflight && ${recordCommand(newId)}`,
      "test:extra": recordCommand("unexpected:suffixed-test"),
    }],
    ["packages/excluded-test-check/package.json", { test: recordCommand("unexpected:excluded") }],
    ["outside-workspace/test-check/package.json", { test: recordCommand("unexpected:unconfigured") }],
    ["packages/no-test-script/package.json", { "test:extra": recordCommand("unexpected:suffix-only") }],
    ["packages/no-scripts/package.json", {}],
  ]) {
    const destination = path.join(fixture, manifest);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, JSON.stringify({
      name: `@fixture/${path.posix.dirname(manifest).replaceAll("/", "-")}`, scripts,
    }));
  }

  // Multiple sentinels verify the root glob, not just one hardcoded filename.
  for (const file of ["first.test.mjs", "second.test.mjs", "not-a-test.mjs"]) {
    const id = `scripts/${file}`;
    if (file.endsWith(".test.mjs")) expected.push(id);
    fs.writeFileSync(path.join(fixture, "scripts", file),
      `import fs from "node:fs";\nfs.appendFileSync(${JSON.stringify(marker)}, ${JSON.stringify(`${id}\n`)});\n`);
  }
  const env = { ...process.env };
  // The child must run its own Node test suite, not inherit worker mode.
  delete env.NODE_TEST_CONTEXT;
  const assertRootCoverage = () => {
    fs.rmSync(marker, { force: true });
    const result = spawnSync("pnpm", ["test"], {
      cwd: fixture, encoding: "utf8", timeout: 30_000, env,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
    const ran = fs.readFileSync(marker, "utf8").trim().split("\n");
    assert.deepEqual(ran.toSorted(), expected.toSorted(),
      "test must reach every selected package and root script exactly once, without excluded or suffixed tests");
  };
  assertRootCoverage();

  // Mutation controls: successful commands can still silently omit coverage.
  // Prove this regression catches the former allowlist and duplicate test runs.
  for (const command of [
    "node scripts/check-node-runtime.mjs --preflight && pnpm --filter @workspace/applied-policy-systems test && pnpm --filter @aps/mailer test && pnpm --filter @aps/portfolio test && pnpm --filter @workspace/personal-portfolio test && pnpm --filter @workspace/api-server test && node --test scripts/*.test.mjs",
    `${rootManifest.scripts.test} && pnpm --filter @fixture/packages-new-test-check test`,
  ]) {
    fs.writeFileSync(path.join(fixture, "package.json"), JSON.stringify({
      ...rootManifest, scripts: { ...rootManifest.scripts, test: command },
    }));
    assert.throws(assertRootCoverage, {
      message: /test must reach every selected package and root script exactly once/u,
    });
  }
});

test("pnpm root and filtered commands reject an unsupported active Node before starting work", (t) => {
  const fixture = makeFixture(t);
  const preloader = path.join(fixture, "version.mjs");
  fs.writeFileSync(preloader,
    'Object.defineProperty(process.versions, "node", { value: "22.22.0" });');
  const commands = [
    ["run", "dev:llc"],
    ["test"],
    ["run", "build"],
    ["--filter", "@workspace/api-server", "run", "dev"],
    ["--filter", "@workspace/personal-portfolio", "test"],
    ["--filter", "@aps/portfolio", "run", "build"],
    ...checkCommands.map(({ args }) => args),
  ];
  for (const args of commands) {
    const result = spawnSync("pnpm", args, {
      cwd: rootDir,
      encoding: "utf8",
      timeout: 10_000,
      env: { ...process.env, NODE_OPTIONS: `--import=${preloader}` },
    });
    assert.ifError(result.error);
    assert.notEqual(result.status, 0, `pnpm ${args.join(" ")} must fail`);
    assert.match(result.stderr, /Unsupported Node.js runtime "22.22.0"/u);
    assert.match(result.stderr, /requires Node 26/u);
  }
});

test("lint, typecheck, codegen, and maintenance commands invoke tools only on supported Node versions", (t) => {
  // Use the actual manifest commands in an isolated workspace. Tool stand-ins
  // prove reachability without regenerating API files or compiling the repo.
  const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, "package.json"), "utf8"));
  const major = Number(fs.readFileSync(path.join(rootDir, ".nvmrc"), "utf8").trim());
  const fixture = makeFixture(t, { engine: manifest.engines.node });
  for (const relativePath of manifests) {
    const destination = path.join(fixture, relativePath);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    const { name, scripts } = JSON.parse(
      fs.readFileSync(path.join(rootDir, relativePath), "utf8"),
    );
    fs.writeFileSync(destination, JSON.stringify({
      name, scripts, private: true,
      ...(relativePath === "package.json" ? { engines: manifest.engines } : {}),
    }));
  }
  fs.copyFileSync(path.join(rootDir, "pnpm-workspace.yaml"), path.join(fixture, "pnpm-workspace.yaml"));
  fs.copyFileSync(
    path.join(rootDir, "scripts/check-node-runtime.mjs"),
    path.join(fixture, "scripts/check-node-runtime.mjs"),
  );
  const binDir = path.join(fixture, "bin");
  fs.mkdirSync(binDir);
  const marker = path.join(fixture, "tools-ran");
  for (const tool of ["tsc", "eslint", "openapi-ts"]) {
    fs.writeFileSync(path.join(binDir, tool),
      `#!/bin/sh\nprintf '%s\\n' '${tool}' >> "$NODE_RUNTIME_TOOL_MARKER"\n`,
      { mode: 0o755 });
  }
  // Keep the real commands and flags, but replace their final tools. In
  // particular, never audit the registry, fetch live sites, publish docs, or
  // generate files as a side effect of the runtime-wiring regression.
  for (const script of [
    "scripts/check-licenses.mjs",
    "scripts/check-agent-memory.mjs",
    "scripts/check-citation-links.mjs",
    "scripts/smoke-test-aps-domains.mjs",
    "scripts/sync-gitbook.mjs",
    "artifacts/personal-portfolio/scripts/generate-resume-files.ts",
    "artifacts/personal-portfolio/scripts/check-resume-evidence.mjs",
    "artifacts/personal-portfolio/scripts/check-website-claims.mjs",
  ]) {
    const destination = path.join(fixture, script);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination,
      `import fs from "node:fs";\nfs.appendFileSync(process.env.NODE_RUNTIME_TOOL_MARKER, ${JSON.stringify(script)} + "\\n");\n`);
  }
  const pnpmPath = spawnSync("sh", ["-c", "command -v pnpm"], { encoding: "utf8" });
  assert.ifError(pnpmPath.error);
  assert.equal(pnpmPath.status, 0, pnpmPath.stderr);
  // Only intercept audit; nested workspace commands still use real pnpm.
  fs.writeFileSync(path.join(binDir, "pnpm"), [
    "#!/bin/sh",
    'if [ "$1" = audit ]; then',
    '  printf "%s\\n" audit >> "$NODE_RUNTIME_TOOL_MARKER"',
    "else",
    '  exec "$NODE_RUNTIME_REAL_PNPM" "$@"',
    "fi",
    "",
  ].join("\n"), { mode: 0o755 });
  const preloader = path.join(fixture, "version.mjs");
  for (const version of [`${major - 1}.0.0`, `${major + 1}.0.0`, `${major}.0.0`, `${major}.99.99`]) {
    fs.writeFileSync(preloader,
      `Object.defineProperty(process.versions, "node", { value: ${JSON.stringify(version)} });`);
    const supported = version.split(".")[0] === String(major);
    for (const { args, manifest: manifestPath, name } of checkCommands) {
      fs.rmSync(marker, { force: true });
      const result = spawnSync("pnpm", args, {
        cwd: fixture,
        encoding: "utf8",
        timeout: 15_000,
        env: {
          ...process.env,
          PATH: `${binDir}${path.delimiter}${process.env.PATH}`,
          NODE_OPTIONS: `--import=${preloader}`,
          NODE_RUNTIME_TOOL_MARKER: marker,
          NODE_RUNTIME_REAL_PNPM: pnpmPath.stdout.trim(),
        },
      });
      const context = `Node ${version}: pnpm ${args.join(" ")}\n${result.stdout}\n${result.stderr}`;
      assert.ifError(result.error);
      if (supported) {
        assert.equal(result.status, 0, context);
        assert.ok(fs.existsSync(marker), `Tools must run: ${context}`);
        if (isMaintenanceCommand(name)) {
          const { scripts } = JSON.parse(fs.readFileSync(path.join(rootDir, manifestPath), "utf8"));
          const command = scripts[name].split(" && ").at(-1);
          const script = /(?:^| )((?:scripts\/)[^\s]+)/u.exec(command)?.[1];
          const expectedTool = script
            ? path.posix.join(path.posix.dirname(manifestPath), script)
            : "audit";
          assert.equal(fs.readFileSync(marker, "utf8"), `${expectedTool}\n`, context);
        }
        if (args.at(-1) === "codegen") {
          assert.equal(fs.readFileSync(marker, "utf8"), "openapi-ts\ntsc\n", context);
        }
      } else {
        assert.notEqual(result.status, 0, context);
        assert.match(result.stderr, /Unsupported Node.js runtime/u, context);
        assert.equal(fs.existsSync(marker), false, `Tools must not run: ${context}`);
      }
    }
  }
});
