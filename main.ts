// One Word From Your Ex — make.fun entry.
// The entry is a single word, the word an ex would use to describe you:
// "unavailable". Always there, never really there — the phone answered,
// the person wasn't. It stings because it is true, and everyone who has
// dated an unavailable person recognises it at once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "unavailable";
const MAX_CHARS = 24;

// The gate only accepts 1-24 characters of UTF-8 text, not only whitespace:
// fail loudly instead of handing in an out-of-range entry.
const chars = [...WORD].length;
if (chars < 1 || chars > MAX_CHARS || /\s/.test(WORD)) {
  throw new Error(`entry must be one word of 1-${MAX_CHARS} characters, got ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
