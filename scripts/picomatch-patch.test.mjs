import assert from "node:assert/strict";
import test from "node:test";
import picomatch from "picomatch";

test("the local picomatch patch collapses single-branch repeated-star extglobs", () => {
  for (const pattern of ["+(*)", "+(*a)", "*(*a)", "+(a*)", "+(a*b)", "*(*.js)"]) {
    assert.doesNotMatch(
      picomatch.makeRe(pattern).source,
      /\)[+*]/u,
      `${pattern} should not compile to nested unbounded quantifiers`,
    );
  }

  assert.equal(picomatch.isMatch("abc", "+(*)c"), true);
  assert.equal(picomatch.isMatch("aaa", "+(*a)"), true);
  assert.equal(picomatch.isMatch("ab", "+(*a)"), false);
  assert.equal(picomatch.isMatch("foo.js", "*(*.js)"), true);
  assert.equal(picomatch.isMatch("foo.ts", "*(*.js)"), false);
});
