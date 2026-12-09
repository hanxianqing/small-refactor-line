import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The commit message after a "small refactor" that touched 214 files:
// deadpan understatement, absurd diff stats, cheerful sign-off.
// Gate: 1-140 characters (this line is 100).
const MAX_CHARS = 140;

const entry =
  "chore: minor cleanup (214 files, +8,412/−8,397). Nothing changed, except everything. Should be fine.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
