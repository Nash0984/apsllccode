import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8');

function token(name: string): string {
  const match = css.match(new RegExp(`--aps-${name}:\\s*(#[\\da-f]{6})`, 'i'));
  assert.ok(match, `Missing APS color token: ${name}`);
  return match[1];
}

function luminance(hex: string): number {
  const components = [1, 3, 5].map((offset) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return components[0] * 0.2126 + components[1] * 0.7152 + components[2] * 0.0722;
}

function contrast(a: string, b: string): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

test('small hero eyebrow text uses a lighter USWDS gold with AA contrast against both gradient endpoints', () => {
  assert.match(css, /\.site-hero \.site-eyebrow\s*\{\s*color: var\(--aps-gold-light\);/);
  assert.equal(token('gold-light'), '#ffe396');
  // Conservative opaque endpoints; this is a token regression, not a rendered-page audit.
  for (const background of ['ink', 'teal']) {
    assert.ok(contrast(token('gold-light'), token(background)) >= 4.5, background);
  }
});

test('home-page body, CTA and light-surface brand text retain AA token contrast', () => {
  for (const [foreground, background] of [
    ['#ffffff', token('ink')],
    ['#ffffff', token('teal')],
    [token('teal'), '#ffffff'],
    [token('ink'), token('gold')],
    ['#3d4551', '#ffffff'],
    ['#3d4551', token('mist')],
  ]) {
    assert.ok(contrast(foreground, background) >= 4.5, `${foreground} on ${background}`);
  }
});

test('the main area stays at least one screen tall so on-demand pages do not move the footer', () => {
  // Pages other than Home load after a short loading message. Without this reserve,
  // the footer starts in view on phones and jumps down when the page arrives.
  assert.match(css, /#main-content\s*\{\s*min-height:\s*100vh;\s*\}/);
});

test('the page template carries valid Organization structured data with only the public address', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'index.html should include JSON-LD');
  const organization = JSON.parse(match[1]);
  assert.equal(organization['@type'], 'Organization');
  assert.equal(organization.url, 'https://appliedpolicysystems.com/');
  assert.equal(organization.email, 'contact@appliedpolicysystems.com');
  assert.doesNotMatch(match[1], /@gmail\.com|graham@appliedpolicysystems\.com/);
});

test('demos list private code without links and never call the data synthetic', () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
  const demos = ['IncomeVerificationDemo', 'SnapQcDemo', 'NeurosymbolicGuide', 'shared']
    .map((name) => read(`../src/components/demos/${name}.tsx`)).join('\n');
  assert.doesNotMatch(demos, /synthetic/i);
  assert.doesNotMatch(read('../src/components/demos/NeurosymbolicGuide.tsx'), /github\.com/);
  assert.match(read('../src/components/demos/shared.tsx'), /export const CODE_IS_PUBLIC = false;/);
});

test('the 385-pixel founder photo is never shown wider than it can stay sharp', () => {
  assert.match(css, /\.founder-photo\s*\{\s*max-width:\s*12rem;\s*\}/);
  assert.match(readFileSync(new URL('../src/pages/About.tsx', import.meta.url), 'utf8'), /className="founder-photo /);
});
