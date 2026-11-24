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

  assert.equal(PROOF[3].figure, claimText('results.yepi-cwf-eitc-refunds'));
  assert.ok(PROOF[3].context.includes(`${claimText('results.yepi-cwf-sites')} of the 20 City sites`));
  assert.match(PROOF[3].label, /Campaign for Working Families/);
  assert.equal(PROOF[3].source, getClaim('results.yepi-cwf-eitc-refunds').sources[0].url);

  assert.equal(PROOF[4].figure, claimText('results.yepi-pathways-eitc-refunds'));
  assert.ok(PROOF[4].context.includes(`${claimText('results.yepi-pathways-sites')} of the 20 City sites`));
  assert.match(PROOF[4].label, /Pathways PA/);
  assert.equal(PROOF[4].source, getClaim('results.yepi-pathways-eitc-refunds').sources[0].url);
});

test('APS labels owner-reported context separately from source-verified outcomes', () => {
  const about = readFileSync(new URL('../src/pages/About.tsx', import.meta.url), 'utf8');
  assert.equal(getClaim('results.navigator-count').status, 'source_verified');
  assert.equal(getClaim('results.navigator-cash-match').status, 'user_reported');
  assert.ok(!PROOF[1].context.includes(claimText('results.navigator-cash-match')));
  assert.match(about, /claimText\("results\.navigator-cash-match"\).*he reported separately from the published cohort results/);
});

test('Philadelphia citywide and provider claims keep their source scopes', () => {
  const sourceUrl = getClaim('results.yepi-sites').sources[0].url;
  const scopedClaims = [
    ['results.yepi-sites', 20, /20 City-sponsored sites/],
    ['results.yepi-cwf-sites', 19, /Campaign for Working Families.*19/],
    ['results.yepi-pathways-sites', 1, /Pathways PA.*one/],
    ['results.yepi-eitc-refunds', 10600000, /totaling about \$10\.6 million/],
    ['results.yepi-cwf-eitc-refunds', 10028938, /Campaign for Working Families/],
    ['results.yepi-pathways-eitc-refunds', 614019, /Pathways PA/],
  ] as const;

  for (const [id, numericValue, scope] of scopedClaims) {
    const claim = getClaim(id);
    assert.equal(claim.status, 'source_verified', `${id} should be source-verified`);
    assert.equal(claim.numericValue, numericValue, `${id} should keep its distinct value`);
    assert.match(claim.sources[0].scope ?? '', scope, `${id} should retain its provider/city scope`);
    assert.equal(claim.sources[0].url, sourceUrl, `${id} should link to the City report`);
  }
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
