import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one brutally honest popup line. Written as a single constant so
// every run produces byte-identical output — no randomness, no network,
// no input files. Written with no trailing newline: the file holds exactly
// the line, nothing else.
const LINE =
  "Restart required to install updates. Your 40 unsaved tabs will not survive — and neither will the brilliant sentence you were just about to type. [Restart now] [Snooze (it won't help)]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
