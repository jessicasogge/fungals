// The dish garden page: the game's own colonies, trimmed where gals meet.
import { SPECIES } from './config.js';
import { byScientificName, galById, galTile } from './gals.js';
import { pageReady, watchLoading } from './loading.js';
import { colonyRadius, moldColonies } from './mold.js';
import { canPlant, clipPath, grow, newColony } from './plate.js';

watchLoading();

const dish = document.querySelector('.garden-dish');
const agar = dish.querySelector('.agar');
const picked = document.querySelector('.garden-picked');
const said = document.querySelector('.garden-said');
const tray = document.querySelector('.garden-tray');
const LOOKS = ['drops', 'wrinkled', 'powdery', 'caps', 'pods', 'fast', 'tufts', 'inky', 'pinheads', 'glowing',
  'pearly', 'staining', 'leaning', 'velvety', 'rind'];

let plants = [];
let molds = new Map(); // one layer of the game's colonies per mold gal
let yeasts = new Map(); // one layer per yeast gal, so hers merge
let current = null;
const told = new Set();

function pick(gal) {
  current = gal;
  for (const b of tray.children) b.setAttribute('aria-pressed', String(b.dataset.gal === gal.id));
  picked.textContent = `Planting ${gal.name}`;
  picked.style.color = SPECIES[gal.id].color;
}
for (const gal of byScientificName()) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'garden-pick';
  button.dataset.gal = gal.id;
  button.setAttribute('aria-label', `Plant ${gal.name}`);
  button.append(galTile(gal));
  button.addEventListener('click', () => pick(gal));
  tray.append(button);
}
pick(byScientificName()[0]);

function newLayer(className = 'colonies') {
  const layer = document.createElement('div');
  layer.className = className;
  agar.append(layer);
  return layer;
}

function moldsFor(id) {
  if (!molds.has(id)) {
    const species = SPECIES[id];
    const looks = Object.fromEntries(LOOKS.map((look) => [look, Boolean(species[look])]));
    molds.set(id, moldColonies({ layer: newLayer(), nutrients: { eatNear() {} }, colors: species.colors, ...looks }));
  }
  return molds.get(id);
}

// A yeast's colony: smooth and round in her own colors, the game's colony size.
function yeastColony(id, x, y) {
  if (!yeasts.has(id)) {
    const layer = newLayer('colonies yeasts');
    layer.style.setProperty('--edge', SPECIES[id].colors.stroke);
    yeasts.set(id, layer);
  }
  const el = document.createElement('div');
  el.className = 'colony yeasty';
  el.setAttribute('aria-hidden', 'true');
  el.style.setProperty('--fill', SPECIES[id].colors.fill);
  el.style.left = `${50 + x * 50}%`;
  el.style.top = `${50 + y * 50}%`;
  yeasts.get(id).append(el);
  const colony = {
    el, age: 0, r: colonyRadius(0),
    grow(seconds) {
      colony.age += seconds;
      colony.r = colonyRadius(colony.age);
      el.style.width = `${colony.r * 100}%`;
    },
  };
  colony.grow(0);
  return colony;
}

function plant(x, y) {
  if (!canPlant(plants.map((p) => p.model), x, y)) return;
  const { id } = current;
  const colony = SPECIES[id].kind === 'mold' ? moldsFor(id).plant(x, y) : yeastColony(id, x, y);
  plants.push({ model: newColony({ id, x, y, r: colony.r }), colony });
}

function meet(c) {
  const key = `merge-${c.id}`;
  if (told.has(key)) return;
  told.add(key);
  said.textContent = `Two ${galById(c.id).name} colonies grew together into one.`;
}

function step(seconds) {
  for (const api of molds.values()) api.grow(seconds);
  for (const p of plants) {
    p.colony.grow?.(seconds);
    p.model.r = p.colony.r;
  }
  grow(plants.map((p) => p.model), meet);
  for (const p of plants) p.colony.el.style.clipPath = clipPath(p.model);
}

// Where a tap lands, in dish radii from the middle of the agar.
function spot(event) {
  const box = agar.getBoundingClientRect();
  const half = box.width / 2;
  return [(event.clientX - box.left - half) / half, (event.clientY - box.top - half) / half];
}
dish.addEventListener('pointerdown', (event) => plant(...spot(event)));
dish.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  plant((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2);
});
document.querySelector('.garden-clear').addEventListener('click', () => {
  for (const layer of agar.querySelectorAll('.colonies')) layer.remove();
  plants = [];
  molds = new Map();
  yeasts = new Map();
  told.clear();
  said.textContent = '';
});

let last = null;
function frame(time) {
  step(last === null ? 0 : Math.min(0.05, (time - last) / 1000));
  last = time;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
pageReady();
