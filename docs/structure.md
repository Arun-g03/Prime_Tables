# Project layout

| Path | Role |
| --- | --- |
| `src/primes/algorithms.js` | The prime generators, `algorithmTypes`, and `activeAlgorithm`. |
| `src/primes/primes.js` | `firstNPrimes(count, algorithm)`. Checks the count, then calls the selected generator. `algorithm` may be a name or a function `(count) => number[]`. |
| `src/table/table.js` | Builds the N by N products and formats the terminal grid. |
| `src/input/input.js` | Accepts a whole number N of at least 1. |
| `src/cli/index.js` | Reads N from the command line, or asks for it, then prints the grid. |
| `src/web/page.js` | Turns that same grid into HTML. |
| `src/web/server.js` | Serves the page. The port is 3000 unless `PORT` is set. |

The table code never generates primes itself. Swap the generator and both the terminal and the page follow.

Readers should start with [how to read the code](reading.md).
