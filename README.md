# Prime Tables

Live page: https://arung.co.uk/prime-tables

A Node.js app that prints a multiplication table of the first N primes. The labels are the primes. Every other cell is the product of its row and its column. Columns are right-aligned.

```
|    |  2 |  3 |  5 |
|  2 |  4 |  6 | 10 |
|  3 |  6 |  9 | 15 |
|  5 | 10 | 15 | 25 |
```

## How to run

Requires Node.js 20 or newer. No packages to install.

```bash
node src/cli/index.js 3
npm start -- 10
npm test
npm run web
```

`npm run web` serves http://localhost:3000. The page draws at most 100 primes. Larger tables stay on the terminal.

Start with [how to read it](docs/reading.md). 
The other notes are [the project layout](docs/structure.md), [the prime generators](docs/algorithms.md), and [the input and output rules](docs/output.md).

## What I'm pleased with

The sieve is written out in one place, and the table does not care how the primes were produced. That keeps the algorithm easy to read and easy to replace. The bound for how high to sieve comes from Rosser's theorem, and the limit widens if that estimate comes up short. Tests cover the N = 3 sample, bad input, a stand-in algorithm, and a check that the first 10,000 primes (ending at 104729) come back in under a second.

## What I would do with more time

- Time the five generators on a much larger N and keep the fastest one as the default.
- Print with `BigInt` once products pass `Number.MAX_SAFE_INTEGER` (around a few million primes).

---

An AI assistant helped me write this. I reviewed the code and tested it myself.
