import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: our cat's name, and why it is called that.
// Socks: four white feet, and a habit of stealing exactly one sock
// from every load of laundry. The name is the look; the theft is the proof.
const entry =
  "Socks is called Socks because he has four white feet and steals exactly one sock from every load of laundry.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate: 1-280 characters, single line, not only whitespace.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280`);
}
if (entry.includes("\n") || entry.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} chars) to ${outDir}`);
