import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { nthPrimeUpperBound, primesUpTo } from "../src/primes/algorithms.js";
import { firstNPrimes, maxPrimeCount } from "../src/primes/primes.js";

const algorithmNames = ["sieve", "linear", "segmented", "trial", "wheel"];

describe("primesUpTo", () => {
  test("returns no primes below 2", () => {
    assert.deepEqual(primesUpTo(1), []);
  });

  test("lists primes up to 30", () => {
    assert.deepEqual(primesUpTo(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });
});

describe("firstNPrimes", () => {
  test("returns the first prime when N is 1", () => {
    assert.deepEqual(firstNPrimes(1), [2]);
  });

  test("returns the primes used by the N = 3 sample", () => {
    assert.deepEqual(firstNPrimes(3), [2, 3, 5]);
  });

  test("returns the first 10 primes", () => {
    assert.deepEqual(firstNPrimes(10), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  test("rejects a count below 1", () => {
    assert.throws(() => firstNPrimes(0), /whole number from 1/);
  });

  test("rejects an N too large to sieve", () => {
    assert.throws(() => firstNPrimes(Number("99999999999999999999")), RangeError);
    assert.throws(() => firstNPrimes(maxPrimeCount + 1), /at most|from 1 to/);
  });

  test("uses a replacement algorithm when one is passed in", () => {
    const odds = (count) => Array.from({ length: count }, (_, index) => index * 2 + 1);
    assert.deepEqual(firstNPrimes(3, odds), [1, 3, 5]);
  });

  test("rejects an algorithm that returns the wrong number of values", () => {
    assert.throws(() => firstNPrimes(3, () => [2, 3]), /exactly `count` primes/);
  });

  test("selects a named algorithm", () => {
    assert.deepEqual(firstNPrimes(5, "trial"), [2, 3, 5, 7, 11]);
  });

  test("rejects an unknown algorithm name", () => {
    assert.throws(() => firstNPrimes(3, "missing"), /Unknown prime algorithm/);
  });
});

describe("generators", () => {
  test("all five return the same first 100 primes", () => {
    const expected = firstNPrimes(100, "sieve");

    for (const name of algorithmNames) {
      assert.deepEqual(firstNPrimes(100, name), expected, name);
    }
  });

  test("all five return the 10,000th prime", () => {
    for (const name of algorithmNames) {
      const started = performance.now();
      const primes = firstNPrimes(10_000, name);
      const elapsedMs = performance.now() - started;

      assert.equal(primes.at(-1), 104729, name);
      assert.ok(elapsedMs < 1000, `${name} took ${elapsedMs.toFixed(1)}ms`);
    }
  });
});

describe("sieve performance", () => {
  test("generates the first 10,000 primes and checks the last one", () => {
    const started = performance.now();
    const primes = firstNPrimes(10_000);
    const elapsedMs = performance.now() - started;

    assert.equal(primes.length, 10_000);
    assert.equal(primes[0], 2);
    assert.equal(primes[9], 29);
    // 10,000th prime.
    assert.equal(primes.at(-1), 104729);
    assert.ok(elapsedMs < 1000, `sieve took ${elapsedMs.toFixed(1)}ms`);
    assert.ok(nthPrimeUpperBound(10_000) >= 104729);
  });
});
