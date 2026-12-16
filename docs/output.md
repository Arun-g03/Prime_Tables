# Input and output

N is how many primes to show. It must be a whole number of at least 1. Zero, negatives, decimals, and blank input are rejected. On the terminal the error is printed and the process exits with a failure code. On the page the form stays up and the grid is not drawn.

The grid has N+1 rows and N+1 columns. The corner cell is blank. The first row and the first column are the primes. Every other cell is the product of its row prime and its column prime.

Both outputs also print how long the selected generator took. Only that generator runs. On the page, times for the same N stay listed while you switch algorithms. Reloading the page, or changing N, clears that list. Nothing is saved.

The terminal prints that grid with right-aligned columns, one row at a time, so a large N is not joined into one string. N can be at most 1000000. Pass N as the first argument, and optionally a generator name as the second:

```bash
node src/cli/index.js 10 linear
```

With no arguments, the terminal asks for N and uses `activeAlgorithm`.

The page asks for both on a form. It draws at most 100 primes, so a large grid does not lock the browser. A bigger N still works in the terminal. The server listens on port 3000, or on `PORT` if that is set.
