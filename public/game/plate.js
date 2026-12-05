// Plate sandbox growth, in dish radii (rim at 1). Different gals stop GAP apart.

export const RAYS = 90;
export const GAP = 0.018;
export const RIM = 0.97;
export const FULL = { mold: 0.42, small: 0.16 };
export const SPEED = { mold: 0.05, small: 0.02 };
// Ember's boost.
const FAST = 1.9;
const FAST_FULL = 1.1;

export function newColony({ id, x, y, kind, fast = false, seed = 0 }) {
  return {
    id, x, y, kind, seed, age: 0,
    speed: SPEED[kind] * (fast ? FAST : 1),
    full: FULL[kind] * (fast ? FAST_FULL : 1),
    rays: new Array(RAYS).fill(0.012),
    stopped: new Array(RAYS).fill(false),
  };
}

export function reach(c, a) {
  const turn = (((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI);
  const t = turn * RAYS;
  const i = Math.floor(t) % RAYS;
  const f = t - Math.floor(t);
  return c.rays[i] * (1 - f) + c.rays[(i + 1) % RAYS] * f;
}

export function inside(c, x, y, pad = 0) {
  return Math.hypot(x - c.x, y - c.y) < reach(c, Math.atan2(y - c.y, x - c.x)) + pad;
}

export const canPlant = (colonies, x, y) => Math.hypot(x, y) <= 0.9 && !colonies.some((c) => inside(c, x, y));

export function grow(colonies, seconds, onMeet = () => {}) {
  for (const c of colonies) {
    c.age += seconds;
    for (let i = 0; i < RAYS; i++) {
      if (c.stopped[i]) continue;
      const a = (i / RAYS) * Math.PI * 2;
      const next = Math.min(c.full, c.rays[i] + c.speed * seconds * (0.9 + 0.2 * Math.sin(c.seed + i * 0.7)));
      const x = c.x + Math.cos(a) * next;
      const y = c.y + Math.sin(a) * next;
      const other = Math.hypot(x, y) > RIM ? null
        : colonies.find((o) => o !== c && inside(o, x, y, o.id === c.id ? 0 : GAP));
      if (Math.hypot(x, y) > RIM || other) {
        c.stopped[i] = true;
        if (other) onMeet(c, other, other.id === c.id);
        continue;
      }
      c.rays[i] = next;
      if (next >= c.full) c.stopped[i] = true;
    }
  }
}

// Softened edge for drawing; never past a ray's own reach.
export function smoothRays(c) {
  return c.rays.map((r, i) => {
    let sum = 0;
    for (let k = -4; k <= 4; k++) sum += c.rays[(i + k + RAYS) % RAYS];
    return Math.min(r, sum / 9);
  });
}
