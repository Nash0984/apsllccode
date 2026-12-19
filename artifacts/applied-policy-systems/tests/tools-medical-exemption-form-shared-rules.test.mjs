// The form checker's shared rules, copied from Nash0984/benefit-and-tax-rules by grahamoneill.com's
// scripts/rules-loading/copy-form-checker-rules.mjs. These tests match grahamoneill.com's tests of the same file.
// The form reader (a PDF or photo read in the browser) waits for the owner's license review of its packages.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const { CHECKS } = await import('../src/tools/medical-exemption-form-checker/form-checker.ts');
const { SHARED_RULES, RULES_FOR_CHECK, RULES_RELEASE, rulesForCheck } = await import('../src/tools/medical-exemption-form-checker/shared-rules.ts');
const plainQuote = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();

test('the checker reads the 8 shared rules, copied from a commit of the rules repository', () => {
  assert.equal(SHARED_RULES.length, 8);
  assert.equal(RULES_RELEASE.repository, 'Nash0984/benefit-and-tax-rules');
  assert.match(RULES_RELEASE.commit, /^[0-9a-f]{40}$/);
  SHARED_RULES.forEach((rule) => {
    assert.ok(rule.versions.length > 0, rule.id);
    rule.versions.flatMap((version) => version.legal_basis).forEach((source) => {
      assert.match(source.url, /^https:\/\//, rule.id);
      assert.ok(source.quote.length > 0, rule.id);
    });
  });
  assert.deepEqual(Object.keys(RULES_FOR_CHECK).sort(), CHECKS.map((check) => check.id).sort());
});

test('every word a check quotes is in the shared rule behind it', () => {
  CHECKS.forEach((check) => {
    const sources = plainQuote(rulesForCheck(check.id, '2026-12-12').flatMap(({ version }) => version.legal_basis.map((source) => source.quote)).join(' '));
    [check.rule, check.medicaid?.rule ?? ''].join(' ').match(/"[^"]+"/g)?.forEach((quoted) => {
      quoted.slice(1, -1).split('...').map((piece) => piece.trim().replace(/[. ]+$/, '')).filter(Boolean).forEach((piece) => {
        assert.ok(sources.includes(plainQuote(piece)), `${check.id}: "${piece}" is not in its shared rule`);
      });
    });
  });
});

test('the frailty check reads the version in force after the October 29, 2026 court order', () => {
  const [{ version }] = rulesForCheck('frailty', '2026-12-12');
  assert.equal(version.effective.from, '2026-10-29');
});

