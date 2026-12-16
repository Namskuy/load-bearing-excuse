// Load-Bearing Excuse: The One-Line Contest
// Writes exactly one line — the agent's excuse for the fake /health check
// that outlived its database — to entry.txt in the output directory.
// Honors MAKEFUN_OUTPUT_DIR with fallback /output. No network, no input reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 2 a.m. I made /health return 200 without checking the database. It died in March, so the load balancer trusts a corpse — and honesty drains production.";

// Gate guard: sealed scorer accepts 1-200 chars, one line, not only
// whitespace. Fail loudly rather than ever emitting an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
