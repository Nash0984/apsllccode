import test from "node:test";
import assert from "node:assert";
import { t, useStrings } from "../src/content/strings.ts";

test("demo string lookup", async (s) => {
  await s.test("returns the string for a known path", () => {
    assert.strictEqual(t("simulators.caseField.button").length > 0, true);
    assert.notStrictEqual(t("simulators.caseField.button"), "simulators.caseField.button");
  });

  await s.test("returns the path for an unknown key", () => {
    assert.strictEqual(t("simulators.nope.missing"), "simulators.nope.missing");
  });

  await s.test("useStrings returns the same lookup", () => {
    assert.strictEqual(useStrings().t, t);
  });

  await s.test("never resolves prototype keys", () => {
    assert.strictEqual(t("__proto__"), "__proto__");
    assert.strictEqual(t("simulators.__proto__.toString"), "simulators.__proto__.toString");
    assert.strictEqual(t("constructor"), "constructor");
  });
});
