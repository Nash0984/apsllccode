import test from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const config = JSON.parse(readFileSync(`${root}.codacy/codacy.config.json`, 'utf8'));
const codacyYaml = readFileSync(`${root}.codacy.yaml`, 'utf8');

type Pattern = { patternId: string; parameters?: Record<string, string> };
type Tool = { toolId: string; patterns: Pattern[]; exclude?: string[] };

const tool = (id: string): Tool => {
  const found = (config.tools as Tool[]).find((t) => t.toolId === id);
  assert.ok(found, `${id} is missing from .codacy/codacy.config.json`);
  return found;
};
const pattern = (toolId: string, patternId: string) => tool(toolId).patterns.find((p) => p.patternId === patternId);

test('Codacy configuration', async (t) => {
  await t.test('enables the 10 tools the docs list', () => {
    const ids = (config.tools as Tool[]).map((x) => x.toolId).sort();
    assert.deepStrictEqual(ids, ['Checkov', 'ESLint9', 'Lizard', 'PMD7', 'Semgrep', 'Stylelint', 'Trivy', 'jackson', 'markdownlint', 'spectral'].sort());
  });

  await t.test('excludes package-lock.json from Lizard locally and on Codacy Cloud', () => {
    assert.ok(tool('Lizard').exclude?.includes('package-lock.json'));
    assert.match(codacyYaml, /lizard:\s*\n\s*exclude_paths:\s*\n\s*- "package-lock\.json"/);
  });

  await t.test('sets the Lizard function length limit to 200 lines', () => {
    assert.strictEqual(pattern('Lizard', 'Lizard_nloc-medium')?.parameters?.threshold, '200');
  });

  await t.test('keeps the npm version-range rule off', () => {
    assert.strictEqual(pattern('Semgrep', 'Semgrep_json.npm.security.package-dependencies-check.package-dependencies-check'), undefined);
  });

  await t.test('keeps the React 19 JSX runtime rule off', () => {
    assert.strictEqual(pattern('ESLint9', 'ESLint9_react_react-in-jsx-scope'), undefined);
  });

  await t.test('keeps security rules on in ESLint9 and Opengrep', () => {
    assert.ok(pattern('ESLint9', 'ESLint9_security_detect-object-injection'));
    assert.ok(tool('Semgrep').patterns.some((p) => /xss/i.test(p.patternId)));
  });
});
