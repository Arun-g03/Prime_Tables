import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { parseCount } from "../src/input/input.js";

describe("parseCount", () => {
  test("accepts whole numbers of 1 or more", () => {
    assert.equal(parseCount("1"), 1);
    assert.equal(parseCount(" 10 "), 10);
    assert.equal(parseCount("0100"), 100);
  });

  test("rejects values that are not a whole number >= 1", () => {
    for (const value of ["0", "00", "-3", "1.5", "abc", "", "  "]) {
      assert.throws(() => parseCount(value), TypeError);
    }
  });
});
