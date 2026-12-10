// The Funniest One-Line Excuse for Being Late — make.fun entry.
//
// Writes exactly one line (max 120 characters) to entry.txt in the
// output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output,
// which is where the grader reads it.
//
// The excuse is built to the judge's brief: a one-line excuse for being
// late first, then funnier, more human, more original, and drier / more
// specific / more surprising than a generic template. Marta is owed a
// payroll run, the lateness is a precise 24 minutes, the cabbie stopping
// for confession is the visual cause, and his meter still charging by
// the psalm is the concrete cost still running now — twist word last,
// no coda after it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Marta, 24 minutes late to payroll — my cabbie stopped for confession and his meter is still charging me by the psalm.";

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
