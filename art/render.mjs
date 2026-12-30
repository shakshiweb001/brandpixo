// Renders the BrandPixo illustrations to public/art.
//   node art/render.mjs <job> [<job> …]        final quality, see jobs.mjs
//   node art/render.mjs <job> --missing        only pictures that do not exist yet, to go on after a stop
//   node art/render.mjs <job> --draft [dir]    small, quick previews written to dir
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { jobs } from './jobs.mjs';

sharp.concurrency(2);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json' };
const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => p && fs.existsSync(p));

const argv = process.argv.slice(2);
const di = argv.indexOf('--draft');
const missing = argv.includes('--missing'); const draft = di >= 0; const draftDir = draft ? path.resolve(argv[di + 1] || 'art/out') : null;
const OUT = process.env.ART_OUT ? path.resolve(process.env.ART_OUT) : path.join(root, 'public/art'); // set ART_OUT to render somewhere else first
const names = argv.filter((a, i) => !a.startsWith('--') && !(draft && i === di + 1));

const server = http.createServer((q, s) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  const file = f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile() ? f : path.join(root, 'public', decodeURIComponent(q.url.split('?')[0]));
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' }); fs.createReadStream(file).pipe(s);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 240000, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run', '--disable-extensions', '--mute-audio'] });
const t0 = Date.now(); let bytes = 0, count = 0;
try {
  const page = await browser.newPage();
  page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type())) console.log('[page]', m.text().slice(0, 1500)); });
  page.on('pageerror', (e) => console.log('[page error]', String(e.stack || e).slice(0, 1500)));
  await page.goto(`http://127.0.0.1:${server.address().port}/art/studio.html`);
  await page.waitForFunction('window.ready', { timeout: 30000 });
  for (const name of names) {
    const list = jobs(name, { draft }); if (!list?.length) { console.log('unknown job', name); continue; }
    for (const j of list) {
      if (missing && fs.existsSync(path.join(OUT, j.out))) continue;
      const t = Date.now();
      const b64 = await page.evaluate((o) => window.shoot(o), j.shot);
      const raw = Buffer.from(b64, 'base64');
      const out = draft ? path.join(draftDir, j.out.replace(/[\\/]/g, '_').replace(/\.\w+$/, '.png')) : path.join(OUT, j.out);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      if (draft) fs.writeFileSync(out, raw);
      else {
        let img = sharp(raw); if (j.trim) img = img.trim(); if (j.resize) img = img.resize(j.resize);
        const buf = await (out.endsWith('.png') ? img.png() : out.endsWith('.avif') ? img.flatten({ background: '#161513' }).avif({ quality: j.q ?? 46, effort: 4 }) : out.endsWith('.jpg') ? img.flatten({ background: '#161513' }).jpeg({ quality: j.q ?? 80, mozjpeg: true }) : img.webp({ quality: j.q ?? 78, effort: j.effort ?? 5, alphaQuality: 90, smartSubsample: true })).toBuffer();
        fs.writeFileSync(out, buf); bytes += buf.length;
      }
      count += 1; if (list.length < 8 || count % 12 === 0) console.log(`${j.out} ${Date.now() - t}ms`);
    }
  }
} finally { await browser.close(); server.close(); }
console.log(`${count} pictures in ${((Date.now() - t0) / 1000).toFixed(1)}s, ${(bytes / 1024).toFixed(0)} KB`);
