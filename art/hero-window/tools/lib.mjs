import { createRequire } from 'node:module';
const require = createRequire('C:/Users/Dell/OneDrive/Desktop/brandpixo-revamp/art/package.json');
export const sharp = require('sharp');
export const B = 'C:/Users/Dell/AppData/Local/Temp/claude/s/601667667989/scratchpad/photos/big/';
export const load = async (input) => { const { data, info } = await (typeof input === 'string' ? sharp(input) : input).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); return { d: data, w: info.width, h: info.height }; };
export const save = (img, file, opts = {}) => { const s = sharp(img.d, { raw: { width: img.w, height: img.h, channels: 4 } }); return (/\.png$/.test(file) ? s.png({ compressionLevel: 4 }) : /\.jpg$/.test(file) ? s.flatten({ background: opts.bg || '#f0f' }).jpeg({ quality: 88 }) : s.webp({ quality: 80, alphaQuality: 90, ...opts })).toFile(file); };
export const blank = (w, h) => ({ d: Buffer.alloc(w * h * 4), w, h });
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
