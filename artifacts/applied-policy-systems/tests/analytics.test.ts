import test from 'node:test';
import assert from 'node:assert';
import { trackInteraction } from '../src/services/analytics.ts';

test('trackInteraction', async (t) => {
  let originalConsoleLog: any;
  let originalConsoleInfo: any;
  let loggedArgs: any[] = [];

  t.beforeEach(() => {
    originalConsoleLog = console.log;
    originalConsoleInfo = console.info;
    console.info = (...args) => {
      loggedArgs = args;
    };
  });

  t.afterEach(() => {
    console.log = originalConsoleLog;
    console.info = originalConsoleInfo;
    loggedArgs = [];
  });

  await t.test('logs interaction without data', () => {
    trackInteraction('TestComponent', 'TEST_ACTION');

    assert.strictEqual(loggedArgs.length, 1);
    const entry = JSON.parse(loggedArgs[0]);
    assert.strictEqual(entry.event, 'ui.interaction');
    assert.strictEqual(entry.component, 'TestComponent');
    assert.strictEqual(entry.action, 'TEST_ACTION');
    assert.deepStrictEqual(Object.keys(entry).sort(), ['action', 'component', 'event', 'timestamp']);
  });
});
