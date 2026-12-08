import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I faked a dentist appointment to skip the 4 p.m. meeting, and my boss booked it: Dr. Chen, Thursday, bring your insurance card.";

// Gate self-check (kit: /output/entry.txt must be UTF-8 text of 1-280
// characters, not only whitespace, one line). Fail loudly, never write bad output.
if (
  JOKE.length < 1 ||
  JOKE.length > 280 ||
  JOKE.includes("\n") ||
  JOKE !== JOKE.trim()
) {
  throw new Error(`joke fails kit gate: ${JOKE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
