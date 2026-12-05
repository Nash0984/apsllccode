import assert from 'node:assert/strict';
import test from 'node:test';
import { CLAIMS, claimText, getClaim, validateOutcomeClaimFreshness } from '@workspace/website-claims';

test('source-verified outcomes require manual review within the shared window', () => {
  // Nov 27, 2026: APS pages no longer show the founder's past results; grahamoneill.com does.
  // The freshness rule still guards any outcome claim added later.
  const id = 'results.example-outcome';
  const claim = {
    ...getClaim('career.experience-years'),
    id,
    status: 'source_verified' as const,
    sources: [{ type: 'public_source' as const, label: 'Example source', url: 'https://example.org/' }],
    reviewedAt: '2026-11-13',
  };
  const claims = { [id]: claim };
  assert.deepEqual(validateOutcomeClaimFreshness(new Date('2027-11-13T23:59:59Z'), claims), []);
  assert.match(
    validateOutcomeClaimFreshness(new Date('2027-11-14T00:00:00Z'), claims)[0],
    /overdue: results\.example-outcome/,
  );
});

test('APS keeps only the founder facts its About page needs', () => {
  // Dec 4, 2026: the firm's site says much less about the founder than grahamoneill.com.
  // Career titles, results and credentials live on grahamoneill.com, so the APS register drops them.
  for (const id of Object.keys(CLAIMS)) {
    assert.match(id, /^(?:identity\.founder-name|career\.(?:experience-years|aps-founded))$/, id);
  }
});

test('facts shared with the portfolio hold the values both sites agreed on', () => {
  // AGENTS.md: the portfolio keeps its own copy of these facts. Change both copies together.
  // APS keeps only the facts its own pages use; the full career and its titles live on grahamoneill.com.
  const shared = {
    'identity.founder-name': 'Graham O\'Neill',
    'career.experience-years': '15 years',
    'career.aps-founded': 'March 2026',
  } as const;
  for (const [id, display] of Object.entries(shared)) {
    assert.equal(claimText(id as keyof typeof shared), display, id);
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
  assert.ok(code.includes(JSON.stringify(claimText('identity.founder-name'))));
});
