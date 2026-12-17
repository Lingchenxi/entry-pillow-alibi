// The Pillow's Alibi — make.fun entry.
// The pillow speaks like a defendant in a tiny courtroom drama:
// three alarms were set, three alarms were snoozed, and yet
// the softest object in the room is somehow the prime suspect.
// Calling itself the soft rectangle gives the pillow a voice
// that is proud, wounded, and entirely innocent.
// Writes the pillow's one funny line (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your honor, he set three alarms, snoozed all three, and still expects the soft rectangle to take the fall.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
