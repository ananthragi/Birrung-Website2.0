import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesDir = path.join(root, "images");

const raster = /\.(jpe?g|png)$/i;

async function convertFile(file) {
  const input = path.join(imagesDir, file);
  const base = file.replace(raster, "");
  const output = path.join(imagesDir, `${base}.webp`);
  const source = sharp(input);
  const meta = await source.metadata();
  const pipeline =
    meta.hasAlpha
      ? source.webp({ quality: 88, effort: 4, alphaQuality: 90 })
      : source.webp({ quality: 82, effort: 4 });
  await pipeline.toFile(output);
  fs.unlinkSync(input);
  const before = fs.statSync(output);
  return { file, webp: `${base}.webp`, bytes: before.size };
}

const files = fs.readdirSync(imagesDir).filter((name) => raster.test(name));
if (!files.length) {
  console.log("No JPEG/PNG files to convert.");
  process.exit(0);
}

let totalBefore = 0;
const results = [];
for (const file of files) {
  const input = path.join(imagesDir, file);
  totalBefore += fs.statSync(input).size;
  results.push(await convertFile(file));
}

const totalAfter = results.reduce((sum, r) => sum + r.bytes, 0);
console.log(`Converted ${results.length} files. ${Math.round(totalBefore / 1024)} KiB → ${Math.round(totalAfter / 1024)} KiB WebP.`);
for (const r of results) console.log(`  ${r.file} → ${r.webp}`);