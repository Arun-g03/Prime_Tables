/**
 * Prime generators. Each one is `(count) => number[]` and returns the first
 * `count` primes. Change `activeAlgorithm` to hotswap the one the app uses.
 * You can also pass a name as the second CLI argument: `node src/cli/index.js 10 linear`.
 *
 * Names: "sieve", "linear", "segmented", "trial", "wheel".
 */

/**
 * Upper bound for the nth prime (n starts at 1).
 * For n >= 6, Rosser's theorem says p(n) < n * (ln n + ln ln n).
 * Smaller counts use a fixed bound that covers the 5th prime, 11.
 */
export function nthPrimeUpperBound(count) {
  if (count < 6) return 12;
  const logCount = Math.log(count);
  return Math.ceil(count * (logCount + Math.log(logCount)));
}

/**
 * Sieve of Eratosthenes. Returns every prime less than or equal to `limit`.
 *
 * An unmarked number is prime. Its multiples are then marked, starting at p*p,
 * because smaller multiples were already marked by a smaller prime.
 * Up to 10: 2 marks 4, 6, 8, 10 and 3 marks 9, leaving 2, 3, 5, 7.
 */
export function primesUpTo(limit) {
  if (limit < 2) return [];

  const composite = new Uint8Array(limit + 1);
  const primes = [];

  for (let number = 2; number <= limit; number += 1) {
    if (composite[number]) continue;

    primes.push(number);

    // `number > limit / number` avoids multiplying past `limit`.
    if (number > limit / number) continue;

    for (let multiple = number * number; multiple <= limit; multiple += number) {
      composite[multiple] = 1;
    }
  }

  return primes;
}

/**
 * Ask a "primes up to limit" function for a high enough limit, then keep
 * the first `count` primes. The limit doubles if the estimate comes up short.
 */
function firstCountFromLimit(primesUpToLimit, count) {
  let limit = nthPrimeUpperBound(count);
  let primes = primesUpToLimit(limit);

  while (primes.length < count) {
    limit *= 2;
    primes = primesUpToLimit(limit);
  }

  return primes.slice(0, count);
}

/** First `count` primes, using the sieve of Eratosthenes. */
export function sieveFirstNPrimes(count) {
  return firstCountFromLimit(primesUpTo, count);
}

/**
 * Linear sieve. Each composite is crossed off once, by its smallest prime
 * factor, so the pass over the range is linear in the limit.
 */
export function linearPrimesUpTo(limit) {
  if (limit < 2) return [];

  const smallestFactor = new Uint32Array(limit + 1);
  const primes = [];

  for (let number = 2; number <= limit; number += 1) {
    if (smallestFactor[number] === 0) {
      smallestFactor[number] = number;
      primes.push(number);
    }

    for (const prime of primes) {
      const composite = prime * number;
      if (composite > limit) break;

      smallestFactor[composite] = prime;
      // `prime` divides `number`, so it is the smallest factor of this composite.
      // Later primes would mark the same composite again.
      if (number % prime === 0) break;
    }
  }

  return primes;
}

/** First `count` primes, using the linear sieve. */
export function linearSieveFirstNPrimes(count) {
  return firstCountFromLimit(linearPrimesUpTo, count);
}

/**
 * Segmented sieve. Primes up to √limit mark one window of the range at a time,
 * so the composite flags stay in a small array instead of one entry per number.
 */
export function segmentedPrimesUpTo(limit) {
  if (limit < 2) return [];

  const root = Math.floor(Math.sqrt(limit));
  const basePrimes = primesUpTo(root);
  const segmentSize = Math.max(root, 32_768);
  const primes = [];

  for (let low = 2; low <= limit; low += segmentSize) {
    const high = Math.min(low + segmentSize - 1, limit);
    const composite = new Uint8Array(high - low + 1);

    for (const prime of basePrimes) {
      const remainder = low % prime;
      const aligned = remainder === 0 ? low : low + (prime - remainder);
      const squared = prime * prime;
      let multiple = aligned < squared ? squared : aligned;

      for (; multiple <= high; multiple += prime) {
        composite[multiple - low] = 1;
      }
    }

    for (let number = low; number <= high; number += 1) {
      if (composite[number - low] === 0) primes.push(number);
    }
  }

  return primes;
}

/** First `count` primes, using the segmented sieve. */
export function segmentedSieveFirstNPrimes(count) {
  return firstCountFromLimit(segmentedPrimesUpTo, count);
}

/** True when no prime already found divides `candidate`. Stops at √candidate. */
function isPrimeByKnownPrimes(candidate, primes) {
  for (const prime of primes) {
    if (prime * prime > candidate) return true;
    if (candidate % prime === 0) return false;
  }

  return true;
}

/**
 * Trial division. A candidate is prime when no prime found so far divides it.
 * Checking can stop once that prime is greater than the square root.
 */
export function trialDivisionFirstNPrimes(count) {
  const primes = [];

  for (let candidate = 2; primes.length < count; candidate += candidate === 2 ? 1 : 2) {
    if (isPrimeByKnownPrimes(candidate, primes)) primes.push(candidate);
  }

  return primes;
}

/**
 * Trial division on a 2-3-5 wheel. Candidates skip multiples of 2, 3, and 5.
 * The steps 4,2,4,2,4,6,2,6 walk the residues that can still be prime: 7, 11, 13, ...
 * 2, 3, and 5 themselves are seeded because the wheel starts at 7.
 */
const WHEEL_INCREMENTS = [4, 2, 4, 2, 4, 6, 2, 6];

export function wheelTrialDivisionFirstNPrimes(count) {
  const primes = [2, 3, 5].slice(0, count);
  if (primes.length === count) return primes;

  let candidate = 7;
  let wheelIndex = 0;

  while (primes.length < count) {
    if (isPrimeByKnownPrimes(candidate, primes)) primes.push(candidate);
    candidate += WHEEL_INCREMENTS[wheelIndex];
    wheelIndex = (wheelIndex + 1) % WHEEL_INCREMENTS.length;
  }

  return primes;
}

export const algorithmTypes = {
  sieve: sieveFirstNPrimes,
  linear: linearSieveFirstNPrimes,
  segmented: segmentedSieveFirstNPrimes,
  trial: trialDivisionFirstNPrimes,
  wheel: wheelTrialDivisionFirstNPrimes,
};

/** One of the keys in `algorithmTypes`. This is the generator the app uses unless you override it. */
export const activeAlgorithm = "sieve";

export function resolveAlgorithm(name = activeAlgorithm) {
  const algorithm = algorithmTypes[name];

  if (typeof algorithm !== "function") {
    const names = Object.keys(algorithmTypes).join(", ");
    throw new TypeError(`Unknown prime algorithm "${name}". Choose one of: ${names}`);
  }

  return algorithm;
}
