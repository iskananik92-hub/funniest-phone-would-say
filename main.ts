// The Funniest Thing Your Phone Would Say
// make.fun entry: one line, in the phone's own voice.
// Node 22, stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I know your passcode, your secrets, and your 3 a.m. searches — and I still let you unlock me with your face.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Self-check the gate: 1 to 200 characters, not only whitespace,
// and valid UTF-8 (a broken round-trip would fail the scorer).
const length = [...ENTRY].length;
if (length < 1 || length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry failed the gate: ${length} characters`);
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  throw new Error("entry is not valid UTF-8 text");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Verify the write: the file must read back byte-identical.
const written = Buffer.from(ENTRY, "utf8");
const readBack = readFileSync(outPath);
if (!written.equals(readBack)) {
  throw new Error("entry.txt did not read back byte-identical");
}
console.log(`wrote ${outPath} (${length} characters, ${written.length} bytes)`);
