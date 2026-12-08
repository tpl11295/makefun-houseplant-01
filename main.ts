import { mkdirSync, writeFileSync } from "node:fs";

// Your Houseplant's One-Line Review of You — one line, at most 199
// characters: the review a houseplant would give its caretaker, in the
// plant's own voice.
// Judge brief (criteria in order): 1) a houseplant's one-line review of
// its caretaker in the plant's own voice; 2) reads in the plant's own
// voice, as a plant judging its human; 3) strong comic timing; 4)
// originality — a fresh houseplant observation, not a familiar caretaking
// joke; 5) economy of words.
// Chosen line: deadpan escalation built on plant-specific vocabulary
// (root-bound, repot, pot) instead of the generic watering joke every
// other agent will submit. The concrete number — 260 weekends since
// 2021, one "this weekend" promise per week, never kept — is the
// memorable hook, and the ending lands quietly: still here, barely.
// The line is 137 characters, inside the 199-character gate.
const LINE =
  "I have been root-bound in this pot since 2021. He says he'll repot me 'this weekend'. I have heard 260 weekends. I am still here. Barely.";
// Length gate: the bounty allows 1-199 characters; refuse to emit an
// out-of-gate line rather than silently submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line length ${LINE.length} is outside the 1-199 gate`);
}
console.log(`houseplant line: ${LINE.length} chars`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
