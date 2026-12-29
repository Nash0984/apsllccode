import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CLAIMS,
  OUTCOME_REVIEW_WINDOW_DAYS,
  findUnregisteredOutcomeFigures,
  validatePublicClaim,
  validateClaimRegister,
} from "@workspace/website-claims";

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

function listSourceFiles(directory) {
  return fs.readdirSync(path.join(workspaceRoot, directory), { withFileTypes: true })
    .flatMap((entry) => {
      const relativePath = path.posix.join(directory, entry.name);
      if (entry.isDirectory()) return listSourceFiles(relativePath);
      if (!/\.(?:ts|tsx|json)$/.test(entry.name)) return [];
      // Rule data built from Graham's rules workbook and sheets, not site copy: a date or amount in the law can match a
      // career fact by chance (as on grahamoneill.com). No page shows these files.
      if (relativePath.startsWith("artifacts/applied-policy-systems/src/tools/rules-engine/loaded-rules/")) return [];
      // The same holds for the rules copied from Nash0984/benefit-and-tax-rules. Pages show only the rule ids,
      // dates and source links, never these amounts as career figures.
      if (relativePath.startsWith("artifacts/applied-policy-systems/src/tools/benefit-and-tax-rules/")) return [];
      return [relativePath];
    });
}

const copyPaths = [
  ...listSourceFiles("artifacts/applied-policy-systems/src"),
].sort();
const outcomeCopyPaths = new Set([
  "artifacts/applied-policy-systems/src/content/proof.ts",
  "artifacts/applied-policy-systems/src/pages/About.tsx",
  "artifacts/applied-policy-systems/src/pages/Home.tsx",
  "artifacts/applied-policy-systems/src/pages/Services.tsx",
]);

const errors = [
  ...validateClaimRegister(),
];
const referencedClaims = new Set();
const files = copyPaths.map((relativePath) => ({
  relativePath,
  text: fs.readFileSync(path.join(workspaceRoot, relativePath), "utf8"),
}));

for (const { relativePath, text } of files) {
  if (outcomeCopyPaths.has(relativePath)) {
    for (const figure of findUnregisteredOutcomeFigures(text)) {
      errors.push(
        `${relativePath} contains the unregistered outcome figure "${figure}"; reference a shared claim instead.`,
      );
    }
  }

  function checkReference(id, format) {
    referencedClaims.add(id);
    const record = CLAIMS[id];
    if (!record) {
      errors.push(`${relativePath} references unknown claim ${id}.`);
      return;
    }
    if (format && !record.formats?.[format]) {
      errors.push(`${relativePath} requests unknown format "${format}" for ${id}.`);
    }
    if (id.startsWith("results.")) {
      errors.push(
        ...validatePublicClaim(id).map(
          (error) => `${relativePath}: ${error}`,
        ),
      );
    }
  }

  for (const match of text.matchAll(/\{\{claim:([^}]+)\}\}/g)) {
    const [rawId, rawFormat] = match[1].split('|');
    const id = rawId?.trim();
    const format = rawFormat?.trim();
    if (id) checkReference(id, format || undefined);
  }
  for (const match of text.matchAll(/\b(?:claimText|getClaim)\(([^)]+)\)/g)) {
    const args = match[1].split(',').map((part) => part.trim());
    const unquote = (value) => {
      if (!value || value.length < 2) return null;
      const first = value[0];
      const last = value[value.length - 1];
      if ((first !== '"' && first !== "'") || first !== last) return null;
      const inner = value.slice(1, -1);
      return inner.includes(first) ? null : inner;
    };
    const id = unquote(args[0]);
    if (!id) continue;
    const format = args.length > 1 ? unquote(args[1]) ?? undefined : undefined;
    checkReference(id, format);
  }
}

for (const id of Object.keys(CLAIMS)) {
  if (!referencedClaims.has(id)) errors.push(`Registered claim is not used by tracked website copy: ${id}.`);
}

const highSignalValues = new Set(
  Object.values(CLAIMS)
    .flatMap((record) => [record.display, ...Object.values(record.formats ?? {})])
    .filter((value) => value.length >= 5 && /\d/.test(value)),
);
for (const { relativePath, text } of files) {
  for (const value of highSignalValues) {
    if (text.includes(value)) {
      errors.push(`${relativePath} repeats the registered fact "${value}" literally; reference its claim ID instead.`);
    }
  }
}

if (errors.length) {
  console.error("Website claim check failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Website claim check passed across ${files.length} copy files and ${Object.keys(CLAIMS).length} registered facts.`);
  console.log(`Source-verified outcomes must be manually reviewed within ${OUTCOME_REVIEW_WINDOW_DAYS} days. This checks recorded dates, not live sources.`);
}
