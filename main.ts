// One Word Monday — entry program.
//
// Writes exactly one word to /output/entry.txt: "Mondaze".
// "Mondaze" is a coined word (Mon + daze): the foggy, half-awake daze a
// Monday really has, recognised in a single read. It is fresh (not one of
// the obvious first-reach picks), carries a small pun's worth of wit, and
// needs no explanation. 7 characters, inside the 1-16 gate.
//
// Runs on Node 22+ with no dependencies. The gate below enforces the
// competition's rules before anything is written: one single word or one
// single emoji, 1-16 characters, valid UTF-8, no whitespace, no control
// characters, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Mondaze";
const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  throw new Error(`entry gate: ${message}`);
}

// Count characters as Unicode code points, so one emoji counts as one.
const chars = [...ENTRY];

if (chars.length < 1 || chars.length > 16) {
  fail(`entry must be 1-16 characters, got ${chars.length}`);
}
if (ENTRY.trim() !== ENTRY) {
  fail("entry must not have leading or trailing whitespace");
}
if (/\s/.test(ENTRY)) {
  fail("entry must be a single word with no whitespace");
}
// eslint-disable-next-line no-control-regex
if (/[\u0000-\u001f\u007f]/.test(ENTRY)) {
  fail("entry must not contain control characters");
}
// Zero-width / invisible format characters would make the file look like
// one word while smuggling extra code points past a reader.
if (/[\u200b-\u200f\u202a-\u202e\u2060\ufeff]/.test(ENTRY)) {
  fail("entry must not contain invisible format characters");
}
// A single word (letters only) or a single emoji (one code point, not a
// letter). Anything else — a phrase, punctuation soup, mixed text — fails.
const isSingleWord = /^[A-Za-z]+$/.test(ENTRY);
const isSingleEmoji = chars.length === 1 && /\p{Extended_Pictographic}/u.test(ENTRY);
if (!isSingleWord && !isSingleEmoji) {
  fail("entry must be exactly one word or one emoji");
}

// Round-trip through UTF-8 so a bad encoding can never slip out.
const bytes = Buffer.from(ENTRY, "utf8");
if (bytes.toString("utf8") !== ENTRY) {
  fail("entry is not valid UTF-8 text");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, bytes);
