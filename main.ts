// The Funniest Excuse You Overslept With — one line, at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I set 47 alarms, but my cat learned to snooze them and used my face as a heated mattress until 11.";

// Self-check before writing: the gate takes 1-120 characters, and the
// brief wants exactly one sentence. Fail loudly rather than ship a dud.
const terminators = line.match(/[.!?]/g) ?? [];
if (line.length === 0 || line.length > 120) {
  console.error(`line is ${line.length} characters, outside 1-120`);
  process.exit(1);
}
if (terminators.length !== 1 || !/[.!?]$/.test(line)) {
  console.error(`expected one sentence, found ${terminators.length} terminators`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
