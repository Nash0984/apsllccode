import test from "node:test";
import assert from "node:assert";
import { PROOF } from "../src/content/proof.ts";
import { SERVICES } from "../src/content/services.ts";

/**
 * The site copy rules: no exclamation marks, dashes, semicolons, parentheses or contractions.
 * Possessives such as "Maryland's" are allowed. Each entry names the rule a failure breaks.
 */
const RULES: [string, (text: string) => boolean][] = [
  ["exclamation mark", (text) => text.includes("!")],
  ["em or en dash", (text) => text.includes("—") || text.includes("–")],
  ["semicolon", (text) => text.includes(";")],
  ["parenthesis", (text) => text.includes("(")],
  ["contraction", (text) => ["n't", "n’t", "'re", "’re", "'ll", "’ll", "'ve", "’ve"].some((c) => text.includes(c))],
];

/** Collects every string in a content object, skipping links. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return value.startsWith("http") || value.startsWith("/") ? [] : [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

test("LLC proof points and services follow the copy rules", () => {
  const broken = strings([PROOF, SERVICES]).flatMap((text) =>
    RULES.filter(([, breaks]) => breaks(text)).map(([rule]) => `${rule}: ${text}`),
  );
  assert.deepStrictEqual(broken, []);
});
