// @vitest-environment jsdom
// goldie.js: Goldie, visiting Penelope's plate from PetriPals. She drifts in,
// lands near Penelope's colonies, and her golden colonies spread around her,
// but never within the penicillin ring around Penelope's colonies, or in an
// antifungal zone.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GAME, SPECIES } from '../public/game/config.js';
import { blocked, GOLDIE_ART, goldieSpots, goldieVisit, landingSpot } from '../public/game/goldie.js';

// The same "random" numbers every run.
function seeded(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

const colony = (fx, fy, r = GAME.COLONY_FULL) => ({ fx, fy, r });
const disk = (fx, fy, zone = 0.05) => ({ fx, fy, r: 0.08, zone });

describe('Goldie on the plate', () => {
  it('visits Penelope only', () => {
    const visiting = Object.keys(SPECIES).filter((id) => SPECIES[id].penicillin);
    expect(visiting).toEqual(['penelope']);
  });

  it('is drawn without shine highlights, and with a face', () => {
    expect(GOLDIE_ART).not.toContain('#fef3c7');
    expect(GOLDIE_ART).toContain('class="face"');
  });
});

describe('blocked', () => {
  it('is true inside the penicillin ring around a colony', () => {
    const c = colony(0, 0, 0.1);
    expect(blocked(0.1 + GAME.GOLDIE_RING - 0.01, 0, 0, [c], [])).toBe(true);
    expect(blocked(0.1 + GAME.GOLDIE_RING + 0.01, 0, 0, [c], [])).toBe(false);
  });

  it('is true in an antifungal zone', () => {
    expect(blocked(0.5, 0, 0.01, [], [disk(0.5, 0.05)])).toBe(true);
    expect(blocked(-0.5, 0, 0.01, [], [disk(0.5, 0.05)])).toBe(false);
  });
});

describe('landingSpot', () => {
  it('lands clear of the ring, about GOLDIE_NEAR from the nearest colony', () => {
    const colonies = [colony(0.3, 0.2), colony(-0.4, -0.1)];
    const spot = landingSpot(colonies, [], seeded());
    expect(blocked(spot.fx, spot.fy, GAME.GOLDIE_SIZE, colonies, [])).toBe(false);
    const nearest = Math.min(...colonies.map((c) => Math.hypot(spot.fx - c.fx, spot.fy - c.fy)));
    expect(Math.abs(nearest - GAME.GOLDIE_NEAR)).toBeLessThan(0.1);
  });

  it('lands anywhere clear with no colonies yet', () => {
    const disks = [disk(0, 0, 0.2)];
    const spot = landingSpot([], disks, seeded());
    expect(blocked(spot.fx, spot.fy, GAME.GOLDIE_SIZE, [], disks)).toBe(false);
    expect(Math.hypot(spot.fx, spot.fy)).toBeLessThanOrEqual(0.7);
  });

  it('falls back to the middle if nowhere is clear', () => {
    expect(landingSpot([], [disk(0, 0, 2)], seeded())).toEqual({ fx: 0, fy: 0 });
  });
});

describe('goldieSpots', () => {
  const land = { fx: 0.1, fy: -0.1 };
  const spots = goldieSpots(land, seeded());

  it('makes up to GOLDIE_COLONIES colonies within her patch, on the agar', () => {
    expect(spots.length).toBeGreaterThan(GAME.GOLDIE_COLONIES / 2);
    expect(spots.length).toBeLessThanOrEqual(GAME.GOLDIE_COLONIES);
    for (const s of spots) {
      const dist = Math.hypot(s.fx - land.fx, s.fy - land.fy);
      expect(dist).toBeCloseTo(s.dist, 10);
      expect(dist).toBeGreaterThanOrEqual(GAME.GOLDIE_SIZE);
      expect(dist).toBeLessThanOrEqual(GAME.GOLDIE_PATCH);
      expect(Math.hypot(s.fx, s.fy) + s.r).toBeLessThanOrEqual(0.95);
    }
  });

  it("doesn't overlap them", () => {
    for (const [i, a] of spots.entries()) {
      for (const b of spots.slice(i + 1)) {
        expect(Math.hypot(a.fx - b.fx, a.fy - b.fy)).toBeGreaterThan(a.r + b.r);
      }
    }
  });
});

describe('goldieVisit', () => {
  let layer;

  beforeEach(() => {
    layer = document.createElement('div');
    document.body.replaceChildren(layer);
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
  });

  afterEach(() => vi.unstubAllGlobals());

  // Run `seconds` of frames.
  const run = (visit, seconds, playing = true) => {
    for (let t = 0; t < seconds - 1e-9; t += 0.05) visit.step(0.05, playing);
  };
  const goldieEl = () => layer.querySelector('.goldie');
  const shown = () => [...layer.querySelectorAll('.goldie-colony')];

  it('turns up GOLDIE_AFTER seconds into the level, and only while it is being played', () => {
    const visit = goldieVisit({ layer, colonies: [], rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER, false);
    expect(goldieEl()).toBeNull();
    run(visit, GAME.GOLDIE_AFTER - 0.5);
    expect(goldieEl()).toBeNull();
    expect(visit.landing()).toBeNull();
    run(visit, 0.6);
    expect(goldieEl()).not.toBeNull();
    expect(goldieEl().getAttribute('aria-label')).toContain('PetriPals');
    expect(goldieEl().style.width).toBe(`${GAME.GOLDIE_SIZE * 100}%`);
  });

  it('drifts in from the rim and settles where she lands', () => {
    const visit = goldieVisit({ layer, colonies: [], rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + 0.05);
    const at = () => [parseFloat(goldieEl().style.left), parseFloat(goldieEl().style.top)];
    const [x0, y0] = at();
    expect(Math.hypot(x0 - 50, y0 - 50)).toBeGreaterThan(40);
    run(visit, GAME.GOLDIE_DRIFT / 2);
    expect(at()).not.toEqual([x0, y0]);
    // Nothing grows until she's landed.
    expect(shown()).toHaveLength(0);
    run(visit, GAME.GOLDIE_DRIFT);
    const { fx, fy } = visit.landing();
    expect(at()[0]).toBeCloseTo(50 + fx * 50, 5);
    expect(at()[1]).toBeCloseTo(50 + fy * 50, 5);
  });

  it('lands right away for anyone who asked for less motion', () => {
    vi.stubGlobal('matchMedia', (query) => ({ matches: query.includes('reduce') }));
    const visit = goldieVisit({ layer, colonies: [], rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + 0.05);
    expect(parseFloat(goldieEl().style.left)).toBeCloseTo(50 + visit.landing().fx * 50, 5);
  });

  it('works in a browser without matchMedia', () => {
    vi.stubGlobal('matchMedia', undefined);
    const visit = goldieVisit({ layer, colonies: [], rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + 0.05);
    expect(goldieEl()).not.toBeNull();
  });

  it('spreads her colonies out from where she landed', () => {
    const visit = goldieVisit({ layer, colonies: [], rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + GAME.GOLDIE_DRIFT + GAME.GOLDIE_SPREAD / 2);
    const half = shown().length;
    expect(half).toBeGreaterThan(0);
    expect(half).toBeLessThan(visit.spots().length);
    run(visit, GAME.GOLDIE_SPREAD);
    expect(shown()).toHaveLength(visit.spots().length);
    expect(shown()[0].getAttribute('aria-hidden')).toBe('true');
  });

  it("never grows in Penelope's penicillin ring, and clears from where it reaches", () => {
    const colonies = [colony(0.3, 0)];
    const visit = goldieVisit({ layer, colonies, rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + GAME.GOLDIE_DRIFT + GAME.GOLDIE_SPREAD + 0.1);
    const inRing = (s) => blocked(s.fx, s.fy, s.r, colonies, []);
    const spots = visit.spots();
    // Some of her colonies would have been in the ring: those never grew.
    expect(spots.some(inRing)).toBe(true);
    for (const s of spots.filter(inRing)) expect(s.el).toBeUndefined();
    expect(layer.querySelectorAll('.goldie-colony.cleared')).toHaveLength(0);

    // A new Penelope colony right next to her clears the ones near it, and her.
    const { fx, fy } = visit.landing();
    colonies.push(colony(fx, fy));
    run(visit, 0.05);
    expect(layer.querySelectorAll('.goldie-colony.cleared').length).toBeGreaterThan(0);
    expect(goldieEl().classList.contains('cleared')).toBe(true);
    // Once cleared, they stay that way.
    const cleared = layer.querySelectorAll('.cleared').length;
    run(visit, 1);
    expect(layer.querySelectorAll('.cleared')).toHaveLength(cleared);
  });

  it('stays out of the antifungal zones', () => {
    const disks = [disk(0, 0, 0.3)];
    const visit = goldieVisit({ layer, colonies: [], disks, rand: seeded() });
    run(visit, GAME.GOLDIE_AFTER + GAME.GOLDIE_DRIFT + GAME.GOLDIE_SPREAD + 0.1);
    for (const s of visit.spots().filter((spot) => spot.el)) {
      expect(blocked(s.fx, s.fy, s.r, [], disks)).toBe(false);
    }
  });
});
