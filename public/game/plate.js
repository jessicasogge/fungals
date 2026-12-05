// The plate sandbox's colonies (sandbox.js): how they grow and where they
// stop. Plain math on positions in dish radii (center [0, 0], rim at 1), with
// no page access, so it can be tested on its own.
//
// Each colony's edge is RAYS rays out from where she was planted. Every ray
// grows until it reaches her full size, the rim, or another colony: one of
// the same gal it simply meets (they grow into one), one of a different gal
// it stops GAP short of, leaving a thin clear line, as fungi often do on a
// real plate.

export const RAYS = 90;
export const GAP = 0.018;
export const RIM = 0.97; // how far out a colony can reach
// How far a colony grows, and how fast (dish radii per second): molds spread
// wide, while yeasts (and Bea's pods) stay small.
export const FULL = { mold: 0.42, small: 0.16 };
export const SPEED = { mold: 0.05, small: 0.02 };
// Ember grows this much faster, and a little bigger.
const FAST = 1.9;
const FAST_FULL = 1.1;

// A new colony of gal `id` at (x, y). `kind` is 'mold' or 'small'.
export function newColony({ id, x, y, kind, fast = false, seed = 0 }) {
  return {
    id, x, y, kind, seed, age: 0,
    speed: SPEED[kind] * (fast ? FAST : 1),
    full: FULL[kind] * (fast ? FAST_FULL : 1),
    rays: new Array(RAYS).fill(0.012),
    stopped: new Array(RAYS).fill(false),
  };
}

// How far colony c reaches toward angle a (radians).
export function reach(c, a) {
  const turn = (((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI);
  const t = turn * RAYS;
  const i = Math.floor(t) % RAYS;
  const f = t - Math.floor(t);
  return c.rays[i] * (1 - f) + c.rays[(i + 1) % RAYS] * f;
}

// Whether (x, y) is inside colony c, or within `pad` of her edge.
export function inside(c, x, y, pad = 0) {
  return Math.hypot(x - c.x, y - c.y) < reach(c, Math.atan2(y - c.y, x - c.x)) + pad;
}

// Whether a new colony can go at (x, y): on the agar, and not on a colony.
export const canPlant = (colonies, x, y) => Math.hypot(x, y) <= 0.9 && !colonies.some((c) => inside(c, x, y));

// Grow every colony for `seconds`. `onMeet(c, other, same)` is called when one
// of c's rays stops at another colony (`same` if it's the same gal).
export function grow(colonies, seconds, onMeet = () => {}) {
  for (const c of colonies) {
    c.age += seconds;
    for (let i = 0; i < RAYS; i++) {
      if (c.stopped[i]) continue;
      const a = (i / RAYS) * Math.PI * 2;
      // A little uneven, so colonies aren't perfect circles.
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

// Colony c's edge for drawing: each ray softened toward its neighbors, but
// never past its own reach, so the edge rounds off without crossing into
// another colony.
export function smoothRays(c) {
  return c.rays.map((r, i) => {
    let sum = 0;
    for (let k = -4; k <= 4; k++) sum += c.rays[(i + k + RAYS) % RAYS];
    return Math.min(r, sum / 9);
  });
}
