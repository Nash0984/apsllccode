import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const NPM_DENY_SUBCOMMANDS = new Set(["i", "install", "ci", "add", "update"]);
const GIT_VALUE_OPTIONS = new Set([
  "-C",
  "-c",
  "--git-dir",
  "--work-tree",
  "--namespace",
  "--super-prefix",
  "--config-env",
  "--exec-path",
]);
const WRAPPER_COMMANDS = new Set(["env", "command", "exec"]);

const DENY_RESPONSE = Object.freeze({
  decision: "deny",
  reason: "Use pnpm only. This repository rejects npm and yarn via package.json preinstall.",
});

const FORCE_ASK_GIT_PUSH_RESPONSE = Object.freeze({
  decision: "force_ask",
  reason:
    "Pushing to main publishes appliedpolicysystems.com via Cloudflare Pages, and branch pushes consume shared Cloudflare build slots (use [CF-Pages-Skip] for in-progress pushes). Confirm explicit owner approval before pushing.",
});

function isEnvAssignment(token) {
  const eqIndex = token.indexOf("=");
  if (eqIndex <= 0) return false;
  const name = token.slice(0, eqIndex);
  const first = name.charCodeAt(0);
  const isFirstValid =
    (first >= 65 && first <= 90) ||
    (first >= 97 && first <= 122) ||
    first === 95;
  if (!isFirstValid) return false;
  for (let i = 1; i < name.length; i += 1) {
    const code = name.charCodeAt(i);
    const valid =
      (code >= 48 && code <= 57) ||
      (code >= 65 && code <= 90) ||
      (code >= 97 && code <= 122) ||
      code === 95;
    if (!valid) return false;
  }
  return true;
}

function commandBasename(token) {
  const normalized = token.replaceAll("\\", "/");
  return path.posix.basename(normalized).toLowerCase();
}

function parseCommandSegments(command) {
  const segments = [];
  let tokens = [];
  let current = "";
  let hasToken = false;
  let quote = "";

  const pushToken = () => {
    if (hasToken) {
      tokens.push(current);
      current = "";
      hasToken = false;
    }
  };

  const pushSegment = () => {
    pushToken();
    if (tokens.length > 0) {
      segments.push(tokens);
      tokens = [];
    }
  };

  for (let i = 0; i < command.length; i += 1) {
    const ch = command[i];

    if (quote === "'") {
      if (ch === "'") {
        quote = "";
      } else {
        current += ch;
      }
      continue;
    }

    if (quote === '"') {
      if (ch === "\\" && i + 1 < command.length) {
        const next = command[i + 1];
        if (next === "\\" || next === '"' || next === "$" || next === "`" || next === "\n") {
          current += next === "\n" ? "" : next;
          i += 1;
          continue;
        }
      }
      if (ch === '"') {
        quote = "";
      } else {
        current += ch;
      }
      continue;
    }

    if (ch === "\\" && i + 1 < command.length) {
      current += command[i + 1];
      hasToken = true;
      i += 1;
      continue;
    }

    if (ch === "'" || ch === '"') {
      quote = ch;
      hasToken = true;
      continue;
    }

    if (ch === ";" || ch === "\n" || ch === "\r") {
      pushSegment();
      continue;
    }

    if (ch === "&" || ch === "|") {
      pushSegment();
      if (command[i + 1] === ch) {
        i += 1;
      }
      continue;
    }

    if (ch === " " || ch === "\t") {
      pushToken();
      continue;
    }

    current += ch;
    hasToken = true;
  }

  pushSegment();
  return segments;
}

function findCommandStart(tokens) {
  let index = 0;
  while (index < tokens.length) {
    const token = tokens[index];
    if (isEnvAssignment(token)) {
      index += 1;
      continue;
    }
    const base = commandBasename(token);
    if (!WRAPPER_COMMANDS.has(base)) {
      return index;
    }
    index += 1;
    if (base === "env") {
      while (index < tokens.length) {
        const arg = tokens[index];
        if (arg === "--") {
          index += 1;
          break;
        }
        if (arg === "-u" || arg === "-C") {
          index += 2;
          continue;
        }
        if (arg.startsWith("-") || isEnvAssignment(arg)) {
          index += 1;
          continue;
        }
        break;
      }
      continue;
    }
    if (base === "command") {
      while (index < tokens.length && tokens[index].startsWith("-")) {
        const arg = tokens[index];
        if (arg === "--") {
          index += 1;
          break;
        }
        if (arg === "-v" || arg === "-V") {
          return -1;
        }
        index += 1;
      }
      continue;
    }
    if (base === "exec") {
      while (index < tokens.length && tokens[index].startsWith("-")) {
        const arg = tokens[index];
        if (arg === "--") {
          index += 1;
          break;
        }
        if (arg === "-a") {
          index += 2;
          continue;
        }
        index += 1;
      }
    }
  }
  return -1;
}

function findNpmSubcommand(tokens, startIndex) {
  for (let i = startIndex + 1; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === "--") {
      return tokens[i + 1] ?? "";
    }
    if (!token.startsWith("-")) {
      return token.toLowerCase();
    }
  }
  return "";
}

function findGitSubcommand(tokens, startIndex) {
  for (let i = startIndex + 1; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token === "--") {
      return (tokens[i + 1] ?? "").toLowerCase();
    }
    if (GIT_VALUE_OPTIONS.has(token)) {
      i += 1;
      continue;
    }
    if (token.startsWith("-")) {
      continue;
    }
    return token.toLowerCase();
  }
  return "";
}

/**
 * Evaluates a shell CommandLine against the repository safety hook rules.
 * @param {string} command
 * @returns {{ decision?: "deny" | "force_ask", reason?: string }}
 */
export function evaluateCommand(command) {
  if (typeof command !== "string" || !command.trim()) {
    return {};
  }

  let pendingForceAsk = null;
  const segments = parseCommandSegments(command);

  for (const tokens of segments) {
    const startIndex = findCommandStart(tokens);
    if (startIndex === -1 || startIndex >= tokens.length) {
      continue;
    }

    const executable = commandBasename(tokens[startIndex]);
    if (executable === "yarn") {
      return { ...DENY_RESPONSE };
    }

    if (executable === "npm") {
      const subcommand = findNpmSubcommand(tokens, startIndex);
      if (NPM_DENY_SUBCOMMANDS.has(subcommand)) {
        return { ...DENY_RESPONSE };
      }
      continue;
    }

    if (executable === "git") {
      const subcommand = findGitSubcommand(tokens, startIndex);
      if (subcommand === "push") {
        pendingForceAsk = { ...FORCE_ASK_GIT_PUSH_RESPONSE };
      }
    }
  }

  return pendingForceAsk ?? {};
}

/**
 * Parses raw PreToolUse JSON input from stdin and returns the hook decision payload.
 * Fails open on empty or malformed JSON.
 * @param {string} raw
 * @returns {{ decision?: "deny" | "force_ask", reason?: string }}
 */
export function evaluateHookInput(raw) {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) {
    return {};
  }

  let input;
  try {
    input = JSON.parse(trimmed);
  } catch {
    return {};
  }

  const command = input?.toolCall?.args?.CommandLine;
  if (typeof command !== "string" || !command) {
    return {};
  }

  return evaluateCommand(command);
}

function readStdin() {
  try {
    return fs.readFileSync(0, "utf8");
  } catch {
    return "";
  }
}

function main() {
  const payload = evaluateHookInput(readStdin());
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

const scriptPath = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
  main();
}
