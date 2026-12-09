// Best Excuse Wins — submit-session rewrite.
// The deadline moved because a laptop updated itself at 3 a.m.
import * as fs from "node:fs";
import * as path from "node:path";

const verdict =
  "The deadline moved because my laptop updated itself at 3 a.m. and took my whole project with it as a hostage.";

// The gate: 1 to 140 characters, not only whitespace, one line.
const size = verdict.length;
if (size < 1 || size > 140 || verdict.trim().length === 0) {
  throw new Error("Entry line is " + size + " characters; gate requires 1 to 140 characters.");
}
if (verdict.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
const target = path.join(dir, "entry.txt");
fs.writeFileSync(target, verdict, "utf8");
fs.chmodSync(target, 0o644);
console.log("Deadline excuse filed: " + verdict.length + " characters to " + target);
