import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line late excuse: everyday anchor (autocorrect), specific proof
// (15 minutes, three chairs), and a twist that lands on the last words.
const line =
  "Sorry I'm late: my phone autocorrected 'on my way' to 'on my way to confess,' and I spent 15 minutes convincing my boss it wasn't about the three missing office chairs.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
