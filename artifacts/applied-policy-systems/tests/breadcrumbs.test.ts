import assert from 'node:assert/strict';
import test from 'node:test';
import { getBreadcrumbs } from '../src/content/breadcrumbs.ts';
import { APS_METADATA } from '../src/content/page-metadata.ts';

test('getBreadcrumbs returns Home > Tools > Page for every interior tool route', () => {
  const toolRoutes = Object.keys(APS_METADATA.pages).filter((route) => route.startsWith('/tools/'));
  assert.ok(toolRoutes.length >= 9);

  for (const route of toolRoutes) {
    const items = getBreadcrumbs(route);
    const expectedLabel = APS_METADATA.pages[route as keyof typeof APS_METADATA.pages].title.split(' | ')[0];
    assert.deepEqual(items, [
      { label: 'Home', to: '/' },
      { label: 'Tools', to: '/tools' },
      { label: expectedLabel, to: route },
    ]);
  }
});

test('getBreadcrumbs returns Home > Guides > Page for every interior guide route', () => {
  const guideRoutes = Object.keys(APS_METADATA.pages).filter((route) => route.startsWith('/guides/'));
  assert.ok(guideRoutes.length >= 11);

  for (const route of guideRoutes) {
    const items = getBreadcrumbs(route);
    const expectedLabel = APS_METADATA.pages[route as keyof typeof APS_METADATA.pages].title.split(' | ')[0];
    assert.deepEqual(items, [
      { label: 'Home', to: '/' },
      { label: 'Guides', to: '/guides' },
      { label: expectedLabel, to: route },
    ]);
  }
});

test('getBreadcrumbs returns null for top-level pages and unknown routes, and handles trailing slashes', () => {
  for (const route of ['/', '/services', '/tools', '/guides', '/about', '/contact', '/privacy', '/accessibility', '/terms', '/tools/not-real', '/guides/not-real', '/not-a-page']) {
    assert.equal(getBreadcrumbs(route), null, `expected null for ${route}`);
  }

  assert.deepEqual(getBreadcrumbs('/tools/rules-api-guide/'), [
    { label: 'Home', to: '/' },
    { label: 'Tools', to: '/tools' },
    { label: 'Rules API guide', to: '/tools/rules-api-guide' },
  ]);
});
