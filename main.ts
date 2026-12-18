// The Pillow's Alibi: One Funny Line — writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Your honor, I never held him down; he came back five times, pressed snooze, and called it 'just resting his eyes' — I merely witnessed the crime.";

// Refuse to hand in anything the gate would reject.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`line must be 1-160 characters on one line, got ${line.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
