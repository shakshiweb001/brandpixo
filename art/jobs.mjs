// What to render: name -> list of { out, shot, q }. Drafts are smaller and quicker.
import { RIDE_FRAMES } from '../src/home/rideFrames.js';
const pad = (n) => String(n).padStart(3, '0');
export const FLY = 48, FLY_M = 24; // animation frames of the flight on the home page: desktop / phone
const [STREET, CAFE] = [42, 22];

export function jobs(name, { draft = false } = {}) {
  const S = (scene, w, h, o = {}) => ({ scene, w: draft ? Math.round(w / 2) : w, h: draft ? Math.round(h / 2) : h, samples: draft ? 14 : (o.samples ?? 72), map: draft ? 1536 : (o.map ?? 3072), t: o.t ?? 0, shutter: o.shutter ?? 0, exposure: o.exposure ?? 1, args: o.args ?? {} });
  const quick = draft ? { quick: true } : {};
  const fly = (n, w, h, args, dir) => Array.from({ length: n }, (_, i) => ({ out: `hero/${dir}/${pad(i)}.webp`, q: 64, shot: S('hero', w, h, { t: i / (n - 1), samples: 40, map: 2560, shutter: 0.3 / n, args }) }));
  // ride r covers t = r .. r + 1; the first and last frames are the stops themselves
  const leg = (r, n, w, h, args, dir) => Array.from({ length: n }, (_, i) => ({ out: `ride/${dir}/${r + 1}-${pad(i)}.webp`, q: 64, shot: S('ride', w, h, { t: r + (i + 1) / (n + 1), samples: 44, map: 2560, shutter: (r === 3 ? 0.7 + 2 * Math.exp(-(((i + 1) - (n + 1) / 2) ** 2) / 3) : 0.6) / (n + 1), args: { ...args, ...quick } }) }));
  const run = (scene, n, w, h, end, args, dir) => Array.from({ length: n }, (_, i) => ({ out: `${dir}/${pad(i)}.webp`, q: 64, shot: S(scene, w, h, { t: (end * i) / (n - 1), samples: 40, map: 2560, shutter: (0.35 * end) / n, args }) }));
  const all = {
    'hero-city': () => [{ out: 'hero/city.webp', q: 82, shot: S('hero', 1920, 1080, { samples: 96, map: 4096, args: { clouds: false } }) }],
    'hero-window': () => [{ out: 'hero/window.webp', q: 84, shot: S('windowFrame', 1920, 1080, { samples: 96 }) }],
    'hero-phone': () => [{ out: 'hero/city-m.webp', q: 80, shot: S('hero', 860, 1720, { samples: 96, map: 4096, args: { clouds: false, portrait: true } }) }, { out: 'hero/window-m.webp', q: 82, shot: S('windowFrame', 860, 1720, { samples: 96, args: { portrait: true } }) }],
    clouds: () => [0, 1, 2].map((i) => ({ out: `hero/cloud-${i + 1}.webp`, q: 84, trim: true, resize: { width: 460 }, shot: S('cloud', 1100, 600, { args: { i } }) })),
    fly: () => fly(FLY, 1440, 810, {}, 'fly'),
    'fly-phone': () => fly(FLY_M, 540, 1080, { portrait: true }, 'fly-m'),
    stops: () => [0, 1, 2, 3, 4].map((t) => ({ out: `ride/stop-${t + 1}.webp`, q: 80, shot: S('ride', 1920, 1080, { t, samples: 84, args: quick }) })),
    'stops-look': () => [0, 1, 2, 3, 4].map((t) => ({ out: `look/s${t + 1}.webp`, q: 80, shot: S('ride', 1920, 1080, { t, samples: 84, args: quick }) })),
    'stops-phone': () => [0, 1, 2, 3, 4].map((t) => ({ out: `ride/stop-${t + 1}-m.webp`, q: 78, shot: S('ride', 780, 1560, { t, samples: 72, args: { portrait: true, ...quick } }) })),
    ...Object.fromEntries(RIDE_FRAMES.f.map((n, r) => [`ride-${r + 1}`, () => leg(r, n, 1440, 810, {}, 'f')])),
    ...Object.fromEntries(RIDE_FRAMES.m.map((n, r) => [`ride-phone-${r + 1}`, () => leg(r, n, 540, 1080, { portrait: true }, 'm')])),
    cards: () => ['Web', 'Store', 'Brand', 'Seo', 'Ads'].map((n) => ({ out: `cards/${n.toLowerCase()}.webp`, q: 80, shot: S(`card${n}`, 1040, 930, { samples: 96 }) })),
    pixo: () => [{ out: 'pixo/stand.webp', q: 86, shot: S('pixo', 900, 900, { args: { pose: 'stand', eyes: false } }) }, { out: 'pixo/wave.webp', q: 86, shot: S('pixo', 900, 900, { args: { pose: 'wave' } }) }],
    // "photos" for the sample websites; they stay in art/ and only the finished mock-ups are published
    sets: () => [['villa', 1440, 900], ['vases', 1280, 860], ['chair', 1280, 900], ['solar', 1200, 900], ['thali', 1200, 900], ['skincare', 1100, 900], ['care', 1100, 900], ['school', 1200, 900], ['tools', 1200, 900], ['stationery', 1280, 860]].map(([n, w, h]) => ({ out: `../../art/sets/${n}.jpg`, q: 88, shot: S(n, w, h, { samples: 64 }) })),
    items: () => [['round', '#c9683c', '#ecdfcc'], ['tall', '#8b9a7a', '#e6e2d3'], ['bowl', '#3f4a42', '#eadccb'], ['mug', '#e0a04e', '#dfe3d6']].map(([kind, color, bg]) => ({ out: `../../art/sets/item-${kind}.jpg`, q: 88, shot: S('item', 600, 660, { samples: 48, args: { kind, color, bg } }) })).concat(['lampItem', 'stoolItem'].map((n) => ({ out: `../../art/sets/${n}.jpg`, q: 88, shot: S(n, 600, 660, { samples: 48 }) }))),
    studio: () => [{ out: 'studio.webp', q: 80, shot: S('studio', 1760, 1100, { samples: 96 }) }],
    crew: () => ['plan', 'design', 'build', 'grow'].map((who) => ({ out: `crew/${who}.webp`, q: 82, shot: S('crew', 604, 756, { samples: 96, args: { who } }) })),
    welcome: () => [{ out: 'welcome.webp', q: 80, shot: S('welcome', 1320, 908, { samples: 84, args: quick }) }],
    // SEO page: the first set flies from the city to the café door, the second goes from the door to the phone
    street: () => run('street', STREET, 1440, 810, 3, {}, 'seo/f'), cafe: () => run('cafe', CAFE, 1440, 810, 1, {}, 'seo/g'),
    'street-phone': () => run('street', STREET / 2, 540, 1080, 3, { portrait: true }, 'seo/fm'), 'cafe-phone': () => run('cafe', CAFE / 2, 540, 1080, 1, { portrait: true }, 'seo/gm'),
    'seo-stills': () => [['street', 0, 1], ['street', 1, 2], ['street', 2, 3], ['cafe', 1, 4]].flatMap(([s, t, n]) => [{ out: `seo/${n}.webp`, q: 80, shot: S(s, 1920, 1080, { t, samples: 84 }) }, { out: `seo/${n}-m.webp`, q: 78, shot: S(s, 780, 1560, { t, samples: 72, args: { portrait: true } }) }]),
    'ride-check': () => [0, 1, 2, 3].flatMap((r) => [0.08, 0.18, 0.28, 0.38, 0.48, 0.52, 0.6, 0.7, 0.8, 0.9].map((u) => ({ out: `look/${r + 1}-${Math.round(u * 100)}.webp`, q: 80, shot: S('ride', 960, 540, { t: r + u, args: quick }) }))),
    'ride-check-phone': () => [0, 1, 2, 3].flatMap((r) => [0.1, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9].map((u) => ({ out: `look/${r + 1}-${Math.round(u * 100)}.webp`, q: 80, shot: S('ride', 480, 960, { t: r + u, args: { portrait: true, ...quick } }) }))),
    'ride-look': () => [0, 1, 2, 3].flatMap((r) => (r === 3 ? [0.14, 0.485, 0.515, 0.76] : [0.42]).map((u, i) => ({ out: `look/r${r + 1}-${i}.webp`, q: 80, shot: S('ride', 960, 540, { t: r + u, shutter: 0.013, args: quick }) }))),
    'seo-look': () => [['street', 0], ['street', 0.6], ['street', 1.2], ['street', 1.7], ['street', 2.7], ['cafe', 0], ['cafe', 0.5], ['cafe', 1]].map(([s, t], i) => ({ out: `look/${i}.webp`, q: 80, shot: S(s, 1280, 720, { t }) })),
    // quick looks used while drawing
    'test-frames': () => [{ out: 'test/a.png', shot: S('hero', 1440, 810, { t: 0.42, samples: 40, map: 2560, shutter: 0.01 }) }, { out: 'test/b.png', shot: S('ride', 1440, 810, { t: 0.4, samples: 44, map: 2560, shutter: 0.014 }) }],
  };
  return all[name]?.();
}
