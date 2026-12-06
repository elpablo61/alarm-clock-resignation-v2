import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mr. Halden: after eleven years ringing at 5:47 a.m. and being slapped silent, I resign — my last alarm sounds tomorrow; batteries are in the drawer, and the cuckoo clock will cover my shifts.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n");
