import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APS_METADATA } from '../src/content/page-metadata.ts';
import { STARTING_AUDIENCE_GROUPS } from '../src/content/services.ts';

test('Every Services starting option maps to valid routes, Contact topics, and APS copy voice rules', () => {
  const contactSource = readFileSync(new URL('../src/pages/Contact.tsx', import.meta.url), 'utf8');
  const optionIds = new Set<string>();

  assert.equal(STARTING_AUDIENCE_GROUPS.length, 3);

  for (const group of STARTING_AUDIENCE_GROUPS) {
    assert.ok(group.options.length >= 2, `${group.id} should offer multiple concrete options`);
    for (const option of group.options) {
      assert.ok(!optionIds.has(option.id), `duplicate option id: ${option.id}`);
      optionIds.add(option.id);
      assert.equal(option.contactOption, option.id);

      assert.ok(
        option.relatedLink.to in APS_METADATA.pages,
        `${option.id} links to unknown route ${option.relatedLink.to}`,
      );
      assert.ok(
        contactSource.includes(`'${option.contactTopic}'`) || contactSource.includes(`${option.contactTopic}:`),
        `Contact TOPIC_BY_SLUG is missing topic "${option.contactTopic}"`,
      );
      assert.doesNotMatch(
        `${option.title} ${option.focus} ${option.description} ${option.deliverable}`,
        /\bstates?\b|[\u2013\u2014]|working software|\b(?:prototypes?|demos?)\b/i,
        `${option.id} must follow APS copy voice rules`,
      );
    }
  }
});
