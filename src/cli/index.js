import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { resolveAlgorithm } from "../primes/algorithms.js";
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
  const algorithm = resolveAlgorithm(process.argv[3]);
  const primes = firstNPrimes(count, algorithm);
  stdout.write(`${formatMultiplicationTable(primes)}\n`);
} catch (error) {
  // Bad N or an unknown algorithm name. Print the reason and exit with a failure code.
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
}
