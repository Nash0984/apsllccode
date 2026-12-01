import assert from 'node:assert/strict';
import test from 'node:test';
import { centsFromTyped, money, plainCitation, typedFromCents } from '../src/components/toolFormat.ts';

test('a typed dollar amount reads as cents, and anything else reads as null', () => {
  const cases: [string, number | null][] = [
    ['2,300', 230000], ['$2300.5', 230050], ['2300.50', 230050], [' 0 ', 0],
    ['23.456', null], ['two', null], ['', null], ['2.', null], ['1.2.3', null], ['.5', null], ['-5', null],
  ];
  for (const [typed, cents] of cases) assert.equal(centsFromTyped(typed), cents, typed);
});

test('amounts show as a person would read or type them', () => {
  assert.equal(money(58700), '$587');
  assert.equal(money(61150), '$611.50');
  assert.equal(typedFromCents(230000), '2,300');
  assert.equal(plainCitation('7 CFR 273.10 (FY 2027 COLA)'), '7 CFR 273.10');
  assert.equal(plainCitation('26 U.S.C. 6409'), '26 U.S.C. 6409');
});
