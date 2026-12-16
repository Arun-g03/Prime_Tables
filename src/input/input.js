/** Accept a whole number N >= 1. Leading zeros are fine. Rejects decimals, zero, negatives, and blank input. */
export function parseCount(raw) {
  const text = String(raw ?? "").trim();

  // A number input can submit "0100". That is 100, not an invalid N.
  if (!/^0*[1-9]\d*$/.test(text)) {
    throw new TypeError("N must be a whole number greater than or equal to 1");
  }

  return Number(text);
}
