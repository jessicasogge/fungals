// @vitest-environment jsdom
// daily.js: the daily dish's day number, gal, seeded dish, clock and result.
import { describe, expect, it } from 'vitest';
import {
  bestTime, DAILY_LEVEL, dailyGal, dailyRun, dayNumber, dishRandom, FIRST_DAY, formatTime, seeded,
} from '../public/game/daily.js';
import { LEVELS } from '../public/game/config.js';

// A stand-in for sessionStorage.
function memory() {
  const items = new Map();
  return { getItem: (k) => items.get(k) ?? null, setItem: (k, v) => items.set(k, String(v)) };
}

describe('the day number', () => {
  it('counts days from the first daily dish, by the local calendar', () => {
    const [y, m, d] = FIRST_DAY;
    expect(dayNumber(new Date(y, m, d, 0, 1))).toBe(1);
    expect(dayNumber(new Date(y, m, d, 23, 59))).toBe(1);
    expect(dayNumber(new Date(y, m, d + 1, 8))).toBe(2);
    expect(dayNumber(new Date(y, m + 1, d, 12))).toBe(32);
  });

  it('never goes below 1, even with a clock set before the first dish', () => {
    expect(dayNumber(new Date(2020, 0, 1))).toBe(1);
  });

  it('uses a level that exists', () => {
    expect(LEVELS[DAILY_LEVEL - 1]).toBeDefined();
  });
});

describe('the same dish for everyone', () => {
  it('gives the same numbers from the same seed, and different ones from another', () => {
    const run = (seed) => Array.from({ length: 5 }, seeded(seed));
    expect(run(42)).toEqual(run(42));
    expect(run(42)).not.toEqual(run(43));
    for (const n of run(7)) {
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThan(1);
    }
  });

  it("picks the same gal for a day every time, and lays out that day's dish the same way", () => {
    const ids = ['a', 'b', 'c', 'd', 'e'];
    expect(dailyGal(9, ids)).toBe(dailyGal(9, ids));
    expect(ids).toContain(dailyGal(9, ids));
    expect(dishRandom(9)()).toBe(dishRandom(9)());
  });

  it('gets round to every gal over the days', () => {
    const ids = ['a', 'b', 'c', 'd', 'e'];
    const seen = new Set(Array.from({ length: 60 }, (_, i) => dailyGal(i + 1, ids)));
    expect([...seen].sort()).toEqual(ids);
  });
});

describe('times', () => {
  it('reads as minutes, seconds and tenths', () => {
    expect(formatTime(0)).toBe('0:00.0');
    expect(formatTime(9.96)).toBe('0:09.9');
    expect(formatTime(83.4)).toBe('1:23.4');
    expect(formatTime(600)).toBe('10:00.0');
  });

  it('keeps your best for the day while the tab is open', () => {
    const storage = memory();
    expect(bestTime(5, 40, storage)).toBe(40);
    expect(bestTime(5, 50, storage)).toBe(40);
    expect(bestTime(5, 30, storage)).toBe(30);
    expect(bestTime(6, 50, storage)).toBe(50); // a new day starts fresh
  });

  it('copes when storage is blocked', () => {
    const blocked = { getItem() { throw new Error('blocked'); } };
    expect(bestTime(5, 40, blocked)).toBe(40);
  });
});

describe('a try at the daily dish', () => {
  const clock = () => ({ hidden: true, textContent: '' });

  it('shows the clock, and starts it only once she moves', () => {
    const el = clock();
    const run = dailyRun(3, 'Sasha', el);
    expect(run.label).toBe('Daily dish #3');
    expect(el.hidden).toBe(false);
    expect(el.textContent).toBe('0:00.0');
    run.tick(1, 0, 0);
    run.tick(1, 0, 0);
    expect(el.textContent).toBe('0:00.0');
    run.tick(1.5, 4, 0);
    run.tick(2, 4, 0); // stopped again: the clock keeps going
    expect(el.textContent).toBe('0:03.5');
  });

  it('calls a first finish a new best, and shares it', () => {
    sessionStorage.clear();
    const run = dailyRun(4, 'Fumi', clock());
    run.tick(0, 0, 0);
    run.tick(41.2, 1, 1);
    expect(run.finish('18 colonies')).toEqual({
      title: 'New best!',
      message: 'Fumi grew 18 colonies in 0:41.2.',
      share: 'FunGals daily dish #4 🧫\nFumi: 18 colonies in 0:41.2',
    });
  });

  it('says your best when a later try is slower', () => {
    const run = dailyRun(4, 'Fumi', clock());
    run.tick(0, 0, 0);
    run.tick(50, 1, 1);
    const result = run.finish('18 colonies');
    expect(result.title).toBe('Done!');
    expect(result.message).toBe('Fumi grew 18 colonies in 0:50.0. Your best today is 0:41.2.');
    expect(result.share).toBe('FunGals daily dish #4 🧫\nFumi: 18 colonies in 0:41.2');
  });
});
