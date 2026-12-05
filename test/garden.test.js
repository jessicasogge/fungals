// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SPECIES } from '../public/game/config.js';
import { byScientificName } from '../public/game/gals.js';

const page = readFileSync(resolve(process.cwd(), 'public/dish-garden.html'), 'utf8');

let frames;
let now;
function frame(ms = 50) {
  now += ms;
  const waiting = frames;
  frames = [];
  for (const run of waiting) run(now);
}
const play = (seconds) => { for (let t = 0; t < seconds; t += 0.05) frame(); };

const SIZE = 400;
async function open() {
  document.body.outerHTML = page.slice(page.indexOf('<body'), page.indexOf('</body>'));
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockReturnValue({ left: 0, top: 0, width: SIZE, height: SIZE });
  vi.resetModules();
  await import('../public/game/garden.js');
  frame();
}
const dish = () => document.querySelector('.garden-dish');
const colonies = () => [...document.querySelectorAll('.garden-dish .colony')];
const said = () => document.querySelector('.garden-said').textContent;
function tap(x, y) {
  const r = SIZE / 2;
  dish().dispatchEvent(new MouseEvent('pointerdown', { clientX: r + x * r, clientY: r + y * r }));
}
const pick = (id) => document.querySelector(`.garden-pick[data-gal="${id}"]`).click();
const plant = (id, x, y) => { pick(id); tap(x, y); };

beforeEach(() => {
  frames = [];
  now = 0;
  vi.stubGlobal('requestAnimationFrame', (run) => frames.push(run));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('the dish garden', () => {
  it('lists every gal in picker order, with the first one picked', async () => {
    await open();
    const ids = [...document.querySelectorAll('.garden-pick')].map((b) => b.dataset.gal);
    expect(ids).toEqual(byScientificName().map((g) => g.id));
    const first = byScientificName()[0];
    expect(document.querySelector('.garden-picked').textContent).toBe(`Planting ${first.name}`);
    expect(document.querySelector(`.garden-pick[data-gal="${first.id}"]`).getAttribute('aria-pressed')).toBe('true');
  });

  it('plants the game\'s own colonies for molds, and smooth ones for yeasts', async () => {
    await open();
    plant('ruby', -0.5, 0);
    plant('sasha', 0.5, 0.3);
    tap(0.5, 0.3);
    tap(2, 2);
    expect(document.querySelector('.garden-picked').textContent).toBe('Planting Sasha');
    const [ruby, sasha] = colonies();
    expect(colonies()).toHaveLength(2);
    expect(ruby.querySelectorAll('.drop')).toHaveLength(3);
    expect(sasha.classList.contains('yeasty')).toBe(true);
    expect(sasha.style.getPropertyValue('--fill')).toBe(SPECIES.sasha.colors.fill);
    expect(sasha.parentElement.style.getPropertyValue('--edge')).toBe(SPECIES.sasha.colors.stroke);
    const small = parseFloat(sasha.style.width);
    play(6);
    expect(parseFloat(sasha.style.width)).toBeGreaterThan(small);
  });

  it('trims different gals where they meet, and says when the same gal grows together', async () => {
    await open();
    plant('fumi', -0.15, 0);
    plant('penelope', 0.15, 0);
    play(6);
    expect(said()).toBe('');
    for (const c of colonies()) expect(c.style.clipPath).toMatch(/^polygon\(/);
    plant('camille', -0.12, 0.6);
    tap(0.12, 0.6);
    play(6);
    expect(said()).toBe('Two Camille colonies grew together into one.');
    expect(document.querySelectorAll('.colonies.rind')).toHaveLength(1);
  });

  it('plants somewhere random with Enter or Space, for keyboards', async () => {
    await open();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    dish().dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
    expect(colonies()).toHaveLength(0);
    dish().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    dish().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    expect(colonies()).toHaveLength(1);
  });

  it('clears the plate', async () => {
    await open();
    plant('camille', -0.12, 0);
    tap(0.12, 0);
    plant('sasha', 0.5, 0.5);
    tap(0.5, 0.75);
    play(6);
    expect(document.querySelectorAll('.colonies.yeasts')).toHaveLength(1);
    document.querySelector('.garden-clear').click();
    expect(said()).toBe('');
    expect(colonies()).toHaveLength(0);
    expect(document.querySelectorAll('.garden-dish .colonies')).toHaveLength(0);
    plant('camille', -0.12, 0);
    tap(0.12, 0);
    play(6);
    expect(said()).toMatch(/grew together/);
  });
});
