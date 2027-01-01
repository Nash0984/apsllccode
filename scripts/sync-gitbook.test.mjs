// Tests for scripts/sync-gitbook.mjs. Run with: node --test scripts/
// No network and no GitBook token: fetch is replaced by a mock where needed.
import { afterEach, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  PAGE_PATHS,
  PUBLIC_CHECK_URLS,
  changesFrom,
  createChangeRequest,
  flattenPages,
  hashDocs,
  pathId,
  resolvePageIds,
  richText,
  runSync,
  sameHash,
  toGitBookMarkdown,
} from './sync-gitbook.mjs';

const IDS = {
  'README.md': 'PAGE_README',
  'getting-started.md': 'PAGE_GETTING',
  'deployment.md': 'PAGE_DEPLOY',
  'api.md': 'PAGE_API',
  'demos.md': 'PAGE_DEMOS',
  'code-quality.md': 'PAGE_QUALITY',
};

describe('toGitBookMarkdown', () => {
  test('drops the leading title heading', () => {
    const out = toGitBookMarkdown('# Getting started\n\nBody text.\n', IDS);
    assert.equal(out, 'Body text.\n');
  });

  test('rewrites a bare page link to /pages/<id>', () => {
    const out = toGitBookMarkdown('See [Deployment](deployment.md).', IDS);
    assert.equal(out, 'See [Deployment](/pages/PAGE_DEPLOY).');
  });

  test('handles a ./ prefix and keeps the fragment', () => {
    const out = toGitBookMarkdown('See [Config](./getting-started.md#configuration).', IDS);
    assert.equal(out, 'See [Config](/pages/PAGE_GETTING#configuration).');
  });

  test('leaves links to unknown files and external URLs unchanged', () => {
    const text = 'See [x](missing.md) and [y](https://example.com/a.md).';
    assert.equal(toGitBookMarkdown(text, IDS), text);
  });
});

describe('hashing and ids', () => {
  test('hashDocs changes when a page changes', () => {
    const a = hashDocs([{ file: 'api.md', text: 'one' }]);
    const b = hashDocs([{ file: 'api.md', text: 'two' }]);
    assert.notEqual(a, b);
    assert.equal(a, hashDocs([{ file: 'api.md', text: 'one' }]));
  });

  test('sameHash treats a missing value as different', () => {
    assert.equal(sameHash('abc', null), false);
    assert.equal(sameHash('abc', 'abc'), true);
    assert.equal(sameHash('abc', 'abd'), false);
  });

  test('pathId accepts GitBook-style ids and rejects path tricks', () => {
    assert.equal(pathId('4BJezzJXLxkuNiy1WcK9'), '4BJezzJXLxkuNiy1WcK9');
    assert.throws(() => pathId('../orgs'));
    assert.throws(() => pathId('a/b'));
    assert.throws(() => pathId('a?x=1'));
  });
});

describe('changesFrom', () => {
  test('builds one update_page change per doc', () => {
    const changes = changesFrom([{ file: 'deployment.md', text: '# Deployment\n\nText.\n' }], IDS);
    assert.deepEqual(changes, [
      { operation: 'update_page', page: 'PAGE_DEPLOY', document: { markdown: 'Text.\n' } },
    ]);
  });
});

describe('flattenPages', () => {
  test('returns nested pages too', () => {
    const tree = [{ id: 'a', path: 'a', pages: [{ id: 'b', path: 'a/b', pages: [] }] }];
    assert.deepEqual(flattenPages(tree).map((p) => p.id), ['a', 'b']);
  });
});

describe('resolvePageIds with a mocked GitBook', () => {
  const realFetch = globalThis.fetch;
  const realToken = process.env.GITBOOK_TOKEN;
  afterEach(() => {
    globalThis.fetch = realFetch;
    if (realToken === undefined) delete process.env.GITBOOK_TOKEN;
    else process.env.GITBOOK_TOKEN = realToken;
  });

  test('maps each repo file to the id of its page path', async () => {
    process.env.GITBOOK_TOKEN = 'test-token';
    const pages = Object.entries(PAGE_PATHS).map(([file, path], i) => ({ id: `ID${i}`, path, pages: [] }));
    globalThis.fetch = async (url, opts) => {
      assert.equal(opts.headers.Authorization, 'Bearer test-token');
      const body = url.endsWith('/revisions/REV1') ? { pages } : { revision: 'REV1' };
      return new Response(JSON.stringify(body), { status: 200 });
    };
    const ids = await resolvePageIds();
    assert.deepEqual(Object.keys(ids).sort(), Object.keys(PAGE_PATHS).sort());
    assert.equal(ids['README.md'], 'ID0');
  });

  test('throws when GitBook returns an error status', async () => {
    process.env.GITBOOK_TOKEN = 'test-token';
    globalThis.fetch = async () => new Response('nope', { status: 403 });
    await assert.rejects(resolvePageIds(), /get space failed: HTTP 403/);
  });
});

describe('richText', () => {
  test('wraps plain text in the rich-text document shape', () => {
    const doc = richText('Hello');
    assert.equal(doc.object, 'document');
    assert.equal(doc.nodes[0].type, 'paragraph');
    assert.equal(doc.nodes[0].nodes[0].leaves[0].text, 'Hello');
  });
});

describe('createChangeRequest payload', () => {
  const realFetch = globalThis.fetch;
  const realToken = process.env.GITBOOK_TOKEN;
  afterEach(() => {
    globalThis.fetch = realFetch;
    if (realToken === undefined) delete process.env.GITBOOK_TOKEN;
    else process.env.GITBOOK_TOKEN = realToken;
  });

  test('sends the description as a rich-text document in the JSON body', async () => {
    process.env.GITBOOK_TOKEN = 'test-token';
    let sent;
    globalThis.fetch = async (url, opts) => {
      sent = JSON.parse(opts.body);
      return new Response(JSON.stringify({ id: 'CR1', number: 9 }), { status: 200 });
    };
    const cr = await createChangeRequest('Subject', 'Body text');
    assert.equal(cr.id, 'CR1');
    assert.equal(sent.subject, 'Subject');
    assert.equal(sent.description.object, 'document');
    assert.equal(sent.description.nodes[0].nodes[0].leaves[0].text, 'Body text');
  });
});

describe('runSync with --no-lock', () => {
  const realFetch = globalThis.fetch;
  const realToken = process.env.GITBOOK_TOKEN;
  const realExitCode = process.exitCode;
  const lockUrl = new URL('./gitbook-sync.lock.json', import.meta.url);

  afterEach(() => {
    globalThis.fetch = realFetch;
    if (realToken === undefined) delete process.env.GITBOOK_TOKEN;
    else process.env.GITBOOK_TOKEN = realToken;
    process.exitCode = realExitCode;
  });

  test('dry-run with noLock does not call fetch or modify the lock file', async () => {
    const lockBefore = await readFile(lockUrl, 'utf8');
    let fetchCalls = 0;
    globalThis.fetch = async () => {
      fetchCalls += 1;
      throw new Error('fetch must not be called during dry run');
    };

    const result = await runSync({ apply: false, noLock: true });
    assert.equal(result.status, 'dry-run');
    assert.equal(result.pages, Object.keys(PAGE_PATHS).length);
    assert.equal(fetchCalls, 0);
    assert.equal(await readFile(lockUrl, 'utf8'), lockBefore);
  });

  test('apply with noLock rejects when GITBOOK_TOKEN is unset', async () => {
    delete process.env.GITBOOK_TOKEN;
    await assert.rejects(
      runSync({ apply: true, noLock: true, checkDelays: [0] }),
      /GITBOOK_TOKEN is not set\./,
    );
  });

  test('apply with noLock syncs all pages, verifies public URLs, and leaves lock file untouched', async () => {
    process.env.GITBOOK_TOKEN = 'test-token';
    const lockBefore = await readFile(lockUrl, 'utf8');
    const calls = [];
    const pages = Object.entries(PAGE_PATHS).map(([, pagePath], i) => ({
      id: `ID${i}`,
      path: pagePath,
      pages: [],
    }));

    globalThis.fetch = async (url, opts = {}) => {
      const method = opts.method ?? 'GET';
      calls.push(`${method} ${url}`);
      if (url.endsWith('/spaces/bsAW6Zw1RLMHEQ5f9NYm')) {
        return new Response(JSON.stringify({ revision: 'REV1' }), { status: 200 });
      }
      if (url.endsWith('/revisions/REV1')) {
        return new Response(JSON.stringify({ pages }), { status: 200 });
      }
      if (method === 'POST' && url.endsWith('/change-requests')) {
        return new Response(JSON.stringify({ id: 'CR1', number: 1 }), { status: 200 });
      }
      if (method === 'POST' && url.endsWith('/change-requests/CR1/content?compat=false')) {
        return new Response(JSON.stringify({}), { status: 200 });
      }
      if (method === 'POST' && url.endsWith('/change-requests/CR1/merge')) {
        return new Response(JSON.stringify({}), { status: 200 });
      }
      if (PUBLIC_CHECK_URLS.includes(url)) {
        return new Response('ok', { status: 200 });
      }
      return new Response('unexpected', { status: 404 });
    };

    const result = await runSync({ apply: true, noLock: true, checkDelays: [0] });
    assert.equal(result.status, 'verified');
    assert.equal(result.pages, Object.keys(PAGE_PATHS).length);
    assert.equal(await readFile(lockUrl, 'utf8'), lockBefore);
    assert.deepEqual(calls.slice(0, 5), [
      'GET https://api.gitbook.com/v1/spaces/bsAW6Zw1RLMHEQ5f9NYm',
      'GET https://api.gitbook.com/v1/spaces/bsAW6Zw1RLMHEQ5f9NYm/revisions/REV1',
      'POST https://api.gitbook.com/v1/spaces/bsAW6Zw1RLMHEQ5f9NYm/change-requests',
      'POST https://api.gitbook.com/v1/spaces/bsAW6Zw1RLMHEQ5f9NYm/change-requests/CR1/content?compat=false',
      'POST https://api.gitbook.com/v1/spaces/bsAW6Zw1RLMHEQ5f9NYm/change-requests/CR1/merge',
    ]);
    assert.deepEqual(
      calls.slice(5),
      PUBLIC_CHECK_URLS.map((url) => `GET ${url}`),
    );
  });
});

describe('gitbook-sync workflow drift guard', () => {
  test('workflow triggers on main pushes for every PAGE_PATHS doc with least privilege and pinned actions', async () => {
    const workflowUrl = new URL('../.github/workflows/gitbook-sync.yml', import.meta.url);
    const yaml = await readFile(workflowUrl, 'utf8');

    assert.match(yaml, /^\s*push:\s*\n\s*branches:\s*\[main\]/m);
    assert.doesNotMatch(yaml, /^\s*pull_request:/m);
    assert.match(yaml, /^\s*workflow_dispatch:/m);
    assert.match(yaml, /^\s*cancel-in-progress:\s*false$/m);
    assert.match(yaml, /^\s*contents:\s*read$/m);

    for (const file of Object.keys(PAGE_PATHS)) {
      assert.ok(
        yaml.includes(`- docs/${file}`),
        `Expected .github/workflows/gitbook-sync.yml paths to include docs/${file}`,
      );
    }

    const usesMatches = [...yaml.matchAll(/uses:\s*([^\s#]+)/g)];
    assert.ok(usesMatches.length >= 2);
    for (const [, ref] of usesMatches) {
      assert.match(ref, /@[0-9a-f]{40}$/, `Action reference must be SHA-pinned: ${ref}`);
    }
  });

  test('workflow falls back to dry-run on push without GITBOOK_TOKEN while keeping manual apply strict', async () => {
    const workflowUrl = new URL('../.github/workflows/gitbook-sync.yml', import.meta.url);
    const yaml = await readFile(workflowUrl, 'utf8');

    assert.match(yaml, /EVENT_NAME:\s*\$\{\{\s*github\.event_name\s*\}\}/);
    assert.match(yaml, /elif \[\[ -z "\$\{GITBOOK_TOKEN:-\}" && "\$EVENT_NAME" == "push" \]\]; then/);
    assert.match(yaml, /::notice::GITBOOK_TOKEN repository secret is not set\./);
    assert.match(yaml, /::error::GITBOOK_TOKEN repository secret is not set\./);
    assert.match(yaml, /exit 1/);
  });
});
