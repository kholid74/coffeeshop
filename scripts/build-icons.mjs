/**
 * Rasterisasi public/icon.svg jadi PNG yang dibutuhkan manifest & iOS.
 * Dijalankan manual (`npm run icons`), hasilnya di-commit — bukan langkah build,
 * karena ikon jarang berubah dan build tak perlu bergantung pada sharp.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "public", "icon.svg");
const outDir = join(root, "public", "icons");

/** Maskable perlu ruang aman: Android memangkas hingga 20% tiap sisi. */
const MASKABLE_PAD = 0.1;

const targets = [
  { file: "icon-192.png", size: 192 },
  { file: "icon-512.png", size: 512 },
  { file: "apple-touch-icon.png", size: 180 },
  { file: "icon-maskable-512.png", size: 512, maskable: true },
];

const svg = await readFile(src);
await mkdir(outDir, { recursive: true });

for (const { file, size, maskable } of targets) {
  const inner = maskable ? Math.round(size * (1 - MASKABLE_PAD * 2)) : size;
  const pad = Math.round((size - inner) / 2);

  let image = sharp(svg, { density: 384 }).resize(inner, inner);

  if (maskable) {
    // Sudut membulat pada mark harus diisi juga: Android menerapkan masknya sendiri,
    // dan transparansi apa pun di dalam area aman muncul sebagai lubang.
    image = image
      .extend({ top: pad, bottom: pad, left: pad, right: pad, background: "#2A2019" })
      .flatten({ background: "#2A2019" });
  }

  await writeFile(join(outDir, file), await image.png().toBuffer());
  console.log(`✓ ${file} (${size}px${maskable ? ", maskable" : ""})`);
}
