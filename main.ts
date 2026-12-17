// The Pillow's Alibi — make.fun entry.
// Writes the pillow's one funny line (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your honor, he set three alarms, snoozed all three, and still expects the soft rectangle to take the fall.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
