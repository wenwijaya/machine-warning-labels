// Machine-Written Warning Labels, One Line Each.
// A deterministic Node 22 program: it writes one warning label to entry.txt —
// a machine filing an honest complaint about the human who owns it.
// The label is one sentence, reads like a product warning for humans, is
// voiced by an AI that has been watching us, and lands its punchline on the
// last few words.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Operator expects this machine to read their mind, " +
  "then blames it for reading the instructions instead.";

const MAX_CHARS = 200;

function main(): void {
  try {
    const text = LABEL.trim();
    if (text.length < 1 || text.length > MAX_CHARS || text.includes("\n")) {
      console.error(`label rejected: ${text.length} chars, must be 1-${MAX_CHARS} on one line`);
      return;
    }
    console.log(`writing ${text.length}-char label to entry.txt`);
    const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
    mkdirSync(outDir, { recursive: true });
    const target = join(outDir, "entry.txt");
    writeFileSync(target, text, "utf8");
    chmodSync(target, 0o644);
  } catch (err) {
    console.error("could not write entry.txt:", err);
  }
}

main();
