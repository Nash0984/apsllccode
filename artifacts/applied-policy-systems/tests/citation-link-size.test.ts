import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tool-pages.css', import.meta.url), 'utf8');

test('a tool source link is at least 24 CSS pixels tall (WCAG 2.2, 2.5.8)', () => {
  const rule = /\.screen-cite a \{([^}]*)\}/.exec(css)?.[1];
  assert.ok(rule, 'tool-pages.css styles .screen-cite a');
  assert.match(rule, /display:\s*inline-block/);
  assert.match(rule, /min-height:\s*24px/);
  assert.match(rule, /line-height:\s*24px/);
});
