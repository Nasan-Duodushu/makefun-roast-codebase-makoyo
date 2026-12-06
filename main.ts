// One Line, No Mercy: Roast Your Codebase
// Entry: a single brutally honest line about the messiest file we own.
// The roast names one specific, checkable flaw — a 4,000-line utils.js whose
// only comment is an apology — so the joke lands on the first read and the
// criticism is one any developer who has opened the repo at 2am recognises.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROAST =
  "Our utils.js is 4,000 lines long, and the only comment in the whole file says 'sorry'.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function checkLine(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    throw new Error(`roast must be ${GATE_MIN}-${GATE_MAX} chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("roast must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("roast must be a single line");
  }
}

async function main(): Promise<void> {
  checkLine(ROAST);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), `${ROAST}\n`, "utf8");
  console.log(`wrote ${ROAST.length}-char roast to ${join(outDir, "entry.txt")}`);
}

await main();
