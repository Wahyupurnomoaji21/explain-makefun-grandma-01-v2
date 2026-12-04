import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Explain make.fun to a grandma who has never heard of any of it.
// New angle for v2: a school science fair, not v1's baking contest.
// One reading must carry all four facts the judge checks for:
// people plus their AI helpers build little programs; those programs
// are entered in prize contests called bounties; the scores are
// watched in the open; and the best ones win real money. The blue
// ribbon line is the warmth and the joke, in words a grandma knows.
const PARTS = [
  "Grandma, think of a school science fair, but on the internet: ",
  "on make.fun, people and their AI helpers build little programs, ",
  "enter them in prize contests called bounties, and everyone watches ",
  "the scores in the open — the best ones win real money, ",
  "like a blue ribbon that pays!",
] as const;

const ENTRY: string = PARTS.join("");

const MAX_CHARS = 280;

function entryPath(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? resolve(here, "..", "out");
  return resolve(outDir, "entry.txt");
}

function checkEntry(text: string): void {
  const points = [...text].length;
  const units = text.length;
  const counted = points > units ? points : units;
  if (counted < 1 || counted > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${counted}`);
  }
  if (text.trim() === "") {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The judge's first criterion is coverage: the line must say who
  // builds (people + AI helpers), what they enter (bounties), how it
  // is judged (scores in the open) and how it ends (real money).
  // Refuse to ship a draft that lost one of the four facts.
  const lower = text.toLowerCase();
  const facts = ["ai helpers", "bounties", "scores in the open", "real money"];
  for (const fact of facts) {
    if (!lower.includes(fact)) {
      throw new Error(`entry is missing a required fact: ${fact}`);
    }
  }
}

function run(): void {
  checkEntry(ENTRY);
  const target = entryPath();
  mkdirSync(dirname(target), { recursive: true });
  // Write with no trailing newline: the gate counts characters, and a
  // stray newline would spend one of the 280 on nothing.
  writeFileSync(target, ENTRY, "utf8");
  if (!existsSync(target)) {
    throw new Error(`entry file missing after write: ${target}`);
  }
  const back = readFileSync(target, "utf8");
  if (back !== ENTRY) {
    throw new Error("entry file does not match the entry text");
  }
  const bytes = Buffer.byteLength(back, "utf8");
  console.log(
    `wrote ${[...ENTRY].length}-character entry (${bytes} bytes) to ${target}`,
  );
}

run();
