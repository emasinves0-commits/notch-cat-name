// Entrypoint for the cat-name bounty: emits the chosen one-line entry.
// The grader runs this file with cwd=/ and a read-only repo, so all output
// goes to MAKEFUN_OUTPUT_DIR (defaulting to /output) and the file mode is
// pinned explicitly after the write.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAT_ENTRY_LINE =
  "Notch — a screen door took his ear tip at nine weeks; he stops at every doorway, checks both sides, and sends the dog through first.";

const MAX_ENTRY_CHARS = 280;

// The winning line is 134 UTF-8 bytes (the em dash costs 3 bytes, so the
// byte count differs from the character count). Pin it exactly so any
// accidental edit to the text fails loudly instead of shipping silently.
const EXPECTED_ENTRY_BYTES = 134;

function assertEntryIsLegal(line: string): void {
  if (line.length < 1 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry length ${line.length} outside 1..${MAX_ENTRY_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const actualBytes = Buffer.byteLength(line, "utf8");
  if (actualBytes !== EXPECTED_ENTRY_BYTES) {
    throw new Error(`entry is ${actualBytes} bytes, expected ${EXPECTED_ENTRY_BYTES}`);
  }
}

function emitEntry(line: string): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  chmodSync(outPath, 0o644);
  return outPath;
}

assertEntryIsLegal(CAT_ENTRY_LINE);
const writtenTo = emitEntry(CAT_ENTRY_LINE);
console.log(`wrote ${writtenTo} (${Buffer.byteLength(CAT_ENTRY_LINE, "utf8")} bytes)`);
