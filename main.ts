import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "For emergencies, ask the goldfish. He saw me hide her passport Tuesday and has said nothing since.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
