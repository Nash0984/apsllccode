import assert from 'node:assert/strict';
import test from 'node:test';
import { claimText, getClaim } from '@workspace/website-claims';
import { PROOF } from '../src/content/proof.ts';

test('APS proof uses the shared register values and source links', () => {
  assert.equal(PROOF[0].figure, claimText('results.sunbucks-enrolled'));
  assert.ok(PROOF[0].context.includes(claimText('results.sunbucks-households')));
  assert.equal(PROOF[0].source, getClaim('results.sunbucks-households').sources[0].url);
  assert.equal(PROOF[1].figure, claimText('results.navigator-count'));
  assert.ok(PROOF[1].context.includes(claimText('results.navigator-cash-match')));
  assert.equal(PROOF[2].figure, claimText('results.yepi-refunds', 'compact'));
  assert.ok(PROOF[2].context.includes(claimText('results.yepi-returns')));
});
