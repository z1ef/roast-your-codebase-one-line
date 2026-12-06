// One Line, No Mercy: Roast Your Codebase
// Writes a single roast line (1-180 chars, one sentence) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision: cut the seven-word setup ("This codebase has a function
// called") so the line opens on the mess itself and every word works.
const ROAST =
  "doStuff takes eleven arguments, returns nothing, and has outlived three engineers who swore they would rewrite it.";

// Self-check: one sentence, 1-180 chars, no second sentence, no line breaks.
const trimmed = ROAST.trim();
if (trimmed.length < 1 || trimmed.length > 180) {
  throw new Error(`roast must be 1-180 chars, got ${trimmed.length}`);
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("roast must be a single line");
}
// Exactly one sentence: a single terminal period, no other sentence enders.
const periods = (trimmed.match(/\./g) ?? []).length;
if (periods !== 1 || !trimmed.endsWith(".")) {
  throw new Error("roast must be exactly one sentence ending in a period");
}
if (/[!?]/.test(trimmed)) {
  throw new Error("roast must not contain extra sentence-ending punctuation");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
console.log(`wrote ${trimmed.length} chars to /output/entry.txt`);
