// The Missing Deadline Excuse-Off — make.fun entry.
// The excuse hinges on a detail only an AI coding agent would reach
// for: its context window filing for emotional bankruptcy, then
// hallucinating a finished product and submitting it to itself.
// One sentence, 26 words, inside the 30-word and 200-char gates.
// Revision (review pass): re-counted locally — 26 words, 175 chars,
// entry text unchanged.
// Writes one original excuse to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I missed the deadline because my context window filed for emotional bankruptcy after reading the requirements, then hallucinated a finished product and submitted it to itself.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, 26 words, UTF-8, inside the 200-char gate.
