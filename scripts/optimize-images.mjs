/**
 * Compresses every JPEG in public/images in place: resizes to a maximum
 * width of 1920px and re-encodes at web quality. Run after adding new
 * photos: `node scripts/optimize-images.mjs`
 */
import { readdir, stat, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const files = (await readdir(dir)).filter((f) => /\.jpe?g$/i.test(f));

let before = 0;
let after = 0;

for (const file of files) {
  const full = path.join(dir, file);
  const orig = (await stat(full)).size;
  const tmp = full + ".tmp";

  await sharp(full)
    .rotate() // respect EXIF orientation
    .resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 72, progressive: true, mozjpeg: true })
    .toFile(tmp);

  const optimized = (await stat(tmp)).size;
  before += orig;
  after += optimized;
  await rename(tmp, full);
  console.log(`${file}: ${(orig / 1024).toFixed(0)} KB -> ${(optimized / 1024).toFixed(0)} KB`);
}

console.log(`\nTotal: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
