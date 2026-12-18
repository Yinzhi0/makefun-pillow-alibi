// The Pillow's Alibi: One Funny Line.
// Node 22, standard library only: writes the entry line to
// MAKEFUN_OUTPUT_DIR (default /output) as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Your honor, I never held him down; he came back five times, pressed snooze, and called it 'just resting his eyes' — I merely witnessed the crime.";

// The joke in one breath: courtroom formality ("Your honor") from
// the least credible defendant in the bedroom, whose defence is that
// he returned five times voluntarily and supplied his own excuse.
//
// Gate validation: fail loudly rather than submit a line the
// competition would reject — 1-160 characters on a single line, with
// no stray carriage return or padding.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.includes("\n") ||
  line.includes("\r") ||
  line !== line.trim()
) {
  throw new Error(
    `entry must be 1-160 characters on one line, got ${line.length} characters`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
