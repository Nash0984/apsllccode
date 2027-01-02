import test from "node:test";
import assert from "node:assert";
import { readdirSync, readFileSync } from "node:fs";
import { SERVICES } from "../src/content/services.ts";
import { APS_METADATA } from "../src/content/page-metadata.ts";

test("APS copy uses a company voice and keeps its service themes distinct", () => {
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const about = readFileSync(new URL("../src/pages/About.tsx", import.meta.url), "utf8");
  const servicesPage = readFileSync(new URL("../src/pages/Services.tsx", import.meta.url), "utf8");
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const guide = readFileSync(new URL("../../../docs/website-voice.md", import.meta.url), "utf8");
  assert.match(home, /We help agencies put new benefit and tax rules into practice\./);
  // Nov 27, 2026: the founder's past results live on grahamoneill.com, not on the firm's Home page.
  assert.doesNotMatch(home, /proof-title|PROOF/);
  // Dec 4, 2026: the firm's site says much less about the founder than grahamoneill.com. Home and
  // Services name no founder; About keeps one short line that links to grahamoneill.com.
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Graham|founder|identity\.founder-name|career\.experience-years/i);
  assert.doesNotMatch(`${home}\n${servicesPage}`, /Three ways we help/i);
  assert.match(about, /a Philadelphia firm, started in \{claimText\("career\.aps-founded"\)\}/);
  const founderLines = about.match(/identity\.founder-name/g) ?? [];
  assert.equal(founderLines.length, 1, "About names the founder once");
  assert.match(about, /href="https:\/\/grahamoneill\.com\/"/);
  // Owner, Nov 27, 2026: don't speak so directly about the last Maryland position, and keep the
  // founder's results on grahamoneill.com rather than presenting them as the firm's.
  assert.doesNotMatch(about, /Maryland|Office of Benefits Access|ORIGINS|founder-photo|<img/);
  // Nov 27, 2026: each fact has one home. The software service returns with the first working tool.
  assert.doesNotMatch(about, /principles-title/);
  assert.deepStrictEqual(
    SERVICES.map(({ title }) => title),
    [
      "Fit the rule to how the office works",
      "Write requirements a vendor can build and you can check",
    ],
  );
  assert.match(SERVICES[1].deliverables.join(" "), /jurisdiction and effective date/);
  assert.match(home, /compare expected and observed results/);
  assert.match(servicesPage, /sample cases we cover/);
  assert.doesNotMatch(servicesPage, /grounded-title/);
  assert.match(guide, /Portfolio and APS copy should use varied, page-specific wording/);
  assert.match(guide, /Describe each tool by what it does on its sample case/);
  assert.match(guide, /Never write ["\u201c]building working software["\u201d]/);
  assert.match(guide, /The Tools page replaced the Demos page on November 28, 2026/);
  assert.match(guide, /do not claim that an agency runs it today/);
  assert.match(guide, /The portfolio speaks in Graham's first person\. APS uses a company voice\./);
  assert.match(guide, /developers\.google\.com\/search\/docs\/fundamentals\/using-gen-ai-content/);
  assert.match(guide, /guidelines\.raterhub\.com\/searchqualityevaluatorguidelines\.pdf/);
  assert.match(guide, /not a direct ranking checklist/);
  assert.match(guide, /review the entire affected page as one experience/);
  assert.match(guide, /w3\.org\/TR\/WCAG22/);
  assert.match(guide, /designsystem\.digital\.gov\/design-principles/);
  assert.match(contact, /'Fit a rule to how the office works'/);
  assert.match(contact, /'Requirements a vendor can build'/);
  assert.doesNotMatch(contact, /Working software tied to a rule/);
  assert.doesNotMatch(contact, /Traceable rules|Build-ready requirements/);
  assert.match(contact, /required/);
  assert.match(contact, /Delivery not confirmed/);
  assert.doesNotMatch(contact, /Eligibility and quality control expertise/);
});

test("APS SEO descriptions use company voice where natural and stay page-specific", () => {
  const { pages, notFound } = APS_METADATA;
  assert.match(pages["/"].description, /^We help\b/);
  assert.doesNotMatch(pages["/"].description, /Benefits eligibility and policy expertise/);
  assert.match(pages["/services"].description, /^We map\b/);
  assert.match(pages["/about"].description, /^We're a Philadelphia firm\b/);
  assert.doesNotMatch(pages["/about"].description, /Graham|founder/i);
  assert.match(pages["/contact"].description, /\bTell us\b/);
  assert.match(pages["/privacy"].description, /^What this site collects/);
  assert.match(pages["/terms"].description, /^Terms for using the Applied Policy Systems website/);
  assert.match(pages["/tools"].description, /^Use tax and benefits tools in your browser/);
  assert.match(pages["/tools"].description, /Free Tax Prep Roundtable/);
  assert.match(pages["/tools"].description, /VITA practice/);
  assert.equal("/demos" in pages, false, "the Tools page replaced the Demos page");
  assert.equal(notFound.title, "Page not found | Applied Policy Systems");
  assert.match(notFound.description, /could not be found/);
  const descriptions = [...Object.values(pages), notFound].map(({ description }) => description);
  assert.equal(
    new Set(descriptions).size,
    descriptions.length,
    "SEO descriptions should reflect their own pages rather than reuse one template",
  );
});

test("APS contact feedback uses company voice without forcing it into form errors", () => {
  const contact = readFileSync(new URL("../src/pages/Contact.tsx", import.meta.url), "utf8");
  const contactRequest = readFileSync(new URL("../src/components/contactRequest.ts", import.meta.url), "utf8");
  const validation = contact.slice(contact.indexOf("function validate"), contact.indexOf("async function sendContact"));

  assert.match(contact, /Thank you\. We'll reply by email\./);
  assert.match(contact, /We use what you send only to reply to you\./);
  // Sending the form is the one action on the site, so the terms are stated and linked beside the button.
  assert.match(contact, /By sending this message you agree to the <Link[^>]*to="\/terms">terms of use<\/Link>/);
  assert.match(contact, /Message not sent/);
  assert.match(contact, /Delivery not confirmed/);
  assert.match(contactRequest, /Your message could not be sent\./);
  assert.match(validation, /Enter your name\./);
  assert.match(validation, /Enter your work email\./);
  assert.match(validation, /Choose a topic\./);
  assert.doesNotMatch(validation, /\b(?:we|our|us)\b/i, "short validation instructions may stay neutral");
});

test("APS has no software service and never says it builds working software", () => {
  // Owner, Nov 27, 2026: "Applied policy systems can't say things about building software until
  // we're actually linking to some kind of working software." Nov 28, 2026: "Building working
  // software makes me sound weird." The Tools page shows the software instead.
  assert.ok(!SERVICES.some(({ id }) => id === "prototypes"));
  const nonToolCopy = [
    // The section ids stay as they are: they are page anchors, not visible copy.
    JSON.stringify(SERVICES.map(({ id: _anchor, ...copy }) => copy)),
    JSON.stringify(Object.values(APS_METADATA.pages)),
    // The tool pages under pages/tools are the same code as grahamoneill.com's, checked by their own tests.
    ...["Home", "Services", "About", "Contact", "Tools"].map((name) =>
      readFileSync(new URL(`../src/pages/${name}.tsx`, import.meta.url), "utf8")),
  ].join("\n");
  assert.doesNotMatch(nonToolCopy, /working software|build(?:s|ing)? (?:the )?(?:software|tools?)|line of code/i);
  assert.doesNotMatch(nonToolCopy, /\b(?:prototypes?|toys?|synthetic|tenants?|demos?)\b/i);
  assert.doesNotMatch(nonToolCopy, /[\u2013\u2014]/, "new copy uses no en or em dashes");
  assert.doesNotMatch(nonToolCopy, /\bstates?\b/, "say jurisdiction, agency or Maryland, not state");
});


test("APS tool pages speak about the tools and the company, not the founder", () => {
  // Dec 5, 2026: the founder's own story lives on grahamoneill.com; the APS tool pages say much less about him.
  const pages = ["Tools.tsx", ...["benefits-by-immigration-status", "plain-language-public-benefits-glossary", "medical-exemption-form-checker",
    "tax-credits-and-benefits-screening", "tax-credits-and-benefits-screening-results", "tax-credits-and-benefits-screening-household"].map((name) => `tools/${name}.tsx`)];
  for (const page of pages) {
    const source = readFileSync(new URL(`../src/pages/${page}`, import.meta.url), "utf8");
    assert.doesNotMatch(source, /founder|Graham|O'Neill|Campaign for Working Families/, `${page} talks about the founder`);
    assert.doesNotMatch(source, /\b(?:I built|I checked|I read|I trained|Why I)\b|\bmy (?:SNAP|tool|platform)/, `${page} uses the first person singular`);
  }
});

test("Tools gives every tool a plain purpose line, and the form checker centers on the least paperwork", () => {
  // Dec 5, 2026: each tool on Tools says what problem it solves and how it lowers the burden, as on grahamoneill.com.
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const rows = tools.match(/^ {4}id: 'tool-/gm) ?? [];
  const purposes = tools.match(/^ {4}purpose: '(?:[^'\\]|\\.)+',$/gm) ?? [];
  assert.equal(purposes.length, rows.length, "one purpose line for each tool");
  assert.match(tools, /<p className="tools-purpose">\{tool\.purpose\}<\/p>/);
  assert.match(tools, /This shows the least paperwork the federal rules require, with a model form and a short letter/);
  assert.match(APS_METADATA.pages["/tools/medical-exemption-form-checker"].description, /needs a SNAP or Medicaid medical exemption form/);
});

test("The policy tool goes by the grahamoneill.com name, Tax and Benefits Policy Navigator", () => {
  // Dec 5, 2026: "Living Policy Manual" became "Tax and Benefits Policy System", then "Tax and Benefits Policy Navigator".
  // Dec 6, 2026 the APS site used "Tax and benefits policy system". Dec 12, 2026: the owner chose the grahamoneill.com
  // tool names for both sites ("I agree with all of them in full"), so APS uses "Tax and Benefits Policy Navigator".
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  assert.match(tools, /name: 'Tax and Benefits Policy Navigator',/);
  assert.match(tools, /testId: 'link-tool-policy-navigator-run',/);
  assert.match(privacy, /The Tax and Benefits Policy Navigator runs on its own site/);
  const sourceFiles = (readdirSync(new URL("../src", import.meta.url), { recursive: true }) as string[])
    .filter((name) => /\.(?:tsx?|json|css|html)$/.test(name));
  for (const name of [...sourceFiles.map((file) => `../src/${file}`), "../index.html"]) {
    const text = readFileSync(new URL(name, import.meta.url), "utf8");
    assert.doesNotMatch(text, /Living Policy Manual|tool-policy-manual|tool-policy-system/i, `${name} still uses an old name`);
    // The hosted address keeps the repository's name, so only the spoken name is checked.
    assert.doesNotMatch(text, /benefits policy system\b|POLICY_SYSTEM/i, `${name} still uses an old name`);
  }
});

test("Every tool keeps the grahamoneill.com name, address and ids", () => {
  // Dec 12, 2026: the owner chose the grahamoneill.com tool names for both sites. Each site describes a tool in its own
  // voice, so only the names, page addresses, row ids and test ids are checked here.
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const rows: Array<[string, string, string]> = [
    ["tool-screening", "Tax Help and Benefits in One Visit", "link-tool-tax-credits-run"],
    ["tool-immigration-status", "Benefits by Immigration Status", "link-tool-immigration-status-run"],
    ["tool-form-checker", "Medical Exemption Form Checker", "link-tool-form-checker-run"],
    ["tool-plain-language-glossary", "Plain Language Benefits Glossary", "link-tool-plain-language-glossary-run"],
    ["tool-policy-navigator", "Tax and Benefits Policy Navigator", "link-tool-policy-navigator-run"],
    ["tool-quality-control", "Benefits Quality Control System", "link-tool-quality-control-run"],
    ["tool-partner-change-reporting", "Community Partner Reporting System", "link-tool-partner-change-reporting-run"],
  ];
  assert.doesNotMatch(tools, /Benefits Program Case System/);
  for (const [id, name, testId] of rows) {
    const row = tools.slice(tools.indexOf(`id: '${id}'`));
    assert.ok(tools.includes(`id: '${id}'`), `${id} is a row`);
    assert.match(row, new RegExp(`^id: '${id}',\\s+name: '${name}',`), `${id} is named ${name}`);
    assert.ok(row.includes(`testId: '${testId}'`), `${id} keeps ${testId}`);
  }
  for (const slug of ["tax-credits-and-benefits-screening", "benefits-by-immigration-status", "medical-exemption-form-checker", "plain-language-public-benefits-glossary"]) {
    assert.ok(tools.includes(`href: '/tools/${slug}'`), `/tools/${slug} is a Tools page address`);
  }
  const retired = /Screen a family|screen-a-family|Look up benefits by|look-up-benefits|Check a medical exemption form|check-a-medical-exemption-form|Plain language for tax and benefits|plain-language-for-tax-and-benefits|Report work hours and exemptions|work-hours-reporting/;
  const sourceFiles = (readdirSync(new URL("../src", import.meta.url), { recursive: true }) as string[])
    .filter((name) => /\.(?:tsx?|json|css|html|js)$/.test(name));
  for (const name of sourceFiles) {
    assert.doesNotMatch(readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8"), retired, `src/${name} still uses a retired tool name`);
  }
});

test("the front page speaks as the firm, links only working tools and keeps to the owner's site rules", async () => {
  const { HOME_TOOLS } = await import("../src/content/home-tools.ts");
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const text = `${home}\n${readFileSync(new URL("../src/content/home-tools.ts", import.meta.url), "utf8")}`;
  // Dec 6, 2026 owner rules: no tool is a demo, no example jurisdiction is Maryland, the firm never says it is
  // "building working software", the founder is not named, and no personal email appears.
  assert.doesNotMatch(text, /\bdemos?\b|demonstrat/i);
  assert.doesNotMatch(text, /Maryland/);
  assert.doesNotMatch(text, /building working software/i);
  assert.doesNotMatch(text, /Graham|founder|\bI've\b|\bI\b(?! \w+\.)/);
  assert.doesNotMatch(text, /@gmail\.com|graham@/i);
  // H.R. 1 is named once, as a sourced example, and does not carry the headline.
  assert.equal((home.match(/H\.R\.(?: |&nbsp;)1/g) ?? []).length, 1);
  assert.match(home, /href=\{PUBLIC_LAW\}/);
  assert.match(home, /congress\.gov\/119\/plaws\/publ21\/PLAW-119publ21\.htm/);
  assert.match(home, /Free Tax Prep Roundtable/);
  assert.match(home, /VITA Tax Preparation Practice Site/);
  assert.doesNotMatch(home.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? "", /H\.R\./);
  // Every tool the page lists is a tool on the Tools page, at the same address.
  assert.equal(HOME_TOOLS.length, 7);
  for (const tool of HOME_TOOLS) {
    assert.ok(tools.includes(`name: '${tool.name}'`), `${tool.name} is on the Tools page`);
    assert.ok(tools.includes(`href: '${tool.href}'`), `${tool.href} is the Tools page address`);
  }
});

test("Tools lists partner change reporting at its live address, with its sample records named", () => {
  // Dec 6, 2026: the owner asked to add partner change reporting to the Tools page ("Add it now").
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  // Dec 12, 2026: tool addresses are backend settings (server/toolLinks.ts), not constants in the page.
  const links = readFileSync(new URL("../server/toolLinks.ts", import.meta.url), "utf8");
  // Dec 19, 2026: cpvp.appliedpolicysystems.com has no DNS record; the tool answers at verify.appliedpolicysystems.com.
  // Dec 26, 2026: the link opens the Apply page, the part a visitor can use with no sign-in.
  assert.match(links, /partnerReporting: "https:\/\/verify\.appliedpolicysystems\.com\/apply",/);
  assert.match(tools, /linkId: 'partnerReporting',/);
  assert.doesNotMatch(tools, /https:\/\/[a-z.-]+\.(appliedpolicysystems\.com|onrender\.com|vercel\.app)/);
  assert.match(tools, /name: 'Community Partner Reporting System',/);
  assert.match(tools, /The organizations, cases and keys are sample records/);
  assert.doesNotMatch(tools, /vercel\.app/);
  assert.match(privacy, /The Community Partner Reporting System runs on its own site/);
  // Dec 8, 2026: the owner moved the link to the tool's own address, which is served by Railway, so the
  // Privacy page names Railway as its host and Neon as the home of its data.
  assert.match(privacy, /The Community Partner Reporting System runs on its own site, hosted by Railway, with its data in a database hosted by\s+Neon\./);
  assert.match(privacy, /and Railway receives the same\s+standard request details/);
  // Dec 19, 2026: navigator.appliedpolicysystems.com and qc.appliedpolicysystems.com point to Railway in DNS, so the
  // Privacy page names Railway for both and no longer says the quality control system is offline.
  assert.ok(privacy.includes("The Tax and Benefits Policy Navigator runs on its own site, hosted by Railway."));
  assert.ok(privacy.includes("The Benefits Quality Control System runs on its own site, hosted by Railway."));
  assert.ok(!privacy.includes("Vercel"));
  assert.ok(!privacy.includes("offline, so this site does not link to it"));
  assert.ok(!privacy.includes("Render"));
  assert.ok(!tools.includes("The public copy runs on a"));
});

test("Privacy explains local tool downloads and safe Rules API share links", () => {
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  assert.match(privacy, /The glossary, the planner and the two calculators keep nothing\./);
  assert.doesNotMatch(privacy, /which checklist items you ticked/);
  assert.match(privacy, /Files you download or print from these tools stay on\s+your device and are not sent to us\./);
  assert.match(privacy, /The Benefits by Immigration Status summary includes the status you selected/);
  assert.match(privacy, /Anyone with\s+access to the downloaded file can read it\./);
  assert.match(privacy, /Copied settings links leave out typed search text and household facts\./);
});

test("Tools rows state only what the tools do: program scope, SNAP limits, policy navigator note and VITA previews", () => {
  // Dec 11, 2026: each claim below was checked against the tool's data or code.
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  assert.match(tools, /any earned income tax credit their jurisdiction offers where the rules support it/);
  assert.match(tools, /Which of 19 federal programs a person may qualify for since H\.R\. 1 and T\.D\. 10064, based on the code on their card\./);
  assert.match(tools, /Seven jurisdictions add their own rules for Medicaid and CHIP, SNAP and TANF; New York City follows New York rules, and Philadelphia follows Pennsylvania rules\./);
  assert.match(tools, /Agency quality control reviewers, supervisors and payment accuracy teams/);
  // Dec 19, 2026: the screening reads each jurisdiction's utility allowance where the shared rules hold it.
  assert.match(tools, /SNAP estimates include standard utility allowances where the shared rules hold them\./);
  assert.doesNotMatch(tools, /read-only|10 jurisdictions|how 9 jurisdictions change the answer/);
  assert.match(tools, /for federal rules and the jurisdictions it covers\./);
  const partner = tools.slice(tools.indexOf("id: 'tool-partner-change-reporting'"));
  assert.match(partner, /where: OWN_SITE,/);
  assert.match(partner, /volunteer tax help \(VITA\) workflow/);
  assert.match(partner, /previews of the federal return and the jurisdiction return\. The previews are not ready to file\./);
  assert.match(partner, /the tax return fields are real fields/);
  // Dec 22, 2026: both sites avoid a total because the application list depends on the household's location.
  assert.doesNotMatch(partner, /\b41\b/);
  // Dec 26, 2026: the live Apply page (checked that day) offers six programs for a made-up agency (SNAP, Medicaid, WIC,
  // school meals, LIHEAP and Lifeline), asks about bills for SNAP within 7 days, and says nothing entered is saved. It
  // offers no tax credits and no Philadelphia programs, as grahamoneill.com's Tools row also says.
  assert.ok(partner.includes("can apply for six programs at once, including SNAP, Medicaid, WIC and heating help"));
  assert.ok(partner.includes("whether SNAP can come within 7 days"));
  assert.doesNotMatch(partner.slice(0, partner.indexOf("purpose:")), /tax credits|Philadelphia/);
  assert.ok(partner.includes("Anyone can try the application with a made-up agency, and nothing typed there is saved."));
  assert.ok(partner.includes("The API directory is\n          open to anyone too."));
  assert.ok(!partner.includes("anyone can send a report"));
  const privacyPage = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  assert.ok(privacyPage.includes("Its application\n          for benefits uses a made-up agency, and nothing you enter there is saved or sent to an agency."));
  assert.ok(!privacyPage.includes("can see what you send"));
  assert.doesNotMatch(partner, /quiet spell|Maryland/);
  // Dec 27, 2026: external tools on their own sites each say OWN_SITE (Policy Navigator, Free Tax Prep Roundtable, VITA Tax Preparation Practice Site, Partner Reporting, Quality Control).
  assert.equal((tools.match(/where: OWN_SITE,/g) ?? []).length, 5);
});

// Dec 25, 2026: H.R. 11270 (signed Dec. 23, 2026), sec. 4102, starts the SNAP State cost share in fiscal year 2030, uses the
// payment error rate from the third fiscal year before, and strikes P.L. 119-21's later start for the highest error rates.
test("every page that dates the SNAP cost share uses fiscal year 2030, never the old start", () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
  const pages = {
    services: read("../src/content/services.ts"),
    tools: read("../src/pages/Tools.tsx"),
    guide: read("../src/pages/guides/guardrails-that-protect-access.tsx"),
  };
  Object.entries(pages).forEach(([name, text]) => {
    assert.match(text, /fiscal year 2030/, `${name} gives the new start`);
    assert.match(text, /fiscal year 2027/, `${name} names the year whose error rate counts first`);
    assert.doesNotMatch(text, /October 2027|one (?:or|to) two years later/, `${name} drops the old start`);
  });
  assert.match(pages.guide, /H\.R\. 11270, sec\. 4102/);
  assert.match(pages.services, /through June 30, 2027/, "services names the Medicaid hold-off");
});

test("the privacy page names each tool that asks the rules service, and the page tests open every page", () => {
  // Dec 25, 2026: the privacy page named only the screening, though the immigration lookup asks the same service.
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  const callers = (readdirSync(new URL("../src/tools", import.meta.url), { recursive: true }) as string[])
    .filter((name) => /\.js$/.test(name))
    .filter((name) => /loadPinned\(\{/.test(readFileSync(new URL(`../src/tools/${name}`, import.meta.url), "utf8")));
  assert.deepEqual([...new Set(callers.map((name) => name.split(/[\\/]/)[0]))].sort(), ["benefit-and-tax-rules", "benefits-by-immigration-status"]);
  assert.match(privacy, /the screening, the pay-change\s+calculator and the immigration status lookup each ask the rules service/);
  // The accessibility page says the tests open every page at phone, tablet and desktop widths.
  const pageTests = readFileSync(new URL("./browser-pages.test.mjs", import.meta.url), "utf8");
  for (const path of Object.keys(APS_METADATA.pages)) assert.ok(pageTests.includes(`'${path}'`), `the page tests skip ${path}`);
});

test("public summaries do not promise inactive mailbox cleanup or stale tool counts", () => {
  const home = readFileSync(new URL("../src/pages/Home.tsx", import.meta.url), "utf8");
  const metadata = readFileSync(new URL("../src/content/page-metadata.ts", import.meta.url), "utf8");
  const privacy = readFileSync(new URL("../src/pages/Privacy.tsx", import.meta.url), "utf8");
  assert.match(home, /Free Tax Prep Roundtable[\s\S]*VITA Tax Preparation Practice Site[\s\S]*policy lookup[\s\S]*partner reporting and SNAP quality control/);
  assert.doesNotMatch(home, /Benefits Program Case System/);
  assert.doesNotMatch(home, /Four additional systems/);
  assert.doesNotMatch(metadata, /open 3 tools on their own sites/);
  assert.match(metadata, /the status of the planned inbox cleanup/);
  assert.match(privacy, /Mailbox cleanup status is unverified/);
  assert.match(privacy, /cannot currently verify whether cleanup is installed or enabled/);
  assert.match(privacy, /If installed and used, the script stores matching Gmail thread IDs and message timestamps, plus flags showing\s+whether cleanup is active and whether a dry run completed/);
  assert.match(privacy, /does not store message bodies, header values,\s+names or email addresses/);
  assert.match(privacy, /If authorized, its Gmail permission applies to the whole mailbox and includes reading, composing and sending\s+messages/);
  assert.match(privacy, /only modifies matching, labeled\s+conversations/);
  assert.match(privacy, /Gmail normally removes messages from Trash after 30 more days/);
  assert.match(privacy, /reply that arrives\s+after that final check could still be moved/);
  assert.doesNotMatch(privacy, /retain the email for up to 90 days and then\s+delete it/);
});

test("the screening page OTHER_TOOLS list matches Tools.tsx in exact order", () => {
  const tools = readFileSync(new URL("../src/pages/Tools.tsx", import.meta.url), "utf8");
  const screening = readFileSync(new URL("../src/pages/tools/tax-credits-and-benefits-screening.tsx", import.meta.url), "utf8");
  const toolEntries = [...tools.matchAll(/^\s{4}id: '(tool-[^']+)',\n\s{4}name: '([^']+)',/gm)]
    .map(([, id, name]) => `${id}:${name}`)
    .filter((entry) => !entry.startsWith("tool-screening:"));
  const otherBlock = screening.slice(screening.indexOf("const OTHER_TOOLS = ["), screening.indexOf("];", screening.indexOf("const OTHER_TOOLS = [")));
  const otherEntries = [...otherBlock.matchAll(/\{ id: '(tool-[^']+)', name: '([^']+)',/g)]
    .map(([, id, name]) => `${id}:${name}`);
  assert.deepEqual(otherEntries, toolEntries);
});
