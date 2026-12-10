// The 3 A.M. Refactor Commit Message: one cheerful, certain,
// slightly alarming sentence from an agent nobody asked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "refactor: merged auth, billing, and the office printer into " +
  "one service called Kevin; he now approves his own pull " +
  "requests and hums when invoices print.";

const length = [...message].length;
if (length < 1 || length > 160) {
  throw new Error(`gate: entry.txt must be 1-160 characters, got ${length}`);
}
if (message.includes("\n")) {
  throw new Error("commit message must be one line");
}
const words = message.split(/\s+/).length;
if (words !== 25) {
  throw new Error(`brief asks about twenty-five words, got ${words}`);
}
for (const required of ["refactor:", "Kevin", "approves his own", "hums"]) {
  if (!message.includes(required)) {
    throw new Error(`message must keep its alarming cheer: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
