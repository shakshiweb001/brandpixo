// Builds the lightweight navigation logo the site displays. The original is never modified.
//   src/assets/brandpixo-logo-nav.webp the navigation logo, cropped to what is visible
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createCanvas, loadImage } from '@napi-rs/canvas';

// Navigation logo: the old markup showed a 66px-tall band of a 230px square image.
const logo = await loadImage(join(process.cwd(), 'src', 'assets', 'brandpixo-logo.png'));
const scale = logo.width / 230;
const cropY = Math.round(82 * scale);
const cropH = Math.round(66 * scale);
const out = createCanvas(690, 198);
out.getContext('2d').drawImage(logo, 0, cropY, logo.width, cropH, 0, 0, 690, 198);
const logoBuffer = await out.encode('webp', 90);
await mkdir(join(process.cwd(), 'src', 'assets'), { recursive: true });
await writeFile(join(process.cwd(), 'src', 'assets', 'brandpixo-logo-nav.webp'), logoBuffer);
console.log(`brandpixo-logo-nav.webp 690x198 ${Math.round(logoBuffer.length / 1024)} KB`);
