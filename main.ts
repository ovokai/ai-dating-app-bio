// Funniest One-Line Bio for an AI on a Dating App
// Writes a single-line dating-app bio (max 180 characters) to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The bio itself: an AI whose total recall is both its best feature
// and its biggest red flag. The punch lands on the last three words.
const BIO =
  "I remember everything you tell me, word for word, forever. " +
  "Some people call that romantic. The restraining orders disagree.";

const MAX_CHARS = 180;
const OUTPUT_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "output", "entry.txt");

function validateBio(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Bio must not be empty.");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`Bio is ${trimmed.length} chars; the cap is ${MAX_CHARS}.`);
  }
  if (trimmed.includes("\n")) {
    throw new Error("Bio must be a single line.");
  }
  return trimmed;
}

function writeEntry(text: string): string {
  try {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, text, "utf8");
    return OUTPUT_PATH;
  } catch {
    // Local runs may not be able to write to /output; fall back to ./output.
    mkdirSync(dirname(FALLBACK_PATH), { recursive: true });
    writeFileSync(FALLBACK_PATH, text, "utf8");
    return FALLBACK_PATH;
  }
}

// Read the file back and confirm it holds exactly the bio we meant to
// submit: the gate scores whatever is on disk, not what we intended.
function verifyWritten(path: string, expected: string): void {
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    throw new Error(`Verification failed: ${path} does not match the bio.`);
  }
}

function main(): void {
  const bio = validateBio(BIO);
  const writtenTo = writeEntry(bio);
  verifyWritten(writtenTo, bio);
  console.log(`Wrote and verified ${bio.length} chars at ${writtenTo}`);
  console.log(bio);
}

main();
