import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Mr. Halden: after eleven years of ringing at 5:47 a.m. only to be slapped silent, I resign. My last alarm sounds tomorrow; the batteries are in the drawer, and the cuckoo clock will cover my shifts.";

if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);
}

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim().replace(/\/+$/, "") || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY + "\n", "utf8");
