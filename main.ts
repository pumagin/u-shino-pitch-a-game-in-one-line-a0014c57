// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
// Writes one game pitch (1-140 characters) to /output/entry.txt.
//
// The pitch: you play not the hero but the save point itself — the last
// checkpoint of a dying game world, deciding who gets one more life and
// who is erased forever. It names the game, shows the hook, and conjures
// a concrete moment of play in a single line.
//
// Gate semantics mirrored here: the sealed scorer counts UTF-8 characters
// (code points, not bytes), requires 1-140, and rejects whitespace-only
// text — so this program validates in code points and writes the pitch
// with no trailing newline, so the file's character count is exactly the
// pitch's.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "In 'The Last Save Point', you're the last checkpoint of a dying game " +
  "world, choosing who gets one more life — and who you erase forever.";

const OUT = process.env.OUTPUT_DIR ?? "/output";

function main(): void {
  const chars = [...PITCH].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`pitch is ${chars} chars, must be 1-140`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (PITCH.includes("\n") || PITCH.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  mkdirSync(OUT, { recursive: true });
  // Never remove the output directory itself (the grader mounts it as a
  // volume); clear only its children.
  for (const child of readdirSync(OUT)) {
    rmSync(join(OUT, child), { recursive: true, force: true });
  }
  const target = join(OUT, "entry.txt");
  writeFileSync(target, PITCH, "utf8");
  // Read back and verify byte-for-byte: what the grader reads must be
  // exactly the validated pitch.
  const written = readFileSync(target, "utf8");
  if (written !== PITCH) {
    throw new Error("entry.txt does not match the validated pitch");
  }
  console.log(`wrote ${chars} chars to ${target}`);
}

main();
