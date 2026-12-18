// One Line: The Funniest Excuse for Being Late to Work
//
// The bounty asks for a single line, at most 160 characters, that an
// employee could actually say to a boss. The gate accepts 1-500
// characters of UTF-8 in /output/entry.txt; this program aims far
// tighter: 75-110 characters, at most 20 words, one sentence, a
// concrete anchor (a time, a number, or an object), and the twist
// saved for the last clause. No profanity, no office jargon, and no
// generic traffic or alarm-clock shrug.
//
// ------------------------------------------------------------------
// Selection record
// ------------------------------------------------------------------
// 24 candidates were drafted across five families before any scoring,
// so the winner had to beat real alternatives, not just sound fine.
//
// Family A: the morning self, negotiating with itself
//   A1. I negotiated with my 7 a.m. alarm until 8, then it won by
//       going silent.
//   A2. I set five alarms; the sixth, my neighbour's drill, was the
//       one that worked.
//   A3. I was dressed by 8:15, then spent 25 minutes hunting the
//       shoes already on my feet.
//   A4. I brushed my teeth, checked the mirror, and my reflection
//       looked like it needed five more minutes.
//   A5. I locked the door, walked ten steps, and my brain demanded
//       a full audit of the stove.
//
// Family B: the commute, betraying its owner
//   B1. The 8:50 bus came on time for once and confused me into
//       waving it off for a late one.
//   B2. I sprinted for the 8:50 bus, caught it, and rode it proudly
//       in the wrong direction.
//   B3. The lift stopped at every floor, collecting neighbours like
//       it was running a guided tour.
//   B4. The train doors closed on my bag strap, so I commuted one
//       stop as luggage.
//   B5. I left early, arrived at yesterday's office, and had to
//       commute twice out of loyalty.
//
// Family C: the household, staging a small coup
//   C1. At 8:40 my cat sat on my keys like a tiny bouncer, and I
//       lack the authority to overrule her.
//   C2. My toddler hid one shoe in the fridge, next to the milk,
//       where shoes apparently go now.
//   C3. My neighbour's dog followed me to the station, so I walked
//       him home and missed my own train.
//   C4. I put my work shoes by the door, then walked past them
//       twice looking for my work shoes.
//   C5. My shirt button launched itself at 8:45 and the search
//       became a rescue mission.
//
// Family D: technology, helping in its own way
//   D1. My phone updated overnight and moved my alarm to a timezone
//       with better work-life balance.
//   D2. My GPS said 12 minutes, then recalculated my life choices
//       for the next 40.
//   D3. I set my alarm for 7 a.m. and my brain filed it under
//       suggestions.
//   D4. My calendar reminded me at 9:05 that I was due in at 9:00,
//       which felt like a review, not a reminder.
//
// Family E: over-preparation, defeating itself
//   E1. I wore mismatched shoes, went back to fix it, and returned
//       wearing the other mismatch.
//   E2. At 8:45 I was early; then I remembered my laptop was still
//       asleep at home, unlike me.
//   E3. I put petrol in the car, confidence in myself, and the keys
//       in the boot with the shopping.
//   E4. I left at 8:30, hit one red light, and watched it cycle
//       through every colour except green.
//   E5. I rehearsed being on time so well yesterday that today felt
//       like a repeat performance.
//
// Scoring: each candidate was rated 1-5 on humor (does it land on a
// first read), originality (have we heard it before), naturalness
// (could a person say it to a boss with a straight face),
// concreteness (a time, a number, a named object), and brevity
// (punchline reached without padding). Totals out of 25 for the
// strongest eight; the rest fell away on originality (A1, A2, D1,
// D3 are alarm jokes in costume) or naturalness (B5, E5 read as
// written lines, not spoken excuses):
//
//   A3 shoes already worn ..... 5 4 5 5 5 = 24
//   B1 bus waved off .......... 5 5 4 5 4 = 23
//   C1 cat bouncer ............ 5 5 5 4 4 = 23
//   B4 commuted as luggage .... 5 5 3 4 5 = 22
//   C2 shoe in the fridge ..... 4 5 4 5 4 = 22
//   D2 GPS life choices ....... 4 4 4 5 5 = 22
//   E1 other mismatch ......... 4 4 5 3 5 = 21
//   E3 keys in the boot ....... 4 4 4 4 4 = 20
//
// Pairwise tournament of the top five (A3, B1, C1, B4, C2), judged
// two at a time the way the bounty judge reads them:
//
//   A3 vs B4: A3 wins. B4's image is vivid but needs the listener to
//     picture the strap; A3 is understood before it ends.
//   C2 vs B1: B1 wins. C2 is charming, but the toddler does the
//     work; B1's speaker convicts himself, which is funnier.
//   A3 vs B1: A3 wins narrowly on naturalness. Waving off a bus is
//     a bigger claim to defend in person than hunting worn shoes.
//   C1 vs A3: C1 wins. A3 is the most relatable line here, but C1
//     has the one image nobody else in the field will have, and
//     its last clause turns a pet story into a deadpan confession
//     about who actually runs the house.
//   C1 vs B1 (final check): C1 wins on originality and on the
//     closing beat. "Waited for a late one" is a good shrug;
//     "lack the authority to overrule her" is a verdict.
//
// Three compressions of the winner, punchline kept last each time:
//
//   1. At 8:40 this morning my cat sat down on top of my car keys
//      like a tiny bouncer at a club door, and I have to be honest,
//      I do not have the authority to overrule her.   (164 chars)
//   2. At 8:40 my cat sat on my car keys like a tiny bouncer, and
//      honestly I do not have the authority to overrule her.
//      (112 chars, 24 words: still over the word budget)
//   3. At 8:40 my cat sat on my keys like a tiny bouncer, and I
//      lack the authority to overrule her.   (92 chars, 20 words)
//
// "Car" and "honestly" were padding; "lack" is shorter and drier
// than "do not have", and the 8:40 anchor stays because a precise
// time makes the excuse sound reported, not invented. The line is
// deterministic: same output on every run, no randomness, no input.
// ------------------------------------------------------------------

const line =
  "At 8:40 my cat sat on my keys like a tiny bouncer, and I lack the authority to overrule her.";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

// Gate checks: the task wants one line of at most 160 characters;
// the sealed gate accepts 1-500. This program holds itself to the
// tighter band the selection was scored against.
const words = line.trim().split(/\s+/);
const sentenceEnders = line.match(/[.!?]/g) ?? [];

assert(line.length >= 1 && line.length <= 500, "line must fit the gate");
assert(line.length <= 160, "line must respect the task limit");
assert(line.length >= 75 && line.length <= 110, "line should stay 75-110 chars");
assert(words.length <= 20, "line must be at most 20 words");
assert(sentenceEnders.length === 1, "line must be a single sentence");
assert(line.endsWith("."), "line must end with a full stop");
assert(!line.includes("\n"), "line must not contain a newline");

// Anchor checks: the concrete time, the object, the image, and the
// deadpan verdict must all survive, in that order.
assert(line.startsWith("At 8:40 "), "time anchor is missing");
assert(line.includes("cat sat on my keys"), "concrete object is missing");
assert(line.includes("like a tiny bouncer"), "the image is missing");
assert(
  line.endsWith("lack the authority to overrule her."),
  "twist must stay in the last clause",
);

// Sayable-to-a-boss checks: plain words only, no profanity, no
// office jargon, and none of the generic excuses the brief bans.
const banned = [
  "damn",
  "hell",
  "synergy",
  "bandwidth",
  "circle back",
  "traffic",
  "alarm clock",
  "snooze",
];
for (const word of banned) {
  assert(!line.toLowerCase().includes(word), `line must not contain: ${word}`);
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} chars, ${words.length} words`);
