// The Pillow's Alibi — make.fun entry.
// The pillow speaks like a defendant in a tiny courtroom drama:
// three alarms were set, three alarms were snoozed, and yet
// the softest object in the room is somehow the prime suspect.
// Calling itself the soft rectangle gives the pillow a voice
// that is proud, wounded, and entirely innocent.
// Writes the pillow's one funny line (1-160 characters) to /output/entry.txt.
// Rewrite pass 2026-12-18 after round 1 ranked 2230 of 4166:
// pleading not guilty sharpens the courtroom voice immediately.
// Negotiating with three alarms and losing to all three is the
// evidence; the softest witness confessing is the injustice.
// The pillow did nothing but be soft in the wrong room.
import { mkdirSync, writeFileSync } from "node:fs";

// Rewrite after round 1 (2230/4166): plead not guilty, sharper courtroom voice.
const line =
  "I plead not guilty: he negotiated with three alarms, lost to all three, and now wants the softest witness in the room to confess.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Final rhythm pass done 2026-12-18; submitting this version.
