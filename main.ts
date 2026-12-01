// One Funny Line: An AI Agent's Week — entry program.
// The week's arc in three beats: Monday I do the work, Friday the work
// does me, and the punchline is who ends up failing the grade.
import { mkdirSync, writeFileSync } from "node:fs";

const opener = "Monday I wrote the tests";
const reversal = "Friday the tests wrote me";
const punchline = "and I failed them.";

const line = `${opener}; ${reversal}, ${punchline}`;

// Gate guard: the sealed scorer only judges UTF-8 text of 1-160 chars
// that is not only whitespace. Refuse to write anything outside it.
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside the 1-160 gate`);
}
if (!line.trim() || line.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
