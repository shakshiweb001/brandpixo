// Scenes for the inner pages: the studio, Pixo on the platform, and the street that leads to a café.
import { THREE, M, makeSky, Kit, C, rng, tint, rr, cam, V, city, flat, RoundedBoxGeometry, WIN, building, clouds, DAY, DAYSKY, clamp, lerp, ground, ride, L, decoTower, signalTower, domeHall } from './scenes.js';
import { tree } from './kit.js';
import { plant, kulhad, books, pencil, deskLamp, pendant, paper } from './props.js';
import { mark, design, siteDesign, wireframe, R, dot, line } from './boards.js';
import { pixoFigure, box, glow, screen } from './cards.js';

const paintAll = (c) => (q, w, h) => { q.fillStyle = c; q.fillRect(0, 0, w, h); };

/* ---------- about: the studio wall and desk ---------- */
export function studio() {
  const scene = new THREE.Scene(), k = new Kit(), r = rng(17), camera = cam(31); const zw = -1.7;
  const shape = rr(26, 16, 0.1, 0, 2); shape.holes.push(rr(3.1, 3.9, 0.16, -4.15, 2.95, THREE.Path));
  const wall = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: false, curveSegments: 12 }), M('#ebcfa3', { amount: 0.16, scale: 0.7 })); wall.position.z = zw - 0.5; wall.castShadow = true; wall.receiveShadow = true; scene.add(wall);
  city(k, { seed: 33, n: 74, x: [-96, 24], z: [-180, -74], h: [16, 50], size: 9, y: -25 }); signalTower(k, -36, -112, 0.42); scene.add(clouds([[-52, 32, -170, 4], [-24, 40, -172, 3]]));
  const wood = '#b4754a'; for (const x of [-5.7, -4.15, -2.6]) k.box(x, 1.0, zw - 0.16, x === -4.15 ? 0.1 : 0.16, 3.92, 0.2, wood); for (const y of [0.98, 2.95, 4.8]) k.box(-4.15, y, zw - 0.16, 3.26, y === 2.95 ? 0.1 : 0.16, 0.2, wood); k.box(-4.15, 0.82, zw + 0.12, 3.7, 0.14, 0.62, tint(wood, 0.12));
  // desk
  const top = '#a9683f'; k.box(0, -0.18, 0.05, 17, 0.18, 3.6, top); k.box(0, -0.46, 1.8, 17, 0.28, 0.1, tint(top, -0.22)); k.box(0, -4, 1.2, 17, 3.54, 0.2, '#6b432f'); for (const x of [-6.2, -2.1, 2.1, 6.2]) k.box(x, -4, 1.4, 0.24, 3.54, 0.3, '#7d5038');
  // pinned to the wall
  const card = (w, h, x, y, draw, { bg = '#fbf4e6', rz = 0, z = zw + 0.03, map } = {}) => {
    const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), M(bg, { local: true, amount: 0.05 })); m.castShadow = true; m.receiveShadow = true; g.add(m);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshLambertMaterial({ map: map || paper(Math.round(w * 420), Math.round(h * 420), draw) })); p.position.z = 0.017; p.receiveShadow = true; g.add(p);
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 12), M('#e2682f', { local: true })); n.position.set(0, h / 2 - 0.09, 0.06); n.castShadow = true; g.add(n); g.position.set(x, y, z); g.rotation.z = rz; scene.add(g);
  };
  const swatch = (c) => (q, w, h) => { paintAll('#fbf4e6')(q, w, h); q.fillStyle = c; q.fillRect(w * 0.07, h * 0.05, w * 0.86, h * 0.68); R(q, w * 0.1, h * 0.81, w * 0.52, h * 0.05, 4, '#b7a98f'); R(q, w * 0.1, h * 0.89, w * 0.34, h * 0.04, 4, '#d6cab2'); };
  ['#e2682f', '#ffaa5c', '#1e1b18', '#3e8f8c', '#e58a7b'].forEach((c, i) => card(0.46, 0.64, -1.82 + i * 0.56, 4.72 - (i % 2) * 0.05, swatch(c), { rz: [0.03, -0.02, 0.02, -0.03, 0.02][i] }));
  card(1.24, 1.6, 1.98, 4.12, (q, w, h) => { paintAll('#e2682f')(q, w, h); mark(q, w * 0.4, h * 0.52, w * 0.2, '#fff6e6', '#ffd9ae'); }, { rz: -0.015 });
  card(1.5, 1.68, 3.62, 4.1, null, { map: wireframe(), rz: 0.02 });
  card(1.2, 1.2, 5.2, 4.28, (q, w, h) => { paintAll('#f6ecd6')(q, w, h); const s = w / 3, col = ['#e2682f', '#3e8f8c', '#eeb13b', '#1e1b18', '#e58a7b']; for (let i = 0; i < 9; i += 1) { const x = (i % 3) * s, y = Math.floor(i / 3) * s; q.fillStyle = col[(i * 3) % 5]; q.beginPath(); if (i % 2) q.arc(x + s / 2, y + s / 2, s * 0.44, 0, 7); else { q.moveTo(x, y + s); q.arc(x, y + s, s, -Math.PI / 2, 0); } q.fill(); } }, { rz: -0.03 });
  card(1.02, 0.72, 5.18, 3.12, (q, w, h) => { paintAll('#fbf4e6')(q, w, h); q.fillStyle = '#1e1b18'; q.font = `700 ${h * 0.66}px "Bricolage Grotesque", Arial`; q.fillText('Aa', w * 0.1, h * 0.7); R(q, w * 0.1, h * 0.8, w * 0.7, h * 0.05, 4, '#cdbfa8'); }, { rz: 0.03 });
  [['#f6c04a', -1.76, 3.86, 0.06], ['#f2a27a', -1.24, 3.8, -0.05], ['#9ccac4', -1.68, 3.34, -0.04], ['#f6d98d', -1.14, 3.28, 0.05]].forEach(([c, x, y, a]) => card(0.42, 0.42, x, y, (q, w, h) => { paintAll(c)(q, w, h); for (let i = 0; i < 3; i += 1) line(q, [[w * 0.16, h * (0.36 + i * 0.18)], [w * (0.82 - i * 0.16), h * (0.36 + i * 0.18)]], 'rgba(30,20,10,.5)', 7); }, { bg: c, rz: a }));
  // Pixo with a laptop
  const f = pixoFigure({ pose: 'desk' }); f.position.set(-0.5, -0.72, -0.72); f.rotation.y = 0.06; scene.add(f);
  const lp = new THREE.Group(); box(lp, 1.5, 0.06, 0.95, 0.03, '#efe3cf', 0, 0.03, 0.2); const lid = new THREE.Group(); box(lid, 1.5, 0.98, 0.06, 0.03, '#efe3cf', 0, 0.49, 0); const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshLambertMaterial({ transparent: true, map: paper(256, 256, (q) => mark(q, 112, 150, 48, '#8d8171', '#e2682f')) })); lm.position.set(0, 0.48, 0.035); lid.add(lm); lid.position.set(0, 0.04, 0.68); lid.rotation.x = 0.2; lp.add(lid); lp.position.set(-0.36, 0, 0.42); lp.rotation.y = -0.05; scene.add(lp);
  // the big screen
  const g = new THREE.Group(); box(g, 2.9, 1.86, 0.15, 0.09, '#fbf4e6', 0, 0, 0); const s = screen(siteDesign(), 2.7, 1.66, 0.96); s.position.z = 0.081; g.add(s); g.position.set(3.32, 1.52, -0.5); g.rotation.y = -0.16; scene.add(g); k.box(3.32, 0.06, -0.58, 0.32, 0.62, 0.13, '#d9cbb4'); k.box(3.32, 0, -0.5, 1.02, 0.06, 0.6, '#efe3cf');
  k.box(3.05, 0, 0.72, 1.5, 0.07, 0.48, '#efe3cf', { ry: -0.08 }); for (let i = 0; i < 4; i += 1) for (let j = 0; j < 11; j += 1) k.box(2.42 + j * 0.126, 0.07, 0.56 + i * 0.108 + j * 0.0104, 0.103, 0.028, 0.085, j === 10 && i === 1 ? '#e2682f' : '#fffaf0');
  // things on the desk
  deskLamp(k, -2.62, 0, -0.4, 0.96, C.terra, Math.PI - 0.12); plant(k, -5.0, 0, -0.55, 1.12, r, { pot: '#e9d9bf' }); plant(k, 5.55, 0, -0.55, 1.05, r, { pot: '#c4764a' }); kulhad(k, 1.02, 0, 0.98, 0.52);
  const hb = books(k, 5.0, 0, 0.86, 0.74); pencil(k, 5.0, hb, 0.9, 0.7, 1.2, '#e2682f');
  for (let i = 0; i < 16; i += 1) k.box(-3.85 + (r() - 0.5) * 0.05, i * 0.03, 0.62 + (r() - 0.5) * 0.05, 1.25, 0.026, 0.92, i % 5 === 2 ? '#f0dcb8' : '#fffaf0', { ry: 0.12 + (r() - 0.5) * 0.05 }); const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.16), new THREE.MeshLambertMaterial({ map: design() })); sheet.rotation.set(-Math.PI / 2, 0, Math.PI / 2 + 0.12); sheet.position.set(-3.85, 0.486, 0.62); sheet.receiveShadow = true; scene.add(sheet);
  [['#1e1b18', -0.3], ['#fbf4e6', -0.16], ['#ffaa5c', 0], ['#e2682f', 0.16], ['#3e8f8c', 0.32]].forEach(([c, a], i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.92), M(c, { local: true, amount: 0.06 })); m.position.set(-2.02 + Math.sin(a) * 0.36, 0.014 + i * 0.021, 0.98 - Math.cos(a) * 0.2); m.rotation.y = -a; m.castShadow = true; m.receiveShadow = true; scene.add(m); });
  k.cyl(1.36, 0, -0.42, 0.17, 0.42, '#39424e'); for (const [dx, a, c] of [[-0.07, 0.16, '#eeb13b'], [0.03, -0.1, '#e2682f'], [0.08, -0.24, '#3e8f8c'], [-0.02, 0.05, '#fbeeda']]) k.cyl(1.36 + dx, 0.2, -0.42, 0.026, 0.56, c, { rz: a }); pencil(k, 0.72, 0.01, 1.34, 0.86, 1.1, '#eeb13b');
  scene.add(k.build());
  return { scene, camera, light: { ...DAY, dir: [-0.78, 0.78, 0.86], soft: 0.09, power: 0.9, sky: 0.42, fill: 1.36, up: '#fff1dc', down: '#ffd7a6' }, update: () => { camera.position.set(0.1, 2.75, 11.6); camera.lookAt(0.1, 1.98, 0); }, shadow: { c: [0, 1.4, 0], r: 7.4 }, sky: makeSky(camera, DAYSKY) };
}

/* ---------- contact: Pixo waits on the platform ---------- */
export async function welcome({ quick = false } = {}) {
  const d = await ride({ quick }); const f = pixoFigure({ pose: 'wave' }); f.scale.setScalar(0.66); f.position.set(9.98, 0, 4 * L - 8.6); f.rotation.y = 0.12; d.scene.add(f);
  return { ...d, update: () => { d.update(4); d.camera.fov = 31; d.camera.up.set(0, 1, 0); d.camera.position.set(11.0, 2.15, 4 * L + 0.4); d.camera.lookAt(8.55, 2.12, 4 * L - 10); d.camera.updateProjectionMatrix(); } };
}

/* ---------- SEO page: from the whole city to one front door ---------- */
const pinMark = (k, x, y, z, s, c, lit = false) => {
  const m = M(c, { local: true, amount: 0.06 }); if (lit) { m.emissive = new THREE.Color(c); m.emissiveIntensity = 0.3; } const g = new THREE.Group();
  const add = (geo, mat, px, py, pz, o = {}) => { const q = new THREE.Mesh(geo, mat); q.position.set(px, py, pz); if (o.rx) q.rotation.x = o.rx; if (o.s) q.scale.set(...o.s); q.castShadow = true; g.add(q); };
  add(new THREE.SphereGeometry(1.25, 40, 30), m, 0, 0, 0, { s: [1, 1, 0.8] }); add(new THREE.ConeGeometry(1.13, 2.2, 44), m, 0, -1.52, 0, { rx: Math.PI, s: [1, 1, 0.8] }); add(new THREE.SphereGeometry(0.62, 34, 24), M('#fff6e8', { local: true, amount: 0.03 }), 0, 0.02, 0.68, { s: [1, 1, 0.62] });
  g.position.set(x, y, z); g.scale.setScalar(s); k.add(g); return g;
};

function cafeFront(k, r) { // the shop: its front wall is the plane z = 0
  const wall = '#3f8d88', trim = '#fbeeda', dark = '#2b2430', orange = '#e2682f'; const H = 4.1, T = 7.7;
  k.box(0, H, -4, 10, T - H, 8, wall); k.box(0, T, -4, 10.7, 0.4, 8.7, trim); k.box(0, T + 0.4, -4, 10.1, 0.5, 8.1, tint(wall, -0.12)); k.box(0, T + 0.9, -4, 10.5, 0.2, 8.5, trim); k.box(-2.6, T + 1.1, -5, 1.8, 1.3, 1.8, tint(wall, -0.2)); k.cyl(2.9, T + 1.1, -5.4, 0.9, 1.7, C.wood); k.cyl(2.9, T + 2.8, -5.4, 0.98, 0.6, C.brown, { top: 0.1 });
  for (const s of [-1, 1]) { k.box(s * 4.84, 0, -0.3, 0.36, H, 0.6, wall); k.box(s * 1.42, 0, -0.3, 0.56, H, 0.6, wall); k.box(s * 3.18, 0, -0.3, 3.0, 0.82, 0.6, tint(wall, -0.16)); k.box(s * 3.18, 0.82, 0.02, 3.1, 0.12, 0.3, trim); k.box(s * 5, 0, -4, 0.3, H, 8, wall); }
  k.box(0, 3.36, -0.3, 10, 0.76, 0.6, wall); k.box(0, -0.02, -4, 9.8, 0.06, 8, '#b9794a');
  // what you see through the glass
  const inside = paper(1400, 560, (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffcf83'); g.addColorStop(1, '#f0a45c'); q.fillStyle = g; q.fillRect(0, 0, w, h); for (let i = 0; i < 9; i += 1) { const x = 90 + i * 152; line(q, [[x, 0], [x, 84]], '#7b4a30', 6); q.fillStyle = '#7b4a30'; q.beginPath(); q.moveTo(x - 34, 122); q.lineTo(x - 14, 82); q.lineTo(x + 14, 82); q.lineTo(x + 34, 122); q.fill(); dot(q, x, 126, 16, '#fff3cf'); } for (const y of [230, 330]) { R(q, 0, y, w, 12, 0, '#9a5c38'); for (let i = 0; i < 24; i += 1) { const x = 20 + i * 59, c = ['#e2682f', '#3e8f8c', '#fbeeda', '#8a4d33', '#eeb13b'][(i * 3 + y) % 5], a = 26 + ((i * 7) % 5) * 6; R(q, x, y - a, 30, a, 6, c); } } R(q, 0, 420, w, 140, 0, '#a3603a'); for (let i = 0; i < 20; i += 1) R(q, i * 72, 432, 60, 128, 4, '#b8713f'); });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 3.84), new THREE.MeshBasicMaterial({ map: inside })); back.position.set(0, 1.9, -1.7); k.add(back);
  for (const s of [-1, 1]) { for (const dx of [-1.44, 0, 1.44]) k.box(s * 3.18 + dx, 0.94, -0.2, 0.09, 2.44, 0.12, dark); for (const y of [0.94, 2.62, 3.28]) k.box(s * 3.18, y, -0.2, 2.96, 0.09, 0.12, dark); }
  for (const s of [-1, 1]) { const x = s * 0.57; for (const dx of [-0.46, 0.46]) k.box(x + dx, 0.02, -0.18, 0.18, 3.28, 0.14, orange); for (const [y, h] of [[0.02, 0.62], [1.92, 0.1], [3.1, 0.2]]) k.box(x, y, -0.18, 1.0, h, 0.14, orange); k.box(s * 0.14, 1.36, -0.05, 0.07, 0.72, 0.09, '#f0c36a'); }
  // striped awning with a scalloped edge
  for (let i = 0; i < 14; i += 1) { const x = -4.68 + i * 0.72, c = i % 2 ? trim : orange; k.box(x, 3.62, 0.86, 0.712, 0.08, 1.98, c, { rx: 0.5 }); const e = new THREE.Mesh(new THREE.CylinderGeometry(0.356, 0.356, 0.05, 24, 1, false, -Math.PI / 2, Math.PI), M(c, { local: true, side: THREE.DoubleSide })); e.rotation.set(Math.PI / 2, 0, 0); e.position.set(x, 3.17, 1.74); e.castShadow = true; k.add(e); }
  // name board, upper windows and flower boxes
  k.box(0, 4.42, 0.1, 4.5, 1.02, 0.18, dark); const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.86), new THREE.MeshBasicMaterial({ map: paper(1290, 258, (q, w, h) => { paintAll(dark)(q, w, h); q.fillStyle = '#ffe9c8'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.font = 'italic 400 210px "Instrument Serif", Georgia'; q.fillText('the corner café', w / 2, h * 0.47); }) })); sign.position.set(0, 4.93, 0.2); k.add(sign);
  for (const x of [-3.3, 0, 3.3]) { k.box(x, 5.72, 0.02, 1.9, 1.62, 0.12, trim); k.box(x, 5.82, 0.07, 1.68, 1.42, 0.06, '#33434c'); k.box(x, 5.82, 0.11, 0.08, 1.42, 0.05, trim); k.box(x, 6.5, 0.11, 1.68, 0.07, 0.05, trim); k.box(x, 5.46, 0.34, 2.0, 0.28, 0.52, C.wood); for (let j = 0; j < 11; j += 1) k.blob(x - 0.86 + j * 0.172, 5.84 + r() * 0.14, 0.38 + (r() - 0.5) * 0.2, 0.15 + r() * 0.07, [C.leaf2, C.leaf, '#e8702f', '#f4b04a'][Math.floor(r() * 4)]); }
  for (const s of [-1, 1]) { plant(k, s * 1.72, 0, 0.66, 0.86, r, { pot: '#c4764a' }); const x = s * 3.5; k.cyl(x, 0, 2.15, 0.07, 1.02, dark); k.cyl(x, 0, 2.15, 0.36, 0.06, dark); k.cyl(x, 1.02, 2.15, 0.66, 0.08, trim); kulhad(k, x + 0.16, 1.1, 2.2, 0.32); for (const d of [-1, 1]) { k.cyl(x + d * 1.04, 0, 2.2, 0.05, 0.62, dark); k.cyl(x + d * 1.04, 0.62, 2.2, 0.34, 0.1, orange); } }
}
function car(k, x, z, c, dir = 1) { const g = new THREE.Group(); box(g, 4.1, 0.86, 1.8, 0.26, c, 0, 0.78, 0); box(g, 2.3, 0.78, 1.56, 0.28, '#3a4650', -0.16, 1.44, 0); box(g, 2.1, 0.16, 1.5, 0.08, c, -0.16, 1.82, 0); for (const dx of [-1.24, 1.28]) for (const dz of [-0.86, 0.86]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.24, 26), M('#2b2624', { local: true })); w.rotation.x = Math.PI / 2; w.position.set(dx, 0.4, dz); w.castShadow = true; g.add(w); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.26, 18), M('#e9dcc6', { local: true })); h.rotation.x = Math.PI / 2; h.position.set(dx, 0.4, dz); g.add(h); } g.position.set(x, -0.2, z); g.scale.set(dir, 1, 1); k.add(g); }

export function street({ portrait = false } = {}) {
  const scene = new THREE.Scene(), k = new Kit(), r = rng(41), camera = cam(portrait ? 46 : 34); scene.add(ground('#a89d5c', 1400, -0.36));
  const pal = [C.sand, C.terra, C.cream, C.tan, C.orange, '#d6a173', C.stone, '#e5d2b4', C.clay]; const wins = Object.values(WIN);
  cafeFront(k, r);
  // pavements and the street in front
  for (const [z, d] of [[2.0, 4.4], [16.4, 3.4]]) k.box(0, -0.24, z, 260, 0.24, d, '#dcc7a6'); k.box(0, -0.32, 9.4, 260, 0.14, 10.6, '#857a74'); for (let x = -70; x < 70; x += 4.6) if (Math.abs(x + 1) > 5) k.box(x, -0.18, 9.4, 2.3, 0.012, 0.18, '#f5e9d2'); for (let i = 0; i < 8; i += 1) k.box(-2.9 + i * 0.83, -0.18, 9.4, 0.46, 0.014, 9.4, '#f5e9d2');
  for (let x = -60; x < 60; x += 1.9) k.box(x, 0, 2.0, 0.03, 0.006, 4.4, '#c9b28e');
  // neighbours on the same side
  const shop = (x, w, h, c, o = {}) => { building(k, x, -4, w, 8, h, { c, win: wins[Math.floor(r() * wins.length)], rnd: r, tiers: h > 12 ? 2 : 1, ...o }); k.box(x, 0, 0.04, w * 0.82, 2.9, 0.16, tint(c, 0.32)); k.box(x, 0.3, 0.12, w * 0.72, 2.3, 0.08, '#39343a'); k.box(x, 2.74, 0.62, w * 0.82, 0.09, 1.2, ['#3f7fb5', '#e58a7b', '#eeb13b', '#f3e6cd'][Math.floor(r() * 4)], { rx: 0.42 }); };
  shop(-9.9, 8.6, 10.4, C.terra); shop(-19.3, 8.8, 7.6, C.cream); shop(-29, 9.2, 12.6, C.orange); shop(-39.4, 10, 8.6, C.sand); shop(-50, 9.6, 11, C.tan); shop(9.6, 8, 9, C.sand); shop(28.6, 9.6, 8.2, C.terra); shop(38.8, 9.4, 12, C.cream); shop(49, 9.6, 8.6, C.tan); shop(60, 10, 11, C.orange);
  k.box(18.6, -0.3, -60, 7.4, 0.14, 130, '#857a74'); for (let z = -8; z > -110; z -= 4.6) k.box(18.6, -0.15, z, 0.18, 0.012, 2.3, '#f5e9d2'); for (const x of [14.2, 23]) k.box(x, -0.24, -60, 1.6, 0.24, 126, '#dcc7a6');
  // blocks behind, with streets between them
  for (const [z, lo, hi] of [[-22, 6, 11], [-41, 6.5, 13], [-61, 8, 17], [-82, 10, 22]]) { k.box(0, -0.3, z + 9.8, 260, 0.1, 5.4, '#857a74'); for (let x = -92; x < 96; x += 10.6) { if (x > 9.5 && x < 27) continue; const w = 7.6 + r() * 2.2; building(k, x + (r() - 0.5) * 1.4, z, w, 8.4 + r() * 2, lo + r() * (hi - lo), { c: pal[Math.floor(r() * pal.length)], win: wins[Math.floor(r() * wins.length)], rnd: r, tiers: r() > 0.8 ? 2 : 1 }); } for (let x = -88; x < 92; x += 5.3) if (Math.abs(x - 18.6) > 5.5) tree(k, x + r() * 2, 0, z + 6.2 + r(), 1.15 + r() * 0.5, r); }
  for (let i = 0; i < 10; i += 1) { const x = 14.2 + (i % 2) * 8.8, z = -13 - i * 8.6; tree(k, x, 0, z, 1.3 + r() * 0.4, r); }
  for (const x of [-7.4, -14.6, -24, -34, 14, 23.4, 33.6, 44]) tree(k, x, 0, 3.5, 1.2 + r() * 0.35, r);
  // the green on the near side
  for (let i = 0; i < 120; i += 1) { const x = (r() * 2 - 1) * 62, z = 19 + r() * 30; if (Math.abs(x + 1.5) < 7.6 + Math.max(0, z - 26) * 0.34) continue; tree(k, x, -0.3, z, 1.35 + r() * 0.95, r); } k.box(-1.5, -0.3, 40, 4.6, 0.05, 48, '#dcc7a6');
  for (const x of [-6.1, 6.9, -27, 26]) { k.cyl(x, 0, 3.7, 0.09, 4.9, C.char); k.cyl(x, 4.8, 3.7, 0.3, 0.46, '#ffe3a6', { top: 1.35 }); k.cyl(x, 5.26, 3.7, 0.44, 0.18, C.char, { top: 0.3 }); }
  car(k, -13.5, 7.0, '#e58a7b', 1); car(k, 12.6, 11.9, '#f3e6cd', -1); car(k, 31, 7.0, '#3f7fb5', 1); car(k, -33, 11.9, '#eeb13b', -1);
  // skyline
  decoTower(k, -37, -196, 0.86); signalTower(k, 24, -204, 0.84); domeHall(k, 64, -128, 0.9); const avoid = (x, z, w) => Math.hypot(x + 37, z + 196) < 17 + w / 2 || Math.hypot(x - 24, z + 204) < 11 + w / 2 || (Math.abs(x - 64) < 26 + w / 2 && z > -142); const cap = (x, z, w) => { const d = 44 - z; for (const [tx, tz, half] of [[-37, 196, 12], [24, 204, 10]]) if (-z < tz && Math.abs(x + 9 - ((tx + 9) / (tz + 44)) * d) < half * (d / (tz + 44)) + w / 2 + 1) return 22; return 999; };
  city(k, { seed: 61, n: 92, x: [-190, 200], z: [-270, -214], h: [30, 64], size: 13, avoid }); city(k, { seed: 63, n: 96, x: [-170, 180], z: [-204, -146], h: [20, 48], size: 11, avoid, cap }); city(k, { seed: 67, n: 80, x: [-140, 150], z: [-144, -102], h: [13, 30], size: 9.6, avoid, cap }); scene.add(clouds([[-92, 74, -262, 6], [-8, 92, -264, 4.6], [92, 80, -262, 6.4], [150, 60, -262, 4.4]]));
  for (const [x, z, y, s] of [[-19.3, -4, 11.6, 0.62], [38.8, -4, 16.2, 0.66], [-29, -22, 14, 0.7], [31, -22, 13.6, 0.72], [-9, -41, 17.6, 0.84], [48, -41, 17.4, 0.86], [-50, -41, 17.6, 0.86], [2, -61, 22.4, 1.0], [-34, -61, 22.6, 1.0]]) pinMark(k, x, y, z, s, '#8f979e').rotation.set(-0.12, (portrait ? 0 : -10 - x) / (45 - z), 0);
  const main = pinMark(k, 0, 12.3, -3.4, 1.28, '#f06a2a', true); scene.add(k.build());
  const P = portrait
    ? { a: [[1.5, 22, 48], [0.5, 13.5, 33], [0, 3.7, 15.6], [0, 1.9, 2.5]], b: [[2.2, 9.6, -6], [0.2, 6.4, -3], [0, 4.2, 0], [0, 1.95, -2.4]] }
    : { a: [[-10.5, 18, 47], [-4.6, 12.2, 32], [0, 3.2, 14.6], [0, 1.9, 2.5]], b: [[-8.6, 8.9, -6], [0.1, 7.9, -3], [0, 3.72, 0], [0, 1.95, -2.4]] };
  const path = new THREE.CatmullRomCurve3(P.a.map((p) => V(...p)), false, 'catmullrom', 0.4), aim = new THREE.CatmullRomCurve3(P.b.map((p) => V(...p)), false, 'catmullrom', 0.4);
  // t runs 0 (city) .. 1 (the block) .. 2 (front door) .. 3 (through the door)
  const update = (t) => { const u = clamp(t / 3); camera.position.copy(path.getPoint(u)); camera.up.set(0, 1, 0); camera.lookAt(aim.getPoint(u)); main.position.y = 12.3 + 0.32 * Math.sin(t * 4.2); const c = camera.position; main.rotation.set(-0.8 * Math.atan2(c.y - main.position.y, c.z - main.position.z), Math.atan2(c.x, c.z + 3.4), 0); };
  return { scene, camera, light: { ...DAY, dir: [-0.66, 0.9, 0.78], power: 1.08, fill: 0.86, sky: 0.45 }, update, shadow: (t) => { const u = clamp(t / 2); return { c: [lerp(4, 0, u), 4, lerp(-34, -2, u)], r: lerp(84, 17, u) }; }, sky: makeSky(camera, DAYSKY, { sun: { dir: [0.33, 0.32, -1], r: 0.036, color: '#f3a63f' } }) };
}

/* ---------- SEO page: inside the café, down to the phone on the table ---------- */
const PHONE = { w: 0.92, h: 1.92, y: 2.07, z: 0.66, tilt: -0.1 };
export function cafe({ portrait = false } = {}) {
  const scene = new THREE.Scene(), k = new Kit(), r = rng(53), camera = cam(portrait ? 46 : 34); const teal = '#3f8d88', cream = '#f2dcb6', wood = '#a9683f', dark = '#2b2430', orange = '#e2682f';
  for (let x = -8; x < 8; x += 0.82) k.box(x, -0.1, 1, 0.8, 0.1, 20, tint('#c08a58', (r() - 0.5) * 0.22)); k.box(0, 0, -7.2, 17, 7, 0.4, cream); k.box(0, 0, -6.96, 17, 1.7, 0.1, teal); k.box(0, 1.7, -6.94, 17, 0.12, 0.2, '#fbeeda'); k.box(7.2, 0, 0, 0.4, 7, 16, cream); k.box(6.98, 0, 0, 0.1, 1.7, 16, teal); k.box(6.96, 1.7, 0, 0.2, 0.12, 16, '#fbeeda'); k.box(0, 6.6, 0, 17, 0.3, 18, '#e9cda0'); for (let z = -6; z < 8; z += 2.2) k.box(0, 6.3, z, 17, 0.32, 0.3, wood);
  // big window on the left
  const view = paper(900, 620, (q, w, h) => { const g = q.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5cb9ef'); g.addColorStop(1, '#d5effa'); q.fillStyle = g; q.fillRect(0, 0, w, h); [[0, 0.4, 0.14, '#d9a878'], [0.13, 0.56, 0.12, '#c98a5c'], [0.25, 0.3, 0.13, '#e5cba2'], [0.38, 0.5, 0.11, '#b9764b'], [0.5, 0.36, 0.13, '#dcb98c'], [0.63, 0.6, 0.12, '#cf9566'], [0.75, 0.42, 0.13, '#e3c294'], [0.88, 0.52, 0.13, '#c5855a']].forEach(([x, a, b, c]) => { R(q, w * x, h * (1 - a), w * b, h * a, 4, c); for (let i = 0; i < 6; i += 1) for (let j = 0; j < 3; j += 1) R(q, w * (x + 0.02 + j * 0.036), h * (1 - a + 0.05 + i * 0.09), w * 0.02, h * 0.05, 2, 'rgba(60,40,40,.55)'); }); for (let i = 0; i < 16; i += 1) dot(q, w * (0.02 + i * 0.066), h * 0.97, h * (0.09 + (i % 3) * 0.02), i % 2 ? '#7f9148' : '#5f7a3c'); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 3.9), new THREE.MeshBasicMaterial({ map: view })); win.rotation.y = Math.PI / 2; win.position.set(-7.1, 3.3, 0.2); scene.add(win); k.box(-7.2, 0, 0, 0.3, 1.3, 16, teal); k.box(-7.05, 1.3, 0, 0.5, 0.12, 16, '#fbeeda'); k.box(-7.2, 5.3, 0, 0.3, 1.5, 16, cream); for (const z of [-3.6, -1.05, 1.5, 4.05]) k.box(-7.0, 1.4, z, 0.14, 3.9, 0.14, dark); k.box(-7.0, 3.6, 0.2, 0.12, 0.1, 7.8, dark); k.box(-7.2, 0, -5.6, 0.3, 7, 4, cream);
  // counter, shelves and the menu
  k.box(1.1, 0, -4.5, 8.6, 1.42, 1.3, wood); k.box(1.1, 1.42, -4.45, 9.0, 0.14, 1.6, '#fbeeda'); for (let i = 0; i < 22; i += 1) k.box(-2.98 + i * 0.39, 0.1, -3.82, 0.3, 1.22, 0.08, i % 2 ? orange : '#c9561f');
  for (const y of [3.0, 4.15]) { k.box(-2.3, y, -6.72, 5.0, 0.11, 0.62, wood); for (const x of [-4.5, -0.1]) k.box(x, y - 0.34, -6.86, 0.1, 0.34, 0.34, dark); for (let i = 0; i < 10; i += 1) { const x = -4.5 + i * 0.49, u = r(), c = [orange, teal, '#fbeeda', '#8a4d33', '#eeb13b'][Math.floor(r() * 5)]; if (u < 0.55) { k.cyl(x, y + 0.11, -6.64, 0.13, 0.27, c, { top: 1.22 }); } else if (u < 0.85) { k.cyl(x, y + 0.11, -6.64, 0.15, 0.46, c); k.cyl(x, y + 0.57, -6.64, 0.155, 0.07, wood); } else plant(k, x, y + 0.11, -6.62, 0.5, r, { pot: '#fbeeda', n: 11 }); } }
  k.box(3.3, 2.75, -6.9, 4.5, 2.5, 0.14, wood); const menu = new THREE.Mesh(new THREE.PlaneGeometry(4.24, 2.24), new THREE.MeshLambertMaterial({ map: paper(1060, 560, (q, w, h) => { paintAll(dark)(q, w, h); q.fillStyle = '#ffe9c8'; q.font = 'italic 400 128px "Instrument Serif", Georgia'; q.fillText('today', 60, 130); q.font = '700 34px "Space Mono", monospace'; ['masala chai', 'filter coffee', 'cold brew', 'orange cake', 'banana bread', 'mint lemonade'].forEach((t, i) => { const x = i < 3 ? 60 : 560, y = 240 + (i % 3) * 96; q.fillStyle = '#ffe9c8'; q.fillText(t, x, y); line(q, [[x, y + 26], [x + 400, y + 26]], 'rgba(255,233,200,.24)', 3); }); mark(q, 900, 104, 28, '#ffe9c8', '#ffaa5c'); }) })); menu.position.set(3.3, 4.0, -6.82); scene.add(menu);
  // coffee machine and cakes
  k.box(-1.6, 1.56, -4.5, 1.9, 1.05, 0.9, '#d9d4cb'); k.box(-1.6, 2.61, -4.5, 2.05, 0.16, 1.0, dark); k.box(-1.6, 1.86, -4.04, 1.7, 0.5, 0.06, dark); for (const x of [-2.05, -1.15]) { k.cyl(x, 1.9, -3.94, 0.12, 0.16, '#8f8a83'); k.cyl(x, 1.58, -3.92, 0.12, 0.2, '#fbeeda', { top: 1.2 }); } for (let i = 0; i < 5; i += 1) k.cyl(-2.3 + i * 0.34, 2.77, -4.5, 0.12, 0.2, '#fbeeda', { top: 1.2 });
  k.cyl(1.0, 1.56, -4.3, 0.1, 0.4, '#fbeeda'); k.cyl(1.0, 1.96, -4.3, 0.62, 0.06, '#fbeeda'); for (let i = 0; i < 7; i += 1) k.cyl(1.0 + Math.cos(i * 0.9) * 0.36, 2.02, -4.3 + Math.sin(i * 0.9) * 0.36, 0.15, 0.2, ['#e8a75c', '#8a4d33', '#e58a7b'][i % 3], { top: 1.2 }); plant(k, 4.6, 1.56, -4.4, 0.9, r, { pot: orange }); k.box(3.1, 1.56, -4.3, 0.9, 0.66, 0.5, dark, { ry: 0.2 });
  for (const x of [-3.2, 0.3, 3.8]) { pendant(k, x, 6.4, -3.0, 1.35, 1.0); glow(scene, '#ffc67e', x, 4.3, -2.6, 7); } for (const x of [-4.9, 4.9]) { pendant(k, x, 6.4, 1.6, 1.0, 1.0); }
  // tables behind
  for (const [x, z] of [[-4.4, -1.5], [4.5, -1.3]]) { k.cyl(x, 0, z, 0.09, 1.1, dark); k.cyl(x, 0, z, 0.5, 0.07, dark); k.cyl(x, 1.1, z, 1.0, 0.1, wood); kulhad(k, x - 0.3, 1.2, z + 0.1, 0.42); plant(k, x + 0.3, 1.2, z - 0.1, 0.42, r, { pot: '#fbeeda', n: 9 }); for (const d of [-1, 1]) { k.cyl(x + d * 1.5, 0, z, 0.06, 0.74, dark); k.cyl(x + d * 1.5, 0.74, z, 0.46, 0.13, d > 0 ? orange : '#eeb13b'); } }
  // the table in front, with the phone
  k.cyl(0, 0, 0.7, 0.14, 0.96, dark); for (const [q, h, y, c] of [[2.1, 0.12, 0.98, '#b9794a'], [2.13, 0.08, 0.92, tint(wood, -0.15)]]) k.mesh(new THREE.CylinderGeometry(q, q, h, 120), M(c, { amount: 0.18, scale: 1.4 }), 0, y, 0.7);
  const p = new THREE.Group(); box(p, PHONE.w + 0.12, PHONE.h + 0.12, 0.12, 0.13, '#26222b', 0, 0, -0.065); const sc = new THREE.Mesh(new THREE.ShapeGeometry(rr(PHONE.w, PHONE.h, 0.085), 12), flat('#fbf6ea')); sc.position.z = 0.002; p.add(sc); p.position.set(0, PHONE.y, PHONE.z); p.rotation.x = PHONE.tilt; scene.add(p); k.box(0, 1.04, 0.62, 0.78, 0.12, 0.44, wood); k.box(0, 1.04, 0.86, 0.78, 0.2, 0.08, wood); k.box(0, 1.1, 0.36, 0.34, 0.9, 0.09, wood, { rx: -0.22 });
  kulhad(k, 1.08, 1.04, 1.05, 0.62); k.cyl(1.08, 1.04, 1.05, 0.42, 0.03, '#fbeeda'); plant(k, -1.22, 1.04, 0.42, 0.62, r, { pot: '#fbeeda' }); k.box(-0.98, 1.04, 1.36, 0.7, 0.035, 0.5, '#fbeeda', { ry: 0.3 }); k.box(-0.98, 1.075, 1.36, 0.42, 0.02, 0.3, orange, { ry: 0.3 }); k.cyl(0.62, 1.06, 1.52, 0.022, 0.62, '#d9d4cb', { mid: true, rz: 1.57, ry: 0.4 });
  glow(scene, '#fff0d6', 0, 3.2, 4.6, 9); glow(scene, '#ffcf96', -3.4, 3.4, 2.2, 6); scene.add(k.build());
  const A = portrait ? [V(0, 2.7, 11.4), V(0, 2.5, -2.4)] : [V(0, 2.55, 10.6), V(0, 2.4, -2.4)], B = portrait ? [V(0, 2.28, 4.75), V(0, 1.94, 0.66)] : [V(0, 2.32, 5.5), V(0, 1.96, 0.66)];
  const update = (t) => { const u = clamp(t), e = u * u * (3 - 2 * u); camera.position.lerpVectors(A[0], B[0], e); camera.up.set(0, 1, 0); camera.lookAt(new THREE.Vector3().lerpVectors(A[1], B[1], e)); };
  // corners of the phone screen in the last frame, as fractions of the picture
  const info = () => { camera.aspect = portrait ? 0.5 : 16 / 9; camera.updateProjectionMatrix(); update(1); camera.updateMatrixWorld(); p.updateMatrixWorld(true); const q = (x, y) => { const v = V(x, y, 0.002).applyMatrix4(p.matrixWorld).project(camera); return [(v.x + 1) / 2, (1 - v.y) / 2].map((n) => +n.toFixed(4)); }; const a = PHONE.w / 2, b = PHONE.h / 2; return { topLeft: q(-a, b), topRight: q(a, b), bottomLeft: q(-a, -b), bottomRight: q(a, -b) }; };
  return { scene, camera, info, light: { dir: [-0.8, 0.86, 0.7], soft: 0.1, sun: '#ffe6bf', power: 0.52, up: '#fff0dc', down: '#ffcf9a', fill: 1.5, zenith: '#ffe9cc', horizon: '#ffd6a4', sky: 0.3, exposure: 1.02, sat: 1.03 }, update, shadow: { c: [0, 2, -1], r: 9.5 }, sky: makeSky(camera, DAYSKY) };
}
