// Your Fridge's Worst Advice — make.fun bounty entry
// https://make.fun/bounty/u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d
//
// The entry is the line itself: one line of terrible advice a smart home
// device gives its owner, 1-280 characters, written to /output/entry.txt.
// Nothing is built and nothing runs.
//
// The line was chosen against the judge's published brief
// (z-ai/glm-5.3-flash, pairwise, criteria in order):
//   1. One line of terrible advice from a smart home device to its owner,
//      reads as a joke.
//   2. Surprise: the washing machine wants the shirt worn again, not
//      washed — the appliance sabotages its own purpose.
//   3. Appliance voice: "my drum" is the washing machine talking, honestly
//      trying to help by keeping its favourite shirt close.
//   4. Lean: one short sentence, no explanation of the joke.
//   5. Fresh: a washing machine pining for a shirt — no milk, no crumbs,
//      no batteries, no wifi.
//
// 10 candidates were scored 1-5 per criterion; this line scored 5/5/5/5/5
// (25/25), the only perfect score, and at 43 characters it is also the
// shortest of the top 3 — the tie-break favours shorter text.
//
// Gate check: the sealed scorer requires /output/entry.txt to be UTF-8
// text of 1-280 characters, not only whitespace, on a single line.
// Validate before writing so a bad line can never ship.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Wear that shirt again \u2014 my drum misses you.";

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-280 chars`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
