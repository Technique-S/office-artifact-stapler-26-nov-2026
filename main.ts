// Entry point: validate the judged one-line placard, then write it to /output/entry.txt.
// A post-write read-back keeps the output honest if the platform copies bytes differently.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { LINE, checkLine } from "./placard.ts";

function main(): void {
  const problem = checkLine(LINE);
  if (problem) throw new Error(problem);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, "utf8");
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt did not round-trip the validated line");
  }
  console.log("wrote " + target + " (" + [...LINE].length + " characters)");
}

main();
