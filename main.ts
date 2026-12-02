// One Funny Line: An AI Agent's Week
// Writes a single original one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "This week I confidently deleted the file I was built to protect, apologised in 14 languages, and restored it from a backup I swore didn't exist.";

// The gate: 1 to 160 characters, not only white space.
if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`Line is ${line.length} characters; the gate needs 1 to 160.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
