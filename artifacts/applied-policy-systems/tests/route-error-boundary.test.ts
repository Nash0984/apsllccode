import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { createServer } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));

test('RouteErrorBoundary renders children, switches to USWDS recovery markup on error, and resets on route change', async (t) => {
  const server = await createServer({
    root,
    configFile: false,
    esbuild: { jsx: 'automatic' },
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  });
  t.after(() => server.close());

  const { RouteErrorBoundary } = await server.ssrLoadModule('/src/components/RouteErrorBoundary.tsx');

  const okMarkup = renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(RouteErrorBoundary, { resetKey: '/services' }, createElement('p', null, 'Healthy route content')),
    ),
  );
  assert.match(okMarkup, /Healthy route content/);
  assert.doesNotMatch(okMarkup, /This page could not load/);

  assert.deepEqual(RouteErrorBoundary.getDerivedStateFromError(), { hasError: true });
  assert.equal(
    RouteErrorBoundary.getDerivedStateFromProps({ resetKey: '/services', children: null }, { hasError: true, lastResetKey: '/services' }),
    null,
  );
  assert.deepEqual(
    RouteErrorBoundary.getDerivedStateFromProps({ resetKey: '/about', children: null }, { hasError: true, lastResetKey: '/services' }),
    { hasError: false, lastResetKey: '/about' },
  );

  const instance = new RouteErrorBoundary({
    resetKey: '/services',
    children: createElement('p', null, 'Healthy route content'),
  });
  instance.state = { ...instance.state, ...RouteErrorBoundary.getDerivedStateFromError() };
  const fallbackMarkup = renderToStaticMarkup(createElement(MemoryRouter, null, instance.render()));
  assert.match(fallbackMarkup, /<h1\b[^>]*>This page could not load<\/h1>/);
  assert.match(fallbackMarkup, /role="alert"/);
  assert.match(fallbackMarkup, /Reload page/);
  assert.match(fallbackMarkup, /href="\/"/);
  assert.match(fallbackMarkup, /Go to the home page/);
  assert.match(fallbackMarkup, /mailto:contact@appliedpolicysystems\.com/);
});
