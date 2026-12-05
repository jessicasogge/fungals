// The plate sandbox (plate-sandbox.html): pick any gal and tap the plate to
// plant her. No disks, no goal; colonies grow until they meet (plate.js).
import { SPECIES } from './config.js';
import { byScientificName, galById, galTile } from './gals.js';
import { pageReady, watchLoading } from './loading.js';
import { canPlant, grow, newColony, RAYS, smoothRays } from './plate.js';

// "Growing the colony…" while the next screen loads.
watchLoading();

const canvas = document.querySelector('.sandbox-plate');
const ctx = canvas.getContext('2d');
const picked = document.querySelector('.sandbox-picked');
const said = document.querySelector('.sandbox-said');
const tray = document.querySelector('.sandbox-tray');
const TIP = 'Tip: plant two different gals near each other and see where they meet.';

let colonies = [];
let current = null;
// Each meeting is told once per plate, so the line under it doesn't flicker.
const told = new Set();

// Molds spread; yeasts (and Bea's pods) make small colonies.
const kindOf = (species) => (species.kind === 'mold' && !species.pods ? 'mold' : 'small');

// The tray: every gal, in picker order.
function pick(gal) {
  current = gal;
  for (const b of tray.children) b.setAttribute('aria-pressed', String(b.dataset.gal === gal.id));
  picked.textContent = `Planting ${gal.name}`;
  picked.style.color = SPECIES[gal.id].color;
}
for (const gal of byScientificName()) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sandbox-pick';
  button.dataset.gal = gal.id;
  button.setAttribute('aria-label', `Plant ${gal.name}`);
  button.append(galTile(gal));
  button.addEventListener('click', () => pick(gal));
  tray.append(button);
}
pick(byScientificName()[0]);

function say(key, text) {
  if (told.has(key)) return;
  told.add(key);
  said.textContent = text;
}

// Plant the picked gal at (x, y), in dish radii.
function plant(x, y) {
  if (!canPlant(colonies, x, y)) return;
  const species = SPECIES[current.id];
  colonies.push(newColony({
    id: current.id, x, y, kind: kindOf(species), fast: Boolean(species.fast), seed: Math.random() * 10,
  }));
}

// When colonies meet, say what happened, naming the one planted first first.
function meet(c, other, same) {
  if (same) {
    say(`merge-${c.id}`, `Two ${galById(c.id).name} colonies grew together into one.`);
    return;
  }
  const [first, second] = colonies.indexOf(c) < colonies.indexOf(other) ? [c, other] : [other, c];
  const a = galById(first.id).name;
  const b = galById(second.id).name;
  say(`meet-${[c.id, other.id].sort().join('-')}`,
    `${a} and ${b} stopped short of each other, leaving a thin clear line, like on a real plate.`);
}

// ---- drawing ----
let size = 0;
const radius = () => (size / 2) * 0.9;
const at = (x, y) => [size / 2 + x * radius(), size / 2 + y * radius()];
const rgb = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255].join(',');
};

function fit() {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  size = canvas.getBoundingClientRect().width;
  canvas.width = size * scale;
  canvas.height = size * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
}

// A colony's softened edge as a path.
function outline(c) {
  const points = c.edge.map((r, i) => {
    const a = (i / RAYS) * Math.PI * 2;
    return at(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r);
  });
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  ctx.beginPath();
  ctx.moveTo(...mid(points[RAYS - 1], points[0]));
  points.forEach((p, i) => ctx.quadraticCurveTo(...p, ...mid(p, points[(i + 1) % RAYS])));
  ctx.closePath();
}

// Three passes over all the colonies (base, color, fuzz), so two colonies of
// the same gal merge into one with no seam between them.
function base(c) {
  outline(c);
  ctx.fillStyle = c.kind === 'mold' ? '#fbfbf7' : SPECIES[c.id].colors.fill;
  ctx.fill();
}
function color(c) {
  if (c.kind !== 'mold') return;
  const [x, y] = at(c.x, c.y);
  const span = Math.max(...c.rays) * radius();
  const ripe = Math.min(1, c.age / 8);
  const spores = rgb(SPECIES[c.id].colors.spores ?? SPECIES[c.id].colors.stroke);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, span);
  gradient.addColorStop(0, `rgba(${spores},${0.25 + 0.5 * ripe})`);
  gradient.addColorStop(Math.max(0.05, 0.55 * ripe), `rgba(${spores},${0.1 + 0.28 * ripe})`);
  gradient.addColorStop(Math.min(0.95, 0.55 * ripe + 0.3), `rgba(${spores},0)`);
  ctx.save();
  outline(c);
  ctx.clip();
  ctx.fillStyle = gradient;
  ctx.fillRect(x - span, y - span, span * 2, span * 2);
  ctx.restore();
}
function fuzz(c) {
  if (c.kind !== 'mold') return;
  const [x, y] = at(c.x, c.y);
  const span = Math.max(...c.rays) * radius();
  ctx.save();
  outline(c);
  ctx.clip();
  ctx.strokeStyle = 'rgba(120,120,110,0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 48; i++) {
    const a = c.seed + (i * Math.PI * 2) / 48;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * span * 0.2, y + Math.sin(a) * span * 0.2);
    ctx.lineTo(x + Math.cos(a) * span, y + Math.sin(a) * span);
    ctx.stroke();
  }
  ctx.restore();
}

function draw() {
  const middle = size / 2;
  ctx.clearRect(0, 0, size, size);
  // The dish and its agar, like the game's.
  ctx.beginPath();
  ctx.arc(middle, middle, middle - 2, 0, Math.PI * 2);
  ctx.fillStyle = '#f7f3fd';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#a7c8cc';
  ctx.stroke();
  const agar = ctx.createRadialGradient(middle * 0.7, middle * 0.6, 0, middle, middle, radius());
  agar.addColorStop(0, '#fbf8d8');
  agar.addColorStop(1, '#efedb0');
  ctx.beginPath();
  ctx.arc(middle, middle, radius(), 0, Math.PI * 2);
  ctx.fillStyle = agar;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ddc98e';
  ctx.stroke();
  for (const c of colonies) c.edge = smoothRays(c);
  // One soft shadow under the colonies, then the passes.
  ctx.save();
  ctx.shadowColor = 'rgba(120,110,90,0.25)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1;
  colonies.forEach(base);
  ctx.restore();
  colonies.forEach(color);
  colonies.forEach(fuzz);
}

// Tap the plate to plant, or press Enter or Space on it to plant somewhere
// random (for keyboards).
canvas.addEventListener('pointerdown', (event) => {
  const box = canvas.getBoundingClientRect();
  plant((event.clientX - box.left - size / 2) / radius(), (event.clientY - box.top - size / 2) / radius());
});
canvas.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  plant((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2);
});
document.querySelector('.sandbox-clear').addEventListener('click', () => {
  colonies = [];
  told.clear();
  said.textContent = 'A fresh plate. Plant away!';
});

window.addEventListener('resize', fit);
fit();
said.textContent = TIP;
let last = null;
function frame(time) {
  const seconds = last === null ? 0 : Math.min(0.05, (time - last) / 1000);
  last = time;
  grow(colonies, seconds, meet);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
pageReady();
