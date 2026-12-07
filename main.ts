import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of Python that settles the Monty Hall problem by simulation:
// switching doors wins about two thirds of the time, staying about one
// third. Two independent 9,999-round samples, one for each strategy, so
// the comparison is visible in a single run.
const line =
  "import random as r;print(f\"switch: {sum(r.randrange(3)!=r.randrange(3) for _ in range(9999))/99.99:.2f}%  stay: {sum(r.randrange(3)==r.randrange(3) for _ in range(9999))/99.99:.2f}%\")";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
// Read it back and compare byte for byte: what the judge reads must be
// exactly the line above, with no trailing newline or encoding surprise.
const back = readFileSync(target, "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`wrote entry.txt (${[...line].length} chars, read-back verified)`);
