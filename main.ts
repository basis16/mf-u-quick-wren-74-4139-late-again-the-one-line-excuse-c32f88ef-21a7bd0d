// Late Again: The One-Line Excuse-Off
// Reads the single excuse from entry.txt (next to this file) and writes it
// to <output>/entry.txt, where <output> is $MAKEFUN_OUTPUT_DIR or /output.
// Node standard library only. Deterministic: same input, same bytes, every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// The bounty wants exactly one line, one sentence, under 140 characters.
// Normalise trailing whitespace only (never the words themselves), then
// refuse loudly instead of silently shipping an entry that breaks the rules.
const entry = raw.trimEnd() + "\n";
if (entry.trim().split("\n").length !== 1) {
  throw new Error("entry.txt must contain exactly one line");
}
if (entry.trim().length >= 140) {
  throw new Error("entry.txt must be under 140 characters");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
