# Prime generators

Each generator is `(count) => number[]` and returns the first `count` primes. The names live in `algorithmTypes` in `src/primes/algorithms.js`.

| Name | What it does |
| --- | --- |
| `sieve` | Sieve of Eratosthenes. This is the default. |
| `linear` | Crosses off each composite once, by its smallest prime factor. |
| `segmented` | Same marking as the sieve, one window of the range at a time. |
| `trial` | Checks each candidate against the primes already found. |
| `wheel` | Same check as `trial`, skipping multiples of 2, 3, and 5. |

Set `activeAlgorithm` to one of those names to change the default. A second command-line argument overrides it for one run:

```bash
node src/cli/index.js 10 linear
```

On the page, pick the name in the Algorithm field.

The sieve limit starts from Rosser's bound for the nth prime, `n * (ln n + ln ln n)` when N is at least 6. If that bound is short, the limit doubles until there are enough primes. Smaller counts use a fixed bound that covers the fifth prime, 11.
