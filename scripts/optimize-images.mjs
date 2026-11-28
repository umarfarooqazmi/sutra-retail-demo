/**
 * Optimise client photos for the web.
 *   1. Drop JPG/PNG/WebP files into public/images/<folder>/ (use the same filename to replace an image).
 *   2. Run: npm run images
 * Every image is resized to the max width for its folder and saved as .webp next to the original;
 * the original JPG/PNG is then removed. Reference the .webp path in src/data or site.config.
 */
import { readdir, stat, unlink, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/images');
const MAX_WIDTH = { hero: 1100, products: 900, collections: 1100, lookbook: 1800, tailoring: 1200, fabrics: 900, brands: 600, gallery: 1100, store: 1400 };
const QUALITY = 74;
sharp.cache(false);

for (const folder of await readdir(ROOT)) {
  const dir = path.join(ROOT, folder);
  if (!(await stat(dir)).isDirectory()) continue;
  const max = MAX_WIDTH[folder] ?? 1400;
  for (const file of await readdir(dir)) {
    const ext = path.extname(file).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
    const src = path.join(dir, file);
    const input = await readFile(src);
    const meta = await sharp(input).metadata();
    if (ext === '.webp' && (meta.width ?? 0) <= max) continue;
    const out = path.join(dir, path.basename(file, ext) + '.webp');
    const buf = await sharp(input).rotate().resize({ width: max, withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();
    await writeFile(out, buf);
    if (ext !== '.webp') await unlink(src);
    console.log(`✓ ${folder}/${path.basename(out)} (${meta.width}px → ≤${max}px)`);
  }
}
