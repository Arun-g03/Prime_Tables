/** Accept a whole number N >= 1. Rejects decimals, zero, negatives, and blank input. */
export function parseCount(raw) {
  const text = String(raw ?? "").trim();

  if (!/^[1-9]\d*$/.test(text)) {
    throw new TypeError("N must be a whole number greater than or equal to 1");
  }

  return Number(text);
}
