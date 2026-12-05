// plate.js: how the plate sandbox's colonies grow, and where they stop.
import { describe, expect, it, vi } from 'vitest';
import { canPlant, FULL, GAP, grow, inside, newColony, RAYS, reach, smoothRays } from '../public/game/plate.js';

// Grow for `seconds`, a frame at a time.
function growFor(colonies, seconds, onMeet) {
  for (let t = 0; t < seconds; t += 0.05) grow(colonies, 0.05, onMeet);
}

describe('a colony on its own', () => {
  it('grows out in every direction to its full size, and stops there', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, kind: 'mold' });
    growFor([c], 20);
    for (const r of c.rays) expect(r).toBeCloseTo(FULL.mold);
    expect(c.stopped.every(Boolean)).toBe(true);
    expect(c.age).toBeCloseTo(20, 0);
  });

  it('stays small for a yeast, and grows faster and bigger for a fast gal', () => {
    const small = newColony({ id: 'sasha', x: 0, y: 0, kind: 'small' });
    const mold = newColony({ id: 'fumi', x: 0, y: 0, kind: 'mold' });
    const fast = newColony({ id: 'ember', x: 0, y: 0, kind: 'mold', fast: true });
    expect(small.full).toBeLessThan(mold.full);
    expect(fast.full).toBeGreaterThan(mold.full);
    expect(fast.speed).toBeGreaterThan(mold.speed);
  });

  it('stops at the rim', () => {
    const c = newColony({ id: 'fumi', x: 0.8, y: 0, kind: 'mold' });
    growFor([c], 20);
    expect(reach(c, 0)).toBeLessThan(0.2);
    expect(reach(c, Math.PI)).toBeCloseTo(FULL.mold);
  });
});

describe('colonies that meet', () => {
  it('stops two different gals a thin gap apart, and says so', () => {
    const a = newColony({ id: 'fumi', x: -0.3, y: 0, kind: 'mold' });
    const b = newColony({ id: 'penelope', x: 0.3, y: 0, kind: 'mold' });
    const onMeet = vi.fn();
    growFor([a, b], 20, onMeet);
    const between = 0.6 - reach(a, 0) - reach(b, Math.PI);
    expect(between).toBeGreaterThan(GAP * 0.5);
    expect(between).toBeLessThan(GAP * 3);
    expect(onMeet).toHaveBeenCalledWith(a, b, false);
  });

  it('stops them the same way when nobody is listening', () => {
    const a = newColony({ id: 'fumi', x: -0.3, y: 0, kind: 'mold' });
    const b = newColony({ id: 'penelope', x: 0.3, y: 0, kind: 'mold' });
    growFor([a, b], 20);
    expect(0.6 - reach(a, 0) - reach(b, Math.PI)).toBeGreaterThan(GAP * 0.5);
  });

  it('lets two colonies of the same gal grow right up to each other', () => {
    const a = newColony({ id: 'fumi', x: -0.3, y: 0, kind: 'mold' });
    const b = newColony({ id: 'fumi', x: 0.3, y: 0, kind: 'mold' });
    const onMeet = vi.fn();
    growFor([a, b], 20, onMeet);
    expect(0.6 - reach(a, 0) - reach(b, Math.PI)).toBeLessThan(GAP * 0.5);
    expect(onMeet).toHaveBeenCalledWith(a, b, true);
  });
});

describe('the edge', () => {
  it('reads between rays, and the long way round', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, kind: 'mold' });
    c.rays = c.rays.map((_, i) => (i === 0 ? 0.2 : 0.1));
    expect(reach(c, 0)).toBeCloseTo(0.2);
    expect(reach(c, Math.PI / RAYS)).toBeCloseTo(0.15);
    expect(reach(c, -Math.PI * 2)).toBeCloseTo(0.2);
    expect(inside(c, 0.15, 0)).toBe(true);
    expect(inside(c, 0.25, 0)).toBe(false);
    expect(inside(c, 0.25, 0, 0.1)).toBe(true);
  });

  it('smooths a spike without ever reaching past a ray', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, kind: 'mold' });
    c.rays = c.rays.map((_, i) => (i === 10 ? 0.4 : 0.1));
    const edge = smoothRays(c);
    expect(edge[10]).toBeLessThan(0.4);
    edge.forEach((r, i) => expect(r).toBeLessThanOrEqual(c.rays[i]));
  });
});

describe('planting', () => {
  it('only goes on bare agar', () => {
    const c = newColony({ id: 'fumi', x: 0, y: 0, kind: 'mold' });
    expect(canPlant([c], 0.5, 0)).toBe(true);
    expect(canPlant([c], 0, 0)).toBe(false);
    expect(canPlant([], 0.95, 0)).toBe(false);
  });
});
