// Rasterizes public/icon.svg into the PNG sizes the PWA manifest needs.
// Run with: node scripts/gen-icons.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const svg = await readFile(join(pub, 'icon.svg'));

const targets = [
  { file: 'pwa-192x192.png', size: 192 },
  { file: 'pwa-512x512.png', size: 512 },
  { file: 'maskable-512x512.png', size: 512 },
  { file: 'apple-touch-icon-180x180.png', size: 180 },
];

for (const { file, size } of targets) {
  const png = await sharp(svg, { density: 384 })
    .resize(size, size)
    .png()
    .toBuffer();
  await writeFile(join(pub, file), png);
  console.log(`wrote public/${file} (${size}x${size})`);
}
