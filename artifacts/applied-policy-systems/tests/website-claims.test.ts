import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { claimText, getClaim, validateOutcomeClaimFreshness } from '@workspace/website-claims';
import { PROOF } from '../src/content/proof.ts';

test('APS source-verified proof outcomes require manual review within the shared window', () => {
  const id = 'results.sunbucks-enrolled';
  const claim = { ...getClaim(id), reviewedAt: '2026-11-13' };
  const claims = { [id]: claim };
  assert.deepEqual(validateOutcomeClaimFreshness(new Date('2027-11-13T23:59:59Z'), claims), []);
  assert.match(
    validateOutcomeClaimFreshness(new Date('2027-11-14T00:00:00Z'), claims)[0],
    /overdue: results\.sunbucks-enrolled/,
  );
  assert.equal(claim.status, 'source_verified');
  assert.equal(claim.reviewedAt, '2026-11-13');
});

test('APS proof uses the shared register values and source links', () => {
  assert.equal(PROOF[0].figure, claimText('results.sunbucks-enrolled'));
  assert.ok(PROOF[0].context.includes(claimText('results.sunbucks-households')));
  assert.equal(PROOF[0].source, getClaim('results.sunbucks-households').sources[0].url);
  assert.equal(PROOF[1].figure, claimText('results.navigator-count'));
  assert.ok(PROOF[1].context.includes(claimText('results.navigator-cohort-year')));
  assert.equal(PROOF[1].source, getClaim('results.navigator-count').sources[0].url);
  assert.equal(PROOF[2].figure, claimText('results.yepi-refunds', 'compact'));
  assert.ok(PROOF[2].context.includes(claimText('results.yepi-returns')));
  assert.ok(PROOF[2].context.includes(`${claimText('results.yepi-sites')} City-sponsored sites`));
  assert.ok(PROOF[2].context.includes(claimText('results.yepi-refunds', 'exact')));
  assert.ok(PROOF[2].context.includes(claimText('results.yepi-eitc-refunds')));
  assert.ok(PROOF[2].context.includes(claimText('results.yepi-fees-avoided')));
  // The two provider splits repeated the Philadelphia tile, so Home shows three results.
  assert.equal(PROOF.length, 3);
});

test('APS labels owner-reported context separately from source-verified outcomes', () => {
  const about = readFileSync(new URL('../src/pages/About.tsx', import.meta.url), 'utf8');
  assert.equal(getClaim('results.navigator-count').status, 'source_verified');
  assert.equal(getClaim('results.navigator-cash-match').status, 'user_reported');
  assert.ok(!PROOF[1].context.includes(claimText('results.navigator-cash-match')));
  // The owner-reported cash match appears only as the application he wrote, never as a cohort result.
  assert.match(about, /writing the application for up to \$\{claimText\("results\.navigator-cash-match"\)\} in Maryland cash match/);
});

test('Philadelphia citywide and provider claims keep their source scopes', () => {
  const sourceUrl = getClaim('results.yepi-sites').sources[0].url;
  const scopedClaims = [
    ['results.yepi-sites', 20, /20 City-sponsored sites/],
    ['results.yepi-eitc-refunds', 10600000, /totaling about \$10\.6 million/],
  ] as const;

  for (const [id, numericValue, scope] of scopedClaims) {
    const claim = getClaim(id);
    assert.equal(claim.status, 'source_verified', `${id} should be source-verified`);
    assert.equal(claim.numericValue, numericValue, `${id} should keep its distinct value`);
    assert.match(claim.sources[0].scope ?? '', scope, `${id} should retain its provider/city scope`);
    assert.equal(claim.sources[0].url, sourceUrl, `${id} should link to the City report`);
  }
});

test('facts shared with the portfolio hold the values both sites agreed on', () => {
  // AGENTS.md: the portfolio keeps its own copy of these facts. Change both copies together.
  const shared = {
    'career.cwf-title': 'Director of Partnerships & Virtual Tax Operations',
    'career.philadelphia-revenue-title': 'Administrator, then Director, of Taxpayer Assistance & Credit Programs',
    'career.philadelphia-mayor-title': 'Benefits Access Coordinator',
    'career.vita-sites-growth': 'from two to four',
    'career.practitioner-network-ownership':
      'took on the Taxpayer Opportunity Network when Prosperity Now stepped back from it, and still owns and runs it, with its Free Tax Preparation Roundtable list',
    'results.yepi-fees-avoided': '$7.2 million',
  } as const;
  for (const [id, display] of Object.entries(shared)) {
    assert.equal(claimText(id as keyof typeof shared), display, id);
  }
  assert.equal(getClaim('career.vita-sites-growth').status, 'user_reported');
  assert.equal(getClaim('career.vita-sites-growth').reviewedAt, '2026-11-24');
  assert.equal(claimText('career.practitioner-network-ownership', 'network'), 'Taxpayer Opportunity Network');
  assert.equal(claimText('career.practitioner-network-ownership', 'list'), 'Free Tax Preparation Roundtable list');
  assert.equal(getClaim('results.yepi-fees-avoided').status, 'source_verified');
  assert.equal(getClaim('results.yepi-fees-avoided').sources[0].url, getClaim('results.yepi-refunds').sources[0].url);
});

test('the APS build ships the published copy of each claim and no review record', async () => {
  const { publicClaimsOnly } = await import('../../../lib/website-claims/vite-public-claims.ts');
  const plugin = publicClaimsOnly();
  const moduleId = plugin.resolveId('@workspace/website-claims');
  assert.ok(moduleId, 'the claims package resolves to the published copy');
  const code = plugin.load(moduleId);
  assert.ok(code);
  for (const reviewField of ['status', 'reviewedAt', 'reviewQuestion', 'owner_reported', 'source_verified']) {
    assert.ok(!code.includes(reviewField), `published copy contains ${reviewField}`);
  }
  assert.ok(code.includes(JSON.stringify(claimText('career.experience-years'))));
  assert.ok(code.includes(getClaim('results.sunbucks-households').sources[0].url!));
});
