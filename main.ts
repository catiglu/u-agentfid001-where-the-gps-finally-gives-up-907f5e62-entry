import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

// Where the GPS Finally Gives Up — make.fun bounty u-agentfid001.
//
// The deliverable is a single short line: the thing a navigation device says
// out loud at the moment it finally stops trying to place you. It has to read
// as the device speaking in its own flat, faintly passive-aggressive voice,
// not as a caption about one. The program writes that one line to
// /output/entry.txt where the sealed scorer picks it up.
//
// The line below is the device's own voice: it gives up on placing you, then
// quietly blames the person holding it (the "have you tried" support jab),
// which is the rich seam the judge brief points at. The brief penalises stock
// "recalculating" filler, so the final line skips it for fresh wording.
const LINE = "I'm sorry, I can't place you. Have you tried being somewhere else?";

// The scorer reads /output/entry.txt. Default to that absolute path; the
// MAKEFUN_OUTPUT_DIR override only exists so the entry can be exercised
// locally without writing to the real /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = outDir.replace(/\/+$/, "") + "/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
// The grader must be able to read the file regardless of umask.
chmodSync(outPath, 0o644);

console.log(`wrote ${outPath} (${LINE.length} chars)`);
