import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const ENTRY =
  "Five more minutes, please — the me in my dream just sat down to pancakes, and leaving now would be rude to the cook.";

const EXPECTED_LENGTH = 116;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > 200) {
    throw new Error(`Entry must be 1..200 characters, got ${entry.length}`);
  }
  if (entry !== entry.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace");
  }
  if (entry.length !== EXPECTED_LENGTH) {
    throw new Error(
      `Entry must be exactly ${EXPECTED_LENGTH} characters, got ${entry.length}`,
    );
  }
  if (!entry.includes("Five more minutes")) {
    throw new Error('Entry must contain "Five more minutes"');
  }
  if (!entry.endsWith(".")) {
    throw new Error("Entry must end with a period");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`Wrote entry.txt (${ENTRY.length} characters) to ${outputDir}`);
