import { activeAlgorithm, resolveAlgorithm } from "./algorithms.js";

/** Largest N the generators will accept. Past this, the sieve array cannot be built. */
export const maxPrimeCount = 1_000_000;

/**
 * The only prime function the terminal and the page call.
 * `algorithm` is a name from `algorithmTypes`, such as "sieve", or a function `(count) => number[]`.
 */
export function firstNPrimes(count, algorithm = activeAlgorithm) {
  if (!Number.isSafeInteger(count) || count < 1 || count > maxPrimeCount) {
    throw new RangeError(`N must be a whole number from 1 to ${maxPrimeCount}`);
  }

  const generate = typeof algorithm === "function" ? algorithm : resolveAlgorithm(algorithm);
  const primes = generate(count);

  if (!Array.isArray(primes) || primes.length !== count) {
    throw new Error("prime algorithm must return exactly `count` primes");
  }

  return primes;
}
