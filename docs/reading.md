# Reading the code

Start with one run:

```bash
node src/cli/index.js 3
```

The numbers in the first row and the first column are the first 3 primes: 2, 3, and 5. The corner is blank. Every other cell is a product. The cell in row 2, column 5 is 10 because 2 × 5 = 10. Those products are not primes.

The terminal does three things, in `src/cli/index.js`:

1. Read N. It is the first argument, or a prompt if you leave that argument off. N must be a whole number of at least 1.
2. Ask `firstNPrimes` for that many primes. A second argument, such as `linear`, picks which generator to use. Leave it off and the app uses `activeAlgorithm` in `src/primes/algorithms.js`.
3. Print how long that generator took, then print the grid from `src/table/table.js`.

`firstNPrimes` in `src/primes/primes.js` is the only prime function the terminal and the page call. It checks the count, calls the chosen generator, and checks that it returned exactly N numbers. The table code never searches for primes. It only multiplies the list it is given.

## The default generator

`sieve` is the sieve of Eratosthenes, in `primesUpTo`.

It needs every prime up to some limit, so `nthPrimeUpperBound` estimates how high the Nth prime can be. For a small N that estimate is just 12, which is enough to reach 11. For a larger N it uses Rosser's bound, `n * (ln n + ln ln n)`. If the estimate is short, the limit doubles and the sieve runs again.

Inside the sieve, walk the integers from 2 up to the limit. An unmarked number is prime. Then mark its multiples, starting at p × p, because every smaller multiple was already marked by a smaller prime.

Up to 10 that looks like this:

- 2 is prime. Mark 4, 6, 8, and 10.
- 3 is prime. Mark 9.
- 4 is already marked.
- 5 is prime. 25 is past 10, so there is nothing to mark.
- 7 is prime.

What remains is 2, 3, 5, and 7. `firstNPrimes(3)` keeps the first three of those.

## The other generators

They all return that same list. The names are in `algorithmTypes`.

| Name | In one sentence |
| --- | --- |
| `sieve` | Mark every multiple, and keep the unmarked numbers. |
| `linear` | Mark each composite once, using its smallest prime factor. |
| `segmented` | Do the same marking in windows, so the flag array stays small. |
| `trial` | Test each next number against the primes already found, and stop at its square root. |
| `wheel` | The same test, but skip multiples of 2, 3, and 5. |

The page in `src/web/page.js` calls the same `firstNPrimes` and draws the same products in an HTML table. It also times only the generator you picked. If you change the generator and leave N alone, the earlier times stay on screen, fastest first. Reload, or change N, and that list is gone.
