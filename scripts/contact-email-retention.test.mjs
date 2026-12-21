import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const SCRIPT_PATH = new URL('../ops/contact-email-retention/Code.gs', import.meta.url);
const DAY_MS = 24 * 60 * 60 * 1000;

function createSandbox({ now, threads, properties }) {
  const trashed = [];
  const logs = [];
  const sandbox = {
    Date: { now: () => now },
    Gmail: {
      Users: {
        Threads: {
          list: () => ({ threads: Object.keys(threads).map((id) => ({ id })) }),
          get: (_userId, id) => threads[id],
          trash: (_userId, id) => trashed.push(id),
        },
      },
    },
    PropertiesService: {
      getScriptProperties: () => ({
        getProperty: (key) => properties.get(key) ?? null,
        setProperty: (key, value) => properties.set(key, value),
        deleteProperty: (key) => properties.delete(key),
      }),
    },
    console: { log: (value) => logs.push(value) },
  };

  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(SCRIPT_PATH, 'utf8'), sandbox);
  return {
    process: vm.runInContext('processClosedContactEmails', sandbox),
    logs,
    trashed,
  };
}

function message({ from, to, subject, internalDate }) {
  return {
    internalDate: String(internalDate),
    payload: {
      headers: [
        { name: 'From', value: from },
        { name: 'To', value: to },
        { name: 'Subject', value: subject },
      ],
    },
  };
}

test('Gmail retention trashes only eligible, verified contact threads', () => {
  const now = Date.UTC(2026, 10, 10);
  const properties = new Map([
    ['aps_contact_closed_at_due', String(now - 59 * DAY_MS)],
    ['aps_contact_closed_at_wrong', String(now - 70 * DAY_MS)],
    ['aps_contact_closed_at_recent', String(now - 60 * DAY_MS)],
    ['aps_contact_closed_at_outside', String(now - 70 * DAY_MS)],
  ]);
  const threads = {
    due: {
      messages: [
        message({
          from: 'Applied Policy Systems <contact@appliedpolicysystems.com>',
          to: 'contact@appliedpolicysystems.com',
          subject: 'New inquiry: Benefits',
          internalDate: now - 70 * DAY_MS,
        }),
      ],
    },
    wrong: {
      messages: [
        message({
          from: 'other@example.com',
          to: 'contact@appliedpolicysystems.com',
          subject: 'New inquiry: Benefits',
          internalDate: now - 80 * DAY_MS,
        }),
      ],
    },
    outside: {
      messages: [
        message({
          from: 'contact@appliedpolicysystems.com',
          to: 'someone@example.com',
          subject: 'New inquiry: Benefits',
          internalDate: now - 80 * DAY_MS,
        }),
      ],
    },
    recent: {
      messages: [
        message({
          from: 'contact@appliedpolicysystems.com',
          to: 'Applied Policy Systems <contact@appliedpolicysystems.com>',
          subject: 'New inquiry: Benefits',
          internalDate: now - 60 * DAY_MS,
        }),
        message({
          from: 'Applied Policy Systems <contact@appliedpolicysystems.com>',
          to: 'requester@example.com',
          subject: 'Re: New inquiry: Benefits',
          internalDate: now - 2 * DAY_MS,
        }),
      ],
    },
  };
  const run = createSandbox({ now, threads, properties });

  run.process();

  assert.deepEqual(run.trashed, ['due']);
  assert.equal(properties.has('aps_contact_closed_at_due'), false);
  assert.equal(properties.get('aps_contact_closed_at_recent'), String(now - 2 * DAY_MS));
  const log = JSON.parse(run.logs[0]);
  assert.deepEqual(
    { checked: log.checked, trashed: log.trashed, skipped: log.skipped, failed: log.failed },
    { checked: 2, trashed: 1, skipped: 2, failed: 0 },
  );
  assert.doesNotMatch(run.logs[0], /@/);
});

test('Gmail retention setup requires the dedicated close label', () => {
  const sandbox = {
    Gmail: { Users: { Labels: { list: () => ({ labels: [] }) } } },
    ScriptApp: { getProjectTriggers: () => [] },
  };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(SCRIPT_PATH, 'utf8'), sandbox);
  assert.throws(
    () => vm.runInContext('setupContactEmailRetention()', sandbox),
    /Create the Gmail label/,
  );
});
