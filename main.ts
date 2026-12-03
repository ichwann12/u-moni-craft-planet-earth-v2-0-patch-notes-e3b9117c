// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes one single-line patch note to entry.txt. The note is a fixed,
// hand-written line: a deadpan "known issue" recasting daylight saving
// time's absurd 23-hour and 25-hour days in November as a software bug
// the calendar team has been told about. It is deterministic: every run
// writes exactly the same bytes.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line. Kept in one place so the program's output is a single
// source of truth: 101 characters, one line, no trailing newline.
const LINE =
  "Known issue: November still has a 23-hour day and a 25-hour day; the calendar team has been notified.";

function outputDir(): string {
  // The grader gives MAKEFUN_OUTPUT_DIR; MAKEFUN_BOT_DIR is the legacy
  // read-only bot directory, so it is only a fallback.
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred !== undefined && preferred !== "") {
    return preferred;
  }
  const legacy = process.env.MAKEFUN_BOT_DIR;
  if (legacy !== undefined && legacy !== "") {
    return legacy;
  }
  return "output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
const target = join(dir, "entry.txt");
writeFileSync(target, LINE, { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);
