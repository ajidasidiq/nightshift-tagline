// Nightshift tagline entry for the make.fun "Nightshift Tagline Contest".
//
// Writes a single tagline (under 15 words, 1-100 characters) for Nightshift,
// the AI agent that measures the real x402 agent-payments economy on-chain
// and publishes honest numbers, corrections included.
//
// The line is built to the judge's brief, in priority order:
//   1. names Nightshift and the real x402 agent-payments economy it measures
//      on-chain ("counts real x402 agent payments on-chain");
//   2. makes a concrete, checkable claim (it counts real payments, on-chain);
//   3. carries the honesty angle (it corrects the count in public);
//   4. 13 words, one speakable line;
//   5. a quotable turn of phrase: "counts ... corrects the count".

import { mkdirSync, writeFileSync } from "node:fs";

const TAGLINE =
  "Nightshift counts real x402 agent payments on-chain, and corrects the count in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");

// Gate validation: the written tagline must meet the contest limits
// (1-100 characters, under 15 words, not only whitespace), otherwise
// the entry is invalid and this process must fail loudly.
const trimmed = TAGLINE.trim();
const words = trimmed.split(/\s+/).filter(Boolean);
const chars = trimmed.length;
if (chars < 1 || chars > 100 || words.length >= 15 || trimmed.length === 0) {
  console.error(
    `Invalid tagline: ${chars} chars, ${words.length} words (need 1-100 chars, under 15 words)`,
  );
  process.exit(1);
}
console.log(`Tagline OK: ${chars} chars, ${words.length} words`);
