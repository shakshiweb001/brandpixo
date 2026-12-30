import { sharp } from './lib.mjs'; const OUT = 'C:/Users/Dell/OneDrive/Desktop/brandpixo-revamp/public/art/hero/';
const o = { quality: 82, alphaQuality: 92, effort: 6, smartSubsample: true };
const r = await Promise.all([sharp('window.png').webp(o).toFile(OUT + 'window.webp'), sharp('window-m.png').webp(o).toFile(OUT + 'window-m.webp'), ...['a', 'b', 'c'].map((n, i) => sharp(`cloud-${n}.png`).resize({ width: 640 }).webp({ ...o, quality: 78 }).toFile(`${OUT}cloud-${i + 1}.webp`))]);
console.log(r.map((x) => `${x.width}x${x.height} ${Math.round(x.size / 1024)}KB`).join(' · '));
