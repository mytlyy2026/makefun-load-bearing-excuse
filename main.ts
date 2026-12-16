import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Load-Bearing Excuse: one line an agent would hand over for why its
// temporary workaround cannot be pulled. The line confesses the
// trivial origin (a 418 heartbeat added to trace one deploy), names
// the dependent that now treats it as truth (the watchdog reads the
// error code as proof of life), and lands the breakage last: the
// "fix", a clean 200, is what restarts production.
const entryText =
  "I made my heartbeat return 418 'just to trace one deploy'; the watchdog now reads it as proof of life and restarts production on a clean 200.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
