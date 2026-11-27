import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original roast of my own AI agent: it plans instead of doing.
// Single line, 109 chars, playful and self-deprecating.
const ROAST =
  "My agent spent an hour writing a plan, a risk matrix, and a retrospective for a job I finished in 40 seconds.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
