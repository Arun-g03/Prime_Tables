/** N x N products of the given primes. Row i, column j is primes[i] * primes[j]. */
export function multiplicationTable(primes) {
  return primes.map((rowPrime) => primes.map((columnPrime) => rowPrime * columnPrime));
}

/**
 * Right-aligned text table.
 * The corner cell is blank. Column headers and row labels are the primes.
 * Width follows the largest value, which is the square of the last prime.
 */
export function formatMultiplicationTable(primes) {
  const products = multiplicationTable(primes);
  const width = String(primes[primes.length - 1] ** 2).length;
  const cell = (value) => String(value).padStart(width);
  const blank = "".padStart(width);

  const header = `| ${blank} | ${primes.map(cell).join(" | ")} |`;
  const rows = products.map(
    (row, index) => `| ${cell(primes[index])} | ${row.map(cell).join(" | ")} |`,
  );

  return [header, ...rows].join("\n");
}
