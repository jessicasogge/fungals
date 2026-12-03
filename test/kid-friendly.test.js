// Everything the game shows kids stays kid-friendly: no "sexual" or
// "asexual" (say "spores," not "sexual spores"), and no "sex."
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ANTIFUNGAL_FACTS, SPECIES } from '../public/game/config.js';
import { GALS } from '../public/game/gals.js';
import { QUIZ_FACTS } from '../public/game/quiz-facts.js';
import { TREE } from '../public/game/tree.js';

const NOT_FOR_KIDS = /\b(a?sexual\w*|sex)\b/i;

// Every branch's name and note in the family tree.
const branches = (node) => [node, ...(node.kids ?? []).flatMap(branches)].filter((b) => b.name);

describe('kid-friendly words', () => {
  it.each(Object.keys(SPECIES))("%s's facts and quiz facts", (gal) => {
    for (const fact of [...SPECIES[gal].facts, ...QUIZ_FACTS[gal]]) expect(fact).not.toMatch(NOT_FOR_KIDS);
  });

  it("every gal's description for screen readers", () => {
    for (const gal of GALS) expect(gal.looks, gal.id).not.toMatch(NOT_FOR_KIDS);
  });

  it('the antifungal facts and the family tree', () => {
    for (const fact of Object.values(ANTIFUNGAL_FACTS)) expect(fact).not.toMatch(NOT_FOR_KIDS);
    for (const b of branches(TREE)) expect(`${b.name} ${b.note}`).not.toMatch(NOT_FOR_KIDS);
  });

  it('the pages', () => {
    const dir = new URL('../public/', import.meta.url);
    for (const page of readdirSync(dir).filter((f) => f.endsWith('.html'))) {
      expect(readFileSync(new URL(page, dir), 'utf8'), page).not.toMatch(NOT_FOR_KIDS);
    }
  });

  it('catches the words it should, and not ones that just contain them', () => {
    for (const bad of ['sexual spores', 'Asexual spores', 'sexually', 'Sex cells']) expect(bad).toMatch(NOT_FOR_KIDS);
    for (const fine of ['Essex', 'sextant', 'sixteen']) expect(fine).not.toMatch(NOT_FOR_KIDS);
  });
});
