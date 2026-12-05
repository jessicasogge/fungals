import { describe, expect, it, vi } from 'vitest';
import { canPlant, clipPath, GAP, grow, inside, newColony, RAYS, reach } from '../public/game/plate.js';

// Grow both colonies out to `r` a little at a time, the way the page does.
function growTo(colonies, r, onMeet) {
  for (let t = 0.02; t <= r + 1e-9; t += 0.005) {
    for (const c of colonies) c.r = t;
    grow(colonies, onMeet);
  }
}

describe('a colony on its own', () => {
  it('follows the size it is given, all the way round, untrimmed', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, r: 0.025 });
    expect(c.rays).toHaveLength(RAYS);
    growTo([c], 0.15);
    for (const r of c.rays) expect(r).toBeCloseTo(0.15);
    expect(clipPath(c)).toBe('none');
  });
});

describe('colonies that meet', () => {
  it('trims two different gals a thin gap apart', () => {
    const a = newColony({ id: 'fumi', x: -0.15, y: 0 });
    const b = newColony({ id: 'penelope', x: 0.15, y: 0 });
    const onMeet = vi.fn();
    growTo([a, b], 0.15, onMeet);
    const between = 0.3 - reach(a, 0) - reach(b, Math.PI);
    expect(between).toBeGreaterThan(GAP * 0.5);
    expect(between).toBeLessThan(GAP * 3);
    expect(reach(a, Math.PI)).toBeCloseTo(0.15);
    expect(onMeet).not.toHaveBeenCalled();
    expect(clipPath(a)).toMatch(/^polygon\(/);
  });

  it('lets two colonies of the same gal overlap, like in the game', () => {
    const a = newColony({ id: 'camille', x: -0.12, y: 0 });
    const b = newColony({ id: 'camille', x: 0.12, y: 0 });
    const onMeet = vi.fn();
    growTo([a, b], 0.15, onMeet);
    expect(reach(a, 0)).toBeCloseTo(0.15);
    expect(onMeet).toHaveBeenCalledWith(a, b);
    expect(clipPath(a)).toBe('none');
  });

  it('trims the same way when nobody is listening', () => {
    const a = newColony({ id: 'camille', x: -0.12, y: 0 });
    const b = newColony({ id: 'camille', x: 0.12, y: 0 });
    const c = newColony({ id: 'sasha', x: 0, y: 0.25 });
    growTo([a, b, c], 0.15);
    expect(clipPath(c)).toMatch(/^polygon\(/);
  });
});

describe('the edge', () => {
  it('reads between rays, and the long way round', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, r: 0.1 });
    c.rays[0] = 0.2;
    expect(reach(c, 0)).toBeCloseTo(0.2);
    expect(reach(c, Math.PI / RAYS)).toBeCloseTo(0.15);
    expect(reach(c, -Math.PI * 2)).toBeCloseTo(0.2);
    expect(inside(c, 0.15, 0)).toBe(true);
    expect(inside(c, 0.25, 0)).toBe(false);
    expect(inside(c, 0.25, 0, 0.1)).toBe(true);
  });

  it('draws a trimmed ray short and leaves room past the rest', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, r: 0.1 });
    c.stopped[0] = true;
    c.rays[0] = 0.02;
    const points = clipPath(c).slice(8, -1).split(', ').map((p) => p.split(' ').map(parseFloat));
    expect(points[0][0]).toBeLessThan(80);
    expect(points[45][0]).toBeLessThan(0);
  });
});

describe('planting', () => {
  it('only goes on bare agar', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, r: 0.15 });
    expect(canPlant([c], 0.5, 0)).toBe(true);
    expect(canPlant([c], 0, 0)).toBe(false);
    expect(canPlant([], 0.95, 0)).toBe(true);
    expect(canPlant([], 0.99, 0)).toBe(false);
  });
});
