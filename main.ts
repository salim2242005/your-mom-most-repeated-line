// Your Mom's Most Repeated Line
// make.fun bounty: u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
// Writes one line — the sentence mom has repeated ten thousand times —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Runs on Node 22.18+ / Node 24 with built-in TypeScript type stripping.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm not running a restaurant — eat what's on your plate or go hungry.";

// Gate (per RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, a single line. Fail loudly otherwise.
function checkGate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`gate failed: line is ${line.length} chars, need 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate failed: line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate failed: line must be a single line");
  }
}

checkGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read back and verify the written file is byte-identical to the line.
const written = readFileSync(outFile, "utf8");
if (written !== LINE) {
  throw new Error("gate failed: written entry.txt differs from the line");
}
checkGate(written);
