import assert from 'node:assert/strict';
import test from 'node:test';
import {
  PLAYGROUND_PRESETS,
  buildPlaygroundRequest,
  executePlaygroundRequest,
  extractSearchRuleHits,
  readPlaygroundParams,
  writePlaygroundParams,
} from '../src/pages/tools/rules-api-playground.ts';

test('presets produce valid live Rules API URLs and curl commands', () => {
  const explain = buildPlaygroundRequest(PLAYGROUND_PRESETS[0].input);
  assert.equal(explain.ok, true);
  if (explain.ok) {
    assert.equal(explain.method, 'GET');
    assert.equal(explain.browserExecutable, true);
    assert.equal(explain.url, 'https://rules.appliedpolicysystems.com/v1/rules/snap.exp.entitled/explain?on=2027-02-01');
    assert.equal(explain.body, null);
    assert.match(explain.curl, /^curl 'https:\/\/rules\.appliedpolicysystems\.com\//);
  }

  const rule = buildPlaygroundRequest(PLAYGROUND_PRESETS[1].input);
  assert.equal(rule.ok, true);
  if (rule.ok) {
    assert.equal(rule.method, 'GET');
    assert.equal(rule.browserExecutable, true);
    assert.equal(rule.url, 'https://rules.appliedpolicysystems.com/v1/rules/snap.exp.entitled?on=2027-02-01');
    assert.equal(rule.body, null);
    assert.match(rule.curl, /^curl 'https:\/\/rules\.appliedpolicysystems\.com\//);
  }

  const search = buildPlaygroundRequest(PLAYGROUND_PRESETS[2].input);
  assert.equal(search.ok, true);
  if (search.ok) {
    assert.equal(search.method, 'GET');
    assert.equal(search.browserExecutable, true);
    assert.equal(search.url, 'https://rules.appliedpolicysystems.com/v1/rules?program=snap&jurisdiction=PA&q=utility&limit=10');
  }

  const evaluate = buildPlaygroundRequest(PLAYGROUND_PRESETS[3].input);
  assert.equal(evaluate.ok, true);
  if (evaluate.ok) {
    assert.equal(evaluate.method, 'POST');
    assert.equal(evaluate.browserExecutable, false);
    assert.equal(evaluate.url, 'https://rules.appliedpolicysystems.com/v1/rules/snap.exp.entitled/evaluate');
    assert.ok(evaluate.body);
    const parsed = JSON.parse(evaluate.body);
    assert.equal(parsed.on, '2027-02-01');
    assert.equal(parsed.facts['hh.monthly_gross_income'], 40000);
    assert.match(evaluate.curl, /-X POST/);
  }

  const release = buildPlaygroundRequest(PLAYGROUND_PRESETS[4].input);
  assert.equal(release.ok, true);
  if (release.ok) {
    assert.equal(release.method, 'GET');
    assert.equal(release.browserExecutable, true);
    assert.equal(release.url, 'https://rules.appliedpolicysystems.com/v1/releases/latest');
    assert.equal(release.body, null);
  }

  const decisions = buildPlaygroundRequest(PLAYGROUND_PRESETS[5].input);
  assert.equal(decisions.ok, true);
  if (decisions.ok) {
    assert.equal(decisions.method, 'GET');
    assert.equal(decisions.browserExecutable, true);
    assert.equal(decisions.url, 'https://rules.appliedpolicysystems.com/v1/decisions');
    assert.equal(decisions.body, null);
  }
});

test('buildPlaygroundRequest rejects unsafe rule ids, invalid dates, non-object JSON, and out-of-range limits', () => {
  const base = PLAYGROUND_PRESETS[0].input;
  assert.equal(buildPlaygroundRequest({ ...base, ruleId: '../admin' }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, onDate: '2027-02-30' }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, mode: 'rule', onDate: '2027-02-30' }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, mode: 'evaluate', factsJson: '[1,2,3]' }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, mode: 'evaluate', factsJson: '{bad' }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, mode: 'search', limit: 100 }).ok, false);
  assert.equal(buildPlaygroundRequest({ ...base, mode: 'search', program: 'snap;rm' }).ok, false);
});

test('URL param helpers share structured settings without free-text queries or factsJson', () => {
  const searchParams = writePlaygroundParams({
    ...PLAYGROUND_PRESETS[2].input,
    program: 'medicaid',
    jurisdiction: 'ny',
    query: 'income',
    limit: 5,
    factsJson: '{"secret":"never"}',
  });
  assert.equal(searchParams.toString(), 'mode=search&program=medicaid&jurisdiction=NY&limit=5');
  assert.equal(searchParams.has('q'), false);
  assert.equal(searchParams.has('facts'), false);

  const evalParams = writePlaygroundParams({
    ...PLAYGROUND_PRESETS[3].input,
    factsJson: '{"liquid_resources":99999}',
  });
  assert.equal(evalParams.toString(), 'mode=evaluate&rule=snap.exp.entitled&on=2027-02-01');
  assert.equal(evalParams.has('facts'), false);

  const parsed = readPlaygroundParams(new URLSearchParams('mode=search&program=snap&jurisdiction=pa&q=private%20text&limit=4&facts=%7B%22x%22%3A1%7D'));
  assert.equal(parsed.mode, 'search');
  assert.equal(parsed.program, 'snap');
  assert.equal(parsed.jurisdiction, 'PA');
  assert.equal(parsed.query, '');
  assert.equal(parsed.limit, 4);
  assert.equal(parsed.factsJson.includes('"x"'), false);

  const releaseParsed = readPlaygroundParams(new URLSearchParams('mode=release'));
  assert.equal(releaseParsed.mode, 'release');
  assert.equal(writePlaygroundParams(releaseParsed).toString(), 'mode=release');

  const safeFallback = readPlaygroundParams(new URLSearchParams('mode=unknown&rule=../bad&on=2027-02-30&limit=99'));
  assert.equal(safeFallback.mode, 'explain');
  assert.equal(safeFallback.ruleId, 'snap.exp.entitled');
  assert.equal(safeFallback.onDate, '2027-02-01');
  assert.equal(safeFallback.limit, 10);
});

test('extractSearchRuleHits reads valid rule entries from /v1/rules JSON and ignores invalid data', () => {
  const hits = extractSearchRuleHits(JSON.stringify({
    total: 3,
    rules: [
      { id: 'snap.state.hcsua.pa', title: 'Pennsylvania heating standard utility allowance (HSUA)' },
      { id: '../bad', title: 'Ignored' },
      { id: 'snap.state.opt.utility-treatment.pa', title: '' },
    ],
  }));
  assert.deepEqual(hits, [
    { id: 'snap.state.hcsua.pa', title: 'Pennsylvania heating standard utility allowance (HSUA)' },
    { id: 'snap.state.opt.utility-treatment.pa', title: 'snap.state.opt.utility-treatment.pa' },
  ]);
  assert.deepEqual(extractSearchRuleHits('{bad json'), []);
  assert.deepEqual(extractSearchRuleHits('[]'), []);
});

test('executePlaygroundRequest formats JSON responses, captures release header, blocks POST, and handles 422 and network errors', async () => {
  const req = buildPlaygroundRequest(PLAYGROUND_PRESETS[0].input);
  assert.equal(req.ok, true);
  if (!req.ok) return;

  const okResult = await executePlaygroundRequest(req, async () => new Response(
    JSON.stringify({ id: 'snap.exp.entitled', value: true }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Rules-Release-Commit': '1826d6a01d961bcfd7597fb4cd83c33ccb74c6fb',
      },
    },
  ));
  assert.equal(okResult.ok, true);
  assert.equal(okResult.status, 200);
  assert.equal(okResult.releaseCommit, '1826d6a01d961bcfd7597fb4cd83c33ccb74c6fb');
  assert.match(okResult.bodyText, /\n  "id": "snap\.exp\.entitled"/);

  const releaseReq = buildPlaygroundRequest(PLAYGROUND_PRESETS[4].input);
  assert.equal(releaseReq.ok, true);
  if (releaseReq.ok) {
    const releaseOutcome = await executePlaygroundRequest(releaseReq, async () => new Response(
      JSON.stringify({ version: '1.2.0' }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    ));
    assert.equal(releaseOutcome.ok, true);
    assert.match(releaseOutcome.bodyText, /"version": "1\.2\.0"/);
  }

  const evalReq = buildPlaygroundRequest(PLAYGROUND_PRESETS[3].input);
  assert.equal(evalReq.ok, true);
  if (evalReq.ok) {
    let fetchCalled = false;
    const blocked = await executePlaygroundRequest(evalReq, async () => {
      fetchCalled = true;
      throw new Error('fetch should not be called for server-side-only POST');
    });
    assert.equal(fetchCalled, false);
    assert.equal(blocked.ok, false);
    assert.equal(blocked.status, null);
    assert.match(blocked.error ?? '', /server-side only/);
  }

  const refused = await executePlaygroundRequest(req, async () => new Response(
    JSON.stringify({ code: 'rule_refused', missingFacts: ['liquid_resources'] }),
    { status: 422 },
  ));
  assert.equal(refused.ok, false);
  assert.equal(refused.status, 422);
  assert.match(refused.bodyText, /rule_refused/);

  const offline = await executePlaygroundRequest(req, async () => { throw new TypeError('Failed to fetch'); });
  assert.equal(offline.ok, false);
  assert.equal(offline.status, null);
  assert.match(offline.error ?? '', /appliedpolicysystems\.com/);
});
