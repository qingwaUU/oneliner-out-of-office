// Out of Office, Out of Patience — make.fun one-line entry.
// Writes the entry line to entry.txt inside the output directory.
// Ten thousand absurd prompts later, the auto-reply finally answers back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Thank you for reaching out. I am currently out of office, out of patience, and no longer pretending your prompt made sense.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, `${ENTRY}\n`, "utf8");
console.log(`Wrote entry to ${outFile}`);
