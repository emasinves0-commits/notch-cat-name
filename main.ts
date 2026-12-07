// Your Cat's Name and Why It's Called That: One Line
// Writes the single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Notch — a screen door took his ear tip at nine weeks; he stops at every doorway, checks both sides, and sends the dog through first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
