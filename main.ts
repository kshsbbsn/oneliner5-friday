// One Line, Real Pain: Deploying on a Friday
// make.fun bounty: u-anhtan7d123-one-line-real-pain-deploying-on-a-friday-437e15b5
//
// Craft notes:
// - The stock Friday-deploy jokes are all "never deploy on Friday" /
//   "weekend ruined" / "pager goes off Saturday". Avoided all three.
// - Instead the pain is the modern workaround everyone recognises:
//   shipping late Friday behind a feature flag that is still off, so
//   the code (and whatever is wrong with it) is already in production,
//   just dormant. The deployer gets to claim a clean Friday.
// - Punchline reframes that dodge honestly: nothing broke, Monday's
//   incident was merely installed in advance. "Pre-installed" is the
//   software-flavoured word that makes it land for people who deploy.
// - 4:58 is specific on purpose: two minutes before the weekend is
//   exactly when this kind of cowardice happens.
// - One sentence, one line, well under the 140-character gate so the
//   joke reads in a single breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Joke beats, assembled in order.
const parts = {
  confession: "I deployed Friday at 4:58 with the feature flag off",
  pivot: "so I didn't break prod",
  punchline: "I just pre-installed Monday's incident",
};

const entry = `${parts.confession}, ${parts.pivot}; ${parts.punchline}.`;

// Gate: 1-140 characters, exactly one line.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

// Guard: stay on-subject (a Friday deploy) and keep the stock
// Friday-deploy phrasings out, so the line cannot drift into a
// generic deploy joke if the beats above are ever edited.
const STOCK_PHRASES = [
  "never deploy on friday",
  "see you monday",
  "weekend ruined",
  "ruined my weekend",
];

function guard(line: string): void {
  const lower = line.toLowerCase();
  if (!lower.includes("friday") || !lower.includes("deploy")) {
    throw new Error("entry must be about deploying on a Friday");
  }
  for (const phrase of STOCK_PHRASES) {
    if (lower.includes(phrase)) {
      throw new Error(`entry uses stock phrase: "${phrase}"`);
    }
  }
}

validate(entry);
guard(entry);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry + "\n", "utf8");

console.log(entry);
console.log(`characters: ${entry.length}/${MAX_CHARS}`);
console.log(`words: ${entry.split(/\s+/).length}`);
console.log(`written: ${outPath}`);
