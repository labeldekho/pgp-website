import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import { join, basename, extname } from 'node:path';

const SIZES = [
  { width: 480, suffix: '-sm' },
  { width: 1600, suffix: '-lg' },
];

const SRC_DIR = 'src/assets/photos';
const OUT_DIR = 'public/photos';
const VALID_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tiff']);

await mkdir(OUT_DIR, { recursive: true });

let files;
try {
  files = await readdir(SRC_DIR);
} catch {
  console.log('[photos] No source directory, skipping.');
  process.exit(0);
}

const images = files.filter((f) => VALID_EXTS.has(extname(f).toLowerCase()));
let processed = 0;

for (const file of images) {
  const src = join(SRC_DIR, file);
  const name = basename(file, extname(file));

  for (const { width, suffix } of SIZES) {
    const outPath = join(OUT_DIR, `${name}${suffix}.webp`);
    try {
      await sharp(src)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .withMetadata({})
        .toFile(outPath);
    } catch (e) {
      console.warn(`[photos] Failed: ${file} @ ${width}px —`, e.message);
    }
  }
  processed++;
}

console.log(`[photos] ${processed} images → ${SIZES.length} variants each → ${OUT_DIR}/`);
