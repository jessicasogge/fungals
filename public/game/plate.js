// Dish garden trimming, in dish radii (rim at 1). Each colony grows to the
// size the game gives it (`c.r`), but where it would reach a different gal
// it stops GAP short, ray by ray. The same gal just overlaps, like in the game.

export const RAYS = 90;
export const GAP = 0.018;
export const RIM = 0.97;
// How far past its edge an untrimmed ray reaches, so soft edges and glows show.
export const MARGIN = 0.06;

export function newColony({ id, x, y, r = 0 }) {
  return { id, x, y, r, rays: new Array(RAYS).fill(r), stopped: new Array(RAYS).fill(false) };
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

export const canPlant = (colonies, x, y) => Math.hypot(x, y) < RIM && !colonies.some((c) => inside(c, x, y));

// Bring every colony's rays out to its current `r`. Calls onMeet(c, other)
// when one of c's rays reaches another colony of the same gal.
export function grow(colonies, onMeet = () => {}) {
  for (const c of colonies) {
    for (let i = 0; i < RAYS; i++) {
      if (c.stopped[i] || c.rays[i] >= c.r) continue;
      const a = (i / RAYS) * Math.PI * 2;
      const x = c.x + Math.cos(a) * c.r;
      const y = c.y + Math.sin(a) * c.r;
      const others = colonies.filter((o) => o !== c && inside(o, x, y, o.id === c.id ? 0 : GAP));
      for (const o of others) if (o.id === c.id) onMeet(c, o);
      if (others.some((o) => o.id !== c.id)) {
        c.stopped[i] = true;
        continue;
      }
      c.rays[i] = c.r;
    }
  }
}

// The colony's outline as a CSS clip-path, in percent of its box (2r across),
// or 'none' when nothing has trimmed it.
export function clipPath(c) {
  if (!c.stopped.some(Boolean)) return 'none';
  const far = c.r + MARGIN;
  const lengths = c.rays.map((r, i) => (c.stopped[i] ? r : far));
  const soft = lengths.map((r, i) => {
    let sum = 0;
    for (let k = -2; k <= 2; k++) sum += lengths[(i + k + RAYS) % RAYS];
    return Math.min(r, sum / 5);
  });
  const points = soft.map((r, i) => {
    const a = (i / RAYS) * Math.PI * 2;
    const at = (v) => `${(50 + (v * r * 50) / c.r).toFixed(2)}%`;
    return `${at(Math.cos(a))} ${at(Math.sin(a))}`;
  });
  return `polygon(${points.join(', ')})`;
}
