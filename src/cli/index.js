/**
 * Terminal entry.
 * 1. Read N from the first argument, or ask for it.
 * 2. Ask firstNPrimes for that many primes. The second argument names the generator.
 * 3. Print how long that took, then the multiplication grid.
 * A walkthrough is in docs/reading.md.
 */
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { activeAlgorithm, resolveAlgorithm } from "../primes/algorithms.js";
import { parseCount } from "../input/input.js";
import { firstNPrimes } from "../primes/primes.js";
import { formatMultiplicationTable } from "../table/table.js";

/**
 * N is how many primes to use. It comes from the first CLI argument
 * (`node src/cli/index.js 3`) or, if that is missing, from a prompt.
 */
async function readCount() {
  const argument = process.argv[2];
  if (argument !== undefined) return parseCount(argument);

  const prompt = readline.createInterface({ input: stdin, output: stdout });
  try {
    const answer = await prompt.question("Enter N (a whole number >= 1): ");
    return parseCount(answer);
  } finally {
    // Close the prompt even when parseCount throws, so the process can exit.
    prompt.close();
  }
}

try {
  const count = await readCount();
  // Optional second argument: a name from algorithmTypes, such as "linear".
  // Omitted means activeAlgorithm in algorithms.js.
  const algorithmName = process.argv[3] ?? activeAlgorithm;
  const algorithm = resolveAlgorithm(algorithmName);
  const started = performance.now();
  const primes = firstNPrimes(count, algorithm);
  const elapsedMs = performance.now() - started;
  stdout.write(`${algorithmName} took ${elapsedMs.toFixed(3)} ms\n`);
  stdout.write(`${formatMultiplicationTable(primes)}\n`);
} catch (error) {
  // Bad N or an unknown algorithm name. Print the reason and exit with a failure code.
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
}
