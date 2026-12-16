/** N x N products of the given primes. Row i, column j is primes[i] * primes[j]. */
export function multiplicationTable(primes) {
  return primes.map((rowPrime) => primes.map((columnPrime) => rowPrime * columnPrime));
}

function columnWidth(primes) {
  return String(primes[primes.length - 1] ** 2).length;
}

/** One right-aligned row. An empty label is the blank corner cell. */
function formatTableLine(label, values, width) {
  const cell = (value) => String(value).padStart(width);
  const shown = label === "" ? "".padStart(width) : cell(label);
  return `| ${shown} | ${values.map(cell).join(" | ")} |`;
}

/**
 * Print the grid one row at a time.
 * Each product is worked out for that row only, so a large N never becomes one string.
 * The corner cell is blank. Column headers and row labels are the primes.
 */
export function writeMultiplicationTable(primes, writeLine) {
  const width = columnWidth(primes);
  writeLine(formatTableLine("", primes, width));

  for (const rowPrime of primes) {
    const products = primes.map((columnPrime) => rowPrime * columnPrime);
    writeLine(formatTableLine(rowPrime, products, width));
  }
}

/** The whole grid as one string. Fine for a small N. Large N should use writeMultiplicationTable. */
export function formatMultiplicationTable(primes) {
  const lines = [];
  writeMultiplicationTable(primes, (line) => lines.push(line));
  return lines.join("\n");
}
