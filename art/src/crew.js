// About page: Pixo in four jobs, each photographed on its own coloured paper.
import { THREE, C, rng, tint } from './scenes.js';
import { set } from './objects.js';
import { pixoFigure, box } from './cards.js';
import { easel, cone, crate, plant, books, paper } from './props.js';
import { map, mark, siteDesign } from './boards.js';

const VIEW = { from: [0.1, 2.75, 12.4], to: [0.1, 2.24, 0], fov: 25.5, r: 4.4, c: [0, 2, 0], wall: -3.4 };
const figure = (s, pose, x, z, turn = 0) => { const f = pixoFigure({ pose }); f.position.set(x, 0, z); f.rotation.y = turn; s.scene.add(f); return f; };

const people = {
  // strategy: pointing at the route map
  plan: () => {
    const s = set('#ecd3a8', VIEW);
    easel(s.k, 1.02, 0, -1.7, 2.15, 2.5, map(), { ry: -0.2, frame: '#a96a42', legs: 0.9 });
    figure(s, 'wave', -0.52, 0.2, 0.1);
    books(s.k, -1.42, 0, 1.0, 0.58);
    return s;
  },
  // design: the big pencil and pots of colour
  design: () => {
    const s = set('#3a322b', { ...VIEW, light: { down: '#6d5a49', fill: 1.12 } });
    const board = new THREE.Group(); const swatches = ['#e2682f', '#ffaa5c', '#3e8f8c', '#e58a7b', '#fbf4e6', '#eeb13b'];
    swatches.forEach((color, i) => box(board, 0.74, 0.96, 0.05, 0.03, color, -1.62 + (i % 2) * 0.86, 3.9 - Math.floor(i / 2) * 1.08, 0));
    board.position.set(-0.15, -0.1, -1.9); board.rotation.y = 0.16; s.scene.add(board);
    figure(s, 'stand', 0.06, 0.2, -0.04);
    [['#e2682f', -1.5, 0.75, 0.62], ['#3e8f8c', -1.02, 1.25, 0.46], ['#eeb13b', 1.62, 0.6, 0.56]].forEach(([color, x, z, h]) => { s.k.cyl(x, 0, z, 0.3, h, '#f0e2c8'); s.k.cyl(x, h - 0.06, z, 0.315, 0.07, tint('#f0e2c8', -0.16)); s.k.cyl(x, h - 0.02, z, 0.27, 0.04, color); });
    return s;
  },
  // build: at a workbench made of crates
  build: () => {
    const s = set('#9dbdb4', VIEW);
    figure(s, 'desk', -0.05, -0.25, 0.05);
    crate(s.k, -0.72, 0, 0.62, 1.15, 0.62, 0.95, '#c98a55'); crate(s.k, 0.6, 0, 0.62, 1.15, 0.62, 0.95, '#b9774a', 0.03); s.k.box(-0.06, 0.62, 0.62, 2.75, 0.11, 1.12, '#a9683f');
    const laptop = new THREE.Group(); box(laptop, 1.24, 0.05, 0.76, 0.02, '#efe3cf', 0, 0.025, -0.1);
    const lid = new THREE.Group(); box(lid, 1.24, 0.8, 0.05, 0.03, '#efe3cf', 0, 0.4, 0);
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshLambertMaterial({ transparent: true, map: paper(256, 256, (q) => mark(q, 112, 150, 48, '#8d8171', '#e2682f')) })); logo.position.set(0, 0.4, 0.03); lid.add(logo);
    lid.position.set(0, 0.03, 0.3); lid.rotation.x = 0.2; laptop.add(lid); laptop.position.set(0.22, 0.73, 0.6); laptop.rotation.y = -0.06; s.scene.add(laptop);
    cone(s.k, 1.78, 0, 1.0, 0.86); easel(s.k, 1.25, 0, -2.1, 2.1, 1.4, siteDesign(), { ry: -0.22, frame: '#7d5038', legs: 2.35 });
    return s;
  },
  // growth: bars that climb, and a plant that does the same
  grow: () => {
    const s = set('#a5cde4', { ...VIEW, light: { down: '#cfe2ec' } });
    [['#fbf4e6', 0.95], ['#ffc277', 1.75], ['#eeb13b', 2.75], ['#e2682f', 3.95]].forEach(([color, h], i) => s.k.box(-1.72 + i * 1.18, 0, -1.55, 0.86, h, 0.7, color, { r: 0.05 }));
    figure(s, 'wave', -0.42, 0.25, 0.02);
    plant(s.k, 1.62, 0, 0.9, 0.95, rng(12), { pot: C.white });
    return s;
  },
};
export const crew = ({ who = 'plan' } = {}) => { const s = people[who](); return s.end(); };

