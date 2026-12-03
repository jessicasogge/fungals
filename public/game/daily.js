// The daily dish (petri-dish.html?daily): one gal and one dish a day, the
// same for everyone, played against the clock. The date picks the gal and
// seeds where the disks and nutrients go. Nothing is kept between visits:
// your best time lasts only until you close the tab (sessionStorage).

// Daily dish #1, by the player's own calendar.
export const FIRST_DAY = [2026, 11, 1]; // year, month (0-based), day
// The level whose disks and target the daily dish uses.
export const DAILY_LEVEL = 3;

// Which daily dish today is: 1 on FIRST_DAY, 2 the day after, and so on.
export function dayNumber(date = new Date()) {
  const first = Date.UTC(...FIRST_DAY);
  const today = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.max(1, Math.round((today - first) / 86400000) + 1);
}

// A small seeded random number generator (mulberry32), standing in for
// Math.random: the same seed gives the same numbers every time.
export function seeded(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The gal for day `day`, from the ids of all the gals.
export const dailyGal = (day, ids) => ids[Math.floor(seeded(day * 7919)() * ids.length)];

// The random numbers that lay out day `day`'s dish.
export const dishRandom = (day) => seeded(day * 104729);

// 83.4 seconds as "1:23.4".
export function formatTime(seconds) {
  const tenths = Math.floor(seconds * 10);
  const m = Math.floor(tenths / 600);
  const s = ((tenths % 600) / 10).toFixed(1).padStart(4, '0');
  return `${m}:${s}`;
}

// Your best time on day `day` so far this visit, counting `seconds`. Kept
// in sessionStorage, which the browser clears when the tab closes; if it
// can't be used, the best is just this time.
export function bestTime(day, seconds, storage = globalThis.sessionStorage) {
  const key = `fungals-daily-best-${day}`;
  let best = seconds;
  try {
    const before = Number(storage.getItem(key));
    if (before > 0 && before < seconds) best = before;
    storage.setItem(key, String(best));
  } catch {
    // Storage blocked: no best across tries, just this one.
  }
  return best;
}

// One try at day `day`'s dish, for `name`. The clock (shown in `clockEl`)
// starts when she first moves, so you can look the dish over first.
export function dailyRun(day, name, clockEl) {
  let seconds = 0;
  let from = null;
  let moving = false;
  clockEl.hidden = false;
  clockEl.textContent = formatTime(0);
  return {
    label: `Daily dish #${day}`,
    // Call every frame of play with how long it took and where she is.
    tick(step, x, y) {
      from ??= [x, y];
      moving ||= x !== from[0] || y !== from[1];
      if (moving) seconds += step;
      clockEl.textContent = formatTime(seconds);
    },
    // The win pop-up's title and message, and a line to share, for growing
    // `what` (like "16 cells").
    finish(what) {
      const best = bestTime(day, seconds);
      const time = formatTime(seconds);
      const isBest = best === seconds;
      return {
        title: isBest ? 'New best!' : 'Done!',
        message: `${name} grew ${what} in ${time}.${isBest ? '' : ` Your best today is ${formatTime(best)}.`}`,
        share: `FunGals daily dish #${day} 🧫\n${name}: ${what} in ${formatTime(best)}`,
      };
    },
  };
}
