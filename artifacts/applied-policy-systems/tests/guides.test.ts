import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { GUIDES, guidePath } from '../src/content/guides.ts';
import { APS_METADATA } from '../src/content/page-metadata.ts';
import { SERVICES } from '../src/content/services.ts';

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

/** Government publishers, here and abroad, whose official pages the guides quote. */
const OFFICIAL_HOSTS = new Set([
  'www.ecfr.gov',
  'www.usda.gov',
  'www.fns.usda.gov',
  'www.medicaid.gov',
  'www.whitehouse.gov',
  'nvlpubs.nist.gov',
  'www.hhs.gov',
  'www.federalregister.gov',
  'www.govinfo.gov',
  'www.irs.gov',
  'www.dol.gov',
  'pages.nist.gov',
  'downloads.regulations.gov',
  'www.governor.ks.gov',
  'content.govdelivery.com', // The Kansas Governor's office posts Executive Order 26-08 here.
  'www.kansastag.gov',
  'www.ombudsman.gov.au',
  'www.mas.gov.sg',
  'www.moneysense.gov.sg',
  'pair.gov.sg',
  'x-road.global',
  'www.eesti.ee',
  'diia.gov.ua',
  'www.ontario.ca',
]);

/**
 * The named non-government pages linked from guides. AP carries the Social Security Administration's statement, which
 * the agency gave to reporters. The owner named the Carnegie paper as a source (Dec 26, 2026) and added the companion
 * essay on grahamoneill.com for the recipient security guide (Jan 1, 2027).
 */
const OTHER_SOURCES = new Set([
  'https://apnews.com/article/90ae60c2ee614593815484c1bacf6930',
  'https://carnegieendowment.org/research/2026/12/load-bearing-a-resilience-agenda-for-ai-use-in-critical-infrastructure',
  'https://grahamoneill.com/notes/when-a-benefits-system-goes-down',
]);

/**
 * A web address written in the source, up to the quote, bracket or space that ends it.
 * Matches "https://www.ecfr.gov/current/title-7/section-273.2" in "'https://www.ecfr.gov/current/title-7/section-273.2'";
 * rejects "ecfr.gov/current" (no scheme). Try it: https://regex101.com/?regex=https%3F%3A%2F%2F%5B%5E%5Cs'%22%60)%7D%5D%2B&flavor=javascript
 */
const WEB_ADDRESS = /https?:\/\/[^\s'"`)}]+/g;

/** Text the guides must not contain: retired or wrong source details, personal links and banned wording. */
const NOT_IN_GUIDES = [
  'fna.usda.gov',
  'November 16, 2026',
  'law.cornell.edu',
  'docs.google.com',
  'drive.google.com',
  'Maryland',
  'synthetic',
  'building working software',
];

test('every guide has a route, its own metadata, a sitemap entry and a page', () => {
  const app = read('../src/App.tsx');
  const loaders = read('../src/routes/loaders.ts');
  const sitemap = read('../public/sitemap.xml');
  const pages = APS_METADATA.pages as Record<string, { title: string; description: string } | undefined>;
  assert.ok(pages['/guides'], 'the Guides page has metadata');
  GUIDES.forEach(({ slug, title }) => {
    const path = guidePath(slug);
    assert.ok(pages[path]?.title.startsWith(title.split(',')[0]), `${path} has metadata titled after the guide`);
    assert.ok(app.includes(`'${path}':`), `${path} is routed`);
    assert.ok(loaders.includes(`import('../pages/guides/${slug}')`), `${path} loads its own page`);
    assert.ok(sitemap.includes(`https://appliedpolicysystems.com${path}</loc>`), `${path} is in the sitemap`);
  });
});

test('guides cite official sources and two named others, and keep personal and stale links out', () => {
  const text = ['guide-parts', ...GUIDES.map(({ slug }) => slug)]
    .map((name) => read(`../src/pages/guides/${name}.tsx`))
    .join('\n');
  const urls = text.match(WEB_ADDRESS) ?? [];
  assert.ok(urls.length > 0, 'the guides link their sources');
  urls.forEach((url) => {
    const { protocol, hostname } = new URL(url);
    assert.equal(protocol, 'https:', `${url} uses https`);
    assert.ok(OFFICIAL_HOSTS.has(hostname) || OTHER_SOURCES.has(url), `${url} is an official source`);
  });
  NOT_IN_GUIDES.forEach((phrase) => {
    assert.ok(!text.toLowerCase().includes(phrase.toLowerCase()), `the guides do not contain "${phrase}"`);
  });
});

test('each service and the matching tool rows link to a guide', () => {
  SERVICES.forEach((service) => {
    assert.ok(service.guides.length > 0, `${service.id} links a guide`);
    service.guides.forEach((linked) => assert.ok(GUIDES.some(({ slug }) => slug === linked), `${service.id} links a real guide`));
  });
  const tools = read('../src/pages/Tools.tsx');
  assert.ok(tools.includes("guides: ['verify-what-the-rules-require'],"));
  assert.ok(tools.includes("guides: ['prwora-final-rule-operational-readiness'],"));
  assert.ok(tools.includes("guides: ['snap-fy2027-admin-match-and-error-rate-triage', 'guardrails-that-protect-access'],"));
  // These lines match grahamoneill.com's Tools page (Dec 19, 2026).
  // Dec 19, 2026: the policy navigator runs on Railway's paid Hobby plan, so no row says "free host".
  assert.ok(!tools.includes("free host"));
  assert.ok(tools.includes("action: 'Open the quality control system',"));
  assert.ok(tools.includes("const OWN_SITE = 'Opens on its own site.';"));
  assert.ok(read('../src/components/Layout.tsx').includes("{ to: '/guides', label: 'Guides' },"));
});

// Dec 25, 2026: the eight contract checks. Each rule was read at its source that day. H.R. 11270, sec. 4112 is a pilot in
// "not more than 5 States", and seven activities stay closed to its contractors.
test('the vendor contract guide has eight checks, a matching checklist, and marks advice and the pilot', () => {
  const text = read('../src/pages/guides/checks-to-write-into-a-vendor-contract.tsx');
  const prose = text.replace(/\s+/g, ' ');
  assert.equal(text.match(/<Check\n/g)?.length, 8, 'eight checks');
  assert.equal(text.match(/^ {4}requirement: /gm)?.length, 8, 'eight checklist rows');
  assert.equal(text.match(/<Rule>/g)?.length, 8, 'every check shows its rule');
  assert.ok(prose.includes('Only in a new SNAP pilot: '));
  assert.ok(prose.includes('pilots in up to 5 States'));
  assert.ok(prose.includes("don't write its terms into the contract"));
  assert.ok(prose.includes('No rule makes an agency score its own reviews at $0.'));
  assert.ok(prose.includes('through December 31, 2028') && prose.includes("'June 30, 2027'") && prose.includes("'October 2029'"));
  // 42 CFR 435.559(a) sets the start and 435.560(c) the latest end of an exemption. 7 CFR 273.12(a)(5)(vi) lets SNAP leave
  // alone a change reported to another program that does not act on it, before the two methods for other changes.
  assert.ok(prose.includes("cfr42('435.559', '(a)')") && prose.includes("cfr42('435.560', '(c)')"));
  assert.ok(prose.includes('"need not act if the household reports a change for another public assistance program in which it is participating"'));
  assert.ok(400 * 4.3 === 1720 && 1720 - 400 * 4 === 120, 'the pay example adds up');
  assert.deepEqual(SERVICES.find(({ id }) => id === 'requirements')?.guides, ['checks-to-write-into-a-vendor-contract', 'guardrails-that-protect-access']);
});

// Dec 26, 2026: each figure and date was read at its source that day. The EBT card rule is a proposal, its two-year
// timeline is only in the preamble, and Kansas says data "may" have been accessed. The owner asked for ASCII punctuation.
test('the recipient security guide has 17 tested requirements, dated facts and marks proposals and advice', () => {
  const slug = 'recipient-security-vendor-continuity-and-fair-ai';
  const text = read(`../src/pages/guides/${slug}.tsx`);
  const prose = text.replace(/\s+/g, ' ');
  assert.equal(text.match(/^ {8}must: /gm)?.length, 17, '17 requirements');
  assert.equal(text.match(/^ {8}test: /gm)?.length, 17, 'each has a test');
  assert.equal(text.match(/^ {8}basis: /gm)?.length, 17, 'each has its source or says it is advice');
  const listed = GUIDES.find((item) => item.slug === slug);
  assert.ok(listed, 'the guide is on the Guides page');
  assert.ok(listed.summary.startsWith('17 requirements'));
  assert.ok(APS_METADATA.pages[guidePath(slug)].description.startsWith('17 requirements'));
  assert.equal(listed.title, 'Recipient-Side Security, Vendor Continuity, and Fair AI: Checkable Requirements for State Benefits Systems');
  // Printable ASCII and line breaks only: no curly quotes, en dashes or em dashes.
  assert.doesNotMatch(text + listed.title + listed.summary, /[^\x20-\x7e\n]/);
  ['$1.551 billion', '$291.3 million', '$159.3 million', 'July 1, 2018 to December 9, 2026', 'all 105 counties', 'Comments on the proposed rule closed December 22, 2026',
    'in the preamble, but not in the rule text', 'gives no date', 'may be affected', 'price them as options until it is final', 'The rest is our advice', 'Let staff use a safe contact'].forEach((fact) => assert.ok(prose.includes(fact), fact));
  // From closing public access on December 8 to the separate path on December 19 and the order on December 21.
  assert.ok(prose.includes('December 19, 11 days after') && prose.includes('order 13 days after'));
  assert.equal(text.match(/\{PROPOSED\}/g)?.length, 4, 'each EBT card requirement cites the proposal');
  assert.ok(prose.includes('Calculation is not authorization.') && prose.includes('Roles in a simulation are not real authentication.'));
  ['/tools/source-changes', '/tools/plain-language-public-benefits-glossary', '/terms'].forEach((path) => assert.ok(text.includes(`to="${path}"`), path));
  const companionUrl = 'https://grahamoneill.com/notes/when-a-benefits-system-goes-down';
  assert.equal(text.split(companionUrl).length - 1, 1, 'links once to the companion essay');
  assert.ok(prose.includes('Background and further reading'), 'includes Background and further reading heading');
});

test('the Medicaid community engagement guide stays plain ASCII and covers core citations, dates and vacatur', () => {
  const slug = 'medicaid-community-engagement-operational-readiness';
  const text = read(`../src/pages/guides/${slug}.tsx`);
  const prose = text.replace(/\s+/g, ' ');
  const listed = GUIDES.find((item) => item.slug === slug);
  assert.ok(listed, 'the guide is on the Guides page');
  assert.doesNotMatch(text + listed.title + listed.summary + listed.forWhom, /[^\x20-\x7e\n]/);
  [
    '435.550', '435.551', '435.552', '435.553', '435.554', '435.555',
    '435.556', '435.557', '435.558', '435.559', '435.560', '435.561',
    '435.562', '435.563',
  ].forEach((section) => assert.ok(prose.includes(`435.${section.slice(4)}`), `cites 42 CFR ${section}`));
  [
    '42 CFR 435.550',
    '$580',
    'January 1, 2027',
    'June 30, 2027',
    'December 31, 2028',
    'January 1, 2028',
    'Massachusetts v. Oz',
    'SMD #26-006',
    '91 FR 33348-33482',
    '91 FR 39028',
  ].forEach((fact) => assert.ok(prose.includes(fact), `includes ${fact}`));
  ['/tools/medical-exemption-form-checker', '/guides/verify-what-the-rules-require'].forEach((path) =>
    assert.ok(text.includes(`to="${path}"`), `links to ${path}`),
  );
});

test('the FY 2027 SNAP triage guide stays plain ASCII, ranks six changes and marks the ratings as judgment', () => {
  const slug = 'snap-fy2027-admin-match-and-error-rate-triage';
  const text = read(`../src/pages/guides/${slug}.tsx`);
  const prose = text.replace(/\s+/g, ' ');
  const listed = GUIDES.find((item) => item.slug === slug);
  assert.ok(listed, 'the guide is on the Guides page');
  assert.equal(GUIDES.length, 8);
  // 7 CFR 273.13(a)(2), read December 31, 2026: every item an adequate adverse action notice explains.
  ['fair hearing', 'phone number', 'whether benefits can continue', 'overissuance', 'free legal representation'].forEach((item) =>
    assert.ok(prose.includes(item), `the notice check covers ${item}`));
  assert.doesNotMatch(text + listed.title + listed.summary + listed.forWhom, /[^\x20-\x7e\n]/);
  assert.equal(text.match(/^ {10}\['[1-6]\. /gm)?.length, 6, 'six ranked changes');
  ['Sources checked date: December 31, 2026.', 'October 1, 2026', '25 percent', '75 percent', 'fiscal year 2030', 'not measured results',
    '/guides/checks-to-write-into-a-vendor-contract', '/guides/guardrails-that-protect-access#seven-measures'].forEach((fact) => assert.ok(prose.includes(fact), fact));
  ['guardrails-that-protect-access', 'verify-what-the-rules-require'].forEach((from) =>
    assert.ok(read(`../src/pages/guides/${from}.tsx`).includes(`to="${guidePath(slug)}"`), `${from} links the triage guide`));
});

test('the consolidated AI guide keeps plain ASCII, expected anchors, GoodPractice placement and security citations', () => {
  const slug = 'guardrails-that-protect-access';
  const text = read(`../src/pages/guides/${slug}.tsx`);
  const listed = GUIDES.find((item) => item.slug === slug);
  assert.ok(listed, 'the guide is on the Guides page');
  assert.doesNotMatch(text + listed.title + listed.summary + listed.forWhom, /[^\x20-\x7e\n]/);
  ['id="seven-guardrails"', 'id="seven-measures"', 'id="vendor-questions"'].forEach((anchor) =>
    assert.ok(text.includes(anchor), `includes ${anchor}`));
  const ruleBlocks = [...text.matchAll(/<Rule>[\s\S]*?<\/Rule>/g)].map((m) => m[0]);
  const goodPracticeBlocks = [...text.matchAll(/<GoodPractice>[\s\S]*?<\/GoodPractice>/g)].map((m) => m[0]);
  assert.ok(goodPracticeBlocks.some((block) => block.includes('29 CFR 1607.4')), '29 CFR 1607.4 is inside GoodPractice');
  assert.ok(ruleBlocks.every((block) => !block.includes('29 CFR 1607.4')), '29 CFR 1607.4 is not inside Rule');
  ['7 CFR 272.1', '42 CFR 431.300', 'HIPAA', 'MARS-E', 'Publication 1075', 'OMB M-25-22'].forEach((citation) =>
    assert.ok(text.includes(citation), `cites ${citation}`));
});
