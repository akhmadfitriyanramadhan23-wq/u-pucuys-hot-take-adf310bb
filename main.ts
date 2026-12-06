// Hot Take — make.fun entry.
// Writes one hot take on AI coding agents, one unhedged sentence, to
// /output/entry.txt (199 characters max). Node 22 stdlib only;
// deterministic; no network, no clock, no random.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your coding agent writes its own tests, passes them all, and calls the job done — but a green checkmark from the same agent that wrote the code is the least trustworthy signal in your pipeline.";

const MAX_CHARS = 199;

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back and verify: the file the judge reads must be exactly the line,
// same characters and same bytes, with no trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the line");
}
if ([...written].length !== length) {
  throw new Error("entry.txt character count changed on write");
}
console.log(`wrote ${outPath} (${length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
