// Cuts every photo on the site to size and builds the stages of the service pages.
//   node art/photos.mjs            everything
//   node art/photos.mjs cards zoom only these groups: cards, wide, zoom, stages
// The originals are kept in art/originals and downloaded when they are missing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photos } from '../src/data/photos.js';
import { ARCS, LETTERS, LOGO_BOX, O, STROKE } from '../src/lib/logoPaths.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(here, 'originals');
const OUT = path.join(here, '../public/photos');
const WORK = path.join(here, '../public/work');
const only = process.argv.slice(2);
const wanted = (name) => !only.length || only.includes(name);

async function original(name) {
  const file = path.join(SRC, `${name}.jpg`);
  if (!fs.existsSync(file)) {
    fs.mkdirSync(SRC, { recursive: true });
    const answer = await fetch(photos[name].url);
    if (!answer.ok) throw new Error(`${name}: ${answer.status}`);
    fs.writeFileSync(file, Buffer.from(await answer.arrayBuffer()));
  }
  return file;
}
// box: left, top and width in parts of the picture (0 to 1); the height follows from w and h
async function cut(name, to, [w, h], [x, y, part] = [0, 0, 1], quality = 74) {
  const file = await original(name);
  const { width, height } = await sharp(file).metadata();
  let cw = Math.round(width * part);
  let ch = Math.round((cw * h) / w);
  if (ch > height) {
    ch = height;
    cw = Math.round((ch * w) / h);
  }
  const left = Math.round(Math.min(width - cw, x * width));
  const top = Math.round(Math.min(height - ch, y * height));
  await save(sharp(file).extract({ left, top, width: cw, height: ch }).resize(w, h), to, quality);
}
async function save(image, to, quality = 74) {
  const file = path.join(OUT, `${to}.webp`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const { size } = await image.webp({ quality, effort: 5 }).toFile(file);
  console.log(to, `${Math.round(size / 1024)} KB`);
}

// Cards on the home, services and service pages
if (wanted('cards')) {
  const size = [1040, 930];
  // custom-website, shopify, brand-identity, seo and performance-marketing were cut by hand and are not made here
  const cards = {
    desk: ['studioDesk', [0.2, 0, 1]],
    wordpress: ['wordpress', [0.2, 0, 1]],
    'landing-page': ['landing-page', [0.22, 0, 0.74]],
    parcel: ['parcel', [0.12, 0, 1]],
    'ui-ux': ['ui-ux', [0.16, 0, 1]],
    'graphic-design': ['graphic-design', [0.2, 0, 1]],
    'social-media': ['social-media', [0, 0.26, 1]],
    colours: ['studioColours', [0.06, 0, 1]],
    notes: ['aboutNotes', [0.05, 0, 1]],
    planning: ['aboutPlanning', [0.1, 0, 1]],
  };
  for (const [to, [name, box]] of Object.entries(cards)) await cut(name, `cards/${to}`, size, box, 72);
}

if (wanted('wide')) {
  await cut('hero', 'team', [1760, 1100], [0.05, 0, 1]);
  await cut('aboutNotes', 'crew/plan', [604, 756], [0.24, 0, 1]);
  await cut('graphic-design', 'crew/design', [604, 756], [0.42, 0, 1]);
  await cut('custom-website', 'crew/build', [604, 756], [0.04, 0.12, 0.88]);
  await cut('performance-marketing', 'crew/grow', [604, 756], [0.12, 0, 1]);
  await cut('skyline', 'skyline', [1040, 700], [0, 0, 1], 66);
  await cut('wordpress', 'writing', [1320, 908], [0, 0, 1]);
  await cut('studioColours', 'colours-tall', [1100, 1300], [0.3, 0, 1], 70);
  await cut('cafe', 'cafe', [900, 480], [0, 0.42, 1], 72);
  await cut('clay', 'clay', [900, 540], [0.3, 0.2, 0.66], 72);
}

// The four photos of the zoom on the SEO page
if (wanted('zoom')) {
  const wide = [1920, 1080];
  const tall = [900, 1800];
  await cut('city', 'zoom/1', wide, [0, 0.2, 1], 50);
  await cut('city', 'zoom/1-m', tall, [0.32, 0, 1], 48);
  await cut('market', 'zoom/2', wide, [0, 0.2, 1], 48);
  await cut('market', 'zoom/2-m', tall, [0.4, 0, 1], 46);
  await cut('open-sign', 'zoom/3', wide, [0, 0.06, 1]);
  // the sign is wider than a phone screen: continue the blurred shop above and below it
  const sign = await original('open-sign');
  const size = await sharp(sign).metadata();
  const more = Math.round(size.height * 0.36);
  const part = {
    left: Math.round(size.width * 0.2),
    top: 0,
    width: Math.round(size.width * 0.56),
    height: size.height,
  };
  const shop = await sharp(await sharp(sign).extract(part).toBuffer())
    .extend({ top: more, bottom: more, left: 0, right: 0, extendWith: 'mirror' })
    .toBuffer();
  const full = size.height + more * 2;
  const stop = (n) => (n / full).toFixed(4);
  const edges = `<svg width="${part.width}" height="${full}"><defs><linearGradient id="a" x2="0" y2="1"><stop offset="${stop(more)}" stop-color="#fff"/><stop offset="${stop(more * 1.2)}" stop-color="#fff" stop-opacity="0"/><stop offset="${stop(full - more * 1.2)}" stop-color="#fff" stop-opacity="0"/><stop offset="${stop(full - more)}" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#a)"/></svg>`;
  const haze = await sharp(await sharp(shop).blur(60).toBuffer())
    .ensureAlpha()
    .composite([{ input: Buffer.from(edges), blend: 'dest-in' }])
    .png()
    .toBuffer();
  const tallSign = await sharp(shop)
    .composite([{ input: haze }])
    .png()
    .toBuffer();
  await save(sharp(tallSign).resize(tall[0], tall[1], { fit: 'cover' }), 'zoom/3-m');
  // The room around the phone is out of focus, so it can be continued past the edges of the photo.
  const file = await original('phone');
  const { width: w, height: h } = await sharp(file).metadata();
  const k = w / 1600;
  const side = Math.round(200 * k);
  const top = Math.round(60 * k);
  const soft = await sharp(file).extend({ top, bottom: 0, left: side, right: side, extendWith: 'mirror' }).toBuffer();
  const W = w + side * 2;
  const H = h + top;
  const fade = `<svg width="${W}" height="${H}"><defs><linearGradient id="a"><stop offset="0" stop-color="#fff"/><stop offset="${side / W}" stop-color="#fff"/><stop offset="${(side * 1.7) / W}" stop-color="#fff" stop-opacity="0"/><stop offset="${1 - (side * 1.7) / W}" stop-color="#fff" stop-opacity="0"/><stop offset="${1 - side / W}" stop-color="#fff"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#a)"/></svg>`;
  const blurred = await sharp(
    await sharp(soft)
      .blur(26 * k)
      .toBuffer(),
  )
    .ensureAlpha()
    .composite([{ input: Buffer.from(fade), blend: 'dest-in' }])
    .png()
    .toBuffer();
  const room = await sharp(soft)
    .composite([{ input: blurred }])
    .png()
    .toBuffer();
  const whole = sharp(room).resize(wide[0], wide[1], { fit: 'cover', position: 'top' });
  await save(whole, 'zoom/4');
  const tw = Math.round(H / 2);
  const middle = Math.round((999 + 200) * k);
  const phone = sharp(room).extract({ left: middle - Math.round(tw / 2), top: 0, width: tw, height: H });
  await save(phone.resize(...tall), 'zoom/4-m');
  // where the screen sits, for PHONE_AT in src/service/ZoomHero.jsx
  const scale = Math.max(wide[0] / W, wide[1] / H);
  const cropX = (W * scale - wide[0]) / 2;
  const at = (x, y) => [
    (((x + 200) * k * scale - cropX) / wide[0]).toFixed(4),
    (((y + 60) * k * scale) / wide[1]).toFixed(4),
  ];
  const atTall = (x, y) => [(((x + 200) * k - middle + tw / 2) / tw).toFixed(4), (((y + 60) * k) / H).toFixed(4)];
  console.log('screen', at(829, 78), at(1169, 801), 'tall', atTall(829, 78), atTall(1169, 801));
}

// Service pages: the same picture as a sketch, as a draft, without colour and finished
if (wanted('stages')) {
  const size = { width: 900, height: 540 };
  const PAPER = '#f7f1e3';
  const svg = (body) =>
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540">${body}</svg>`);
  const onPaper = async (grey) =>
    sharp({ create: { ...size, channels: 3, background: PAPER } })
      .composite([{ input: await grey.png().toBuffer(), blend: 'multiply' }])
      .png()
      .toBuffer();
  const lines = `<g stroke="#b9ad95" stroke-opacity=".38" stroke-width="1">${Array.from({ length: 29 }, (_, i) => `<path d="M${(i + 1) * 30} 0V540"/>`).join('')}${Array.from({ length: 17 }, (_, i) => `<path d="M0 ${(i + 1) * 30}H900"/>`).join('')}</g>`;
  const crossed = (boxes, fill) =>
    boxes
      .map(
        ([x, y, w, h]) =>
          `<g fill="none" stroke="#6b6252" stroke-width="1.6"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/><path d="M${x} ${y}L${x + w} ${y + h}M${x + w} ${y}L${x} ${y + h}" stroke-opacity=".5"/></g>`,
      )
      .join('');
  // A photo as a pencil drawing: each point divided by its blurred surroundings leaves only the lines and soft shadows.
  const pencil = async (flat) => {
    const grey = sharp(flat).greyscale().toColourspace('b-w');
    const sharpOnes = await grey.clone().blur(0.8).raw().toBuffer();
    const softOnes = await grey.clone().blur(9).raw().toBuffer();
    const drawn = Buffer.from(sharpOnes.map((v, i) => 255 * Math.min(1, v / Math.max(1, softOnes[i])) ** 2.6));
    return sharp(drawn, { raw: { ...size, channels: 1 } })
      .png()
      .toBuffer();
  };
  async function stages(id, input, { boxes = [], dark = false, photo = false }) {
    const flat = await sharp(input).resize(900, 540, { fit: 'cover', position: 'top' }).flatten().png().toBuffer();
    const grey = () => sharp(flat).greyscale();
    const outline = () =>
      grey()
        .blur(0.5)
        .convolve({ width: 3, height: 3, kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1], scale: 1 })
        .negate()
        .linear(1.05, -8)
        .toColourspace('b-w')
        .png()
        .toBuffer();
    const drawn = await (photo ? pencil(flat) : outline());
    const sketch = await onPaper(sharp(drawn));
    await save(sharp(sketch).composite([{ input: svg(lines + crossed(boxes, PAPER)) }]), `stages/${id}-1`, 66);
    if (photo) {
      const flatTones = await sharp(flat).median(9).greyscale().linear(0.62, 92).png().toBuffer();
      const toned = await sharp(await onPaper(sharp(flatTones)))
        .composite([{ input: drawn, blend: 'multiply' }])
        .png()
        .toBuffer();
      await save(sharp(toned), `stages/${id}-2`, 68);
    } else {
      const draft = dark ? grey().negate().linear(1.35, 0) : grey().linear(1.12, 6);
      await save(
        sharp(await onPaper(draft)).composite([{ input: svg(crossed(boxes, '#ddd4c1')) }]),
        `stages/${id}-2`,
        68,
      );
    }
    await save(sharp(await grey().png().toBuffer()), `stages/${id}-3`, 72);
    if (photo) await save(sharp(flat), `stages/${id}-4`, 76);
  }
  const page = (slug) => path.join(WORK, `${slug}.webp`);
  await stages('custom-website', page('the-convoke'), { boxes: [[538, 132, 266, 292]] });
  await stages('wordpress', page('aleem-clubs'), { boxes: [[640, 84, 236, 330]], dark: true });
  await stages('landing-page', page('live-junk-free'), {
    boxes: [
      [498, 68, 200, 133],
      [716, 95, 94, 106],
      [532, 207, 252, 137],
    ],
  });
  await stages('shopify', page('form-house'), {
    boxes: [
      [232, 38, 660, 284],
      [43, 379, 196, 140],
      [250, 379, 195, 140],
      [456, 379, 194, 140],
      [661, 379, 197, 140],
    ],
  });
  await stages('ui-ux', page('clover-finance'), {
    boxes: [
      [346, 148, 102, 102],
      [614, 438, 240, 100],
    ],
  });
  const part = async (name, x, y, w) => {
    const file = await original(name);
    const { width, height } = await sharp(file).metadata();
    const cw = Math.round(width * w);
    const ch = Math.round(cw * 0.6);
    return sharp(file)
      .extract({
        left: Math.round(x * width),
        top: Math.round(Math.min(height - ch, y * height)),
        width: cw,
        height: ch,
      })
      .toBuffer();
  };
  await stages('graphic-design', await part('graphic-design', 0, 0.1, 1), { photo: true });
  await stages('social-media', await part('social-media', 0, 0.33, 1), { photo: true });
  await stages('performance-marketing', await part('performance-marketing', 0, 0, 1), { photo: true });

  // Our own logo: construction lines, shape, colour, and on a billboard
  const k = 640 / LOGO_BOX.w;
  const place = (body, attributes, scale = k, cx = 450, cy = 262) =>
    `<g transform="translate(${cx - (LOGO_BOX.x + LOGO_BOX.w / 2) * scale} ${cy - (LOGO_BOX.y + LOGO_BOX.h / 2) * scale}) scale(${scale})" fill="none" ${attributes}>${body}</g>`;
  const letters = (fill) =>
    `${LETTERS.map(({ s, f }) => `${s ? `<path d="${s}"/>` : ''}${f ? `<path d="${f}" ${fill}/>` : ''}`).join('')}<circle cx="${O.x}" cy="${O.y}" r="${O.r}"/>`;
  const arcs = ARCS.map((d) => `<path d="${d}"/>`).join('');
  const paper = `<rect width="900" height="540" fill="${PAPER}"/>`;
  const guides = `<g fill="none" stroke="#d9481c" stroke-opacity=".55" stroke-width="1.2"><path d="M0 ${262 - 60}H900M0 ${262 + 56}H900" stroke-dasharray="7 6"/></g>`;
  const rings = [80, 122, 166]
    .map((r) => `<circle cx="${O.x}" cy="${O.y}" r="${r}" stroke="#d9481c" stroke-opacity=".6" stroke-width="4"/>`)
    .join('');
  const shots = [
    paper + lines + guides + place(letters('stroke-width="6"') + arcs + rings, 'stroke="#2a2520" stroke-width="6"'),
    paper +
      lines +
      place(
        letters('fill="#161513" stroke="none"') + arcs,
        `stroke="#161513" stroke-width="${STROKE}" stroke-linecap="butt"`,
      ),
    `<rect width="900" height="540" fill="#161513"/>${place(letters('fill="#f3ede1" stroke="none"'), `stroke="#f3ede1" stroke-width="${STROKE}"`)}${place(arcs, `stroke="#faac5c" stroke-width="${STROKE}" stroke-linecap="round"`)}${['#d9481c', '#faac5c', '#f3ede1', '#2f4a3f'].map((color, i) => `<rect x="${60 + i * 62}" y="440" width="48" height="48" rx="12" fill="${color}"/>`).join('')}`,
  ];
  for (const [i, body] of shots.entries()) await save(sharp(svg(body)), `stages/brand-identity-${i + 1}`, 82);
  const sky = await sharp(await original('skyline'))
    .resize(900, 540, { fit: 'cover', position: 'top' })
    .toBuffer();
  const board = await sharp(path.join(SRC, 'billboard.png')).resize({ width: 690 }).toBuffer();
  const seen = await sharp(board).extract({ left: 0, top: 0, width: 690, height: 466 }).toBuffer();
  await save(sharp(sky).composite([{ input: seen, left: 105, top: 74 }]), 'stages/brand-identity-4', 78);
}
