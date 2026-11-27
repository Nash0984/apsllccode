import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { claimText, getClaim, validateOutcomeClaimFreshness } from '@workspace/website-claims';

test('source-verified outcomes require manual review within the shared window', () => {
  // Nov 27, 2026: APS pages no longer show the founder's past results; grahamoneill.com does.
  // The freshness rule still guards any outcome claim added later.
  const id = 'results.example-outcome';
  const claim = { ...getClaim('career.etac-start'), id, status: 'source_verified' as const, reviewedAt: '2026-11-13' };
  const claims = { [id]: claim };
  assert.deepEqual(validateOutcomeClaimFreshness(new Date('2027-11-13T23:59:59Z'), claims), []);
  assert.match(
    validateOutcomeClaimFreshness(new Date('2027-11-14T00:00:00Z'), claims)[0],
    /overdue: results\.example-outcome/,
  );
});

test('APS labels owner-reported context separately from source-verified outcomes', () => {
  const about = readFileSync(new URL('../src/pages/About.tsx', import.meta.url), 'utf8');
  assert.equal(getClaim('results.navigator-cash-match').status, 'user_reported');
  // The owner-reported cash match appears only as the application he wrote, never as a cohort result.
  assert.match(about, /writing the application for up to \$\{claimText\("results\.navigator-cash-match"\)\} in Maryland cash match/);
});

test('facts shared with the portfolio hold the values both sites agreed on', () => {
  // AGENTS.md: the portfolio keeps its own copy of these facts. Change both copies together.
  // APS keeps only the facts its own pages use; the full career and its titles live on grahamoneill.com.
  const shared = {
    'career.philadelphia-revenue-title': 'Administrator, then Director, of Taxpayer Assistance & Credit Programs',
    'career.vita-sites-growth': 'from two to four',
    'career.practitioner-network-ownership':
      'took on the Taxpayer Opportunity Network when Prosperity Now stepped back from it, and still owns and runs it, with its Free Tax Preparation Roundtable list',
  } as const;
  for (const [id, display] of Object.entries(shared)) {
    assert.equal(claimText(id as keyof typeof shared), display, id);
  }
  assert.equal(getClaim('career.vita-sites-growth').status, 'user_reported');
  assert.equal(getClaim('career.vita-sites-growth').reviewedAt, '2026-11-24');
  assert.equal(claimText('career.practitioner-network-ownership', 'network'), 'Taxpayer Opportunity Network');
  assert.equal(claimText('career.practitioner-network-ownership', 'list'), 'Free Tax Preparation Roundtable list');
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
  assert.ok(code.includes(getClaim('career.etac-start').sources[0].url!));
});
