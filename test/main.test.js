// @vitest-environment jsdom
// main.js starts the petri dish page from its address, e.g.
// petri-dish.html?pal=sasha&level=2. These tests load the real page into
// jsdom, a simulated browser page, and check it picks the right gal and
// level, and copes with addresses that are broken or made up.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GAME, LEVELS, SPECIES } from '../public/game/config.js';

// Don't run the real game loop; just record how the game was started.
vi.mock('../public/game/game.js', () => ({ playGame: vi.fn() }));
vi.mock('../public/game/mold.js', () => ({ playMold: vi.fn() }));

// (jsdom changes import.meta.url to a web address, so find the file from the project folder.)
const page = readFileSync(resolve(process.cwd(), 'public/petri-dish.html'), 'utf8');
const body = page.slice(page.indexOf('<body'), page.indexOf('</body>'));

let location;

// Open the dish page at `search` (like '?pal=sasha&level=2') and run main.js.
async function open(search) {
  location = { search, href: `http://localhost/petri-dish.html${search}`, replace: vi.fn() };
  vi.stubGlobal('location', location);
  document.body.outerHTML = body;
  vi.resetModules();
  await import('../public/game/main.js');
  const { playGame } = await import('../public/game/game.js');
  return playGame;
}

beforeEach(() => {
  document.title = 'FunGals | Petri Dish';
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe('picking the gal', () => {
  it('shows the chosen gal and hides the others', async () => {
    await open('?pal=candi');
    const shown = [...document.querySelectorAll('.dish-gal:not([hidden])')];
    expect(shown.map((el) => el.dataset.gal)).toEqual(['candi']);
  });

  it('puts her name, in her color, and species above the dish', async () => {
    await open('?pal=candi');
    const name = document.querySelector('.gal-name');
    expect(name.textContent).toBe('Candi');
    // jsdom reports colors as rgb(), so compare against the same color set the same way.
    const expected = document.createElement('span');
    expected.style.color = SPECIES.candi.color;
    expect(name.style.color).toBe(expected.style.color);
    expect(document.querySelector('.species-name').textContent).toBe(SPECIES.candi.scientific);
  });

  it('names the gal and level in the tab title', async () => {
    await open('?pal=sasha&level=3');
    expect(document.title).toBe('FunGals | Sasha | Level 3');
  });

  const YEASTS = Object.keys(SPECIES).filter((gal) => SPECIES[gal].kind === 'yeast');
  it.each(YEASTS)('starts the game for %s with her own species settings', async (gal) => {
    const playGame = await open(`?pal=${gal}`);
    expect(playGame).toHaveBeenCalledTimes(1);
    const [galEl, species] = playGame.mock.calls[0];
    expect(galEl.dataset.gal).toBe(gal);
    expect(species).toEqual(SPECIES[gal]);
  });
});

describe('a mold', () => {
  async function openMold(search) {
    await open(search);
    const { playMold } = await import('../public/game/mold.js');
    return playMold;
  }

  it('starts the mold game for Fumi, not the yeast one', async () => {
    const playMold = await openMold('?pal=fumi');
    const { playGame } = await import('../public/game/game.js');
    expect(playGame).not.toHaveBeenCalled();
    expect(playMold).toHaveBeenCalledTimes(1);
    const [galEl, species] = playMold.mock.calls[0];
    expect(galEl.dataset.gal).toBe('fumi');
    expect(species).toEqual(SPECIES.fumi);
  });

  it('aims for that level\'s number of colonies, not cells', async () => {
    const playMold = await openMold('?pal=fumi&level=3');
    const options = playMold.mock.calls[0][4];
    expect(options.level).toBe(3);
    expect(options.target).toBe(LEVELS[2].colonies);
  });

  it('puts out 8 nutrients for a yeast', async () => {
    await open('?pal=sasha');
    expect(GAME.YEAST_NUTRIENTS).toBe(8);
    expect(document.querySelectorAll('.nutrient')).toHaveLength(GAME.YEAST_NUTRIENTS);
  });

  it('puts out fewer nutrients for a mold than for a yeast', async () => {
    const flecks = () => document.querySelectorAll('.nutrient').length;
    await openMold('?pal=fumi');
    expect(flecks()).toBeLessThanOrEqual(GAME.MOLD_NUTRIENTS);
    expect(flecks()).toBeGreaterThan(0);
    await open('?pal=sasha');
    expect(flecks()).toBeGreaterThan(GAME.MOLD_NUTRIENTS);
  });

  it("shows the mold directions, Bea's pod ones, Fiona's splitting ones, and the yeast ones", async () => {
    const shown = () => [...document.querySelectorAll('.how-to-play')]
      .filter((p) => !p.hidden).map((p) => p.className);
    await openMold('?pal=fumi');
    expect(shown()).toEqual(['how-to-play for-mold']);
    await openMold('?pal=bea');
    expect(shown()).toEqual(['how-to-play for-pods']);
    await open('?pal=fiona');
    expect(shown()).toEqual(['how-to-play for-fission']);
    expect(document.querySelector('.for-fission').textContent).toContain('splits in two');
    await open('?pal=sasha');
    expect(shown()).toEqual(['how-to-play']);
  });
});

describe('picking the level', () => {
  // The level and cell target the game was started with.
  async function startedAt(search) {
    const playGame = await open(search);
    return playGame.mock.calls[0][4];
  }

  it('starts at level 1 when the address has no level', async () => {
    expect(await startedAt('?pal=sasha')).toEqual({ level: 1, target: LEVELS[0].target, daily: null });
  });

  it.each(LEVELS.map((level, i) => [i + 1, level]))(
    'level %i uses its own cell target and number of disks',
    async (n, level) => {
      expect(await startedAt(`?pal=sasha&level=${n}`)).toEqual({ level: n, target: level.target, daily: null });
      expect(document.querySelectorAll('.agar .antifungal')).toHaveLength(level.disks);
    },
  );

  it.each([
    ['too high', '99', LEVELS.length],
    ['zero', '0', 1],
    ['negative', '-3', 1],
    ['not a number', 'abc', 1],
    ['empty', '', 1],
    ['a decimal', '2.7', 2],
  ])('a level that is %s ("%s") becomes level %i', async (_, value, expected) => {
    const { level } = await startedAt(`?pal=sasha&level=${value}`);
    expect(level).toBe(expected);
  });
});

describe('a broken address', () => {
  it.each([
    ['no gal', ''],
    ['an unknown gal', '?pal=bogus'],
    ['a gal with the wrong capitals', '?pal=Sasha'],
  ])('with %s, sends them back to pick a gal instead of starting', async (_, search) => {
    const playGame = await open(search);
    expect(location.replace).toHaveBeenCalledWith('./pal-picker.html');
    expect(playGame).not.toHaveBeenCalled();
    expect(document.querySelectorAll('.dish-gal:not([hidden])')).toHaveLength(0);
  });

  it('with a mangled gal name, still sends them back instead of crashing', async () => {
    // A stray quote or bracket once broke the page before it could redirect.
    const playGame = await open('?pal=sasha"]');
    expect(location.replace).toHaveBeenCalledWith('./pal-picker.html');
    expect(playGame).not.toHaveBeenCalled();
  });
});

describe("today's daily dish", () => {
  // Open ?daily on a given date and return what the game was started with.
  async function openDaily(date) {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(date);
    const playGame = await open('?daily');
    const { playMold } = await import('../public/game/mold.js');
    vi.useRealTimers();
    const [args] = [...playGame.mock.calls, ...playMold.mock.calls];
    return args;
  }
  const disks = () => [...document.querySelectorAll('.agar .antifungal')]
    .map((el) => [el.textContent, el.style.left, el.style.top]);
  const flecks = () => [...document.querySelectorAll('.agar .nutrient')].map((el) => [el.style.left, el.style.top]);

  it("plays the day's gal at the daily dish's level, with a clock", async () => {
    const { dailyGal, dayNumber, DAILY_LEVEL } = await import('../public/game/daily.js');
    const { GALS } = await import('../public/game/gals.js');
    const date = new Date(2026, 11, 9, 10);
    const [galEl, species, , , options] = await openDaily(date);
    const id = dailyGal(dayNumber(date), GALS.map((g) => g.id));
    expect(galEl.dataset.gal).toBe(id);
    expect(species).toEqual(SPECIES[id]);
    expect(options.level).toBe(DAILY_LEVEL);
    expect(options.daily.label).toBe('Daily dish #9');
    expect(document.title).toBe(`FunGals | Daily dish #9 | ${galEl.dataset.name}`);
    expect(document.querySelectorAll('.agar .antifungal')).toHaveLength(LEVELS[DAILY_LEVEL - 1].disks);
  });

  it('lays out the same dish every time that day, and a different one the next day', async () => {
    await openDaily(new Date(2026, 11, 9, 8));
    const first = [disks(), flecks()];
    await openDaily(new Date(2026, 11, 9, 20));
    expect([disks(), flecks()]).toEqual(first);
    await openDaily(new Date(2026, 11, 10, 8));
    expect([disks(), flecks()]).not.toEqual(first);
  });
});
