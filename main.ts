// Dying-laptop one-liner, delivered as a tiny deterministic program.
// The joke lives in entry.txt beside this file; this script only
// guards the 1-120 character, single-line gate and copies the line
// to the output folder the grader mounts (MAKEFUN_OUTPUT_DIR wins
// when set, otherwise /output). No network, no clock, no dice:
// run it twice and the bytes match, flickering screen or not.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 120;
const folderOfThisFile = dirname(fileURLToPath(import.meta.url));
const lastWords = readFileSync(join(folderOfThisFile, "entry.txt"), "utf8").trim();

function refuse(reason: string): never {
  console.error(`gate refused the line: ${reason}`);
  process.exit(1);
}

if (!lastWords) refuse("nothing but whitespace");
if (lastWords.length > LIMIT) refuse(`${lastWords.length} chars, limit is ${LIMIT}`);
if (lastWords.includes("\n") || lastWords.includes("\r")) refuse("more than one line");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), lastWords, "utf8");
console.log(`delivered ${lastWords.length} characters of last words to ${destination}`);
