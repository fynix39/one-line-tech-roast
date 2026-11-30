// One-Line Tech Roast — entry program.
// Writes exactly one original roast line to /output/entry.txt.
// Node 22, standard library only, deterministic, no network access,
// nothing read from outside this repository.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I told the AI to be more human. It started replying 'per my last email.'";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: UTF-8 text, 1-160 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`line length ${LINE.length} is outside the 1-160 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  // Encoding check: the string must round-trip through UTF-8 unchanged.
  const encoded = Buffer.from(LINE, "utf8");
  if (encoded.toString("utf8") !== LINE) {
    throw new Error("line is not valid UTF-8 text");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, LINE, "utf8");

  // Verify the written file by reading it back.
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: written file does not match the line");
  }
  console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
}

main();
