// The best meal you ever had — one sentence, at most 200 characters.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output)
// and prints it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 2 a.m. on a plastic stool in Batam, a street vendor slid me charred-edge nasi goreng still hissing from the wok, and I have chased that smoke ever since.";

// Self-checking gate: validate the entry against the sealed gate before
// writing anything. Throws on failure so a bad entry can never be emitted.
function gateCheck(text: string): void {
  if (typeof text !== "string") throw new Error("entry is not a string");
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200 characters`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  if (text.trim() !== text) throw new Error("entry has leading/trailing whitespace");
  if (/\n|\r/.test(text)) throw new Error("entry must be a single line");
  const scrubbed = text.replace(/\b([APap])\.([Mm])\./g, "$1$2"); // "2 a.m." is not a sentence break
  const sentences = scrubbed.split(/[.!?]/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
  }
  if (!/[.!?]$/.test(text)) throw new Error("entry must end with terminal punctuation");
}
gateCheck(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
