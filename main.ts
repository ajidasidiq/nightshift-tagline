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
