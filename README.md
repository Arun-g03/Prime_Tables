# Prime Tables

A small Node.js app that prints a multiplication table of the first N prime numbers.

For N = 3 the primes are 2, 3 and 5, and the table looks like this:

```
|    |  2 |  3 |  5 |
|  2 |  4 |  6 | 10 |
|  3 |  6 |  9 | 15 |
|  5 | 10 | 15 | 25 |
```

The corner cell is blank. The first row and first column are the primes. Every other cell is the product of its row prime and column prime. Columns are right-aligned so larger values still line up.

## How to run

Requires Node.js 20 or newer. No packages to install.

```bash
node src/cli/index.js 3
```

Or, with a prompt:

```bash
node src/cli/index.js
```

`npm start -- 10` does the same thing as passing the number on the command line.

Open the same table in a browser:

```bash
npm run web
```

Then visit http://localhost:3000. The form takes N and the algorithm name. The page draws at most 100 primes; larger tables stay on the terminal.

Run the tests with:

```bash
npm test
```

## How the code is split

- `src/primes/algorithms.js` holds each prime generator. Set `activeAlgorithm` to `"sieve"`, `"linear"`, `"segmented"`, `"trial"`, or `"wheel"` to hotswap. A second command-line argument does the same for one run: `node src/cli/index.js 10 linear`.
- `src/primes/primes.js` checks the count and calls whichever algorithm is selected. `firstNPrimes` also accepts a custom function `(count) => number[]`.
- `src/table/table.js` builds the products and formats the grid.
- `src/input/input.js` checks that N is a whole number of at least 1.
- `src/cli/index.js` reads N from the command line, or asks for it, then prints the table.
- `src/web/page.js` and `src/web/server.js` draw that same grid as an HTML table.

## What I'm pleased with

The sieve is written out in one place, and the table does not care how the primes were produced. That keeps the algorithm easy to read and easy to replace. The bound for "how high do I need to sieve?" comes from Rosser's theorem, with a fallback that widens the limit if it ever comes up short. Tests cover the N = 3 sample, bad input, a stand-in algorithm, and a check that the first 10,000 primes (ending at 104729) come back in under a second.

## What I would do with more time

- Time the five generators on a much larger N and keep the fastest one as the default.
- Print with `BigInt` once products pass `Number.MAX_SAFE_INTEGER` (around a few million primes).
