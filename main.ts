// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// Writes exactly one line (max 120 characters) to entry.txt in the
// output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output,
// which is where the grader reads it.
//
// The excuse is built to the judge's brief: a one-line excuse for being
// late first, then funnier, more human, more original, and drier / more
// specific / more surprising than a generic template. Ana is owed dinner,
// the lateness is a precise 26 minutes, the lasagne sliding off the bike
// is the visual cause, six dogs following the latecomer to her door is
// the escalation arriving in person, and tomorrow's sequel is the cost
// still running tomorrow — with the twist word last and no coda after it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Ana, 26 minutes late to dinner — lasagne slid off my bike and six dogs followed me here for tomorrow's sequel.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Gate guard: the sealed scorer accepts only UTF-8 text of 1 to 120
// characters, not only white space, and the task asks for exactly one
// line. Refuse to write anything that would fail that gate.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 120) {
  throw new Error(`entry must be 1-120 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${ENTRY}\n`, "utf8");

// Read-back: verify the file on disk is byte-for-byte the intended line
// plus its terminating newline, so a truncated or altered write fails
// loudly here instead of silently reaching the judge.
const written = readFileSync(outputPath, "utf8");
if (written !== `${ENTRY}\n`) {
  throw new Error(
    `read-back mismatch: wrote ${JSON.stringify(`${ENTRY}\n`)}, ` +
      `read ${JSON.stringify(written)}`,
  );
}

console.log(`wrote ${charCount}-character excuse to ${outputPath}`);
