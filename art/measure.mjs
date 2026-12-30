// Prints where things sit in the finished pictures (as fractions of the image), so the page can line up with them:
//   node art/measure.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png' };
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(request.url.split('?')[0]);
  const file = [path.join(root, url), path.join(root, 'public', url)].find((f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run'] });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/art/studio.html`);
  await page.waitForFunction('window.ready', { timeout: 30000 });
  const read = async (label, scene, args, t, size) => console.log(label, JSON.stringify(await page.evaluate(async (s, a, n, z) => (await window.info(s, a, n, z)), scene, args, t, size)));
  await read('billboard, wide', 'hero', {}, 1);
  await read('billboard, phone', 'hero', { portrait: true }, 1);
  await read('pixo eyes', 'pixo', { pose: 'stand' }, 0);
} finally { await browser.close(); server.close(); }
