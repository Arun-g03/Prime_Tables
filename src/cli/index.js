/**
 * Terminal entry.
 * 1. Read N from the first argument, or ask for it.
 * 2. Ask firstNPrimes for that many primes. The second argument names the generator.
 * 3. Print how long that took, then the multiplication grid.
 * A walkthrough is in docs/reading.md.
 */
import readline from "node:readline/promises";
import { pathToFileURL } from "node:url";
import { stdin, stdout } from "node:process";
import { activeAlgorithm, resolveAlgorithm } from "../primes/algorithms.js";
import { parseCount } from "../input/input.js";
import { firstNPrimes } from "../primes/primes.js";
import { writeMultiplicationTable } from "../table/table.js";

/**
 * N is how many primes to use. It comes from the first CLI argument
 * (`node src/cli/index.js 3`) or, if that is missing, from a prompt.
 */
async function readCount(argv, input, output) {
  const argument = argv[2];
  if (argument !== undefined) return parseCount(argument);

  const prompt = readline.createInterface({ input, output });
  try {
    const answer = await prompt.question("Enter N (a whole number >= 1): ");
    return parseCount(answer);
  } finally {
    // Close the prompt even when parseCount throws, so the process can exit.
    prompt.close();
  }
}

/** Run the terminal app. Returns 0 on success and 1 when N or the algorithm name is bad. */
export async function runCli(argv = process.argv, output = stdout, reportError = console.error) {
  try {
    const count = await readCount(argv, stdin, output);
    // Optional second argument: a name from algorithmTypes, such as "linear".
    // Omitted means activeAlgorithm in algorithms.js.
    const algorithmName = argv[3] ?? activeAlgorithm;
    const algorithm = resolveAlgorithm(algorithmName);
    const started = performance.now();
    const primes = firstNPrimes(count, algorithm);
    const elapsedMs = performance.now() - started;
    output.write(`${algorithmName} took ${elapsedMs.toFixed(3)} ms\n`);
    writeMultiplicationTable(primes, (line) => output.write(`${line}\n`));
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    reportError(message);
    return 1;
  }
}

const entry = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entry) {
  process.exitCode = await runCli();
}
