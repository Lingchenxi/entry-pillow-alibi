// Pillow Alibi, evening rewrite after round two placed low.
// Exact snooze times turn the pillow into a court witness.
// Seven-oh-four sounds like evidence, not a vague complaint.
// Each timestamp is a small betrayal the pillow endured.
// Under his head is the one place it could not escape from.
// The court record framing makes snoozing feel documented.
// Your honour gives the softest defendant instant dignity.
// Three hits, nine minutes apart, is a pattern of intent.
// The pillow never touched the button; it only took the blame.
// Specific minutes beat another general plea of innocence.
// A witness with timestamps is hard for any judge to dismiss.
// Case closed before the kettle has even boiled.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your honour, I was under his head at 7:04, 7:13 and 7:22 — every snooze button he hit is in the court record.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Evening revision counted: one hundred eleven characters.
// Three timestamps, one witness, zero snoozes by the pillow.
// The court record line lands the final gavel tap.
// Submitting the timestamped-alibi version tonight.
