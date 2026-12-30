// Makes the pictures shown when a page is shared on WhatsApp, Facebook, LinkedIn or X:
//   public/share/<page>.jpg, 1200 x 630
//   node art/share.mjs [name …]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { LETTERS, ARCS, LOGO_BOX, O, STROKE } from '../src/lib/logoPaths.js';
import { accentLast, plain } from '../src/lib/text.js';
import { accentTitle } from '../src/lib/posts.js';
import { servicePages } from '../src/data/servicePages.js';
import { industries } from '../src/data/industriesData.js';
import { blogPosts } from '../src/data/blogPosts.js';
import { industryWork, widePicture, work } from '../src/data/work.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/share');
fs.mkdirSync(out, { recursive: true });

const pictures = [
  {
    name: 'home',
    title: 'Web design agency for businesses ready to *grow.*',
    image: '/photos/hero-bg.webp',
    focus: '70% 40%',
  },
  ...Object.entries(servicePages).map(([name, page]) => ({
    name,
    title: page.h1,
    image: `/photos/cards/${name}.webp`,
    focus: '50% 50%',
  })),
  ...Object.values(industries).map(({ slug, heading }) => ({
    name: slug,
    title: accentLast(heading),
    image: widePicture(industryWork[slug]),
  })),
  ...work.map((item) => ({ name: `work-${item.slug}`, title: item.head, image: widePicture(item), note: item.name })),
  ...blogPosts.map((post) => ({
    name: `blog-${post.slug}`,
    title: accentTitle(post),
    image: post.image,
    note: 'BrandPixo blog',
    focus: '50% 50%',
  })),
].map((item) => ({ ...item, title: item.title.replace(/\|/g, ' ') }));
// long titles get a smaller size, so nothing runs into the picture or out of the card
const sizeOf = (title) => {
  const { length } = plain(title);
  return length < 30 ? 70 : length < 44 ? 60 : length < 62 ? 50 : 43;
};

const logo = `<svg viewBox="${LOGO_BOX.x} ${LOGO_BOX.y} ${LOGO_BOX.w} ${LOGO_BOX.h}" fill="none" stroke="#161513" stroke-width="${STROKE}">
  ${LETTERS.map(({ s, f }) => `${s ? `<path d="${s}"/>` : ''}${f ? `<path d="${f}" fill="#161513" stroke="none"/>` : ''}`).join('')}
  <circle cx="${O.x}" cy="${O.y}" r="${O.r}"/>
  <g stroke="#faac5c" stroke-linecap="round">${ARCS.map((d) => `<path d="${d}"/>`).join('')}</g>
</svg>`;
const accent = (text) =>
  text
    .split('*')
    .map((part, i) => (i % 2 ? `<em>${part}</em>` : part))
    .join('');

const html = `<!doctype html>
<meta charset="utf-8">
<link rel="stylesheet" href="/src/styles/fonts.css">
<style>
  * { box-sizing: border-box; margin: 0; }
  section { position: relative; width: 1200px; height: 630px; overflow: hidden; padding: 60px 64px; background: radial-gradient(110% 90% at 80% 0, #fbf8f1, #f6f3ec 60%); color: #161513; font-family: 'Bricolage Grotesque'; }
  svg { display: block; width: 268px; overflow: visible; }
  h1 { position: absolute; left: 64px; bottom: 118px; width: 560px; font-weight: 600; line-height: .98; letter-spacing: -.035em; text-wrap: balance; }
  em { color: #d9481c; font-family: 'Instrument Serif'; font-weight: 400; letter-spacing: -.01em; }
  p { position: absolute; left: 66px; bottom: 60px; font: 700 19px/1 'Space Mono'; letter-spacing: .14em; text-transform: uppercase; color: #6f685c; }
  figure { position: absolute; left: 650px; top: 78px; width: 760px; height: 474px; overflow: hidden; border: 9px solid #161513; border-radius: 30px; background: #161513; box-shadow: 0 50px 80px -34px rgba(22, 21, 19, .55); transform: rotate(-4deg); }
  img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 21px; }
</style>
${pictures
  .map(
    ({ name, title, image, note = 'brandpixo.com', focus = '50% 0' }) =>
      `<section data-name="${name}">${logo}<h1 style="font-size:${sizeOf(title)}px">${accent(title)}</h1><p>${note}</p><figure><img src="${image}" alt="" style="object-position:${focus}"></figure></section>`,
  )
  .join('\n')}`;

const TYPES = { '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const server = http.createServer((request, response) => {
  const url = decodeURIComponent(request.url.split('?')[0]);
  if (url === '/') {
    response.writeHead(200, { 'content-type': 'text/html' });
    response.end(html);
    return;
  }
  const file = [path.join(root, url), path.join(root, 'public', url)].find(
    (f) => f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile(),
  );
  if (!file) {
    response.writeHead(404);
    response.end();
    return;
  }
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});
await new Promise((resolve) => {
  server.listen(0, '127.0.0.1', resolve);
});

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--no-first-run'],
  defaultViewport: { width: 1200, height: 900 },
});
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const only = process.argv.slice(2);
  for (const section of await page.$$('section')) {
    const name = await section.evaluate((el) => el.dataset.name);
    if (only.length && !only.includes(name)) continue;
    const file = await sharp(await section.screenshot({ type: 'png' }))
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(out, `${name}.jpg`));
    console.log(name, `${Math.round(file.size / 1024)} KB`);
  }
} finally {
  await browser.close();
  server.close();
}
