import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  evaluateCommand,
  evaluateHookInput,
} from "../.agents/hooks/pre-tool-guard.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const hooksConfigPath = path.join(root, ".agents", "hooks.json");
const guardScriptPath = path.join(root, ".agents", "hooks", "pre-tool-guard.mjs");

function runGuard(stdinText) {
  return spawnSync(process.execPath, [guardScriptPath], {
    cwd: path.join(root, ".agents"),
    input: stdinText,
    encoding: "utf8",
  });
}

test(".agents/hooks.json configures repo-safety-guard PreToolUse for run_command", () => {
  const config = JSON.parse(fs.readFileSync(hooksConfigPath, "utf8"));
  const preToolUse = config["repo-safety-guard"]?.PreToolUse;
  assert.ok(Array.isArray(preToolUse));
  assert.equal(preToolUse.length, 1);
  assert.equal(preToolUse[0].matcher, "run_command");
  assert.equal(preToolUse[0].hooks[0].type, "command");
  assert.equal(preToolUse[0].hooks[0].command, "node ./hooks/pre-tool-guard.mjs");
  assert.ok(fs.existsSync(guardScriptPath));
});

test("denies npm package-mutating commands and yarn commands", () => {
  const deniedCommands = [
    "npm install",
    "npm i foo",
    "npm ci",
    "npm add zod",
    "npm update",
    "yarn",
    "yarn add foo",
    "pnpm lint && npm install",
    "FOO=1 npm ci",
    "/usr/bin/npm install --save-dev lodash",
    "env FOO=bar yarn install",
  ];
  for (const command of deniedCommands) {
    const result = evaluateCommand(command);
    assert.equal(result.decision, "deny", `Expected deny for: ${command}`);
    assert.match(result.reason ?? "", /pnpm/i);
  }
});

test("allows pnpm commands, safe checks, and quoted commit messages mentioning blocked terms", () => {
  const allowedCommands = [
    "pnpm install --frozen-lockfile",
    "pnpm run ci",
    "git status",
    'git commit -m "block npm install; confirm git push"',
    'git commit -m "Document yarn and git push"',
    "node -v",
    "npm --version",
    "command -v yarn",
    "",
  ];
  for (const command of allowedCommands) {
    assert.deepEqual(evaluateCommand(command), {}, `Expected allow for: ${command}`);
  }
});

test("requires force_ask confirmation for git push commands", () => {
  const pushCommands = [
    "git push",
    "git push -u origin feat/x",
    "git -C /tmp/repo push origin main",
    "git --no-pager -c user.name=Test push",
    "pnpm test && git push",
    "git --git-dir=.git push --dry-run",
  ];
  for (const command of pushCommands) {
    const result = evaluateCommand(command);
    assert.equal(result.decision, "force_ask", `Expected force_ask for: ${command}`);
    assert.match(result.reason ?? "", /Cloudflare Pages/i);
  }
});

test("prefers deny when a chained command contains both git push and npm install", () => {
  const result = evaluateCommand("git push && npm install");
  assert.equal(result.decision, "deny");
});

test("subprocess stdin/stdout contract handles empty, malformed, and valid PreToolUse payloads", () => {
  const empty = runGuard("");
  assert.equal(empty.status, 0);
  assert.deepEqual(JSON.parse(empty.stdout), {});

  const malformed = runGuard("{not valid json");
  assert.equal(malformed.status, 0);
  assert.deepEqual(JSON.parse(malformed.stdout), {});

  const denyPayload = JSON.stringify({
    toolCall: { name: "run_command", args: { CommandLine: "npm ci" } },
  });
  const denied = runGuard(denyPayload);
  assert.equal(denied.status, 0);
  assert.equal(JSON.parse(denied.stdout).decision, "deny");

  const askPayload = JSON.stringify({
    toolCall: { name: "run_command", args: { CommandLine: "git push -u origin chore/x" } },
  });
  const asked = runGuard(askPayload);
  assert.equal(asked.status, 0);
  assert.equal(JSON.parse(asked.stdout).decision, "force_ask");

  const allowPayload = JSON.stringify({
    toolCall: { name: "run_command", args: { CommandLine: "pnpm run lint" } },
  });
  const allowed = runGuard(allowPayload);
  assert.equal(allowed.status, 0);
  assert.deepEqual(JSON.parse(allowed.stdout), {});

  assert.deepEqual(evaluateHookInput("{}"), {});
});
