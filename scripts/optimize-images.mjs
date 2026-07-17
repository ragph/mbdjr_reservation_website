#!/usr/bin/env node
/**
 * Converts public/images/**\/*.png to WebP at the same dimensions.
 *
 * These are photographs stored losslessly, which is the worst case for PNG.
 * Deliberately does not delete the originals — review the output first, then
 * remove them in a separate step.
 */
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.join("public", "images");
const QUALITY = 82;

async function* pngs(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* pngs(full);
    else if (entry.name.endsWith(".png")) yield full;
  }
}

let before = 0;
let after = 0;

for await (const png of pngs(ROOT)) {
  const webp = png.replace(/\.png$/, ".webp");
  const { size: b } = await stat(png);
  await sharp(png).webp({ quality: QUALITY }).toFile(webp);
  const { size: a } = await stat(webp);
  before += b;
  after += a;
  console.log(
    `${png.padEnd(38)} ${(b / 1048576).toFixed(2)} MB → ${(a / 1024).toFixed(0)} KB`,
  );
}

console.log(
  `\nTOTAL ${(before / 1048576).toFixed(1)} MB → ${(after / 1048576).toFixed(2)} MB`,
);
