// Saves three "under construction" pictures for each service sample in mocks.html:
//   public/art/build/<name>-1.webp  wireframe   -2.webp  type and layout   -3.webp  colour, photos still faint
// They are drawn from the same HTML as the finished picture, so the four line up exactly.
//   node art/stages.mjs [name …]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/art/build');
fs.mkdirSync(out, { recursive: true });
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(request.url.split('?')[0]);
  const file = [path.join(root, url), path.join(root, 'public', url)].find((f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile());
  if (!file) { response.writeHead(404); response.end(); return; }
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => { server.listen(0, '127.0.0.1', resolve); });

// Runs in the page and changes one sample into the wanted stage.
const stage = (section, kind) => {
  const all = [...section.querySelectorAll('*')].filter((el) => !['STYLE', 'BR'].includes(el.tagName) && !el.closest('svg *'));
  const box = section.getBoundingClientRect();
  const own = (el) => [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim());
  const filled = (style) => (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent') || style.backgroundImage !== 'none';

  if (kind === 'wire') {
    const list = [];
    const done = new Set();
    const add = (r, label, type) => {
      const x = Math.max(0, r.left - box.left);
      const y = Math.max(0, r.top - box.top);
      const right = Math.min(box.width, r.right - box.left);
      const bottom = Math.min(box.height, r.bottom - box.top);
      if (right - x > 14 && bottom - y > 9) list.push({ x, y, w: right - x, h: bottom - y, label, type });
    };
    const words = (el) => { const range = document.createRange(); range.selectNodeContents(el); return range.getBoundingClientRect(); };
    all.forEach((el) => {
      const style = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const inside = [...done].some((other) => other.contains(el));
      if (el.tagName === 'IMG') { add(r, 'Image', 'image'); return; }
      if (el.tagName === 'svg') { if (r.width > 70 && r.height > 50 && !inside) add(r, 'Art', 'image'); return; }
      if (inside) return;
      if (/^H[1-4]$/.test(el.tagName)) { add(words(el), el.tagName === 'H2' ? 'H1' : 'H2', 'text'); done.add(el); return; }
      const round = parseFloat(style.borderTopLeftRadius) || 0;
      if (el.classList.contains('pill') || (filled(style) && own(el) && round > 20 && r.height < 80)) { add(r, 'Button', 'pill'); done.add(el); return; }
      if (own(el)) { add(words(el), r.height > 60 ? 'Text' : '', 'text'); done.add(el); return; }
      if (filled(style) && r.width > 120 && r.height > 70 && r.width * r.height < box.width * box.height * 0.6) add(r, 'Card', 'card');
      else if (el.classList.contains('bar')) add(r, '', 'text');
    });
    const cover = document.createElement('div');
    cover.className = 'stage-cover';
    cover.style.cssText = 'position:absolute;inset:0;z-index:50;background:#fbf4ed';
    const cols = Array.from({ length: 12 }, (_, i) => `<rect x="${30 + i * 70.6}" y="0" width="54" height="${box.height}" fill="#d9481c" opacity=".075"/>`).join('');
    const order = { image: 0, card: 1, text: 2, pill: 3 };
    const shapes = list.sort((a, b) => order[a.type] - order[b.type] || b.w * b.h - a.w * a.h).map(({ x, y, w, h, label, type }) => {
      const full = w * h > box.width * box.height * 0.8;
      const fill = full || type === 'card' ? 'none' : type === 'image' ? 'rgba(255,253,248,.5)' : 'rgba(255,253,248,.96)';
      const rect = `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${h - 2}" rx="${type === 'pill' ? h / 2 : 5}" fill="${fill}" stroke="#a3937f" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      const cross = type === 'image' ? `<path d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke="#cdbfab" stroke-width="1.3" stroke-dasharray="6 6"/>` : '';
      const tag = label && w > 44 ? `<text x="${x + 9}" y="${full ? y + 22 : Math.max(13, y - 6)}" font-family="Space Mono" font-weight="700" font-size="13" letter-spacing="1" fill="#d9481c">${label.toUpperCase()}</text>` : '';
      return rect + cross + tag;
    }).join('');
    cover.innerHTML = `<svg width="${box.width}" height="${box.height}" viewBox="0 0 ${box.width} ${box.height}">${cols}${shapes}</svg>`;
    section.append(cover);
    return;
  }

  // "type" turns the design into grey words on paper; "art" keeps the colours and only fades the photos
  const before = new Map();
  const set = (el, css) => {
    before.set(el, el.getAttribute('style') || '');
    Object.entries(css).forEach(([name, value]) => el.style.setProperty(name, value, 'important'));
  };
  [section, ...all].forEach((el) => {
    const style = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const size = parseFloat(style.fontSize);
    if (kind === 'art') {
      if (el.tagName === 'IMG') set(el, { filter: 'grayscale(1) contrast(.75) brightness(1.2)', opacity: '.42' });
      return;
    }
    if (el.tagName === 'IMG') { set(el, { 'object-position': '-4000px 0', background: 'repeating-linear-gradient(135deg,#e6dfd1 0 9px,#ded6c6 9px 18px)' }); return; }
    if (el.tagName === 'svg') { set(el, { filter: 'grayscale(1) contrast(.32) brightness(1.55)' }); return; }
    const css = { 'box-shadow': 'none' };
    const big = r.width * r.height > box.width * box.height * 0.5;
    const pill = el.classList.contains('pill');
    if (own(el)) css.color = pill ? '#6d6559' : size > 34 ? '#2c2822' : '#8a8073';
    if (filled(style)) css.background = big ? (el === section ? '#f8f4ea' : 'transparent') : pill ? '#ddd5c5' : r.width < 60 ? '#cfc6b5' : '#eee8db';
    if (style.borderTopWidth !== '0px') css['border-color'] = '#c9bfad';
    set(el, css);
  });
  window.undoStage = () => before.forEach((value, el) => el.setAttribute('style', value));
};

// Puts the sample back to its finished state before the next picture.
const reset = () => {
  document.querySelectorAll('.stage-cover').forEach((el) => el.parentNode.removeChild(el));
  window.undoStage?.();
  window.undoStage = null;
};

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars', '--no-first-run'], defaultViewport: { width: 1260, height: 900 } });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/art/mocks.html`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const only = process.argv.slice(2);
  let total = 0;
  for (const section of await page.$$('[data-mock]:not(.big)')) {
    const name = await section.evaluate((el) => el.dataset.mock);
    if (only.length && !only.includes(name)) continue;
    for (const [i, kind] of ['wire', 'type', 'art'].entries()) {
      await section.evaluate(stage, kind);
      const file = await sharp(await section.screenshot({ type: 'png' })).webp({ quality: 76, effort: 5, smartSubsample: true }).toFile(path.join(out, `${name}-${i + 1}.webp`));
      total += file.size;
      await page.evaluate(reset);
    }
    console.log(name);
  }
  console.log(`${Math.round(total / 1024)} KB in all`);
} finally {
  await browser.close();
  server.close();
}
