// Name a Tiny Holiday for Today
// One invented holiday — a name plus a one-line way to celebrate it —
// with the whole entry inside 140 characters.
//
// The winning idea is the universal drawer of single socks whose partners
// vanished in the wash. Today one of them finally gets its parade.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 140;

type Candidate = { name: string; celebration: string; charm: number };

const candidates: Candidate[] = [
  {
    name: "Second-Sock Liberation Day",
    celebration:
      "wear the drawer's mismatched sock, salute it, and parade it once round the kitchen like it finally came home.",
    charm: 10,
  },
  {
    name: "Leftover Appreciation Day",
    celebration: "serve yesterday's dinner on the good plates and call it a tasting menu.",
    charm: 7,
  },
  {
    name: "Houseplant Compliment Day",
    celebration: "tell your bravest houseplant, out loud, that it is doing a great job.",
    charm: 6,
  },
];

function render(candidate: Candidate): string {
  return `${candidate.name}: ${candidate.celebration}`;
}

// Only holidays that fit the one-line gate may compete; charm breaks the tie.
const eligible = candidates
  .map((candidate) => ({ candidate, entry: render(candidate) }))
  .filter(({ entry }) => !entry.includes("\n") && entry.trim().length > 0)
  .filter(({ entry }) => entry.length <= LIMIT)
  .sort((a, b) => b.candidate.charm - a.candidate.charm);

if (eligible.length === 0) throw new Error("no candidate fits the 140-character gate");
const entry = eligible[0].entry;

if (entry.includes("\n")) throw new Error("entry must be one line");
if (entry.length > LIMIT) {
  throw new Error(`entry is ${entry.length} characters, over the ${LIMIT} limit`);
}

let savedTo = "";
for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry + "\n", "utf8");
    savedTo = target;
    break;
  } catch {
    // /output only exists in the grader sandbox; fall back to a local file.
  }
}
if (!savedTo) throw new Error("could not write entry.txt anywhere");

console.log(entry);
console.log(`(${entry.length}/${LIMIT} characters, saved to ${savedTo})`);
