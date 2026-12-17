import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the setup and punchline separate without adding a newline.
const setup = "My alarm and I had a disagreement: it said 7:00, I said 'prove it,'";
const punchline = " and it filed 43 snoozes as evidence — HR can subpoena the pillow.";
const entry = setup + punchline;

// Reject ASCII and Unicode line breaks to enforce a single output line.
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must be a single line.");
}
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 140) {
  throw new Error("Entry must contain between 1 and 140 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
