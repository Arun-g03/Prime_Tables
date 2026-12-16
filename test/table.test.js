import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { formatMultiplicationTable, multiplicationTable } from "../src/table/table.js";

const firstThreePrimes = [2, 3, 5];

describe("multiplicationTable", () => {
  test("builds the N = 3 products", () => {
    assert.deepEqual(multiplicationTable(firstThreePrimes), [
      [4, 6, 10],
      [6, 9, 15],
      [10, 15, 25],
    ]);
  });
});

describe("formatMultiplicationTable", () => {
  test("renders the N = 3 table with aligned columns", () => {
    assert.equal(
      formatMultiplicationTable(firstThreePrimes),
      [
        "|    |  2 |  3 |  5 |",
        "|  2 |  4 |  6 | 10 |",
        "|  3 |  6 |  9 | 15 |",
        "|  5 | 10 | 15 | 25 |",
      ].join("\n"),
    );
  });

  test("renders a single prime", () => {
    assert.equal(formatMultiplicationTable([2]), "|   | 2 |\n| 2 | 4 |");
  });
});
