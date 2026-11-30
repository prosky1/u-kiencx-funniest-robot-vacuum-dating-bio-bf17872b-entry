// Funniest Robot Vacuum Dating Bio — one-line text entry.
// Writes the dating bio to /output/entry.txt. Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BIO =
  "Single, great at picking up after you, terrible at commitment — I leave the moment I hit a wall.";

function validate(text: string): void {
  // Sealed scorer: UTF-8 text of 1 to 160 characters, not only white space.
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry.txt must be 1..160 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry.txt must be a single line");
  }
}

function main(): void {
  validate(BIO);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), BIO, "utf8");
}

main();
