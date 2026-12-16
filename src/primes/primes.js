import { activeAlgorithm, resolveAlgorithm } from "./algorithms.js";

/**
 * First `count` primes from the active algorithm.
 * `algorithm` may be a name from `algorithmTypes`, or a function `(count) => number[]`.
 */
export function firstNPrimes(count, algorithm = activeAlgorithm) {
  if (!Number.isInteger(count) || count < 1) {
    throw new TypeError("count must be an integer greater than or equal to 1");
  }

  const generate = typeof algorithm === "function" ? algorithm : resolveAlgorithm(algorithm);
  const primes = generate(count);

  if (!Array.isArray(primes) || primes.length !== count) {
    throw new Error("prime algorithm must return exactly `count` primes");
  }

  return primes;
}
