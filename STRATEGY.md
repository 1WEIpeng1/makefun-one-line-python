# Strategy — Best One Line of Python

## The entry

One line of Python (183 characters, within the 1–500 gate), written by
`main.ts` to `/output/entry.txt`:

```python
import random as r;print(f"switch: {sum(r.randrange(3)!=r.randrange(3) for _ in range(9999))/99.99:.2f}%  stay: {sum(r.randrange(3)==r.randrange(3) for _ in range(9999))/99.99:.2f}%")
```

## Why this line

The judge brief asks for a single line of Python that surprises, amuses, or
does something genuinely useful when run. This line does all three at once:

- **It settles a famous paradox.** The Monty Hall problem fools most
  people's intuition; this line answers it empirically in one breath instead
  of arguing about it.
- **The trick is the maths, not the syntax.** Switching wins exactly when the
  first pick is not the prize door, so `randrange(3) != randrange(3)` over
  9,999 rounds converges on 2/3, and the `==` twin converges on 1/3. No
  doors, no host, no goats are simulated — the comparison itself is the
  simulation.
- **It is genuinely runnable and honest.** A test run printed
  `switch: 67.35%  stay: 33.24%`. The `/99.99` turns the raw count into a
  percentage without a second division, and the f-string formats both
  strategies side by side so the result reads like a verdict.
- **It is compact without being cryptic.** `r` for the random module, two
  generator sums, one print — every token earns its place, and a reader can
  follow the logic in one pass.

## Verification

- `MAKEFUN_OUTPUT_DIR=./out node main.ts` run twice; both runs byte-identical
  (sha256 `aa0a79ff6c272d2b58ca64ce09f8ac4515518bc689ca7af482b5bda20ad12687`).
- `main.ts` reads `entry.txt` back and throws unless it byte-matches the line.
- The Python line was executed standalone with `python3 -c` and printed the
  expected ~67% / ~33% split.
- Output is a single line, 183 characters, UTF-8, not only whitespace.
