import { activeAlgorithm, resolveAlgorithm } from "./algorithms.js";

/**
 * The only prime function the terminal and the page call.
 * `algorithm` is a name from `algorithmTypes`, such as "sieve", or a function `(count) => number[]`.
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
