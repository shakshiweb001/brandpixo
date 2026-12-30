// node flight.mjs look|wide|tall|stills
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const ART = 'C:/Users/Dell/OneDrive/Desktop/brandpixo-revamp/art/'; const require = createRequire(ART + 'package.json'); const puppeteer = require('puppeteer-core'), sharp = require('sharp');
const here = process.cwd(); const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/three/') ? path.join(ART, 'node_modules/three/build', path.basename(u)) : path.join(here, path.basename(u)); if (!fs.existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise((r) => server.listen(0, '127.0.0.1', r));
export const SCENES = {
  wide: { w: 1920, h: 1080, files: { sky: 'sky.png', pano: 'pano.png', front: 'front.png', board: 'board.png', 'cloud-a': 'cloud-a.png', 'cloud-b': 'cloud-b.png', 'cloud-c': 'cloud-c.png' }, far: 2.2, near: 1.4, board: { x: 0.35, y: 0.068, w: 0.29 }, end: 0.831 / 0.644 / 0.29, roll: -0.03, yaw: 0.05,
    clouds: [['cloud-a', 0.07, 0.06, 0.15], ['cloud-b', 0.6, 0.02, 0.13], ['cloud-c', 0.8, 0.05, 0.17], ['cloud-a', 0.41, 0.15, 0.07]] },
  tall: { w: 860, h: 1720, files: { sky: 'sky-m.png', pano: 'pano-m.png', front: 'front-m.png', board: 'board.png', 'cloud-a': 'cloud-a.png', 'cloud-b': 'cloud-b.png', 'cloud-c': 'cloud-c.png' }, far: 2, near: 1.4, board: { x: 0.215, y: 0.4, w: 0.58 }, end: 0.89 / 0.644 / 0.58, roll: -0.03, yaw: 0.05, fade: 0.55,
    clouds: [['cloud-a', 0.52, 0.155, 0.36], ['cloud-b', 0.06, 0.08, 0.3], ['cloud-c', 0.6, 0.02, 0.42]] },
};
const RATIO = { 'cloud-a': 804 / 1500, 'cloud-b': 540 / 1040, 'cloud-c': 794 / 1600 };
const conf = (c) => ({ ...c, clouds: c.clouds.map(([k, l, t, w]) => [k, l + w / 2 - 0.5, (t * c.h) / c.w + (w * RATIO[k]) / 2 - c.h / c.w / 2, w]) }); // left and top in fractions of the frame, as in the stylesheet
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 240000, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--no-first-run', '--disable-extensions'] });
const t0 = Date.now(); const [job, dir = 'out'] = process.argv.slice(2);
try {
  const page = await browser.newPage(); page.on('console', (m) => { if (m.type() !== 'log') console.log('[page]', m.text().slice(0, 300)); }); page.on('pageerror', (e) => console.log('[error]', String(e).slice(0, 400)));
  await page.goto(`http://127.0.0.1:${server.address().port}/flight.html`); await page.waitForFunction('window.ready');
  const shoot = async (o) => Buffer.from(await page.evaluate((x) => window.shoot(x), o), 'base64');
  fs.mkdirSync(dir, { recursive: true });
  const run = async (name, fn) => { await page.evaluate((c) => window.setup(c), conf(SCENES[name])); await fn(); };
  if (job === 'look') for (const name of (process.argv[4] || 'wide,tall').split(',')) await run(name, async () => { const [w, h] = name === 'wide' ? [960, 540] : [430, 860]; const T = [0, 0.2, 0.35, 0.5, 0.62, 0.74, 0.86, 1]; const tiles = []; for (const [i, t] of T.entries()) tiles.push({ input: await sharp(await shoot({ w, h, t, shutter: 0.006, samples: 24 })).resize(name === 'wide' ? 640 : 230).png().toBuffer(), left: (i % (name === 'wide' ? 3 : 8)) * (name === 'wide' ? 646 : 236), top: Math.floor(i / (name === 'wide' ? 3 : 8)) * 366 }); await sharp({ create: { width: name === 'wide' ? 1932 : 1888, height: name === 'wide' ? 1092 : 460, channels: 3, background: '#fff' } }).composite(tiles).jpeg({ quality: 85 }).toFile(`${dir}/look-${name}.jpg`); });
  if (job === 'stills') for (const name of ['wide', 'tall']) await run(name, async () => { const c = SCENES[name]; await sharp(await shoot({ w: c.w, h: c.h, t: 0, samples: 32, hide: ['cloud-a', 'cloud-b', 'cloud-c'] })).webp({ quality: 80, effort: 6, smartSubsample: true }).toFile(`${dir}/city${name === 'tall' ? '-m' : ''}.webp`); });
  if (job === 'wide' || job === 'tall') await run(job, async () => { const n = job === 'wide' ? 48 : 24, [w, h] = job === 'wide' ? [1440, 810] : [540, 1080]; for (let i = 0; i < n; i++) await sharp(await shoot({ w, h, t: i / (n - 1), shutter: 0.35 / n, samples: 28 })).webp({ quality: 66, effort: 5, smartSubsample: true }).toFile(`${dir}/${String(i).padStart(3, '0')}.webp`); });
} finally { await browser.close(); server.close(); }
console.log(job, 'ms', Date.now() - t0);
