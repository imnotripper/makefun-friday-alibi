// The Friday Afternoon Alibi — main.ts
// Writes one excuse line to /output/entry.txt (Node 22, no dependencies).
// Gate enforced here before writing: UTF-8 text, 1-160 chars, single line,
// not only whitespace, no control characters, no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I logged the outage as 'user error' at 16:58, then realised the user was me.";

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0)!;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`entry contains control character U+${code.toString(16)}`);
    }
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  // Round-trip check: the text must survive UTF-8 encoding unchanged.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Write-verify: read the file back and confirm it is byte-identical to the
// validated line, so a partial or transformed write can never slip through.
const written = Buffer.from(ENTRY, "utf8");
const onDisk = readFileSync("/output/entry.txt");
if (!onDisk.equals(written)) {
  throw new Error("verification failed: /output/entry.txt does not match ENTRY");
}
