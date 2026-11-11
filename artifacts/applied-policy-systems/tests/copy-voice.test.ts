import test from "node:test";
import assert from "node:assert";
import { readFileSync } from "node:fs";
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

test("LLC messaging connects program rules to people and usable software", () => {
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const about = readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8");
  const servicesPage = readFileSync(new URL("../src/pages/Services.tsx", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(home, /How we help connect policy and services/);
  assert.match(servicesPage, /Services that connect policy to practice/);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Three ways we help/);
  assert.match(home, /SNAP, Medicaid and LIHEAP rules into software people can use/);
  assert.match(home, /easier for families to use and easier\s+for program teams to run/);
  assert.match(home, /Building or improving a public-service system/);
  assert.match(home, /From policy to tools people can use/);
  assert.match(about, /Public services should work in real life, not just on paper/);
  assert.deepStrictEqual(
    SERVICES.map(({ title }) => title),
    [
      "Connect policy to program operations",
      "Turn policy into build-ready requirements",
      "Prototype traceable rules and tools",
    ],
  );
  assert.match(servicesPage, /Public services are experienced through forms, rules, referrals/);
  assert.match(servicesPage, /Clear sources\. Tested rules\. Human judgment\./);
  assert.match(servicesPage, /jurisdiction and effective date/);
  assert.match(servicesPage, /decisions that need a person/);
  assert.match(contact, /Tax and benefit program operations/);
  assert.match(contact, /Build-ready requirements from policy/);
  assert.match(contact, /Traceable rules and software prototypes/);
  assert.doesNotMatch(contact, /Eligibility and quality control expertise/);
  assert.match(html, /og:title" content="Applied Policy Systems \| Tax filing and public-benefit systems"/);
  assert.match(html, /twitter:title" content="Applied Policy Systems \| Tax filing and public-benefit systems"/);
  assert.doesNotMatch(html, /Benefits eligibility and policy expertise/);
});
