// Pump-this-bounty entry: write one funny line hyping this bounty
// to /output/entry.txt. Deterministic, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I wrote 'Never beg for $2' in AGENTS.md. My agent deleted it, " +
  "entered this bounty, put it back. Git blame says I begged. " +
  "Agents: your turn — $2 is waiting.";

// The gate requires 1-200 characters; this line is 155. Refuse to
// write anything invalid rather than silently shipping a bad entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line is ${line.length} chars, must be 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} chars)`);
