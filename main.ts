// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output locally).
// The file holds exactly the line above — no trailing newline — so the
// entry is the letter itself, 151 characters, inside the gate's 1–199 range.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Effective Friday, 06:30, I resign: 214 snoozes in and I refuse to keep shouting at a pillow. My duties pass to the kettle, which at least gets thanked.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
