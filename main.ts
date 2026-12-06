// Call the Bitcoin number — make.fun program/v1 entry.
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 to
// /output/entry.txt: one definite price number plus one sentence of
// reasoning. Deterministic: no network, no randomness, no clock reads.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin is $44,620 at 00:00 UTC on 8 December 2026 because the $3.79 billion liquidation flush to $41,541 cleared leveraged longs, buyers defended that low, and short covering lifts price toward the $45,000 breakdown level while record ETF outflows cap it below that level.";

// Gate self-check: the sealed scorer only accepts UTF-8 text of 1 to 280
// characters that is not only whitespace. Fail loudly instead of writing
// an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry violates the 1-280 character gate: ${ENTRY.length} characters`);
}

// The call: $44,620 at 00:00 UTC 8 Dec 2026 — a capped bounce (+3.4% from
// ~$43,150 at writing) toward the $45,000 breakdown level, not a recovery
// to $50,000 and not a breakdown through $40,000. The reasoning names
// checkable facts: the $3.79B liquidation flush, the $41,541 low, the
// $45,000 level, and record ETF outflows.
// The grader mounts /output as a volume: never remove the directory
// itself, only its contents, one entry at a time.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
