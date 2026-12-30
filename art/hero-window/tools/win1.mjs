import { sharp, B } from './lib.mjs';
// straighten and show the window with a ruler
const s = sharp(B + '25806117-full.jpg').rotate(-0.9, { background: '#806000' });
const { data, info } = await s.toBuffer({ resolveWithObject: true });
console.log(info.width, info.height);
const W = 1400, k = info.width / W;
const g = []; for (let i = 0; i < info.width; i += 250) g.push(`<line x1="${i / k}" x2="${i / k}" y1="0" y2="3000" stroke="#0ff" stroke-width=".6"/><text x="${i / k + 2}" y="12" font-size="11" fill="#0ff">${i}</text>`);
for (let i = 900; i < 4100; i += 250) g.push(`<line y1="${(i - 900) / k}" y2="${(i - 900) / k}" x1="0" x2="1400" stroke="#0ff" stroke-width=".6"/><text x="2" y="${(i - 900) / k - 2}" font-size="11" fill="#0ff">${i}</text>`);
const h = Math.round(3200 / k);
const crop = await sharp(data).extract({ left: 0, top: 900, width: info.width, height: 3200 }).resize({ width: W }).toBuffer();
await sharp(crop).composite([{ input: Buffer.from(`<svg width="${W}" height="${h}">${g.join('')}</svg>`), left: 0, top: 0 }]).jpeg({ quality: 85 }).toFile('win1.jpg');
