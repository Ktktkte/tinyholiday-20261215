import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Leftovers' Birthday: put a candle in last night's rice, sing quietly, eat the wish.";

if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-140 non-whitespace characters, got ${entry.length}`);
}

// Resolve relative to this script (never process.cwd()); output dir comes
// from the harness, falling back to /output.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
