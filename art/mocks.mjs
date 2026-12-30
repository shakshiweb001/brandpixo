// Saves every sample layout in mocks.html to public/art/mocks/<name>.webp.
//   node art/mocks.mjs [name …]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/art/mocks'); fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(request.url.split('?')[0]);
  const file = [path.join(root, url), path.join(root, 'public', url)].find((f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars', '--no-first-run'], defaultViewport: { width: 1260, height: 900 } });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/art/mocks.html`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const only = process.argv.slice(2); let total = 0;
  for (const section of await page.$$('[data-mock]')) {
    const name = await section.evaluate((el) => el.dataset.mock); if (only.length && !only.includes(name)) continue;
    const file = await sharp(await section.screenshot({ type: 'png' })).webp({ quality: 82, effort: 5, smartSubsample: true }).toFile(path.join(out, `${name}.webp`)); total += file.size;
    console.log(name, `${file.width}x${file.height}`, `${Math.round(file.size / 1024)} KB`);
  }
  // product photo used on its own by the mini editor on the Shopify page
  await sharp(path.join(root, 'art/sets/item-mug.jpg')).webp({ quality: 82 }).toFile(path.join(out, 'item-mug.webp'));
  console.log(`${Math.round(total / 1024)} KB in all`);
} finally { await browser.close(); server.close(); }
