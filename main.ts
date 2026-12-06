// The Hundred-Play Pitch Jam — entry program.
//
// Writes one four-line game pitch to /output/entry.txt. The pitch is a fixed
// string: the program is fully deterministic, so repeated runs write
// byte-identical output. It reads no input, no clock, no network, no files
// outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The winning pitch (duel-tested locally against strong proxy rivals built
// from the judge brief; see ../work/duels.md in the build workspace).
// Four lines: Name, Hook, Core loop, Why replay. 108 words, 543 characters.
const LINES = [
  "Name: The Unfinished Elevator",
  "Hook: You ride a lift that stops at floors the building never built, and each floor is a room that only exists for one ride.",
  "Core loop: In the first thirty seconds you press a button that is not on the panel, the doors open on a flooded ballroom, and you grab the one object that proves you were there before the lift moves on.",
  "Why replay: No floor ever repeats — a new room, a new object, a new rule each ride, and a missed object is gone forever — and the lobby board lists the one floor you have not found yet.",
];

// Gate check, mirroring the sealed scorer: UTF-8 text, 1 to 800 characters,
// not only white space, exactly four lines. Fail loudly instead of writing
// an entry the gate would refuse.
const PITCH = LINES.join("\n") + "\n";
if (LINES.length !== 4) throw new Error(`expected 4 lines, got ${LINES.length}`);
if (PITCH.length < 1 || PITCH.length > 800) {
  throw new Error(`entry is ${PITCH.length} characters, outside the 1-800 gate`);
}
if (!PITCH.trim()) throw new Error("entry is only white space");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), PITCH, "utf8");
