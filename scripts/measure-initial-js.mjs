#!/usr/bin/env node
/**
 * Reports the JS the homepage downloads before it is usable: every chunk the
 * prerendered index.html references, and whether the booking/validation stack
 * is among them.
 *
 * Exits 1 while any booking library is reachable from the initial HTML, so this
 * doubles as the acceptance gate for the deferral work. Run `next build` first.
 */
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const HTML = path.join(".next", "server", "app", "index.html");
const STATIC = path.join(".next", "static");

// One distinctive string per library. These survive minification because they
// are string literals in the library source, not identifiers.
const FINGERPRINTS = {
  zod: "ZodError",
  "react-hook-form": "shouldUnregister",
  "date-fns": "startOfMonth",
  "react-day-picker": "rdp-",
};

const html = await readFile(HTML, "utf8").catch(() => null);
if (html === null) {
  console.error(`Could not read ${HTML}. Run \`pnpm build\` first.`);
  process.exit(2);
}

const refs = [
  ...new Set([...html.matchAll(/chunks\/[A-Za-z0-9_-]+\.js/g)].map((m) => m[0])),
].sort();

const rows = [];
const found = new Map();
let total = 0;

for (const ref of refs) {
  const file = path.join(STATIC, ref);
  const { size } = await stat(file).catch(() => ({ size: 0 }));
  total += size;
  rows.push({ chunk: ref.replace("chunks/", ""), KB: +(size / 1024).toFixed(1) });

  const source = await readFile(file, "utf8").catch(() => "");
  for (const [lib, needle] of Object.entries(FINGERPRINTS)) {
    if (source.includes(needle)) {
      const chunk = ref.replace("chunks/", "");
      found.set(lib, [...(found.get(lib) ?? []), chunk]);
    }
  }
}

rows.sort((a, b) => b.KB - a.KB);
console.table(rows);
console.log(`${refs.length} chunks referenced by index.html`);
console.log(`TOTAL initial JS: ${(total / 1024).toFixed(1)} KB (uncompressed)`);

if (found.size === 0) {
  console.log("\nPASS — no booking/validation libraries in the initial payload.");
  process.exit(0);
}

console.log("\nFAIL — booking/validation libraries still in the initial payload:");
for (const [lib, chunks] of found) console.log(`  ${lib.padEnd(18)} → ${chunks.join(", ")}`);
process.exit(1);
