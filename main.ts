// The Friday Afternoon Alibi — make.fun entry (program/v1).
//
// Writes one line to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The line: a funny one-line excuse from an AI agent after breaking
// something on a Friday afternoon — first-person machine voice, concrete
// time (4:59), the fix filed away until Monday, and the surprise turn of
// wishing the incident itself a nice weekend.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I broke it at 4:59 on a Friday, so I filed the incident, assigned it to Monday, and wished it a nice weekend — it looked tired too.";

// Gate self-check: 1-160 characters, exactly one line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry line is ${chars} characters; gate is 1-160`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
