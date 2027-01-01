import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const scriptPath = fileURLToPath(new URL('../../../ops/contact-email-retention/Code.gs', import.meta.url));
const manifestPath = fileURLToPath(new URL('../../../ops/contact-email-retention/appsscript.json', import.meta.url));
const source = readFileSync(scriptPath, 'utf8');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const DAY_MS = 24 * 60 * 60 * 1000;
const LABEL_ID = 'Label_aps_contact_closed';
const LABEL_NAME = 'APS-Contact-Closed';
const PUBLIC_CONTACT = 'contact@appliedpolicysystems.com';

function contactThread(id, timestamp) {
  return {
    id,
    messages: [{
      labelIds: [LABEL_ID],
      internalDate: String(timestamp),
      payload: {
        headers: [
          { name: 'From', value: PUBLIC_CONTACT },
          { name: 'To', value: PUBLIC_CONTACT },
          { name: 'Subject', value: 'New inquiry: test' },
        ],
      },
    }],
  };
}

function harness({
  threads = [],
  properties = {},
  now = 100 * DAY_MS,
  failedIds = [],
  lockAvailable = true,
  onGet,
} = {}) {
  const propertyValues = new Map(Object.entries(properties));
  const triggerList = [];
  const logEntries = [];
  const listCalls = [];
  const getCalls = [];
  const trashCalls = [];
  const modificationCalls = [];
  const lockCalls = [];
  let releasedLocks = 0;
  const failed = new Set(failedIds);
  const scriptDate = class extends Date {
    static now() { return now; }
  };

  const mock = {
    Gmail: {
      Users: {
        Labels: {
          list() { return { labels: [{ id: LABEL_ID, name: LABEL_NAME }] }; },
        },
        Threads: {
          list(_userId, options) {
            listCalls.push(options);
            const start = Number(options.pageToken || 0);
            const page = threads.slice(start, start + options.maxResults);
            const next = start + options.maxResults < threads.length
              ? String(start + options.maxResults)
              : undefined;
            return {
              threads: page.map(({ id }) => ({ id })),
              ...(next ? { nextPageToken: next } : {}),
            };
          },
          get(_userId, id, options) {
            getCalls.push({ id, options });
            if (failed.has(id)) throw new Error('private message data must not be logged');
            const thread = threads.find((item) => item.id === id);
            onGet?.(getCalls.length, thread);
            return thread;
          },
          modify(_userId, id, body) { modificationCalls.push({ id, body }); },
          trash(_userId, id) { trashCalls.push(id); },
        },
      },
    },
    PropertiesService: {
      getScriptProperties() {
        return {
          getProperty(key) { return propertyValues.has(key) ? propertyValues.get(key) : null; },
          setProperty(key, value) { propertyValues.set(key, value); },
          deleteProperty(key) { propertyValues.delete(key); },
          getProperties() { return Object.fromEntries(propertyValues); },
        };
      },
    },
    ScriptApp: {
      getProjectTriggers() { return triggerList; },
      newTrigger(handler) {
        const trigger = {
          handler,
          getHandlerFunction() { return handler; },
          timeBased() { return this; },
          everyDays(days) { this.days = days; return this; },
          atHour(hour) { this.hour = hour; return this; },
          create() { triggerList.push(this); return this; },
        };
        return trigger;
      },
    },
    LockService: {
      getScriptLock() {
        return {
          tryLock(timeout) { lockCalls.push(timeout); return lockAvailable; },
          releaseLock() { releasedLocks += 1; },
        };
      },
    },
    Date: scriptDate,
    console: { log(value) { logEntries.push(JSON.parse(value)); } },
  };

  runInNewContext(source, mock);
  return {
    mock,
    propertyValues,
    triggerList,
    logEntries,
    listCalls,
    getCalls,
    trashCalls,
    modificationCalls,
    lockCalls,
    get releasedLocks() { return releasedLocks; },
  };
}

test('retention setup creates one daily trigger and leaves cleanup disabled', () => {
  const state = harness();
  state.mock.setupContactEmailRetention();
  state.mock.setupContactEmailRetention();
  assert.equal(state.triggerList.length, 1);
  assert.equal(state.triggerList[0].days, 1);
  assert.equal(state.triggerList[0].hour, 2);
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'false');
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'false');
  assert.equal(state.getCalls.length, 0, 'setup does not inspect or move mailbox threads');
  assert.deepEqual(state.logEntries.at(-1), {
    event: 'contact_email_retention_setup',
    active: false,
  });
});

test('disabled processing records a dry run without moving aged threads', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('closed-thread', now - 58 * DAY_MS)],
    properties: {
      aps_contact_retention_enabled: 'false',
      'aps_contact_closed_at_closed-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
  });
  const result = state.mock.processClosedContactEmails();
  assert.equal(result.wouldTrash, 1);
  assert.equal(result.trashed, 0);
  assert.deepEqual(state.trashCalls, []);
  assert.equal(state.logEntries[0].active, false);
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'true');
  assert.deepEqual(JSON.parse(JSON.stringify(state.getCalls[0].options)), {
    format: 'metadata',
    metadataHeaders: ['From', 'To', 'Subject'],
  });
});

test('enabled processing moves only an aged matching thread to Trash', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('closed-thread', now - 58 * DAY_MS)],
    properties: {
      aps_contact_retention_enabled: 'true',
      'aps_contact_closed_at_closed-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
  });
  const result = state.mock.processClosedContactEmails();
  assert.deepEqual(state.trashCalls, ['closed-thread']);
  assert.equal(result.trashed, 1);
  assert.equal(state.propertyValues.has('aps_contact_closed_at_closed-thread'), false);
  assert.equal(state.getCalls.length, 2, 'an aged thread is checked again before moving to Trash');
});

test('a reply found in the final metadata check removes the closed label instead of trashing', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('reopened-thread', now - 58 * DAY_MS)],
    properties: {
      aps_contact_retention_enabled: 'true',
      'aps_contact_closed_at_reopened-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
    onGet(callNumber, thread) {
      if (callNumber === 2) {
        thread.messages.push(contactThread('reply', now - 1).messages[0]);
      }
    },
  });

  const result = state.mock.processClosedContactEmails();
  assert.deepEqual(state.trashCalls, []);
  assert.deepEqual(JSON.parse(JSON.stringify(state.modificationCalls)), [{
    id: 'reopened-thread',
    body: { removeLabelIds: [LABEL_ID] },
  }]);
  assert.equal(result.reopened, 1);
});

test('removing the closed label before the final check prevents moving the thread to Trash', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('unlabeled-thread', now - 58 * DAY_MS)],
    properties: {
      aps_contact_retention_enabled: 'true',
      'aps_contact_closed_at_unlabeled-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
    onGet(callNumber, thread) {
      if (callNumber === 2) thread.messages.forEach((message) => { message.labelIds = []; });
    },
  });

  const result = state.mock.processClosedContactEmails();
  assert.deepEqual(state.trashCalls, []);
  assert.equal(result.skipped, 1);
  assert.equal(state.propertyValues.has('aps_contact_closed_at_unlabeled-thread'), false);
});

test('a newer reply removes the closed label and restarts the retention clock', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('reopened-thread', now - 1)],
    properties: {
      aps_contact_retention_enabled: 'true',
      'aps_contact_closed_at_reopened-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
  });
  const result = state.mock.processClosedContactEmails();
  assert.deepEqual(state.trashCalls, []);
  assert.deepEqual(JSON.parse(JSON.stringify(state.modificationCalls)), [{
    id: 'reopened-thread',
    body: { removeLabelIds: [LABEL_ID] },
  }]);
  assert.equal(result.reopened, 1);
  assert.equal(state.propertyValues.has('aps_contact_closed_at_reopened-thread'), false);
});

test('dry-run processing never changes Gmail labels', () => {
  const now = 100 * DAY_MS;
  const state = harness({
    now,
    threads: [contactThread('reopened-thread', now - 1)],
    properties: {
      aps_contact_retention_enabled: 'false',
      'aps_contact_closed_at_reopened-thread': JSON.stringify({
        closedAt: now - 58 * DAY_MS,
        lastMessageAt: now - 58 * DAY_MS,
      }),
    },
  });
  const result = state.mock.processClosedContactEmails();
  assert.equal(result.wouldReopen, 1);
  assert.deepEqual(state.modificationCalls, []);
  assert.deepEqual(state.trashCalls, []);
});

test('a concurrent run fails before it reads Gmail and does not release an unacquired lock', () => {
  const state = harness({ lockAvailable: false });
  assert.throws(() => state.mock.processClosedContactEmails(), /another retention operation is active/i);
  assert.deepEqual(state.lockCalls, [5000]);
  assert.equal(state.listCalls.length, 0);
  assert.equal(state.releasedLocks, 0);
  assert.deepEqual(state.logEntries, [{ event: 'contact_email_retention_lock_busy' }]);
});

test('pause does not report success while a cleanup run holds the script lock', () => {
  const state = harness({
    lockAvailable: false,
    properties: {
      aps_contact_retention_enabled: 'true',
      aps_contact_retention_dry_run_completed: 'true',
    },
  });

  assert.throws(() => state.mock.pauseContactEmailRetention(), /another retention operation is active/i);
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'true');
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'true');
  assert.deepEqual(state.lockCalls, [5000]);
  assert.equal(state.releasedLocks, 0);
});

test('enable does not change state while a cleanup run holds the script lock', () => {
  const state = harness({
    lockAvailable: false,
    properties: {
      aps_contact_retention_enabled: 'false',
      aps_contact_retention_dry_run_completed: 'true',
    },
  });
  state.mock.setupContactEmailRetention();

  assert.throws(() => state.mock.enableContactEmailRetention(), /another retention operation is active/i);
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'false');
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'true');
  assert.deepEqual(state.lockCalls, [5000]);
  assert.equal(state.releasedLocks, 0);
});

test('enabling cleanup requires a successful dry run; pausing requires another dry run', () => {
  const state = harness();
  state.mock.setupContactEmailRetention();
  assert.throws(() => state.mock.enableContactEmailRetention(), /successful dry run/i);
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'false');

  state.mock.processClosedContactEmails();
  state.mock.enableContactEmailRetention();
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'true');

  state.mock.pauseContactEmailRetention();
  assert.equal(state.propertyValues.get('aps_contact_retention_enabled'), 'false');
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'false');
  assert.throws(() => state.mock.enableContactEmailRetention(), /successful dry run/i);
});

test('removing the label clears its stored closure timestamp', () => {
  const state = harness({
    threads: [],
    properties: {
      aps_contact_retention_enabled: 'false',
      'aps_contact_closed_at_unlabeled-thread': JSON.stringify({ closedAt: 1, lastMessageAt: 1 }),
    },
  });
  state.mock.processClosedContactEmails();
  assert.equal(state.propertyValues.has('aps_contact_closed_at_unlabeled-thread'), false);
});

test('pagination processes labeled threads beyond the first Gmail page', () => {
  const threads = Array.from({ length: 101 }, (_, index) =>
    contactThread(`thread-${index}`, index + 1));
  const state = harness({ threads });
  const result = state.mock.processClosedContactEmails();
  assert.equal(state.listCalls.length, 2);
  assert.equal(state.getCalls.length, 101);
  assert.equal(result.checked, 101);
});

test('thread failures are visible without logging thread IDs or message content', () => {
  const state = harness({
    threads: [contactThread('private-thread-id', 1)],
    failedIds: ['private-thread-id'],
  });
  assert.throws(() => state.mock.processClosedContactEmails(), /could not be processed/);
  const log = JSON.stringify(state.logEntries);
  assert.match(log, /"failed":1/);
  assert.doesNotMatch(log, /private-thread-id|private message data/);
  assert.equal(state.propertyValues.get('aps_contact_retention_dry_run_completed'), 'false');
  assert.equal(state.releasedLocks, 1);
});

test('manifest requests only the scopes needed to read, move matching mail and schedule a trigger', () => {
  assert.deepEqual(manifest.oauthScopes, [
    'https://www.googleapis.com/auth/gmail.modify',
    'https://www.googleapis.com/auth/script.scriptapp',
  ]);
});
