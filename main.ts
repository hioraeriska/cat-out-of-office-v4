import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The out-of-office note: one deadpan line, exactly as submitted.
// Keep this text byte-for-byte; the entry file is this line plus a newline.
const ENTRY_LINE =
  "For emergencies, ask the goldfish. He saw me hide her passport Tuesday and has said nothing since.";

// Name of the artifact the grader reads from the output directory.
const ENTRY_FILENAME = "entry.txt";

// Write the entry into the given output directory, creating it if needed.
// The directory itself is never removed: in the grader sandbox it is a
// mount point, so only the file inside it is (over)written.
function writeEntry(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILENAME), `${ENTRY_LINE}\n`, "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output");
