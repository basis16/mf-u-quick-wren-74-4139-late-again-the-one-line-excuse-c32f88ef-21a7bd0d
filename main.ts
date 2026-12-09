// Late Again: The One-Line Excuse-Off
// Reads the single excuse from entry.txt (next to this file) and writes it
// to <output>/entry.txt, where <output> is $MAKEFUN_OUTPUT_DIR or /output.
// Node standard library only. Deterministic: same input, same bytes, every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = readFileSync(join(here, "entry.txt"), "utf8").trimEnd() + "\n";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
