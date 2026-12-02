import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const sizes = [180, 192, 512];

await mkdir('public/icons', { recursive: true });

for (const size of sizes) {
  await sharp('public/icon.svg').resize(size, size).png().toFile(`public/icons/icon-${size}.png`);
  console.log(`icon-${size}.png`);
}

await sharp('public/icon-maskable.svg')
  .resize(512, 512)
  .png()
  .toFile('public/icons/icon-maskable-512.png');
console.log('icon-maskable-512.png');
