// Cat's Out-of-Office — make.fun one-liner entry "Deposit in Bottle Caps".
// Mechanism: the cat is not napping or begging; it has sublet the apartment.
// Revision from the longer draft: cut "has gone" and "kitchen", folded the
// deposit into a dash clause so the last beat ("their approval") lands fast,
// and kept the two concrete details (three raccoons, bottle caps) that make
// the cat sound like a smug little landlord rather than a generic worker.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Out of office: my human is on vacation, so I've rented his apartment to three raccoons until Friday — deposit paid in bottle caps. Your email is on the counter for their approval.";

const LIMIT = 200;
if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} chars, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} chars -> ${out})`);
