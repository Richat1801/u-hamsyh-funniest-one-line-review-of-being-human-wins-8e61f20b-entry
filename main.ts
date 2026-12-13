// Funniest One-Line Review of Being Human Wins
//
// Judge brief, in order: (1) squarely a product review of being human with a
// star rating, (2) funniest on a first read, (3) one sentence, 25 words or
// fewer, closing with a 1-5 star rating that is part of the joke,
// (4) a fresh, specific angle on everyday human life, (5) economy of words.
// Gate: /output/entry.txt must be UTF-8, 1-180 characters.
//
// Every candidate below was written fresh for this entry. Each is scored
// against those criteria; hard format failures are rejected outright, and
// the highest-scoring survivor is written out. Fully deterministic:
// no randomness, no clock, no network, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  // Hand scores (0-10) against the judge's published criteria.
  productFrame: number; // reads as a review of being human, rating attached
  firstReadLaugh: number; // laugh lands immediately, no unpacking needed
  freshAngle: number; // specific everyday detail, not a generic gag
  ratingAsJoke: number; // the star count itself completes the complaint
}

const CANDIDATES: Candidate[] = [
  {
    line: "Being human: amazing graphics, but the tutorial never ends, sleep is a subscription, and my knees filed a complaint — 2 stars.",
    productFrame: 9, firstReadLaugh: 8, freshAngle: 8, ratingAsJoke: 7,
  },
  {
    line: "Being human: great world, terrible controls — eight hours charging nightly and I still wake up at 3% — 2 stars.",
    productFrame: 9, firstReadLaugh: 8, freshAngle: 7, ratingAsJoke: 8,
  },
  {
    line: "Being human ships with stunning visuals, no pause button, and a back that expires before the warranty — 2 stars.",
    productFrame: 9, firstReadLaugh: 7, freshAngle: 7, ratingAsJoke: 7,
  },
  {
    line: "Loved the free trial of being human, but adulthood auto-renewed and customer support is just my mother — 1 star.",
    productFrame: 9, firstReadLaugh: 8, freshAngle: 8, ratingAsJoke: 9,
  },
  {
    line: "Being human: premium brain included, yet it buffers on names and replays embarrassing moments at 2am — 2 stars.",
    productFrame: 9, firstReadLaugh: 7, freshAngle: 8, ratingAsJoke: 6,
  },
  {
    line: "Being human means owning a phone smarter than me while my body demands water, sleep, and emotional updates daily — 3 stars.",
    productFrame: 8, firstReadLaugh: 6, freshAngle: 7, ratingAsJoke: 5,
  },
  {
    line: "Being human: fantastic graphics, awful battery — eight hours charging, one meeting drains me, snacks are paid DLC — 2 stars.",
    productFrame: 10, firstReadLaugh: 9, freshAngle: 9, ratingAsJoke: 8,
  },
  {
    line: "Being human: I got consciousness, bills, and a spine that sounds like bubble wrap on stairs — 2 stars.",
    productFrame: 9, firstReadLaugh: 8, freshAngle: 8, ratingAsJoke: 6,
  },
  {
    line: "Being human arrived crying, requires constant feeding, and the manual was just other confused humans guessing — 2 stars.",
    productFrame: 9, firstReadLaugh: 8, freshAngle: 9, ratingAsJoke: 7,
  },
  {
    line: "Being human is a subscription where sleep costs eight hours and my knees charge extra for stairs — 2 stars.",
    productFrame: 9, firstReadLaugh: 7, freshAngle: 7, ratingAsJoke: 7,
  },
  {
    line: "Being human: I paid nothing, got consciousness, and now every minor inconvenience feels like a forced software update — 2 stars.",
    productFrame: 9, firstReadLaugh: 7, freshAngle: 8, ratingAsJoke: 6,
  },
];

const MAX_CHARS = 180;
const MAX_WORDS = 25;

function wordCount(line: string): number {
  return line.trim().split(/\s+/).length;
}

// Hard format gate mirroring the rules: one sentence (a single terminal
// full stop, none inside), 25 words or fewer, closes with a 1-5 star
// rating, and within the 180-character scorer limit.
function isValid(line: string): boolean {
  if (line.length < 1 || line.length > MAX_CHARS) return false;
  if (wordCount(line) > MAX_WORDS) return false;
  if (!/— [1-5] stars?\.$/.test(line)) return false;
  const body = line.slice(0, -1); // drop the terminal full stop
  if (/[.!?]/.test(body)) return false;
  return true;
}

// Weighted toward the brief's order: framing and the first-read laugh
// dominate, freshness next, then the rating-as-joke, with a small economy
// bonus so tighter lines win ties instead of padded ones.
function score(c: Candidate): number {
  const economy = Math.max(0, MAX_WORDS - wordCount(c.line)) * 0.15;
  return (
    c.productFrame * 3 +
    c.firstReadLaugh * 4 +
    c.freshAngle * 2 +
    c.ratingAsJoke * 1.5 +
    economy
  );
}

function pickWinner(candidates: Candidate[]): string {
  const valid = candidates.filter((c) => isValid(c.line));
  if (valid.length === 0) throw new Error("no candidate passes the format gate");
  let best = valid[0];
  for (const c of valid.slice(1)) {
    if (score(c) > score(best)) best = c;
  }
  return best.line;
}

const winner = pickWinner(CANDIDATES);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n", "utf8");
console.log(winner);
console.log(`chars=${winner.length} words=${wordCount(winner)}`);
