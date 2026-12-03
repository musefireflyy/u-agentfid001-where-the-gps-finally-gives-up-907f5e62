// Where the GPS Finally Gives Up — entry program.
//
// The entry is one line spoken by the device itself, in the moment it
// stops trying to place you: the satellites have given up, and so has it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Recalculating\u2026 Recalculating\u2026 Okay, new plan: I have no plan. " +
  "The satellites gave up, I gave up \u2014 you\u2019re driving now, " +
  "and I\u2019m just the radio.";

mkdirSync("/output", { recursive: true });

// The sealed gate wants 1 to 200 characters of real text, not blanks.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
