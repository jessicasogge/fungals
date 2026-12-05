// @vitest-environment jsdom
// The plate sandbox page (sandbox.js): a tray of every gal, a plate to plant
// them on, and a line saying what happens when colonies meet. jsdom can't
// draw, so the plate gets a stand-in canvas that takes every drawing call.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SPECIES } from '../public/game/config.js';
import { byScientificName } from '../public/game/gals.js';

const page = readFileSync(resolve(process.cwd(), 'public/plate-sandbox.html'), 'utf8');

// A drawing context that accepts anything and draws nothing, counting fills.
let fills;
function fakeContext() {
  fills = [];
  return new Proxy({}, {
    get(target, key) {
      if (key in target) return target[key];
      if (key === 'createRadialGradient') return () => ({ addColorStop() {} });
      if (key === 'fill') return () => fills.push(target.fillStyle);
      return () => {};
    },
    set(target, key, value) {
      target[key] = value;
      return true;
    },
  });
}

let frames;
let now;
function frame(ms = 50) {
  now += ms;
  const waiting = frames;
  frames = [];
  for (const run of waiting) run(now);
}
const play = (seconds) => { for (let t = 0; t < seconds; t += 0.05) frame(); };
// What one frame fills in.
function drawn() {
  fills.length = 0;
  frame();
  return [...fills];
}

const SIZE = 400;
async function open() {
  document.body.outerHTML = page.slice(page.indexOf('<body'), page.indexOf('</body>'));
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(fakeContext);
  vi.spyOn(HTMLCanvasElement.prototype, 'getBoundingClientRect')
    .mockReturnValue({ left: 0, top: 0, width: SIZE, height: SIZE });
  vi.resetModules();
  await import('../public/game/sandbox.js');
}
const plate = () => document.querySelector('.sandbox-plate');
const said = () => document.querySelector('.sandbox-said').textContent;
// Tap the plate at (x, y) in dish radii (the plate's radius is 0.9 of half its size).
function tap(x, y) {
  const r = (SIZE / 2) * 0.9;
  plate().dispatchEvent(new MouseEvent('pointerdown', { clientX: SIZE / 2 + x * r, clientY: SIZE / 2 + y * r }));
}
const pick = (id) => document.querySelector(`.sandbox-pick[data-gal="${id}"]`).click();

beforeEach(() => {
  frames = [];
  now = 0;
  vi.stubGlobal('requestAnimationFrame', (run) => frames.push(run));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the plate sandbox', () => {
  it('offers every gal in the tray, in picker order, with the first one picked', async () => {
    await open();
    const ids = [...document.querySelectorAll('.sandbox-pick')].map((b) => b.dataset.gal);
    expect(ids).toEqual(byScientificName().map((g) => g.id));
    const first = byScientificName()[0];
    expect(document.querySelector('.sandbox-picked').textContent).toBe(`Planting ${first.name}`);
    expect(document.querySelector(`.sandbox-pick[data-gal="${first.id}"]`).getAttribute('aria-pressed')).toBe('true');
    expect(said()).toMatch(/^Tip:/);
    expect(document.querySelector('.loading-overlay').hidden).toBe(true);
  });

  it('picks another gal from the tray', async () => {
    await open();
    pick('camille');
    expect(document.querySelector('.sandbox-picked').textContent).toBe('Planting Camille');
    expect(document.querySelector('.sandbox-picked').style.color).not.toBe('');
    expect(document.querySelector('.sandbox-pick[data-gal="camille"]').getAttribute('aria-pressed')).toBe('true');
  });

  it('plants where you tap, and draws molds white with her color and yeasts in her own color', async () => {
    await open();
    pick('fumi');
    tap(-0.4, 0);
    pick('sasha');
    tap(0.5, 0.3);
    tap(0.5, 0.3); // already a colony there: nothing new
    const once = drawn();
    expect(once).toHaveLength(4); // the dish, its agar and two colonies
    expect(once).toContain('#fbfbf7');
    expect(once).toContain(SPECIES.sasha.colors.fill);
    // Off the plate: nothing.
    tap(2, 2);
    expect(drawn()).toHaveLength(4);
  });

  it('says when two different gals meet, and when two of the same grow together', async () => {
    await open();
    pick('fumi');
    tap(-0.3, 0);
    pick('penelope');
    tap(0.3, 0);
    play(10);
    expect(said()).toBe('Fumi and Penelope stopped short of each other, leaving a thin clear line, like on a real plate.');
    document.querySelector('.sandbox-clear').click();
    pick('camille');
    tap(-0.3, 0);
    tap(0.3, 0);
    play(10);
    expect(said()).toBe('Two Camille colonies grew together into one.');
  });

  it('plants somewhere random with Enter or Space, for keyboards', async () => {
    await open();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    plate().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    expect(drawn()).toHaveLength(2); // just the dish and its agar
    plate().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    plate().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' })); // same spot: taken
    expect(drawn()).toHaveLength(3); // the dish, its agar and one colony
  });

  it('clears the plate', async () => {
    await open();
    pick('fumi');
    tap(-0.3, 0);
    pick('penelope');
    tap(0.3, 0);
    play(10);
    document.querySelector('.sandbox-clear').click();
    expect(said()).toBe('A fresh plate. Plant away!');
    expect(drawn()).toHaveLength(2);
    // The same meeting is told again on the new plate.
    pick('fumi');
    tap(-0.3, 0);
    pick('penelope');
    tap(0.3, 0);
    play(10);
    expect(said()).toMatch(/stopped short/);
  });

  it('refits the plate when the window changes size', async () => {
    await open();
    window.devicePixelRatio = 2;
    window.dispatchEvent(new Event('resize'));
    expect(plate().width).toBe(SIZE * 2);
  });
});
