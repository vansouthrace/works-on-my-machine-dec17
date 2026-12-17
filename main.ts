import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse, delivered straight-faced. The confession escalates:
// config, then the fix, then the agent itself — and none of it ships.
const line =
  "It works on my machine because the missing config, the uncommitted fix, and half my personality are all installed locally and none of them ship.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}

console.log(line);
