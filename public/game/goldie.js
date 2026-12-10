// Goldie (Staphylococcus aureus), visiting from PetriPals, the sister game.
// On Penelope's plate only: a little while into the level she drifts in over
// the rim, lands near Penelope's colonies, and her small golden colonies
// spread out around her. Penicillin seeping out of Penelope's colonies keeps
// a clear ring around each one, where Goldie can't grow, like the plate
// Alexander Fleming noticed in 1928. The antifungal zones stay clear too.
// Positions and sizes are in dish radii, from the middle of the dish.
import { touchesDisk } from './antifungal.js';
import { GAME } from './config.js';

const SVG = 'http://www.w3.org/2000/svg';

// Goldie as PetriPals draws her: a golden, grape-like cluster of round cells.
export const GOLDIE_ART = `
  <circle cx="84" cy="58" r="22" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="120" cy="56" r="21" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="62" cy="88" r="22" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="100" cy="84" r="22" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="138" cy="88" r="22" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="56" cy="124" r="21" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="146" cy="124" r="21" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="76" cy="150" r="20" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="124" cy="154" r="20" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <circle cx="100" cy="122" r="30" fill="#fde68a" stroke="#b45309" stroke-width="4" />
  <g class="face">
    <circle cx="90" cy="120" r="6" fill="#78350f" />
    <circle cx="110" cy="120" r="6" fill="#78350f" />
    <circle cx="92" cy="118" r="2" fill="white" />
    <circle cx="112" cy="118" r="2" fill="white" />
    <ellipse cx="81" cy="132" rx="5" ry="3" fill="#f9a8d4" opacity="0.8" />
    <ellipse cx="119" cy="132" rx="5" ry="3" fill="#f9a8d4" opacity="0.8" />
    <path d="M95 132 Q100 137 105 132" stroke="#78350f" stroke-width="3" fill="none" stroke-linecap="round" />
  </g>`;

// Each of her colonies is a little cluster of her round, golden cells, like
// her: CLUSTER is where they sit (in a 100 x 100 box) and how big they are.
export const CLUSTER = [
  [50, 50, 17], [30, 38, 14], [68, 32, 14], [74, 60, 14], [52, 76, 14], [27, 66, 13],
];

// The drawing of one colony, turned by `turn` (radians) so they don't all
// look the same.
export function clusterArt(turn) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const cells = CLUSTER.slice(1).concat([CLUSTER[0]]).map(([x, y, r]) => {
    const cx = (50 + (x - 50) * cos - (y - 50) * sin).toFixed(1);
    const cy = (50 + (x - 50) * sin + (y - 50) * cos).toFixed(1);
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fde68a" stroke="#b45309" stroke-width="5" />`;
  });
  return `<svg viewBox="0 0 100 100">${cells.join('')}</svg>`;
}

// Whether (fx, fy), with radius r, is somewhere Goldie can't grow: inside the
// penicillin ring around one of Penelope's colonies, or an antifungal zone.
export function blocked(fx, fy, r, colonies, disks) {
  return colonies.some((c) => Math.hypot(fx - c.fx, fy - c.fy) < c.r + GAME.GOLDIE_RING + r)
    || disks.some((disk) => touchesDisk(disk, [[fx, fy, r]], 1));
}

// Where she lands: a clear spot GOLDIE_NEAR from the nearest of Penelope's
// colonies (as near as the tries get), so her colonies grow up to Penelope's.
// With no colonies yet, anywhere clear.
export function landingSpot(colonies, disks, rand = Math.random) {
  let best = null;
  let bestScore = Infinity;
  for (let i = 0; i < 60; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * 0.7;
    const fx = Math.cos(angle) * dist;
    const fy = Math.sin(angle) * dist;
    if (blocked(fx, fy, GAME.GOLDIE_SIZE, colonies, disks)) continue;
    const nearest = Math.min(...colonies.map((c) => Math.hypot(fx - c.fx, fy - c.fy)));
    const score = colonies.length ? Math.abs(nearest - GAME.GOLDIE_NEAR) : 0;
    if (score < bestScore) [best, bestScore] = [{ fx, fy }, score];
  }
  return best ?? { fx: 0, fy: 0 };
}

// Her colonies: up to GOLDIE_COLONIES little golden clusters within
// GOLDIE_PATCH of where she landed, not overlapping each other or her, and
// on the agar. Each knows how far out it is, so they appear as the patch
// spreads.
export function goldieSpots(land, rand = Math.random) {
  const spots = [];
  for (let i = 0; i < GAME.GOLDIE_COLONIES * 20 && spots.length < GAME.GOLDIE_COLONIES; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = GAME.GOLDIE_SIZE + Math.sqrt(rand()) * (GAME.GOLDIE_PATCH - GAME.GOLDIE_SIZE);
    const r = GAME.GOLDIE_DOT * (0.7 + rand() * 0.6);
    const fx = land.fx + Math.cos(angle) * dist;
    const fy = land.fy + Math.sin(angle) * dist;
    if (Math.hypot(fx, fy) > 0.95 - r) continue;
    if (spots.some((s) => Math.hypot(fx - s.fx, fy - s.fy) < s.r + r + 0.005)) continue;
    spots.push({ fx, fy, r, dist, turn: rand() * Math.PI * 2 });
  }
  return spots;
}

// Her visit. `layer` is where she and her colonies are drawn, `colonies`
// Penelope's (live, so new ones count) and `disks` the antifungals. Call
// `step(seconds, playing)` every frame; she only starts on her way while
// `playing`, so she doesn't turn up after the level is over.
export function goldieVisit({ layer, colonies, disks = [], rand = Math.random }) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let waited = 0;
  let land = null;
  let from = null;
  let since = 0; // seconds since she started drifting in
  let el = null;
  let spots = [];

  function place(fx, fy) {
    el.style.left = `${50 + fx * 50}%`;
    el.style.top = `${50 + fy * 50}%`;
  }

  function arrive() {
    land = landingSpot(colonies, disks, rand);
    // She comes in over the rim, a little round from where she lands.
    const angle = Math.atan2(land.fy, land.fx) + 0.9;
    from = { fx: Math.cos(angle) * 0.9, fy: Math.sin(angle) * 0.9 };
    el = document.createElementNS(SVG, 'svg');
    el.setAttribute('viewBox', '24 29 152 152');
    el.setAttribute('class', 'goldie');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Goldie, a golden Staphylococcus bacterium visiting from PetriPals');
    el.style.width = `${GAME.GOLDIE_SIZE * 100}%`;
    el.innerHTML = GOLDIE_ART;
    place(from.fx, from.fy);
    spots = goldieSpots(land, rand);
    layer.append(el);
  }

  function clear(thing) {
    thing.cleared = true;
    thing.el?.classList.add('cleared');
  }

  return {
    // Where she's landing, once she's on her way (null before).
    landing: () => land,
    spots: () => spots,

    step(seconds, playing = true) {
      if (!land) {
        if (playing) waited += seconds;
        if (waited < GAME.GOLDIE_AFTER) return;
        arrive();
      }
      since += seconds;
      const t = reduced ? 1 : Math.min(1, since / GAME.GOLDIE_DRIFT);
      // Eased in, so she settles gently.
      const ease = 1 - (1 - t) ** 2;
      place(from.fx + (land.fx - from.fx) * ease, from.fy + (land.fy - from.fy) * ease);
      if (t < 1) return;
      // Landed: her colonies spread out, and any that Penelope's penicillin
      // (or an antifungal zone) reaches clear away. So can she.
      const front = ((since - GAME.GOLDIE_DRIFT) / GAME.GOLDIE_SPREAD) * GAME.GOLDIE_PATCH;
      for (const spot of spots) {
        if (spot.cleared) continue;
        if (blocked(spot.fx, spot.fy, spot.r, colonies, disks)) {
          clear(spot);
        } else if (!spot.el && spot.dist <= front) {
          spot.el = document.createElement('div');
          spot.el.className = 'goldie-colony';
          spot.el.setAttribute('aria-hidden', 'true');
          spot.el.style.left = `${50 + spot.fx * 50}%`;
          spot.el.style.top = `${50 + spot.fy * 50}%`;
          spot.el.style.width = `${spot.r * 100}%`;
          spot.el.innerHTML = clusterArt(spot.turn);
          layer.prepend(spot.el);
        }
      }
      if (!el.classList.contains('cleared') && blocked(land.fx, land.fy, GAME.GOLDIE_SIZE / 2, colonies, disks)) {
        clear({ el });
      }
    },
  };
}
