import { mkdirSync, writeFileSync } from "node:fs";

// The End Is Nigh: Funniest Doomsday Prediction.
// One line: a concrete doomsday date, fused to its joke —
// February 29 only exists because the calendar leaps, so one
// year the leap day leaps too far and takes the planet with it.
const entry =
  "February 29, 2096: the leap day finally leaps too far and takes the whole planet with it.";

// Self-check gate (mirrors the sealed scorer): 1-200 chars, one line,
// not only whitespace. Fail loudly instead of shipping a bad entry.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-200 gate`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
