// Every gal's drawing, in one place. The home page, the gal picker and the
// petri dish all draw the gals from here, so a change to how a gal looks
// only has to be made once.
//
// The home page shows them in its own order (HOME below), and the picker
// in A-to-Z order by scientific name.
// Each gal has:
//   id      her key, matching SPECIES in config.js and ?pal= in addresses
//   name    what she's called
//   looks   what a screen reader says after her name
//   motion  her idle animation in styles.css (bob, squish, wobble or slither)
//   frames  the part of the drawing each page shows (an SVG viewBox), so each
//           page can frame her its own way: a little room around her on the
//           home page, filling her tile on the picker, snug in the dish
//   art     the drawing itself, in a 200 x 200 space. Wrap the face in
//           <g class="face">. Mark anything meant to run off the edge of a
//           frame, like a tree trunk or a thread along the agar,
//           class="bleed", so the art check leaves it be.
//   dishArt (optional) a different drawing for the dish, framed by
//           frames.dish: a mold plays as one of her spores
//
// To add a gal: add her to the end of this list and to SPECIES in config.js,
// and give her tile a color in styles.css (.<id> next to .sasha and the
// others). Then run `npm run check:art` to check she fits her frames and
// nothing crowds her face (see the README).
import { SPECIES } from './config.js';
import { plainText } from './italics.js';

const SVG = 'http://www.w3.org/2000/svg';

// A cute face: eyes with a glint, rosy cheeks and a smile, centered on
// (x, y), in the gal's `dark` color.
const face = (x, y, dark) => `
      <g class="face">
        <circle cx="${x - 11}" cy="${y}" r="6" fill="${dark}" />
        <circle cx="${x + 11}" cy="${y}" r="6" fill="${dark}" />
        <circle cx="${x - 9}" cy="${y - 2}" r="2" fill="white" />
        <circle cx="${x + 13}" cy="${y - 2}" r="2" fill="white" />
        <ellipse cx="${x - 21}" cy="${y + 12}" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.8" />
        <ellipse cx="${x + 21}" cy="${y + 12}" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.8" />
        <path d="M${x - 6} ${y + 12} Q${x} ${y + 18} ${x + 6} ${y + 12}" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round" />
      </g>`;

export const GALS = [
  // Sasha: Saccharomyces cerevisiae, a wheat-colored oval yeast cell with a
  // bud growing out of her side and two bud scars from daughters she's had
  {
    id: 'sasha',
    name: 'Sasha',
    looks: 'a wheat-colored oval Saccharomyces yeast cell with a little bud growing from her side',
    motion: 'squish',
    frames: { home: '28 20 160 160', picker: '36 28 144 144', dish: '40 32 136 136' },
    art: `
      <!-- the bud, swelling out of her upper right -->
      <circle cx="150" cy="62" r="20" fill="#f3dfbf" stroke="#8a5a2b" stroke-width="4" />
      <circle cx="144" cy="55" r="4" fill="#fbf3e4" />
      <!-- the mother cell -->
      <ellipse cx="100" cy="112" rx="52" ry="44" fill="#f3dfbf" stroke="#8a5a2b" stroke-width="4" />
      <ellipse cx="80" cy="86" rx="9" ry="5" fill="#fbf3e4" transform="rotate(-25 80 86)" />
      <!-- bud scars, one for each daughter she's had -->
      <ellipse cx="62" cy="132" rx="6" ry="4" fill="none" stroke="#b08250" stroke-width="2.5" />
      <ellipse cx="138" cy="132" rx="6" ry="4" fill="none" stroke="#b08250" stroke-width="2.5" />
      ${face(100, 112, '#5b3a1e')}
    `,
  },
  // Candi: Candida albicans, a soft sky-blue oval yeast cell with a deeper
  // blue outline, a bud growing out of her upper left and two bud scars
  {
    id: 'candi',
    name: 'Candi',
    looks: 'a sky-blue oval Candida albicans yeast cell with a little bud growing from her side',
    motion: 'bob',
    frames: { home: '12 20 160 160', picker: '20 28 144 144', dish: '24 32 136 136' },
    art: `
      <!-- the bud, swelling out of her upper left: Sasha's bud, mirrored, so
           both attach the same way -->
      <circle cx="50" cy="62" r="20" fill="#d6e8ff" stroke="#2563eb" stroke-width="4" />
      <circle cx="44" cy="55" r="4" fill="#ffffff" />
      <!-- the mother cell, the same size as Sasha's -->
      <ellipse cx="100" cy="112" rx="52" ry="44" fill="#d6e8ff" stroke="#2563eb" stroke-width="4" />
      <ellipse cx="80" cy="86" rx="9" ry="5" fill="#ffffff" transform="rotate(-25 80 86)" />
      <!-- bud scars, one for each daughter she's had, like Sasha's -->
      <ellipse cx="62" cy="132" rx="6" ry="4" fill="none" stroke="#93c5fd" stroke-width="2.5" />
      <ellipse cx="138" cy="132" rx="6" ry="4" fill="none" stroke="#93c5fd" stroke-width="2.5" />
      ${face(100, 112, '#1e3a8a')}
    `,
  },
  // Olive: Malassezia furfur, an olive-green yeast shaped like a bowling pin:
  // a broad-based bud on top of her mother cell, with a lighter collarette
  // across the neck where her buds pinch off
  {
    id: 'olive',
    name: 'Olive',
    looks: 'an olive-green Malassezia furfur yeast cell shaped like a bowling pin, budding from one end',
    motion: 'wobble',
    frames: { home: '16 22 168 168', picker: '22 28 156 156', dish: '26 32 148 148' },
    art: `
      <!-- one bowling-pin outline: both cells' outlines first, then both
           fills on top, so the outline runs smoothly round the neck -->
      <ellipse cx="100" cy="72" rx="34" ry="38" fill="#6b7a2a" stroke="#6b7a2a" stroke-width="4" />
      <ellipse cx="100" cy="134" rx="49" ry="44" fill="#6b7a2a" stroke="#6b7a2a" stroke-width="4" />
      <!-- the bud, growing on a wide base from the top of her -->
      <ellipse cx="100" cy="72" rx="32" ry="36" fill="#d9e6a6" />
      <!-- the mother cell -->
      <ellipse cx="100" cy="134" rx="47" ry="42" fill="#d9e6a6" />
      <!-- the collarette, the collar left where each bud pinches off -->
      <path d="M71 101 Q100 112 129 101" stroke="#a3b553" stroke-width="4" fill="none" stroke-linecap="round" />
      <circle cx="88" cy="56" r="5" fill="#f7faea" />
      <ellipse cx="78" cy="118" rx="8" ry="4.5" fill="#f7faea" transform="rotate(-30 78 118)" />
      ${face(100, 140, '#3a4410')}
    `,
  },
  // Fumi: Aspergillus fumigatus, a smoky green mold. Her picture is her
  // conidiophore, the stalk that makes her spores: a round head (the vesicle)
  // with chains of spores standing up from its top in columns. In the dish
  // she plays as one of those spores (dishArt), a little round, slightly
  // spiky ball, and plants colonies (see mold.js).
  {
    id: 'fumi',
    name: 'Fumi',
    looks: 'a smoky green Aspergillus fumigatus mold: a round head on a stalk, topped with columns of spores',
    motion: 'bob',
    frames: { home: '20 32 160 160', picker: '29 44 142 142', dish: '50 50 100 100' },
    art: `
      <!-- the stalk (stipe) -->
      <rect class="bleed" x="93" y="150" width="14" height="36" rx="6" fill="#dcebe5" stroke="#3f7a6c" stroke-width="4" />
      <!-- chains of spores on little flasks (phialides), all pointing up -->
      <ellipse cx="74" cy="97" rx="4.5" ry="7" fill="#bcd6cc" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="74" cy="85" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="74" cy="72" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <ellipse cx="87" cy="92" rx="4.5" ry="7" fill="#bcd6cc" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="87" cy="80" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="87" cy="67" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="87" cy="54" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <ellipse cx="100" cy="90" rx="4.5" ry="7" fill="#bcd6cc" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="100" cy="78" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="100" cy="65" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="100" cy="52" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <ellipse cx="113" cy="92" rx="4.5" ry="7" fill="#bcd6cc" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="113" cy="80" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="113" cy="67" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="113" cy="54" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <ellipse cx="126" cy="97" rx="4.5" ry="7" fill="#bcd6cc" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="126" cy="85" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <circle cx="126" cy="72" r="7" fill="#7fa89b" stroke="#3f7a6c" stroke-width="2.5" />
      <!-- the swollen head (vesicle) -->
      <ellipse cx="100" cy="128" rx="42" ry="34" fill="#dcebe5" stroke="#3f7a6c" stroke-width="4" />
      <ellipse cx="82" cy="112" rx="8" ry="4.5" fill="#f4faf7" transform="rotate(-25 82 112)" />
      ${face(100, 132, '#1f4d43')}
    `,
    dishArt: `
      <!-- a rough, slightly spiky spore (conidium) -->
      <g fill="#5b8c80"><circle cx="142.0" cy="100.0" r="4.5" /><circle cx="137.8" cy="118.2" r="4.5" /><circle cx="126.2" cy="132.8" r="4.5" /><circle cx="109.3" cy="140.9" r="4.5" /><circle cx="90.7" cy="140.9" r="4.5" /><circle cx="73.8" cy="132.8" r="4.5" /><circle cx="62.2" cy="118.2" r="4.5" /><circle cx="58.0" cy="100.0" r="4.5" /><circle cx="62.2" cy="81.8" r="4.5" /><circle cx="73.8" cy="67.2" r="4.5" /><circle cx="90.7" cy="59.1" r="4.5" /><circle cx="109.3" cy="59.1" r="4.5" /><circle cx="126.2" cy="67.2" r="4.5" /><circle cx="137.8" cy="81.8" r="4.5" /></g>
      <circle cx="100" cy="100" r="42" fill="#dcebe5" stroke="#3f7a6c" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#f4faf7" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#1f4d43')}
    `,
  },
  // Penelope: Penicillium rubens, Fleming's penicillin mold, drawn as her
  // spore stalk: a denim-blue paintbrush (Penicillium means "little
  // paintbrush"), with a wide fan of spore chains for bristles. In the
  // dish she plays as one of her spores (dishArt) and plants colonies, just
  // like Fumi (see mold.js).
  {
    id: 'penelope',
    name: 'Penelope',
    looks: 'a denim-blue Penicillium rubens mold shaped like a paintbrush, with chains of spores for bristles',
    motion: 'bob',
    frames: { home: '8 12 184 184', picker: '12 16 176 176', dish: '50 50 100 100' },
    art: `
      <!-- the handle (stipe), the bristles (chains of spores on short
           branches), and the band where they meet, with her face -->
      <path class="bleed" d="M90 144 L93 188 Q100 195 107 188 L110 144 Z" fill="#dde6f0" stroke="#3d5a80" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="55.0" cy="80.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="49.2" cy="73.1" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="43.4" cy="65.9" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="37.7" cy="58.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="31.9" cy="51.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="61.8" cy="75.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="57.3" cy="67.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="52.9" cy="59.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="48.4" cy="51.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="44.0" cy="43.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="71.0" cy="75.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="67.1" cy="67.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="63.2" cy="59.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="59.3" cy="50.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="55.4" cy="42.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="51.6" cy="34.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="78.7" cy="73.0" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="76.3" cy="64.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="73.9" cy="55.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="71.5" cy="46.4" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="69.2" cy="37.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="66.8" cy="28.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="87.3" cy="73.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="85.4" cy="64.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="83.5" cy="55.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="81.6" cy="46.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="79.7" cy="37.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="77.7" cy="28.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="95.4" cy="72.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="95.1" cy="63.1" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="94.8" cy="53.9" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="94.5" cy="44.7" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="94.1" cy="35.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="93.8" cy="26.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="104.6" cy="72.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="104.9" cy="63.1" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="105.2" cy="53.9" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="105.5" cy="44.7" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="105.9" cy="35.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="106.2" cy="26.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="112.7" cy="73.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="114.6" cy="64.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="116.5" cy="55.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="118.4" cy="46.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="120.3" cy="37.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="122.3" cy="28.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="121.3" cy="73.0" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="123.7" cy="64.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="126.1" cy="55.3" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="128.5" cy="46.4" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="130.8" cy="37.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="133.2" cy="28.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="129.0" cy="75.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="132.9" cy="67.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="136.8" cy="59.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="140.7" cy="50.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="144.6" cy="42.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="148.4" cy="34.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="138.2" cy="75.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="142.7" cy="67.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="147.1" cy="59.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="151.6" cy="51.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="156.0" cy="43.5" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="145.0" cy="80.2" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="150.8" cy="73.1" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="156.6" cy="65.9" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="162.3" cy="58.8" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <circle cx="168.1" cy="51.6" r="4.6" fill="#7f9cc0" stroke="#3d5a80" stroke-width="1.8"/>
      <ellipse cx="60.7" cy="87.2" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-39 60.7 87.2)"/>
      <ellipse cx="66.2" cy="83.5" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-29 66.2 83.5)"/>
      <ellipse cx="74.8" cy="84.0" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-25 74.8 84.0)"/>
      <ellipse cx="81.0" cy="81.7" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-15 81.0 81.7)"/>
      <ellipse cx="89.2" cy="82.1" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-12 89.2 82.1)"/>
      <ellipse cx="95.7" cy="81.3" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(-2 95.7 81.3)"/>
      <ellipse cx="104.3" cy="81.3" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(2 104.3 81.3)"/>
      <ellipse cx="110.8" cy="82.1" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(12 110.8 82.1)"/>
      <ellipse cx="119.0" cy="81.7" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(15 119.0 81.7)"/>
      <ellipse cx="125.2" cy="84.0" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(25 125.2 84.0)"/>
      <ellipse cx="133.8" cy="83.5" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(29 133.8 83.5)"/>
      <ellipse cx="139.3" cy="87.2" rx="2.6" ry="4.8" fill="#b7c8dc" stroke="#3d5a80" stroke-width="1.8" transform="rotate(39 139.3 87.2)"/>
      <rect x="71.5" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(-34 76.0 104)"/>
      <rect x="81.1" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(-20 85.6 104)"/>
      <rect x="90.7" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(-7 95.2 104)"/>
      <rect x="100.3" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(7 104.8 104)"/>
      <rect x="109.9" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(20 114.4 104)"/>
      <rect x="119.5" y="84" width="9" height="20" rx="4.5" fill="#dde6f0" stroke="#3d5a80" stroke-width="2.6" transform="rotate(34 124.0 104)"/>
      <rect x="66" y="100" width="68" height="48" rx="11" fill="#dde6f0" stroke="#3d5a80" stroke-width="4"/>
      <path d="M70 109 H130" stroke="#c3d1e2" stroke-width="3" stroke-linecap="round"/>
      <rect x="93" y="144" width="14" height="6" fill="#dde6f0"/>
      <ellipse cx="80" cy="116" rx="7" ry="3.5" fill="#f5f8fc" transform="rotate(-15 80 116)"/>
      ${face(100, 123, '#26385a')}
    `,
    dishArt: `
      <!-- a smooth, round blue spore (conidium) -->
      <circle cx="100" cy="100" r="42" fill="#c9d6e6" stroke="#3d5a80" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#f5f8fc" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#26385a')}
    `,
  },
  // Isla: Penicillium italicum, the blue mold on citrus.
  {
    id: 'isla',
    name: 'Isla',
    looks: 'a navy Penicillium italicum mold: her face on a tapering stalk that branches into a brush of upright blue spore chains',
    motion: 'bob',
    frames: { home: '10 16 180 180', picker: '14 18 172 172', dish: '50 50 100 100' },
    art: `
      <!-- brush (penicillus): branches, then spore chains -->
      <path d="M 100 120 L 84 104 M 100 120 L 100 100 M 100 120 L 116 104 M 84 104 L 72 92 L 68.7 85.8 M 84 104 L 86 89 L 84.3 82.2 M 100 100 L 95 86 L 94.4 79 M 100 100 L 105 86 L 105.6 79 M 116 104 L 114 89 L 115.7 82.2 M 116 104 L 128 92 L 131.3 85.8 " fill="none" stroke="#1e3a8a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 120 L 84 104 M 100 120 L 100 100 M 100 120 L 116 104 M 84 104 L 72 92 L 68.7 85.8 M 84 104 L 86 89 L 84.3 82.2 M 100 100 L 95 86 L 94.4 79 M 100 100 L 105 86 L 105.6 79 M 116 104 L 114 89 L 115.7 82.2 M 116 104 L 128 92 L 131.3 85.8 " fill="none" stroke="#dce4f5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="66.4" cy="81.4" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="62.1" cy="73.5" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="57.9" cy="65.5" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="53.7" cy="57.6" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="49.5" cy="49.6" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="45.2" cy="41.7" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="83.1" cy="77.4" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="80.9" cy="68.6" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="78.7" cy="59.9" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="76.6" cy="51.2" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="74.4" cy="42.4" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="72.2" cy="33.7" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="94" cy="74" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="93.2" cy="65.1" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="92.4" cy="56.1" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="91.6" cy="47.1" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="90.8" cy="38.2" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="90" cy="29.2" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="106" cy="74" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="106.8" cy="65.1" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="107.6" cy="56.1" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="108.4" cy="47.1" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="109.2" cy="38.2" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="110" cy="29.2" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="116.9" cy="77.4" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="119.1" cy="68.6" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="121.3" cy="59.9" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="123.4" cy="51.2" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="125.6" cy="42.4" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="127.8" cy="33.7" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="133.6" cy="81.4" r="4.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="137.9" cy="73.5" r="4.5" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="142.1" cy="65.5" r="4.3" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="146.3" cy="57.6" r="4.1" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="150.5" cy="49.6" r="3.9" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
      <circle cx="154.8" cy="41.7" r="3.7" fill="#7d99d8" stroke="#1e3a8a" stroke-width="1.8" />
  
      <!-- stalk -->
      <path class="bleed" d="M 64 200 C 64 156 92 146 95 120 L 105 120 C 108 146 136 156 136 200 Z" fill="#dce4f5" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round" />
      ${face(100, 162, '#0f1d4a')}
    `,
    dishArt: `
      <!-- an oval spore -->
      <ellipse cx="100" cy="100" rx="44" ry="36" fill="#c4d2f0" stroke="#1e3a8a" stroke-width="4" />
      ${face(100, 103, '#0f1d4a')}
    `,
  },
  // Miri (Aspergillus oryzae): koji mold behind soy sauce, miso, and sake.
  // Fumi's cousin, with a round golden spore head on a tall bumpy stalk.
  // Plays like Fumi in dishArt/mold.js: spore-guided colonies.
  {
    id: 'miri',
    name: 'Miri',
    looks: 'a golden Aspergillus oryzae mold: a round puff of spore chains pointing every way, on a tall bumpy stalk',
    motion: 'bob',
    frames: { home: '4 6 192 192', picker: '8 10 184 184', dish: '50 50 100 100' },
    art: `
      <!-- the bumpy stalk (stipe) on its foot, the spore chains all around,
           and the round head (vesicle) with her face -->
      <circle cx="92" cy="134" r="2.2" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="1.8"/><circle cx="108" cy="146" r="2.2" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="1.8"/><circle cx="92" cy="158" r="2.2" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="1.8"/><circle cx="108" cy="170" r="2.2" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="1.8"/><circle cx="92" cy="180" r="2.2" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="1.8"/>
      <rect x="93" y="112" width="14" height="72" rx="6" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="4"/>
      <ellipse cx="100" cy="186" rx="18" ry="6" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="4"/>
      <rect x="95" y="176" width="10" height="8" fill="#f7e6a0"/>
      <circle cx="144.0" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="153.4" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="162.8" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="172.2" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="141.3" cy="101.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="150.2" cy="104.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="159.0" cy="107.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="167.8" cy="110.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="133.7" cy="114.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="140.9" cy="120.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="148.1" cy="126.4" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="66.3" cy="114.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="59.1" cy="120.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="51.9" cy="126.4" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="58.7" cy="101.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="49.8" cy="104.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="41.0" cy="107.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="32.2" cy="110.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="56.0" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="46.6" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="37.2" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="27.8" cy="86.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="58.7" cy="71.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="49.8" cy="67.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="41.0" cy="64.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="32.2" cy="61.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="66.3" cy="57.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="59.1" cy="51.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="51.9" cy="45.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="44.7" cy="39.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="78.0" cy="47.9" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="73.3" cy="39.8" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="68.6" cy="31.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="63.9" cy="23.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="92.4" cy="42.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="90.7" cy="33.4" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="89.1" cy="24.2" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="87.5" cy="14.9" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="107.6" cy="42.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="109.3" cy="33.4" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="110.9" cy="24.2" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="112.5" cy="14.9" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="122.0" cy="47.9" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="126.7" cy="39.8" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="131.4" cy="31.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="136.1" cy="23.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="133.7" cy="57.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="140.9" cy="51.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="148.1" cy="45.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="155.3" cy="39.6" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="141.3" cy="71.0" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="150.2" cy="67.7" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="159.0" cy="64.5" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <circle cx="167.8" cy="61.3" r="4.6" fill="#e2c04a" stroke="#8c6d0f" stroke-width="1.8"/>
      <ellipse cx="135.0" cy="86.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(90 135.0 86.0)"/>
      <ellipse cx="132.9" cy="98.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(110 132.9 98.0)"/>
      <ellipse cx="126.8" cy="108.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(130 126.8 108.5)"/>
      <ellipse cx="73.2" cy="108.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(230 73.2 108.5)"/>
      <ellipse cx="67.1" cy="98.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(250 67.1 98.0)"/>
      <ellipse cx="65.0" cy="86.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(270 65.0 86.0)"/>
      <ellipse cx="67.1" cy="74.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(290 67.1 74.0)"/>
      <ellipse cx="73.2" cy="63.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(310 73.2 63.5)"/>
      <ellipse cx="82.5" cy="55.7" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(330 82.5 55.7)"/>
      <ellipse cx="93.9" cy="51.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(350 93.9 51.5)"/>
      <ellipse cx="106.1" cy="51.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(370 106.1 51.5)"/>
      <ellipse cx="117.5" cy="55.7" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(390 117.5 55.7)"/>
      <ellipse cx="126.8" cy="63.5" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(410 126.8 63.5)"/>
      <ellipse cx="132.9" cy="74.0" rx="3" ry="5.5" fill="#f3dc86" stroke="#8c6d0f" stroke-width="2" transform="rotate(430 132.9 74.0)"/>
      <circle cx="100" cy="86" r="30" fill="#f7e6a0" stroke="#8c6d0f" stroke-width="4"/>
      <rect x="95" y="112" width="10" height="6" fill="#f7e6a0"/>
      <ellipse cx="86" cy="70" rx="8" ry="4.5" fill="#fffaf0" transform="rotate(-25 86 70)"/>
      ${face(100, 88, '#4f3d06')}
    `,
    dishArt: `
      <!-- a round golden spore (conidium), a little rough -->
      <g fill="#d9b740"><circle cx="144.0" cy="100.0" r="3" /><circle cx="138.1" cy="122.0" r="3" /><circle cx="122.0" cy="138.1" r="3" /><circle cx="100.0" cy="144.0" r="3" /><circle cx="78.0" cy="138.1" r="3" /><circle cx="61.9" cy="122.0" r="3" /><circle cx="56.0" cy="100.0" r="3" /><circle cx="61.9" cy="78.0" r="3" /><circle cx="78.0" cy="61.9" r="3" /><circle cx="100.0" cy="56.0" r="3" /><circle cx="122.0" cy="61.9" r="3" /><circle cx="138.1" cy="78.0" r="3" /></g>
      <circle cx="100" cy="100" r="42" fill="#f2d675" stroke="#8c6d0f" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#fffaf0" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#4f3d06')}
    `,
  },
  // Yara: Yarrowia lipolytica, a fat-loving yeast, drawn as one plump,
  // egg-shaped cell with droplets of fat inside and a smaller bud at her
  // end. In the dish her daughters line up end to end in chains (see yeast.js).
  {
    id: 'yara',
    name: 'Yara',
    looks: 'an apricot Yarrowia lipolytica yeast: one plump, egg-shaped cell with droplets of fat inside, budding at her end',
    motion: 'bob',
    frames: { home: '14 10 180 180', picker: '18 14 172 172', dish: '14 10 180 180' },
    art: `
      <!-- a smaller bud at her end, still attached -->
      <path d="M 159.4 61 A 21.6 14 0 0 1 159.4 89 A 18.4 14 0 0 1 159.4 61 Z" fill="#fbd3bd" stroke="#b4532f" stroke-width="4" transform="rotate(-28 161 75)" />
      <circle cx="166" cy="72" r="5" fill="#fde9a8" stroke="#d9a441" stroke-width="1.5" />
      <!-- her plump, egg-shaped cell -->
      <path d="M 85.4 69 A 62.6 37 0 0 1 85.4 143 A 53.4 37 0 0 1 85.4 69 Z" fill="#fbd3bd" stroke="#b4532f" stroke-width="4" transform="rotate(-14 90 106)" />
      <!-- droplets of fat she stores inside -->
      <circle cx="54" cy="121" r="7" fill="#fde9a8" stroke="#d9a441" stroke-width="1.5" />
      <circle cx="66" cy="131" r="4.5" fill="#fde9a8" stroke="#d9a441" stroke-width="1.5" />
      <circle cx="134" cy="92" r="6" fill="#fde9a8" stroke="#d9a441" stroke-width="1.5" />
      <ellipse cx="62" cy="94" rx="11" ry="5" fill="#fff4ec" transform="rotate(-14 62 94)" />
      ${face(94, 106, '#6e2f17')}
    `,
  },
  // Peachy: Komagataella phaffii (long called Pichia pastoris), a
  // methanol-eating yeast, drawn as one plump rose-pink oval with a bud on
  // her shoulder and round peroxisomes inside.
  {
    id: 'peachy',
    name: 'Peachy',
    looks: 'a rose-pink Komagataella phaffii yeast: one plump oval cell with round peroxisomes inside and a small bud on top',
    motion: 'squish',
    frames: { home: '14 14 176 176', picker: '20 18 168 168', dish: '14 14 176 176' },
    art: `
      <!-- a small bud on her shoulder -->
      <ellipse cx="152" cy="56" rx="22" ry="19" fill="#fcd5e3" stroke="#be3f73" stroke-width="4" transform="rotate(-30 152 56)" />
      <!-- her plump, oval cell -->
      <ellipse cx="96" cy="110" rx="64" ry="54" fill="#fcd5e3" stroke="#be3f73" stroke-width="4" transform="rotate(-8 96 110)" />
      <!-- peroxisomes: little bags that swell when she lives on methanol -->
      <circle cx="66" cy="134" r="10" fill="#f6a6c6" stroke="#be3f73" stroke-opacity="0.6" stroke-width="2" />
      <circle cx="84" cy="147" r="7" fill="#f6a6c6" stroke="#be3f73" stroke-opacity="0.6" stroke-width="2" />
      <circle cx="128" cy="138" r="8.5" fill="#f6a6c6" stroke="#be3f73" stroke-opacity="0.6" stroke-width="2" />
      <ellipse cx="70" cy="80" rx="13" ry="6" fill="#fff1f6" transform="rotate(-18 70 80)" />
      ${face(97, 102, '#6d1d3f')}
    `,
  },
  // Maizey: Ustilago maydis, corn smut, drawn as she grows on her own: one
  // long, cigar-shaped plum cell with a small bud at her tip.
  {
    id: 'maizey',
    name: 'Maizey',
    looks: 'a plum-colored Ustilago maydis yeast: one long, cigar-shaped cell with a small bud at her tip',
    motion: 'bob',
    frames: { home: '12 14 184 184', picker: '16 18 176 176', dish: '12 14 184 184' },
    art: `
      <g transform="rotate(-14 92 112)">
        <!-- a small bud at her tip: she buds from her ends -->
        <path d="M 158 108 C 158 101 164 98 174 98 C 184 98 190 101 190 108 C 190 115 184 118 174 118 C 164 118 158 115 158 108 Z" fill="#e6d8f2" stroke="#6b3f96" stroke-width="4" />
        <!-- her long, cigar-shaped cell, rounded at both tips -->
        <path d="M 22 112 C 22 90 52 74 92 74 C 132 74 162 90 162 112 C 162 134 132 150 92 150 C 52 150 22 134 22 112 Z" fill="#e6d8f2" stroke="#6b3f96" stroke-width="4" />
        <ellipse cx="58" cy="92" rx="16" ry="6" fill="#f7f0fd" />
      </g>
      ${face(93, 110, '#3b1f57')}
    `,
  },
  // Esme: Ustilago esculenta, the wild rice smut, drawn as she grows on her
  // own: one long, slim, sage-green yeast cell, an oval with gently tapered,
  // rounded ends, with a long, slim bud growing from her tip through a
  // narrow neck and a little vacuole inside. Her frames are a little wider
  // than other gals' to fit her length. In the dish she plays like Maizey.
  {
    id: 'esme',
    name: 'Esme',
    looks: 'a sage-green Ustilago esculenta yeast: one long, slim oval cell with rounded ends, and a long, slim bud growing from her tip',
    motion: 'bob',
    frames: { home: '-6 -4 216 216', picker: '-4 -2 212 212', dish: '-6 -4 216 216' },
    art: `
      <g transform="translate(-19 -6) rotate(30.0 121 110)">
        <!-- one outline for her cell and the bud at her tip, so the bud grows out of her through a narrow neck: outlines first, then fills -->
        <path d="M 180 105 C 186 100 196 99.5 206 99.5 C 218 99.5 227 104 227 110 C 227 116 218 120.5 206 120.5 C 196 120.5 186 120 180 115 Z" fill="#5b8a2e" stroke="#5b8a2e" stroke-width="8" stroke-linejoin="round" />
        <path d="M 18 110 C 18 93 44 85 101 85 C 158 85 184 93 184 110 C 184 127 158 135 101 135 C 44 135 18 127 18 110 Z" fill="#5b8a2e" stroke="#5b8a2e" stroke-width="8" stroke-linejoin="round" />
        <path d="M 180 105 C 186 100 196 99.5 206 99.5 C 218 99.5 227 104 227 110 C 227 116 218 120.5 206 120.5 C 196 120.5 186 120 180 115 Z" fill="#e3f0d2" />
        <path d="M 18 110 C 18 93 44 85 101 85 C 158 85 184 93 184 110 C 184 127 158 135 101 135 C 44 135 18 127 18 110 Z" fill="#e3f0d2" />
        <!-- a little sac of water (a vacuole) inside her -->
        <circle cx="156" cy="104" r="5.5" fill="#f3f9ea" stroke="#9cbd74" stroke-width="1.5" />
      </g>
      ${face(82, 89, '#2d4a12')}
    `,
  },
  // Fiona: Schizosaccharomyces pombe, the fission yeast, drawn mid-split:
  // one long, capsule-shaped periwinkle cell, pinching in a little at the
  // middle, where a new wall (septum) is forming. Her face is on one half.
  // In the dish she splits in two instead of budding (see yeast.js).
  {
    id: 'fiona',
    name: 'Fiona',
    looks: 'a periwinkle Schizosaccharomyces pombe yeast: one long, capsule-shaped cell, pinching in at the middle where a new wall is forming, about to split in two',
    motion: 'bob',
    frames: { home: '12 14 184 184', picker: '16 18 176 176', dish: '12 14 184 184' },
    art: `
      <g transform="rotate(-10 100 111)">
        <!-- her capsule-shaped cell, grown long and pinching in a little at the middle, where she is about to split in two -->
        <path d="M 61 76 C 80 76 92 79.5 100 79.5 C 108 79.5 120 76 139 76 A 35 35 0 0 1 139 146 C 120 146 108 142.5 100 142.5 C 92 142.5 80 146 61 146 A 35 35 0 0 1 61 76 Z" fill="#e2e4fb" stroke="#5b5fc7" stroke-width="4" stroke-linejoin="round" />
        <!-- the new wall (septum) across her middle: each half becomes a whole new cell -->
        <path d="M 100 82 L 100 140" stroke="#a3a8ee" stroke-width="3" stroke-linecap="round" />
      </g>
      ${face(63, 112, '#2b2d6e')}
    `,
  },
  // Lacey: Kluyveromyces lactis, the milk yeast: a round, lemon-yellow cell
  // with two buds at once in different spots, since she buds from all
  // around her cell
  {
    id: 'lacey',
    name: 'Lacey',
    looks: 'a lemon-yellow Kluyveromyces lactis yeast: one round cell with two buds at once, a big one at her upper right and a small one at her lower left',
    motion: 'squish',
    frames: { home: '20 28 160 160', picker: '28 36 144 144', dish: '30 42 144 144' },
    art: `
      <!-- her two buds, swelling out of different spots on her cell -->
      <circle cx="150" cy="80" r="19" fill="#fff6ad" stroke="#a89600" stroke-width="4" />
      <circle cx="50" cy="146" r="12" fill="#fff6ad" stroke="#a89600" stroke-width="4" />
      <!-- the mother cell -->
      <ellipse cx="100" cy="118" rx="50" ry="46" fill="#fff6ad" stroke="#a89600" stroke-width="4" />
      ${face(100, 120, '#4a4200')}
    `,
  },
  // Ruby: Hydnellum peckii, the bleeding tooth fungus: a fuzzy white
  // mushroom cap beaded with red drops, with spikes ("teeth") underneath. In
  // the dish she plays like Fumi (see mold.js), and her colonies bead with
  // red drops as they ripen.
  {
    id: 'ruby',
    name: 'Ruby',
    looks: 'a white Hydnellum peckii mushroom: a fuzzy cap beaded with bright red drops, with little spikes underneath',
    motion: 'bob',
    frames: { home: '14 22 172 172', picker: '18 30 164 164', dish: '50 50 100 100' },
    art: `
      <!-- her short, stout stalk -->
      <rect x="83" y="122" width="34" height="50" rx="12" fill="#f6dcd6" stroke="#a8323f" stroke-width="4" />
      <!-- teeth: little spikes under her cap, where her spores drop from -->
      <path d="M38 118 L43.8 132 L49.6 118 L55.4 136 L61.2 118 L67.0 132 L72.8 118 L78.6 136 L84.4 118 L90.2 132 L96.0 118 L101.8 136 L107.6 118 L113.4 132 L119.2 118 L125.0 136 L130.8 118 L136.6 132 L142.4 118 L148.2 136 L154.0 118 L159.8 132 L165.6 118 Z" fill="#f2cbc4" stroke="#a8323f" stroke-width="2.5" stroke-linejoin="round" />
      <!-- her fuzzy white cap, with a wavy edge -->
      <path d="M 30 118 C 28 76 62 50 100 50 C 138 50 172 76 170 118 C 158 124 148 116 136 123 C 124 116 112 125 100 119 C 88 125 76 116 64 123 C 52 116 42 124 30 118 Z" fill="#fdf4f2" stroke="#a8323f" stroke-width="4" />
      <ellipse cx="68" cy="70" rx="14" ry="6" fill="#ffffff" transform="rotate(-20 68 70)" />
      <!-- bright red drops she oozes from her cap -->
      <g fill="#e0283a" stroke="#8f1c28" stroke-width="1.6">
        <circle cx="127" cy="67" r="5" /><circle cx="149" cy="93" r="5" /><circle cx="55" cy="97" r="5" /><circle cx="97" cy="61" r="3.8" />
      </g>
      <g fill="#ffd6db"><circle cx="125.5" cy="65.5" r="1.4" /><circle cx="147.5" cy="91.5" r="1.4" /><circle cx="53.5" cy="95.5" r="1.4" /><circle cx="96" cy="60" r="1.1" /></g>
      ${face(100, 94, '#5c1a22')}
    `,
    dishArt: `
      <!-- a round, warty spore -->
      <g fill="#e9b4b4"><circle cx="144.0" cy="100.0" r="3" /><circle cx="138.1" cy="122.0" r="3" /><circle cx="122.0" cy="138.1" r="3" /><circle cx="100.0" cy="144.0" r="3" /><circle cx="78.0" cy="138.1" r="3" /><circle cx="61.9" cy="122.0" r="3" /><circle cx="56.0" cy="100.0" r="3" /><circle cx="61.9" cy="78.0" r="3" /><circle cx="78.0" cy="61.9" r="3" /><circle cx="100.0" cy="56.0" r="3" /><circle cx="122.0" cy="61.9" r="3" /><circle cx="138.1" cy="78.0" r="3" /></g>
      <circle cx="100" cy="100" r="42" fill="#fbe3e1" stroke="#a8323f" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#ffffff" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#5c1a22')}
    `,
  },
  // Rosie: Sporothrix schenckii, behind "rose gardener's disease": her
  // spore stalk with a crown of teardrop spores at its tip and dark spores
  // along her thread. In the dish she plays like Fumi (see mold.js), and her
  // colonies darken and wrinkle as they ripen.
  {
    id: 'rosie',
    name: 'Rosie',
    looks: 'a Sporothrix schenckii mold: a short stalk crowned with a fan of cream and dusty-rose teardrop spores, with dark spores along her thread',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her thread (hypha) along the agar, and the short stalk (conidiophore) rising from it -->
      <g fill="none" stroke-linecap="round">
      <path class="bleed" d="M 18 156 C 56 146 78 168 100 160 C 124 151 152 166 186 150" stroke="#3d3632" stroke-width="9" />
      <path d="M 100 160 C 96 144 104 128 100 109" stroke="#3d3632" stroke-width="9" />
      <path class="bleed" d="M 18 156 C 56 146 78 168 100 160 C 124 151 152 166 186 150" stroke="#f4ece6" stroke-width="4" />
      <path d="M 100 160 C 96 144 104 128 100 109" stroke="#f4ece6" stroke-width="4" />
      </g>
      <!-- dark, cocoa spores that grow straight on the thread -->
      <g fill="#6b5548" stroke="#3d3632" stroke-width="2.2"><ellipse cx="40" cy="148.5" rx="8" ry="5.2" transform="rotate(-18 40 148.5)" /><ellipse cx="64" cy="154.5" rx="8" ry="5.2" transform="rotate(12 64 154.5)" /><ellipse cx="140" cy="152.5" rx="8" ry="5.2" transform="rotate(-10 140 152.5)" /><ellipse cx="164" cy="145.5" rx="8" ry="5.2" transform="rotate(20 164 145.5)" /></g>
      <!-- short attachments at her tip, where her spores sit -->
      <g stroke="#3d3632" stroke-width="2.6" stroke-linecap="round"><path d="M73.4 86.7 L68.5 87.6" /><path d="M73.7 75.9 L67.4 74.5" /><path d="M78.2 66.1 L73.7 62.9" /><path d="M86.1 58.9 L82.5 52.9" /><path d="M95.3 55.4 L94.4 50.0" /><path d="M105.2 55.5 L106.5 48.6" /><path d="M114.3 59.1 L117.2 54.4" /><path d="M122.1 66.5 L127.4 62.8" /><path d="M126.4 76.4 L131.3 75.3" /><path d="M126.6 86.7 L132.5 87.7" /></g>
      <!-- her crown: a loose fan of teardrop spores, a few in dusty rose -->
      <g stroke="#3d3632" stroke-width="2.8" stroke-linejoin="round"><path d="M 0 7.5 C 6.9 3.4 6.9 -7.5 0 -7.5 C -6.9 -7.5 -6.9 3.4 0 7.5 Z" fill="#f4ece6" transform="translate(62.6 88.6) rotate(-100)" /><path d="M 0 8.5 C 7.8 3.8 7.8 -8.5 0 -8.5 C -7.8 -8.5 -7.8 3.8 0 8.5 Z" fill="#e8c6c4" transform="translate(60.5 72.9) rotate(-77)" /><path d="M 0 9.0 C 8.3 4.0 8.3 -9.0 0 -9.0 C -8.3 -9.0 -8.3 4.0 0 9.0 Z" fill="#f4ece6" transform="translate(67.6 58.5) rotate(-54)" /><path d="M 0 9.5 C 8.7 4.3 8.7 -9.5 0 -9.5 C -8.7 -9.5 -8.7 4.3 0 9.5 Z" fill="#f4ece6" transform="translate(78.4 46.0) rotate(-31)" /><path d="M 0 9.8 C 9.0 4.4 9.0 -9.8 0 -9.8 C -9.0 -9.8 -9.0 4.4 0 9.8 Z" fill="#e8c6c4" transform="translate(92.9 41.9) rotate(-10)" /><path d="M 0 9.8 C 9.0 4.4 9.0 -9.8 0 -9.8 C -9.0 -9.8 -9.0 4.4 0 9.8 Z" fill="#f4ece6" transform="translate(108.1 40.5) rotate(11)" /><path d="M 0 9.5 C 8.7 4.3 8.7 -9.5 0 -9.5 C -8.7 -9.5 -8.7 4.3 0 9.5 Z" fill="#f4ece6" transform="translate(121.5 47.7) rotate(32)" /><path d="M 0 9.0 C 8.3 4.0 8.3 -9.0 0 -9.0 C -8.3 -9.0 -8.3 4.0 0 9.0 Z" fill="#e8c6c4" transform="translate(133.6 58.5) rotate(55)" /><path d="M 0 8.5 C 7.8 3.8 7.8 -8.5 0 -8.5 C -7.8 -8.5 -7.8 3.8 0 8.5 Z" fill="#f4ece6" transform="translate(138.1 73.9) rotate(78)" /><path d="M 0 7.5 C 6.9 3.4 6.9 -7.5 0 -7.5 C -6.9 -7.5 -6.9 3.4 0 7.5 Z" fill="#f4ece6" transform="translate(138.4 88.8) rotate(100)" /></g>
      <!-- her round tip, with her face -->
      <circle cx="100" cy="82" r="27" fill="#f8f3ee" stroke="#3d3632" stroke-width="4" />
      <ellipse cx="88" cy="69" rx="7" ry="3.6" fill="#ffffff" transform="rotate(-25 88 69)" />
      <!-- her own, slightly smaller face, to fit her round tip -->
      <g class="face"><circle cx="91" cy="84" r="5" fill="#1f1a17" /><circle cx="109" cy="84" r="5" fill="#1f1a17" /><circle cx="92.6" cy="82.4" r="1.7" fill="white" /><circle cx="110.6" cy="82.4" r="1.7" fill="white" /><ellipse cx="84" cy="93" rx="4.6" ry="2.7" fill="#f9a8d4" opacity="0.95" /><ellipse cx="116" cy="93" rx="4.6" ry="2.7" fill="#f9a8d4" opacity="0.95" /><path d="M95 93 Q100 98 105 93" stroke="#1f1a17" stroke-width="2.8" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, oval spore (conidium) -->
      <ellipse cx="100" cy="100" rx="38" ry="44" fill="#f4ece6" stroke="#3d3632" stroke-width="4" />
      <ellipse cx="84" cy="78" rx="8" ry="4.5" fill="#ffffff" transform="rotate(-25 84 78)" />
      ${face(100, 104, '#1f1a17')}
    `,
  },
  // Neve: Cryptococcus neoformans, a round yeast in a thick, glossy capsule
  // (like Pearl's in PetriPals), with a small bud on a narrow neck that has
  // a capsule of its own. In the dish every cell wears one (see yeast.js).
  {
    id: 'neve',
    name: 'Neve',
    looks: 'a round, soft-aqua Cryptococcus neoformans yeast in a thick, glossy, see-through capsule, with a small bud joined to her by a narrow neck',
    motion: 'bob',
    frames: { home: '14 14 176 176', picker: '18 18 168 168', dish: '14 14 176 176' },
    art: `
      <!-- her capsule: a thick, glossy, see-through sugar coat, the bright halo
           you see around her in ink. The bud has one of its own. -->
      <circle cx="94" cy="110" r="70" fill="#ffffff" fill-opacity="0.55" stroke="#c9e6eb" stroke-width="3.5" />
      <circle cx="137.9" cy="69.5" r="31" fill="#ffffff" fill-opacity="0.55" stroke="#c9e6eb" stroke-width="3" />
      <path d="M40 92 Q50 58 84 46" stroke="#ffffff" stroke-width="4.5" fill="none" stroke-linecap="round" opacity="0.95" />
      <circle cx="146" cy="150" r="3.2" fill="#ffffff" opacity="0.95" />
      <path d="M120 51.5 Q127 42 138.5 40.5" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.95" />
      <!-- her round cell and her small bud, still joined by a narrow neck: she
           buds through a small opening, not a wide one like Olive's. Both
           outlines go down first, then both fills on top, so the two read as
           one pinched shape. -->
      <circle cx="94" cy="110" r="46" fill="none" stroke="#0e7490" stroke-width="9" />
      <circle cx="137.9" cy="69.5" r="15" fill="none" stroke="#0e7490" stroke-width="8" />
      <circle cx="94" cy="110" r="46" fill="#b9e1e8" />
      <circle cx="137.9" cy="69.5" r="15" fill="#b9e1e8" />
      <ellipse cx="74" cy="88" rx="12" ry="6" fill="#ffffff" transform="rotate(-30 74 88)" />
      ${face(94, 110, '#0b3b46')}
    `,
  },
  // Trixie: Trichophyton mentagrophytes, behind athlete's foot and ringworm.
  // Round head on a stalk, grape-like spores, and a branching spiral thread.
  // Plays like Fumi (see mold.js), with powdery colonies.
  {
    id: 'trixie',
    name: 'Trixie',
    looks: 'a mint Trichophyton mentagrophytes mold: a round head on a stalk in a grape-like bunch of round spores, with a springy spiral thread',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her stalk and a curly, springy coiled thread (a spiral hypha) -->
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path class="bleed" d="M 92 186 C 88 168 96 140 92 118" stroke="#1c8a60" stroke-width="9" />
      <path d="M 92.5 152 C 97 152 101 152 106 152 L 107.0 151.9 L 107.9 151.7 L 108.8 151.4 L 109.8 151.1 L 110.6 150.7 L 111.5 150.2 L 112.3 149.7 L 113.1 149.1 L 113.8 148.5 L 114.5 147.8 L 115.1 147.1 L 115.6 146.3 L 116.1 145.5 L 116.5 144.7 L 116.8 143.9 L 117.1 143.1 L 117.3 142.2 L 117.4 141.4 L 117.5 140.6 L 117.5 139.9 L 117.4 139.1 L 117.2 138.4 L 117.1 137.8 L 116.8 137.2 L 116.5 136.6 L 116.2 136.1 L 115.8 135.7 L 115.4 135.4 L 115.0 135.1 L 114.6 134.9 L 114.1 134.7 L 113.7 134.7 L 113.2 134.7 L 112.8 134.8 L 112.4 135.0 L 112.0 135.2 L 111.7 135.5 L 111.3 135.9 L 111.1 136.3 L 110.9 136.8 L 110.7 137.3 L 110.6 137.9 L 110.5 138.5 L 110.6 139.1 L 110.6 139.8 L 110.8 140.4 L 111.0 141.1 L 111.3 141.8 L 111.7 142.5 L 112.1 143.1 L 112.6 143.8 L 113.2 144.4 L 113.8 144.9 L 114.5 145.4 L 115.2 145.9 L 116.0 146.3 L 116.9 146.7 L 117.7 147.0 L 118.6 147.2 L 119.6 147.4 L 120.5 147.5 L 121.5 147.5 L 122.4 147.4 L 123.4 147.2 L 124.3 147.0 L 125.2 146.7 L 126.1 146.4 L 127.0 145.9 L 127.9 145.4 L 128.7 144.9 L 129.4 144.3 L 130.1 143.6 L 130.7 142.9 L 131.3 142.2 L 131.8 141.4 L 132.3 140.6 L 132.6 139.8 L 132.9 139.0 L 133.2 138.1 L 133.3 137.3 L 133.4 136.5 L 133.5 135.7 L 133.4 135.0 L 133.3 134.2 L 133.2 133.6 L 133.0 132.9 L 132.7 132.4 L 132.4 131.8 L 132.0 131.4 L 131.7 131.0 L 131.3 130.7 L 130.8 130.4 L 130.4 130.2 L 129.9 130.1 L 129.5 130.1 L 129.1 130.2 L 128.6 130.3 L 128.2 130.5 L 127.9 130.7 L 127.5 131.1 L 127.2 131.5 L 127.0 131.9 L 126.8 132.4 L 126.6 133.0 L 126.6 133.6 L 126.5 134.2 L 126.6 134.8 L 126.7 135.5 L 126.9 136.2 L 127.1 136.8 L 127.5 137.5 L 127.9 138.2 L 128.3 138.8 L 128.9 139.4 L 129.4 140.0 L 130.1 140.6 L 130.8 141.1 L 131.6 141.5 L 132.4 141.9 L 133.2 142.3 L 134.1 142.5 L 135.0 142.7 L 136.0 142.8 L 136.9 142.9 L 137.9 142.9 L 138.8 142.8 L 139.8 142.6 L 140.7 142.3 L 141.6 142.0 L 142.5 141.6 L 143.4 141.2 L 144.2 140.6 L 145.0 140.1 L 145.7 139.4 L 146.4 138.8 L 147.0 138.0 L 147.5 137.3 L 148.0 136.5 L 148.4 135.7 L 148.8 134.9 L 149.1 134.0 L 149.3 133.2 L 149.4 132.4 L 149.5 131.6 L 149.5 130.8 L 149.4 130.1 L 149.3 129.4 L 149.1 128.7 L 148.9 128.1 L 148.6 127.6 L 148.2 127.1 L 147.9 126.6 L 147.5 126.3 L 147.1 126.0 L 146.6 125.8 L 146.2 125.6 L 145.7 125.5 L 145.3 125.5 L 144.9 125.6 L 144.5 125.8 L 144.1 126.0 L 143.7 126.3 L 143.4 126.7 L 143.1 127.1 L 142.9 127.6 L 142.7 128.1 L 142.6 128.6 L 142.5 129.2 L 142.5 129.9 L 142.6 130.5 L 142.8 131.2 L 143.0 131.9 L 143.3 132.6 L 143.6 133.2 L 144.0 133.9 L 144.5 134.5 L 145.1 135.1 L 145.7 135.7 L 146.4 136.2 L 147.1 136.7 L 147.9 137.1 L 148.7 137.5 L 149.6 137.8 L 150.5 138.0 L 151.4 138.2 L 152.4 138.3 L 153.3 138.3 L 154.3 138.3 L 155.2 138.1 L 156.2 137.9 L 157.1 137.6 L 158.0 137.3 L 158.9 136.9 L 159.7 136.4 L 160.5 135.8 L 161.3 135.2 L 162.0 134.6 L 162.6 133.9 L 163.2 133.1 L 163.7 132.4 L 164.2 131.6 L 164.6 130.8 L 164.9 129.9 L 165.1 129.1 L 165.3 128.3 L 165.4 127.5 L 165.5 126.7 L 165.4 125.9 L 165.3 125.2 L 165.2 124.5 L 165.0 123.9 L 164.7 123.3 L 164.4 122.8 L 164.1 122.3 L 163.7 121.9 L 163.3 121.6 L 162.9 121.3 L 162.4 121.1 L 162.0 121.0" stroke="#1c8a60" stroke-width="6.5" />
      <path class="bleed" d="M 92 186 C 88 168 96 140 92 118" stroke="#d3f3e3" stroke-width="4" />
      <path d="M 92.5 152 C 97 152 101 152 106 152 L 107.0 151.9 L 107.9 151.7 L 108.8 151.4 L 109.8 151.1 L 110.6 150.7 L 111.5 150.2 L 112.3 149.7 L 113.1 149.1 L 113.8 148.5 L 114.5 147.8 L 115.1 147.1 L 115.6 146.3 L 116.1 145.5 L 116.5 144.7 L 116.8 143.9 L 117.1 143.1 L 117.3 142.2 L 117.4 141.4 L 117.5 140.6 L 117.5 139.9 L 117.4 139.1 L 117.2 138.4 L 117.1 137.8 L 116.8 137.2 L 116.5 136.6 L 116.2 136.1 L 115.8 135.7 L 115.4 135.4 L 115.0 135.1 L 114.6 134.9 L 114.1 134.7 L 113.7 134.7 L 113.2 134.7 L 112.8 134.8 L 112.4 135.0 L 112.0 135.2 L 111.7 135.5 L 111.3 135.9 L 111.1 136.3 L 110.9 136.8 L 110.7 137.3 L 110.6 137.9 L 110.5 138.5 L 110.6 139.1 L 110.6 139.8 L 110.8 140.4 L 111.0 141.1 L 111.3 141.8 L 111.7 142.5 L 112.1 143.1 L 112.6 143.8 L 113.2 144.4 L 113.8 144.9 L 114.5 145.4 L 115.2 145.9 L 116.0 146.3 L 116.9 146.7 L 117.7 147.0 L 118.6 147.2 L 119.6 147.4 L 120.5 147.5 L 121.5 147.5 L 122.4 147.4 L 123.4 147.2 L 124.3 147.0 L 125.2 146.7 L 126.1 146.4 L 127.0 145.9 L 127.9 145.4 L 128.7 144.9 L 129.4 144.3 L 130.1 143.6 L 130.7 142.9 L 131.3 142.2 L 131.8 141.4 L 132.3 140.6 L 132.6 139.8 L 132.9 139.0 L 133.2 138.1 L 133.3 137.3 L 133.4 136.5 L 133.5 135.7 L 133.4 135.0 L 133.3 134.2 L 133.2 133.6 L 133.0 132.9 L 132.7 132.4 L 132.4 131.8 L 132.0 131.4 L 131.7 131.0 L 131.3 130.7 L 130.8 130.4 L 130.4 130.2 L 129.9 130.1 L 129.5 130.1 L 129.1 130.2 L 128.6 130.3 L 128.2 130.5 L 127.9 130.7 L 127.5 131.1 L 127.2 131.5 L 127.0 131.9 L 126.8 132.4 L 126.6 133.0 L 126.6 133.6 L 126.5 134.2 L 126.6 134.8 L 126.7 135.5 L 126.9 136.2 L 127.1 136.8 L 127.5 137.5 L 127.9 138.2 L 128.3 138.8 L 128.9 139.4 L 129.4 140.0 L 130.1 140.6 L 130.8 141.1 L 131.6 141.5 L 132.4 141.9 L 133.2 142.3 L 134.1 142.5 L 135.0 142.7 L 136.0 142.8 L 136.9 142.9 L 137.9 142.9 L 138.8 142.8 L 139.8 142.6 L 140.7 142.3 L 141.6 142.0 L 142.5 141.6 L 143.4 141.2 L 144.2 140.6 L 145.0 140.1 L 145.7 139.4 L 146.4 138.8 L 147.0 138.0 L 147.5 137.3 L 148.0 136.5 L 148.4 135.7 L 148.8 134.9 L 149.1 134.0 L 149.3 133.2 L 149.4 132.4 L 149.5 131.6 L 149.5 130.8 L 149.4 130.1 L 149.3 129.4 L 149.1 128.7 L 148.9 128.1 L 148.6 127.6 L 148.2 127.1 L 147.9 126.6 L 147.5 126.3 L 147.1 126.0 L 146.6 125.8 L 146.2 125.6 L 145.7 125.5 L 145.3 125.5 L 144.9 125.6 L 144.5 125.8 L 144.1 126.0 L 143.7 126.3 L 143.4 126.7 L 143.1 127.1 L 142.9 127.6 L 142.7 128.1 L 142.6 128.6 L 142.5 129.2 L 142.5 129.9 L 142.6 130.5 L 142.8 131.2 L 143.0 131.9 L 143.3 132.6 L 143.6 133.2 L 144.0 133.9 L 144.5 134.5 L 145.1 135.1 L 145.7 135.7 L 146.4 136.2 L 147.1 136.7 L 147.9 137.1 L 148.7 137.5 L 149.6 137.8 L 150.5 138.0 L 151.4 138.2 L 152.4 138.3 L 153.3 138.3 L 154.3 138.3 L 155.2 138.1 L 156.2 137.9 L 157.1 137.6 L 158.0 137.3 L 158.9 136.9 L 159.7 136.4 L 160.5 135.8 L 161.3 135.2 L 162.0 134.6 L 162.6 133.9 L 163.2 133.1 L 163.7 132.4 L 164.2 131.6 L 164.6 130.8 L 164.9 129.9 L 165.1 129.1 L 165.3 128.3 L 165.4 127.5 L 165.5 126.7 L 165.4 125.9 L 165.3 125.2 L 165.2 124.5 L 165.0 123.9 L 164.7 123.3 L 164.4 122.8 L 164.1 122.3 L 163.7 121.9 L 163.3 121.6 L 162.9 121.3 L 162.4 121.1 L 162.0 121.0" stroke="#d3f3e3" stroke-width="2.4" />
      </g>
      <!-- lots of small round spores (microconidia), bunched like grapes -->
      <g fill="#e9faf1" stroke="#1c8a60" stroke-width="2.4"><circle cx="64.1" cy="79.0" r="7.5" /><circle cx="73.1" cy="65.0" r="8.5" /><circle cx="89.1" cy="58.5" r="9" /><circle cx="105.9" cy="62.2" r="8.5" /><circle cx="117.2" cy="74.4" r="7.5" /><circle cx="59.1" cy="64.4" r="6.5" /><circle cx="76.6" cy="49.6" r="7" /><circle cx="99.8" cy="47.5" r="7" /><circle cx="119.6" cy="59.1" r="6.5" /><circle cx="87.2" cy="37.7" r="5.5" /><circle cx="64.5" cy="87.2" r="6.5" /><circle cx="119.5" cy="87.2" r="6.5" /></g>
      <!-- her round head, with her face -->
      <circle cx="92" cy="92" r="25" fill="#d3f3e3" stroke="#1c8a60" stroke-width="4" />
      <ellipse cx="81" cy="80" rx="6.5" ry="3.5" fill="#ffffff" transform="rotate(-25 81 80)" />
      <!-- her own face, sized to fit her round head -->
      <g class="face"><circle cx="83" cy="94" r="5" fill="#0e4a33" /><circle cx="101" cy="94" r="5" fill="#0e4a33" /><circle cx="84.6" cy="92.4" r="1.7" fill="white" /><circle cx="102.6" cy="92.4" r="1.7" fill="white" /><ellipse cx="76" cy="103" rx="4.6" ry="2.7" fill="#f9a8d4" opacity="0.95" /><ellipse cx="108" cy="103" rx="4.6" ry="2.7" fill="#f9a8d4" opacity="0.95" /><path d="M87 103 Q92 108 97 103" stroke="#0e4a33" stroke-width="2.8" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore (microconidium) -->
      <circle cx="100" cy="100" r="42" fill="#d3f3e3" stroke="#1c8a60" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#ffffff" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#0e4a33')}
    `,
  },
  // Velma: Flammulina velutipes, the velvet shank: a bunch of broad orange
  // caps on stems that darken to dark, velvety brown "stockings," growing
  // from a bit of dead wood, with her face on the biggest cap. In the dish she plays like Fumi (see mold.js), with cottony
  // colonies that sprout a little bunch of caps.
  {
    id: 'velma',
    name: 'Velma',
    looks: 'an orange Flammulina velutipes mushroom, the velvet shank: a bunch of broad orange caps on stems that turn dark, velvety brown at the bottom, growing from a bit of dead wood',
    motion: 'bob',
    frames: { home: '10 13 180 180', picker: '14 21 172 172', dish: '50 50 100 100' },
    art: `
      <!-- the bit of dead wood she grows from -->
      <path d="M 66 176 Q 64 170 72 169 L 128 169 Q 136 170 134 176 L 134 184 Q 134 190 126 190 L 74 190 Q 66 190 66 184 Z" fill="#b8835a" stroke="#43220e" stroke-width="3" stroke-linejoin="round" />
      <ellipse cx="128.5" cy="179.5" rx="4.5" ry="8" fill="#d9a77a" stroke="#43220e" stroke-width="2" />
      <path d="M 76 177 L 98 177 M 84 183 L 112 183" stroke="#8a5a35" stroke-width="1.6" stroke-linecap="round" />
      <!-- her stems: apricot at the top, darkening to dark, velvety "stockings" -->
      <g fill="none" stroke-linecap="round">
      <path d="M 94.0 176.0 Q 73.0 140.0 40.0 115.6 M 95.3 176.0 Q 78.8 140.0 53.0 82.0 M 97.3 176.0 Q 87.8 140.0 73.0 43.8 M 102.7 176.0 Q 112.2 140.0 127.0 39.8 M 104.7 176.0 Q 121.2 140.0 147.0 78.0 M 106.1 176.0 Q 127.5 140.0 161.0 113.6 M 100.0 176.0 Q 100.0 140.0 100.0 100.0" stroke="#d2600a" stroke-width="7" />
      <path d="M 94.0 176.0 Q 73.0 140.0 40.0 115.6 M 95.3 176.0 Q 78.8 140.0 53.0 82.0 M 97.3 176.0 Q 87.8 140.0 73.0 43.8 M 102.7 176.0 Q 112.2 140.0 127.0 39.8 M 104.7 176.0 Q 121.2 140.0 147.0 78.0 M 106.1 176.0 Q 127.5 140.0 161.0 113.6 M 100.0 176.0 Q 100.0 140.0 100.0 100.0" stroke="#ffd9a0" stroke-width="4" />
      <path d="M 94.0 176.0 Q 78.0 148.7 55.2 128.0 M 95.3 176.0 Q 86.0 155.5 73.6 128.0 M 97.3 176.0 Q 92.8 158.8 87.1 128.0 M 102.7 176.0 Q 107.1 159.1 112.8 128.0 M 104.7 176.0 Q 113.8 156.0 125.9 128.0 M 106.1 176.0 Q 121.9 149.4 144.4 128.0 M 100.0 176.0 Q 100.0 152.8 100.0 128.0" stroke="#8a4513" stroke-width="7" />
      <path d="M 94.0 176.0 Q 78.0 148.7 55.2 128.0 M 95.3 176.0 Q 86.0 155.5 73.6 128.0 M 97.3 176.0 Q 92.8 158.8 87.1 128.0 M 102.7 176.0 Q 107.1 159.1 112.8 128.0 M 104.7 176.0 Q 113.8 156.0 125.9 128.0 M 106.1 176.0 Q 121.9 149.4 144.4 128.0 M 100.0 176.0 Q 100.0 152.8 100.0 128.0" stroke="#c27a3e" stroke-width="4" />
      <path d="M 94.0 176.0 Q 81.0 153.8 63.5 136.0 M 95.3 176.0 Q 87.3 158.6 77.2 136.0 M 97.3 176.0 Q 93.4 161.1 88.6 136.0 M 102.7 176.0 Q 106.6 161.3 111.3 136.0 M 104.7 176.0 Q 112.5 158.9 122.4 136.0 M 106.1 176.0 Q 119.0 154.2 136.4 136.0 M 100.0 176.0 Q 100.0 156.6 100.0 136.0" stroke="#43220e" stroke-width="7.5" />
      <path d="M 94.0 176.0 Q 81.0 153.8 63.5 136.0 M 95.3 176.0 Q 87.3 158.6 77.2 136.0 M 97.3 176.0 Q 93.4 161.1 88.6 136.0 M 102.7 176.0 Q 106.6 161.3 111.3 136.0 M 104.7 176.0 Q 112.5 158.9 122.4 136.0 M 106.1 176.0 Q 119.0 154.2 136.4 136.0 M 100.0 176.0 Q 100.0 156.6 100.0 136.0" stroke="#7a4321" stroke-width="4.5" />
      </g>
      <g fill="#b77a4f" opacity="0.85"><circle cx="87.9" cy="167.5" r="0.9" /><circle cx="84.1" cy="159.4" r="0.9" /><circle cx="92.1" cy="167.0" r="0.9" /><circle cx="86.0" cy="157.5" r="0.9" /><circle cx="94.1" cy="166.5" r="0.9" /><circle cx="93.4" cy="155.2" r="0.9" /><circle cx="105.9" cy="166.4" r="0.9" /><circle cx="106.6" cy="155.0" r="0.9" /><circle cx="107.9" cy="167.0" r="0.9" /><circle cx="114.0" cy="157.2" r="0.9" /><circle cx="112.3" cy="167.5" r="0.9" /><circle cx="116.2" cy="159.3" r="0.9" /><circle cx="99.1" cy="167.3" r="0.9" /><circle cx="100.9" cy="158.5" r="0.9" /></g>
      <!-- her broad, gently domed caps -->
      <g fill="#ffd9a0" stroke="#d2600a" stroke-width="2.8" stroke-linejoin="round"><path d="M 28.0 115.6 Q 28.0 100.6 40.0 100.6 Q 52.0 100.6 52.0 115.6 Q 40.0 119.4 28.0 115.6 Z" /><path d="M 39.5 82.0 Q 39.5 65.2 53.0 65.2 Q 66.5 65.2 66.5 82.0 Q 53.0 86.4 39.5 82.0 Z" /><path d="M 60.5 43.8 Q 60.5 28.1 73.0 28.1 Q 85.5 28.1 85.5 43.8 Q 73.0 47.8 60.5 43.8 Z" /><path d="M 114.5 39.8 Q 114.5 24.1 127.0 24.1 Q 139.5 24.1 139.5 39.8 Q 127.0 43.8 114.5 39.8 Z" /><path d="M 133.5 78.0 Q 133.5 61.2 147.0 61.2 Q 160.5 61.2 160.5 78.0 Q 147.0 82.4 133.5 78.0 Z" /><path d="M 149.0 113.6 Q 149.0 98.6 161.0 98.6 Q 173.0 98.6 173.0 113.6 Q 161.0 117.4 149.0 113.6 Z" /></g>
      <g fill="#fff4e3"><ellipse cx="35.2" cy="106.6" rx="3.4" ry="1.6" transform="rotate(-20 35.2 106.6)" /><ellipse cx="47.6" cy="71.9" rx="3.8" ry="1.8" transform="rotate(-20 47.6 71.9)" /><ellipse cx="68.0" cy="34.4" rx="3.5" ry="1.6" transform="rotate(-20 68.0 34.4)" /><ellipse cx="122.0" cy="30.4" rx="3.5" ry="1.6" transform="rotate(-20 122.0 30.4)" /><ellipse cx="141.6" cy="67.9" rx="3.8" ry="1.8" transform="rotate(-20 141.6 67.9)" /><ellipse cx="156.2" cy="104.6" rx="3.4" ry="1.6" transform="rotate(-20 156.2 104.6)" /></g>
      <!-- her cap, with her face -->
      <path d="M 70 96 Q 68 57 100 57 Q 132 57 130 96 Q 100 108 70 96 Z" fill="#ffd9a0" stroke="#d2600a" stroke-width="4" stroke-linejoin="round" />
      <ellipse cx="85" cy="68" rx="7" ry="3.4" fill="#fff4e3" transform="rotate(-22 85 68)" />
      <g class="face"><circle cx="91" cy="82.0" r="4.8" fill="#6b2c05" /><circle cx="109" cy="82.0" r="4.8" fill="#6b2c05" /><circle cx="92.6" cy="80.4" r="1.7" fill="white" /><circle cx="110.6" cy="80.4" r="1.7" fill="white" /><ellipse cx="83.5" cy="90.5" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><ellipse cx="116.5" cy="90.5" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><path d="M96 90.5 Q100 95 104 90.5" stroke="#6b2c05" stroke-width="2.6" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore (a basidiospore) -->
      <circle cx="100" cy="100" r="42" fill="#ffd9a0" stroke="#d2600a" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#fff4e3" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#6b2c05')}
    `,
  },
  // Bea: Batrachochytrium dendrobatidis, the frog chytrid ("Bd"), one of
  // the only fungi that swim: a round spore with a long, wavy tail and a
  // fat droplet inside. In the dish her spore settles into round pods that
  // burst into little swimmers (see mold.js).
  {
    id: 'bea',
    name: 'Bea',
    looks: 'an orchid Batrachochytrium dendrobatidis chytrid: a round, swimming spore with a long, wavy tail and a little fat droplet inside',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her tail (flagellum), the one thing that lets her swim -->
      <path d="M 118 114 C 132 132 112 142 128 158 C 142 172 160 160 172 178" fill="none" stroke="#9d1fa8" stroke-width="5.5" stroke-linecap="round" />
      <!-- water bubbles -->
      <g fill="none" stroke="#c98bd1" stroke-width="2"><circle cx="152" cy="52" r="6" /><circle cx="166" cy="76" r="3.5" /><circle cx="40" cy="138" r="4.5" /></g>
      <!-- her round body, with a fat droplet inside -->
      <circle cx="92" cy="86" r="42" fill="#f3d6f7" stroke="#9d1fa8" stroke-width="4" />
      <circle cx="114" cy="66" r="9.5" fill="#e2a6ea" />
      <circle cx="111" cy="63" r="2.6" fill="#ffffff" opacity="0.8" />
      <ellipse cx="72" cy="64" rx="9" ry="4.5" fill="#ffffff" transform="rotate(-28 72 64)" />
      <!-- her own face, sized to fit her round body -->
      <g class="face"><circle cx="81" cy="92" r="5.5" fill="#4f0b55" /><circle cx="101" cy="92" r="5.5" fill="#4f0b55" /><circle cx="82.8" cy="90.2" r="1.9" fill="white" /><circle cx="102.8" cy="90.2" r="1.9" fill="white" /><ellipse cx="72" cy="102" rx="5" ry="2.9" fill="#f9a8d4" opacity="0.95" /><ellipse cx="110" cy="102" rx="5" ry="2.9" fill="#f9a8d4" opacity="0.95" /><path d="M86 102 Q91 107.5 96 102" stroke="#4f0b55" stroke-width="2.8" fill="none" stroke-linecap="round" /></g>
    `,
    // Her tail sticks out behind her, past the edge of her drawing
    // (styles.css lets it show), so it doesn't make her body bigger.
    dishArt: `
      <path class="tail" d="M 58 104 C 46 96 38 116 26 106 C 16 98 8 112 -2 104" fill="none" stroke="#9d1fa8" stroke-width="6" stroke-linecap="round" />
      <circle cx="100" cy="100" r="42" fill="#f3d6f7" stroke="#9d1fa8" stroke-width="4" />
      <circle cx="120" cy="80" r="9" fill="#e2a6ea" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#ffffff" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#4f0b55')}
    `,
  },
  // Claudia: Cladochytrium replicatum, a pond chytrid. Dish play like Bea.
  {
    id: 'claudia',
    name: 'Claudia',
    looks: 'a violet Cladochytrium chytrid: a round spore pod with a little spout, sitting on a creeping thread with more small pods along it',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
  <!-- rhizoids -->
  <path class="bleed" d="M 52 149 Q 48.3 154.9 48.4 162.5 M 124 152 Q 123.7 159.5 127.9 166.5" fill="none" stroke="#6823c7" stroke-width="2.60" stroke-linecap="round" />
  <path class="bleed" d="M 48.4 162.5 Q 47.8 167.4 50.2 172.1 M 48.4 162.5 Q 44.6 165.1 42.8 169.7 M 127.9 166.5 Q 130 171.3 134.7 174.4 M 127.9 166.5 Q 125.8 170.9 126.5 176.1" fill="none" stroke="#6823c7" stroke-width="1.56" stroke-linecap="round" />
  <path class="bleed" d="M 50.2 172.1 Q 51.3 175.4 54.3 177.7 M 50.2 172.1 Q 48.7 174.9 48.9 178.4 M 42.8 169.7 Q 41.2 172.5 41.4 175.9 M 42.8 169.7 Q 39.9 170.3 37.6 172.6 M 134.7 174.4 Q 137.5 176.8 141.5 177.4 M 134.7 174.4 Q 134.8 177.9 136.8 180.9 M 126.5 176.1 Q 126.6 179.6 128.6 182.6 M 126.5 176.1 Q 124.2 178.3 123.3 181.6" fill="none" stroke="#6823c7" stroke-width="0.94" stroke-linecap="round" />
  <path class="bleed" d="M 170 149 Q 167.7 154.6 169 161" fill="none" stroke="#6823c7" stroke-width="2.20" stroke-linecap="round" />
  <path class="bleed" d="M 169 161 Q 169.2 165.1 171.9 168.8 M 169 161 Q 166.2 163.7 165.3 167.8" fill="none" stroke="#6823c7" stroke-width="1.32" stroke-linecap="round" />
  <path class="bleed" d="M 171.9 168.8 Q 173.4 171.4 176.2 172.9 M 171.9 168.8 Q 171 171.4 171.7 174.3 M 165.3 167.8 Q 164.4 170.4 165.1 173.3 M 165.3 167.8 Q 163 168.8 161.4 171" fill="none" stroke="#6823c7" stroke-width="0.79" stroke-linecap="round" />
  <!-- rhizomycelium: outline, then fill -->
  <path class="bleed" d="M 14 150 C 40 142 62 156 86 149 C 106 143 122 156 148 150 C 164 146 176 152 188 148" fill="none" stroke="#6823c7" stroke-width="8" stroke-linecap="round" />
  <path class="bleed" d="M 14 150 C 40 142 62 156 86 149 C 106 143 122 156 148 150 C 164 146 176 152 188 148" fill="none" stroke="#e9dff6" stroke-width="3.6" stroke-linecap="round" />
  <!-- spindle swelling -->
  <ellipse cx="148" cy="150" rx="9" ry="5.5" fill="#e9dff6" stroke="#6823c7" stroke-width="3" transform="rotate(-8 148 150)" />
  <!-- side pods -->
  <circle cx="34" cy="134" r="11" fill="#b493e6" stroke="#6823c7" stroke-width="3" />
  <circle cx="174" cy="136" r="9" fill="#b493e6" stroke="#6823c7" stroke-width="3" />
  <!-- spout -->
  <path d="M 127 71 L 137 61" fill="none" stroke="#6823c7" stroke-width="15" stroke-linecap="round" />
  <path d="M 127 71 L 137 61" fill="none" stroke="#e9dff6" stroke-width="7" stroke-linecap="round" />
  <!-- main pod -->
  <circle cx="98" cy="100" r="46" fill="#e9dff6" stroke="#6823c7" stroke-width="4" />
  ${face(98, 100, '#33105f')}
    `,
    // Tail overflows, like Bea's (see styles.css).
    dishArt: `
      <path class="tail" d="M 58 104 C 46 96 38 116 26 106 C 16 98 8 112 -2 104" fill="none" stroke="#6823c7" stroke-width="6" stroke-linecap="round" />
      <circle cx="100" cy="100" r="42" fill="#e9dff6" stroke="#6823c7" stroke-width="4" />
      ${face(100, 104, '#33105f')}
    `,
  },
  // Ember: Neurospora intermedia, the fire mold that blooms on burnt
  // sugarcane: her face on a slightly wider stretch of stalk, which splits
  // above into uneven branches carrying chains of orange spores at different
  // heights, fading to gold like flames. In the dish she
  // plays like Fumi (see mold.js), but her colonies grow faster and bigger.
  {
    id: 'ember',
    name: 'Ember',
    looks: 'an orange Neurospora intermedia mold: a stalk that splits into uneven branches, carrying chains of orange spores like flames',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her thread along the agar, her stalk, and the uneven branches it splits into above her face -->
      <path d="M 28 182 C 58 176 80 186 100 180 C 122 174 144 184 172 178 M 100 180 L 100 160" fill="none" stroke="#e0421b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 112 C 100 102 101 94 100 86 C 99 80 100 75 101 70 M 100 102 C 92 99 84 96 76 93 C 70 91 65 89 60 86 M 99 86 C 95 82 90 78 86 73 M 100 94 C 109 90 117 86 124 79 C 128 75 131 72 134 68 M 120 85 C 126 88 132 90 138 91" fill="none" stroke="#e0421b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 28 182 C 58 176 80 186 100 180 C 122 174 144 184 172 178 M 100 180 L 100 160" fill="none" stroke="#ffe1bf" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 112 C 100 102 101 94 100 86 C 99 80 100 75 101 70 M 100 102 C 92 99 84 96 76 93 C 70 91 65 89 60 86 M 99 86 C 95 82 90 78 86 73 M 100 94 C 109 90 117 86 124 79 C 128 75 131 72 134 68 M 120 85 C 126 88 132 90 138 91" fill="none" stroke="#ffe1bf" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <!-- chains of orange spores on the branches, at different heights, fading to gold like flames -->
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="104.1" cy="28.4" r="3.2" fill="#ffd88a" /><circle cx="104.4" cy="33.2" r="3.2" fill="#ffcf82" /><circle cx="104.9" cy="38.0" r="3.6" fill="#ffc67a" /><circle cx="104.5" cy="43.4" r="4.1" fill="#ffbd72" /><circle cx="102.9" cy="49.3" r="4.6" fill="#ffb46a" /><circle cx="101.4" cy="56.1" r="5.3" fill="#ffab62" /><circle cx="101.2" cy="64.0" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="80.0" cy="36.5" r="3.2" fill="#ffd88a" /><circle cx="80.4" cy="41.3" r="3.6" fill="#ffcd80" /><circle cx="81.9" cy="46.5" r="4.1" fill="#ffc277" /><circle cx="83.3" cy="52.4" r="4.6" fill="#ffb86d" /><circle cx="83.7" cy="59.4" r="5.3" fill="#ffad64" /><circle cx="84.1" cy="67.3" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="43.4" cy="53.7" r="3.2" fill="#ffd88a" /><circle cx="43.7" cy="58.5" r="3.6" fill="#ffcd80" /><circle cx="44.7" cy="63.8" r="4.1" fill="#ffc277" /><circle cx="47.6" cy="69.2" r="4.6" fill="#ffb86d" /><circle cx="51.9" cy="74.7" r="5.3" fill="#ffad64" /><circle cx="56.5" cy="81.1" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="142.8" cy="32.1" r="3.2" fill="#ffd88a" /><circle cx="142.8" cy="36.9" r="3.6" fill="#ffcd80" /><circle cx="141.4" cy="42.1" r="4.1" fill="#ffc277" /><circle cx="139.1" cy="47.8" r="4.6" fill="#ffb86d" /><circle cx="137.3" cy="54.5" r="5.3" fill="#ffad64" /><circle cx="136.1" cy="62.4" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="158.7" cy="67.6" r="3.6" fill="#ffd88a" /><circle cx="157.5" cy="72.9" r="4.1" fill="#ffca7e" /><circle cx="154.5" cy="78.2" r="4.6" fill="#ffbd72" /><circle cx="149.3" cy="82.9" r="5.3" fill="#ffb066" /><circle cx="142.9" cy="87.6" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="67.3" cy="65.7" r="4.1" fill="#ffd88a" /><circle cx="69.2" cy="71.5" r="4.6" fill="#ffc67a" /><circle cx="71.2" cy="78.2" r="5.3" fill="#ffb46a" /><circle cx="72.2" cy="86.1" r="6.0" fill="#ffa25a" /></g>
      <g stroke="#e0421b" stroke-width="1.8"><circle cx="123.4" cy="54.2" r="4.1" fill="#ffd88a" /><circle cx="122.2" cy="60.2" r="4.6" fill="#ffc67a" /><circle cx="122.1" cy="67.2" r="5.3" fill="#ffb46a" /><circle cx="122.2" cy="75.1" r="6.0" fill="#ffa25a" /></g>
      <!-- a slightly wider stretch of stalk, with her face -->
      <rect x="81" y="110" width="38" height="52" rx="17" fill="#ffe1bf" stroke="#e0421b" stroke-width="4" />
      <ellipse cx="90" cy="121" rx="5" ry="2.6" fill="#ffffff" transform="rotate(-25 90 121)" />
      <g class="face"><circle cx="92.5" cy="135" r="4.4" fill="#6e1a06" /><circle cx="107.5" cy="135" r="4.4" fill="#6e1a06" /><circle cx="94" cy="133.5" r="1.5" fill="white" /><circle cx="109" cy="133.5" r="1.5" fill="white" /><ellipse cx="87" cy="144" rx="3.8" ry="2.3" fill="#f9a8d4" opacity="0.95" /><ellipse cx="113" cy="144" rx="3.8" ry="2.3" fill="#f9a8d4" opacity="0.95" /><path d="M96.5 144 Q100 148 103.5 144" stroke="#6e1a06" stroke-width="2.6" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round orange spore (a conidium) -->
      <circle cx="100" cy="100" r="42" fill="#ffd2a6" stroke="#e0421b" stroke-width="4" />
      <ellipse cx="82" cy="80" rx="9" ry="5" fill="#fff4ea" transform="rotate(-25 82 80)" />
      ${face(100, 104, '#6e1a06')}
    `,
  },
  // Quinn: Fusarium venenatum, the fungus in Quorn: her face on a slightly
  // thicker stretch of stem, topped with a loose bunch of long, curved,
  // canoe-shaped spores split into cells. In the dish she plays like Fumi
  // (see mold.js), but some of her disks have no zone: she's resistant.
  {
    id: 'quinn',
    name: 'Quinn',
    looks: 'a magenta Fusarium venenatum mold: a stem topped with a loose bunch of long, curved, canoe-shaped spores, each split into cells',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her thread along the agar, and her stem -->
      <path d="M 24 178 C 54 171 80 183 100 176 C 122 169 146 181 176 172 M 100 176 L 100 162 M 100 110 L 100 98" fill="none" stroke="#b3207f" stroke-width="7" stroke-linecap="round" />
      <path d="M 24 178 C 54 171 80 183 100 176 C 122 169 146 181 176 172 M 100 176 L 100 162 M 100 110 L 100 98" fill="none" stroke="#f9d6ec" stroke-width="3.6" stroke-linecap="round" />
      <!-- a loose bunch of long, curved spores (macroconidia) growing from the top of her stem, each split into cells by thin walls -->
      <g transform="translate(100.0 99.0) rotate(-140)"><path d="M 0 0 Q 28.0 -25.6 56 0 Q 28.0 1.5999999999999996 0 0 Z" fill="#fdeef6" /><line x1="11.2" y1="-8.2" x2="11.2" y2="0.5" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-14.4 11.2 -3.8)" /><line x1="22.4" y1="-12.3" x2="22.4" y2="0.8" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-4.9 22.4 -5.8)" /><line x1="33.6" y1="-12.3" x2="33.6" y2="0.8" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(4.9 33.6 -5.8)" /><line x1="44.8" y1="-8.2" x2="44.8" y2="0.5" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(14.4 44.8 -3.8)" /><path d="M 0 0 Q 28.0 -25.6 56 0 Q 28.0 1.5999999999999996 0 0 Z" fill="none" stroke="#b3207f" stroke-width="2.2" stroke-linejoin="round" /></g>
      <g transform="translate(100.0 99.0) rotate(-38)"><path d="M 0 0 Q 27.0 -19.2 54 0 Q 27.0 7.199999999999999 0 0 Z" fill="#fdeef6" /><line x1="10.8" y1="-6.1" x2="10.8" y2="2.3" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-7.6 10.8 -1.9)" /><line x1="21.6" y1="-9.2" x2="21.6" y2="3.5" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-2.5 21.6 -2.9)" /><line x1="32.4" y1="-9.2" x2="32.4" y2="3.5" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(2.5 32.4 -2.9)" /><line x1="43.2" y1="-6.1" x2="43.2" y2="2.3" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(7.6 43.2 -1.9)" /><path d="M 0 0 Q 27.0 -19.2 54 0 Q 27.0 7.199999999999999 0 0 Z" fill="none" stroke="#b3207f" stroke-width="2.2" stroke-linejoin="round" /></g>
      <g transform="translate(100.0 99.0) rotate(-114)"><path d="M 0 0 Q 34.0 -26.4 68 0 Q 34.0 2.4000000000000004 0 0 Z" fill="#fdeef6" /><line x1="11.3" y1="-7.3" x2="11.3" y2="0.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-13.2 11.3 -3.3)" /><line x1="22.7" y1="-11.7" x2="22.7" y2="1.1" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-6.7 22.7 -5.3)" /><line x1="34.0" y1="-13.2" x2="34.0" y2="1.2" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-0.0 34.0 -6.0)" /><line x1="45.3" y1="-11.7" x2="45.3" y2="1.1" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(6.7 45.3 -5.3)" /><line x1="56.7" y1="-7.3" x2="56.7" y2="0.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(13.2 56.7 -3.3)" /><path d="M 0 0 Q 34.0 -26.4 68 0 Q 34.0 2.4000000000000004 0 0 Z" fill="none" stroke="#b3207f" stroke-width="2.2" stroke-linejoin="round" /></g>
      <g transform="translate(100.0 99.0) rotate(-63)"><path d="M 0 0 Q 33.0 -22 66 0 Q 33.0 6 0 0 Z" fill="#fdeef6" /><line x1="11.0" y1="-6.1" x2="11.0" y2="1.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-9.2 11.0 -2.2)" /><line x1="22.0" y1="-9.8" x2="22.0" y2="2.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-4.6 22.0 -3.6)" /><line x1="33.0" y1="-11.0" x2="33.0" y2="3.0" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-0.0 33.0 -4.0)" /><line x1="44.0" y1="-9.8" x2="44.0" y2="2.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(4.6 44.0 -3.6)" /><line x1="55.0" y1="-6.1" x2="55.0" y2="1.7" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(9.2 55.0 -2.2)" /><path d="M 0 0 Q 33.0 -22 66 0 Q 33.0 6 0 0 Z" fill="none" stroke="#b3207f" stroke-width="2.2" stroke-linejoin="round" /></g>
      <g transform="translate(100.0 99.0) rotate(-88)"><path d="M 0 0 Q 37.0 -24.4 74 0 Q 37.0 4.4 0 0 Z" fill="#fdeef6" /><line x1="10.6" y1="-6.0" x2="10.6" y2="1.1" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-10.9 10.6 -2.4)" /><line x1="21.1" y1="-10.0" x2="21.1" y2="1.8" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-6.6 21.1 -4.1)" /><line x1="31.7" y1="-12.0" x2="31.7" y2="2.2" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(-2.2 31.7 -4.9)" /><line x1="42.3" y1="-12.0" x2="42.3" y2="2.2" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(2.2 42.3 -4.9)" /><line x1="52.9" y1="-10.0" x2="52.9" y2="1.8" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(6.6 52.9 -4.1)" /><line x1="63.4" y1="-6.0" x2="63.4" y2="1.1" stroke="#d0569f" stroke-width="1.8" stroke-linecap="round" transform="rotate(10.9 63.4 -2.4)" /><path d="M 0 0 Q 37.0 -24.4 74 0 Q 37.0 4.4 0 0 Z" fill="none" stroke="#b3207f" stroke-width="2.2" stroke-linejoin="round" /></g>
      <!-- a slightly thicker stretch of stem, with her face -->
      <rect x="81" y="108" width="38" height="56" rx="17" fill="#f9d6ec" stroke="#b3207f" stroke-width="4" />
      <ellipse cx="90" cy="119" rx="5" ry="2.6" fill="#ffffff" transform="rotate(-25 90 119)" />
      <g class="face"><circle cx="92.5" cy="135" r="4.4" fill="#5a0b3e" /><circle cx="107.5" cy="135" r="4.4" fill="#5a0b3e" /><circle cx="94" cy="133.5" r="1.5" fill="white" /><circle cx="109" cy="133.5" r="1.5" fill="white" /><ellipse cx="87" cy="144" rx="3.8" ry="2.3" fill="#f9a8d4" opacity="0.95" /><ellipse cx="113" cy="144" rx="3.8" ry="2.3" fill="#f9a8d4" opacity="0.95" /><path d="M96.5 144 Q100 148 103.5 144" stroke="#5a0b3e" stroke-width="2.6" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one curved, canoe-shaped spore, split into cells -->
      <path d="M 52 114 Q 100 30 148 114 Q 100 98 52 114 Z" fill="#f9d6ec" stroke="#b3207f" stroke-width="4" stroke-linejoin="round" />
      <g stroke="#d0569f" stroke-width="2.2" stroke-linecap="round" opacity="0.7"><line x1="66" y1="94" x2="66" y2="108" /><line x1="134" y1="94" x2="134" y2="108" /></g>
      ${face(100, 85, '#5a0b3e')}
    `,
  },
  // Inka: Coprinus comatus, the shaggy ink cap: a tall, shaggy white bell
  // cap on a slim stem with a ring, its bottom edge melting into black ink
  // that drips off. In the dish she plays like Fumi (see mold.js), and her
  // full-grown colonies melt into ink.
  {
    id: 'inka',
    name: 'Inka',
    looks: 'a white Coprinus comatus mushroom, the shaggy ink cap: a tall, shaggy bell cap on a slim stem, its edge melting into dripping black ink',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her slim stem, with a little ring -->
      <path d="M 92 132 L 90 182 Q 100 186 110 182 L 108 132 Z" fill="#fbfbfd" stroke="#2b2d3a" stroke-width="3.5" stroke-linejoin="round" />
      <ellipse cx="100" cy="150" rx="12" ry="3.5" fill="#fbfbfd" stroke="#2b2d3a" stroke-width="2.5" />
      <!-- her tall, shaggy bell cap -->
      <path d="M 62 128 C 56 90 62 38 100 26 C 138 38 144 90 138 128 Z" fill="#fbfbfd" stroke="#2b2d3a" stroke-width="4" stroke-linejoin="round" />
      <g fill="none" stroke="#9a9cab" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M 85 48 Q 90 47 93 41 Q 95 38 92 38" /><path d="M 115 48 Q 110 47 107 41 Q 105 38 108 38" /><path d="M 74 64 Q 79 63 82 57 Q 84 54 81 54" /><path d="M 95 62 Q 100 61 103 55 Q 105 52 102 52" /><path d="M 126 64 Q 121 63 118 57 Q 116 54 119 54" /><path d="M 69 84 Q 74 83 77 77 Q 79 74 76 74" /><path d="M 131 84 Q 126 83 123 77 Q 121 74 124 74" /><path d="M 67 110 Q 72 109 75 103 Q 77 100 74 100" /><path d="M 133 110 Q 128 109 125 103 Q 123 100 126 100" /><path d="M 79 118 Q 84 117 87 111 Q 89 108 86 108" /><path d="M 121 118 Q 116 117 113 111 Q 111 108 114 108" /></g>
      <!-- the edge of her cap melting into black ink, with drips -->
      <path d="M 61 120 Q 70 126 78 119 Q 86 127 94 120 Q 102 128 110 120 Q 118 127 126 119 Q 133 126 139 120 L 138 128 Q 100 136 62 128 Z" fill="#22232e" stroke="#2b2d3a" stroke-width="3" stroke-linejoin="round" />
      <path d="M 70 129 C 71 135 73.8 137.2 73.8 141 A 3.8 3.8 0 0 1 66.2 141 C 66.2 137.2 69 135 70 129 Z" fill="#22232e" />
      <path d="M 119 133 C 120 139 123.4 140.6 123.4 145 A 4.4 4.4 0 0 1 114.6 145 C 114.6 140.6 118 139 119 133 Z" fill="#22232e" />
      <path d="M 132 127 C 133 133 135.2 135.8 135.2 139 A 3.2 3.2 0 0 1 128.8 139 C 128.8 135.8 131 133 132 127 Z" fill="#22232e" />
      <g class="face"><circle cx="91" cy="92" r="5" fill="#1a1b24" /><circle cx="109" cy="92" r="5" fill="#1a1b24" /><circle cx="92.7" cy="90.3" r="1.8" fill="white" /><circle cx="110.7" cy="90.3" r="1.8" fill="white" /><ellipse cx="82" cy="102" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><ellipse cx="118" cy="102" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><path d="M95.5 101.5 Q100 106 104.5 101.5" stroke="#1a1b24" stroke-width="2.7" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, dark, oval spore -->
      <ellipse cx="100" cy="100" rx="44" ry="38" fill="#e4e5ec" stroke="#2b2d3a" stroke-width="4" />
      ${face(100, 102, '#1a1b24')}
    `,
  },
  // Poppy: Rhizopus stolonifer, the black bread mold: runners arching along
  // the agar with root tufts where they touch down, and tall stalks topped
  // with black pinhead spore pods, her face on a pale young one. In the
  // dish she plays like Fumi (see mold.js), and her colonies fill with tiny
  // dark gray pinheads.
  {
    id: 'poppy',
    name: 'Poppy',
    looks: 'a Rhizopus stolonifer bread mold: arching runners with root tufts, and tall stalks topped with round black pinhead spore pods',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her runners (stolons) arching along the agar, with root tufts (rhizoids) where they touch down, and tall stalks -->
      <path d="M 62 176 l -6 8 M 62 176 l 0 9 M 62 176 l 6 8 M 138 176 l -6 8 M 138 176 l 0 9 M 138 176 l 6 8" fill="none" stroke="#3a2f28" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 62 176 l -6 8 M 62 176 l 0 9 M 62 176 l 6 8 M 138 176 l -6 8 M 138 176 l 0 9 M 138 176 l 6 8" fill="none" stroke="#fffaf0" stroke-width="1.0" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 20 176 C 34 158 52 158 62 176 C 74 150 120 150 138 176 C 148 160 166 160 180 172" fill="none" stroke="#3a2f28" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 20 176 C 34 158 52 158 62 176 C 74 150 120 150 138 176 C 148 160 166 160 180 172" fill="none" stroke="#fffaf0" stroke-width="3.0" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 62 174 C 60 140 56 112 48 86 M 62 174 C 62 150 60 136 62 122 M 62 174 C 70 160 76 150 80 142 M 138 174 C 140 140 144 112 152 86 M 138 174 C 138 150 140 136 138 122 M 138 174 C 130 160 124 150 120 142 M 100 156 L 100 116" fill="none" stroke="#3a2f28" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 62 174 C 60 140 56 112 48 86 M 62 174 C 62 150 60 136 62 122 M 62 174 C 70 160 76 150 80 142 M 138 174 C 140 140 144 112 152 86 M 138 174 C 138 150 140 136 138 122 M 138 174 C 130 160 124 150 120 142 M 100 156 L 100 116" fill="none" stroke="#fffaf0" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <!-- round black pinhead spore pods (sporangia) -->
      <circle cx="48" cy="77" r="11" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="44.1" cy="73.2" r="2.4" fill="#ffffff" opacity="0.5" />
      <circle cx="62" cy="114" r="9" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="58.9" cy="110.8" r="2.0" fill="#ffffff" opacity="0.5" />
      <circle cx="82" cy="136" r="7.5" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="79.4" cy="133.4" r="1.6" fill="#ffffff" opacity="0.5" />
      <circle cx="152" cy="77" r="11" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="148.2" cy="73.2" r="2.4" fill="#ffffff" opacity="0.5" />
      <circle cx="138" cy="114" r="9" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="134.8" cy="110.8" r="2.0" fill="#ffffff" opacity="0.5" />
      <circle cx="118" cy="136" r="7.5" fill="#2c2420" stroke="#3a2f28" stroke-width="3" />
      <circle cx="115.4" cy="133.4" r="1.6" fill="#ffffff" opacity="0.5" />
      <!-- her pod: a young one, still pale, with her face -->
      <circle cx="100" cy="92" r="26" fill="#efe2cc" stroke="#3a2f28" stroke-width="4" />
      <g class="face"><circle cx="91" cy="90" r="4.8" fill="#241c17" /><circle cx="109" cy="90" r="4.8" fill="#241c17" /><circle cx="92.6" cy="88.4" r="1.7" fill="white" /><circle cx="110.6" cy="88.4" r="1.7" fill="white" /><ellipse cx="83" cy="99.5" rx="4.4" ry="2.5" fill="#f9a8d4" opacity="0.95" /><ellipse cx="117" cy="99.5" rx="4.4" ry="2.5" fill="#f9a8d4" opacity="0.95" /><path d="M96 99.5 Q100 104 104 99.5" stroke="#241c17" stroke-width="2.6" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#efe2cc" stroke="#3a2f28" stroke-width="4" />
      ${face(100, 104, '#241c17')}
    `,
  },
  // Luna: Panellus stipticus, the bitter oyster, a mushroom that glows in
  // the dark: little kidney-shaped shelves on short side attachments,
  // sticking out from an upright bit of dead wood, with glowing gills
  // underneath and her face on the biggest shelf, out front. In the dish she plays like Fumi (see mold.js), and her
  // colonies take on a soft glow as they ripen.
  {
    id: 'luna',
    name: 'Luna',
    looks: 'a chartreuse Panellus stipticus mushroom, the bitter oyster: little shelf-shaped caps sticking out from dead wood, with glowing gills underneath',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <circle cx="100" cy="104" r="70" fill="#d4f58a" opacity="0.2" />
      <!-- the upright bit of dead wood she grows on -->
      <path class="bleed" d="M 84 186 L 86 40 Q 86 28 100 28 Q 114 28 114 40 L 116 186 Z" fill="#e3efc2" stroke="#6a8f10" stroke-width="3.5" stroke-linejoin="round" />
      <ellipse cx="100" cy="36" rx="14" ry="5" fill="#e3efc2" stroke="#6a8f10" stroke-width="2.5" />
      <path d="M 94 56 L 95 92 M 106 120 L 107 160 M 93 140 L 93 172" stroke="#6a8f10" stroke-width="1.6" stroke-linecap="round" opacity="0.4" />
      <!-- little shelves sticking out from both sides at different heights -->
      <g transform="translate(115 56) scale(1 1)"><path d="M 0 4 Q 18.7 18.0 34.0 2 Q 18.7 8 0 4 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.2" stroke-linejoin="round" /><path d="M 3 5 L 4.6 5.8 M 3 5 L 9.1 7.9 M 3 5 L 13.5 9.1 M 3 5 L 17.9 9.3 M 3 5 L 22.0 8.6 M 3 5 L 26.1 6.9 M 3 5 L 30.1 4.3 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" /><path d="M 0 -3 C 6.8 -18.0 25.5 -18.0 34.0 2 Q 18.7 8 0 4 Q 3 0.5 0 -3 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3" stroke-linejoin="round" /></g>
      <g transform="translate(86 74) scale(-1 1)"><path d="M 0 4 Q 24.2 20.0 44.0 2 Q 24.2 8 0 4 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.2" stroke-linejoin="round" /><path d="M 3 5 L 6.0 6.3 M 3 5 L 11.8 8.7 M 3 5 L 17.5 10.0 M 3 5 L 23.1 10.3 M 3 5 L 28.5 9.5 M 3 5 L 33.8 7.7 M 3 5 L 39.0 4.8 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" /><path d="M 0 -3 C 3.5 -20.9 22.0 -14.2 34.3 -8.0 C 46.0 -6.8 49.0 1 43.0 4 Q 24.2 8 0 4 Q 3 0.5 0 -3 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3" stroke-linejoin="round" /></g>
      <g transform="translate(115 98) scale(1 1)"><path d="M 0 4 Q 26.4 22.0 48.0 2 Q 26.4 8 0 4 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.2" stroke-linejoin="round" /><path d="M 3 5 L 6.5 6.7 M 3 5 L 12.9 9.4 M 3 5 L 19.1 11.0 M 3 5 L 25.2 11.3 M 3 5 L 31.1 10.5 M 3 5 L 36.9 8.4 M 3 5 L 42.5 5.2 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" /><path d="M 0 -3 C 3.8 -22.0 24.0 -15.0 37.4 -8.4 C 50.0 -7.2 53.0 1 47.0 4 Q 26.4 8 0 4 Q 3 0.5 0 -3 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3" stroke-linejoin="round" /></g>
      <g transform="translate(86 140) scale(-1 1)"><path d="M 0 4 Q 24.2 22.0 44.0 2 Q 24.2 8 0 4 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.2" stroke-linejoin="round" /><path d="M 3 5 L 6.0 6.7 M 3 5 L 11.8 9.4 M 3 5 L 17.5 11.0 M 3 5 L 23.1 11.3 M 3 5 L 28.5 10.5 M 3 5 L 33.8 8.4 M 3 5 L 39.0 5.2 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" /><path d="M 0 -3 C 8.8 -22.0 33.0 -22.0 44.0 2 Q 24.2 8 0 4 Q 3 0.5 0 -3 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3" stroke-linejoin="round" /></g>
      <g transform="translate(116 156) scale(1 1)"><path d="M 0 4 Q 20.9 18.0 38.0 2 Q 20.9 8 0 4 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.2" stroke-linejoin="round" /><path d="M 3 5 L 5.2 5.8 M 3 5 L 10.2 7.9 M 3 5 L 15.1 9.1 M 3 5 L 20.0 9.3 M 3 5 L 24.6 8.6 M 3 5 L 29.2 6.9 M 3 5 L 33.7 4.3 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" /><path d="M 0 -3 C 3.0 -17.6 19.0 -12.0 29.6 -6.7 C 40.0 -5.8 43.0 1 37.0 4 Q 20.9 8 0 4 Q 3 0.5 0 -3 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3" stroke-linejoin="round" /></g>
      <!-- her shelf, the biggest, growing out toward you from the front of the wood -->
      <path d="M 63.0 137.0 Q 100.0 151.0 137.0 137.0 Q 100.0 141.0 63.0 137.0 Z" fill="#c6f07a" stroke="#6a8f10" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M 85.0 140.0 L 67.5 142.5 M 88.0 140.0 L 74.0 143.4 M 91.0 140.0 L 80.5 144.3 M 94.0 140.0 L 87.0 145.2 M 97.0 140.0 L 93.5 146.1 M 100.0 140.0 L 100.0 147.0 M 103.0 140.0 L 106.5 146.1 M 106.0 140.0 L 113.0 145.2 M 109.0 140.0 L 119.5 144.3 M 112.0 140.0 L 126.0 143.4 M 115.0 140.0 L 132.5 142.5 " stroke="#6a8f10" stroke-width="0.9" stroke-linecap="round" opacity="0.5" />
      <path d="M 94.0 93.0 C 59.0 87.0 49.2 128.0 63.0 137.0 Q 100.0 141.0 137.0 137.0 C 150.8 128.0 141.0 87.0 106.0 93.0 Q 100.0 100.0 94.0 93.0 Z" fill="#f1fad9" stroke="#6a8f10" stroke-width="3.5" stroke-linejoin="round" />
      <g class="face"><circle cx="91" cy="116" r="4.8" fill="#34470a" /><circle cx="109" cy="116" r="4.8" fill="#34470a" /><circle cx="92.6" cy="114.4" r="1.7" fill="white" /><circle cx="110.6" cy="114.4" r="1.7" fill="white" /><ellipse cx="82" cy="125" rx="4.4" ry="2.5" fill="#f9a8d4" opacity="0.95" /><ellipse cx="118" cy="125" rx="4.4" ry="2.5" fill="#f9a8d4" opacity="0.95" /><path d="M96 125 Q100 129.5 104 125" stroke="#34470a" stroke-width="2.6" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#f1fad9" stroke="#6a8f10" stroke-width="4" />
      ${face(100, 104, '#34470a')}
    `,
  },
  // Opal: Pleurotus ostreatus, the oyster mushroom, which also catches
  // roundworms: wide, pearly shelves growing in tiers out of the side of a
  // tree trunk, with gills underneath and her face on the biggest one. In
  // the dish she plays like Fumi (see mold.js), and her colonies take on a
  // pearly sheen.
  {
    id: 'opal',
    name: 'Opal',
    looks: 'a pearly Pleurotus ostreatus mushroom, the oyster mushroom: wide shelves growing in tiers out of the side of a tree trunk',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- the side of the tree trunk she grows from -->
      <path class="bleed" d="M 24 22 Q 22 16 30 16 L 52 16 Q 58 60 53 100 Q 48 140 56 182 Q 56 188 50 188 L 30 188 Q 24 188 24 182 Z" fill="#e3ddd8" stroke="#5f5660" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M 34 32 Q 38 60 35 90 M 42 104 Q 46 130 41 160 M 31 120 L 32 142" stroke="#5f5660" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.4" />
      <!-- her wide, overlapping oyster shelves, in tiers -->
      <g transform="translate(52 156)"><path d="M 2 5.7 Q 45.0 27.7 86.0 7.7 L 86.0 7.7 Z" fill="#e6dfe1" stroke="#5f5660" stroke-width="2.4" stroke-linejoin="round" /><path d="M 4 6.7 L 9.0 8.2 M 4 6.7 L 17.8 11.3 M 4 6.7 L 26.6 13.6 M 4 6.7 L 35.4 15.1 M 4 6.7 L 44.0 15.7 M 4 6.7 L 52.6 15.5 M 4 6.7 L 61.0 14.4 M 4 6.7 L 69.4 12.5 M 4 6.7 L 77.8 9.8 " stroke="#5f5660" stroke-width="1.1" stroke-linecap="round" opacity="0.45" /><path d="M 0 -3.6 C 25.0 -14.4 60.0 -27.6 96.0 -9.6 C 102.0 -1.2 96.0 7.7 86.0 7.7 Q 77.4 13.7 68.8 7.7 Q 60.2 5.7 51.6 7.7 Q 43.0 13.7 34.4 7.7 Q 25.8 5.7 17.2 7.7 Q 8.6 13.7 0.0 7.7 Z" fill="#f4f1ef" stroke="#5f5660" stroke-width="3.2" stroke-linejoin="round" /></g>
      <g transform="translate(52 58)"><path d="M 2 5.7 Q 46.8 27.7 89.4 7.7 L 89.4 7.7 Z" fill="#e6dfe1" stroke="#5f5660" stroke-width="2.4" stroke-linejoin="round" /><path d="M 4 6.7 L 9.3 8.2 M 4 6.7 L 18.6 11.3 M 4 6.7 L 27.7 13.6 M 4 6.7 L 36.8 15.1 M 4 6.7 L 45.8 15.7 M 4 6.7 L 54.7 15.5 M 4 6.7 L 63.5 14.4 M 4 6.7 L 72.2 12.5 M 4 6.7 L 80.9 9.8 " stroke="#5f5660" stroke-width="1.1" stroke-linecap="round" opacity="0.45" /><path d="M 0 -3.6 C 26.0 -14.4 62.4 -27.6 99.8 -9.6 C 106.1 -1.2 99.8 7.7 89.4 7.7 Q 80.5 13.7 71.6 7.7 Q 62.6 5.7 53.7 7.7 Q 44.7 13.7 35.8 7.7 Q 26.8 5.7 17.9 7.7 Q 8.9 13.7 0.0 7.7 Z" fill="#f4f1ef" stroke="#5f5660" stroke-width="3.2" stroke-linejoin="round" /></g>
      <!-- her shelf, the biggest, in the middle, with her face -->
      <g transform="translate(52 110)"><path d="M 2 10.2 Q 57.6 34.2 110.1 12.2 L 110.1 12.2 Z" fill="#e6dfe1" stroke="#5f5660" stroke-width="2.4" stroke-linejoin="round" /><path d="M 4 11.2 L 11.5 13.0 M 4 11.2 L 22.8 16.4 M 4 11.2 L 34.1 18.9 M 4 11.2 L 45.3 20.5 M 4 11.2 L 56.3 21.2 M 4 11.2 L 67.3 20.9 M 4 11.2 L 78.1 19.7 M 4 11.2 L 88.9 17.6 M 4 11.2 L 99.5 14.6 " stroke="#5f5660" stroke-width="1.1" stroke-linecap="round" opacity="0.45" /><path d="M 0 -5.7 C 32.0 -22.8 76.8 -43.7 122.9 -15.2 C 130.6 -1.9 122.9 12.2 110.1 12.2 Q 99.1 18.2 88.1 12.2 Q 77.1 10.2 66.0 12.2 Q 55.0 18.2 44.0 12.2 Q 33.0 10.2 22.0 12.2 Q 11.0 18.2 0.0 12.2 Z" fill="#f4f1ef" stroke="#5f5660" stroke-width="3.2" stroke-linejoin="round" /></g>
      <g class="face"><circle cx="103.2" cy="102" r="5" fill="#37313a" /><circle cx="121.2" cy="102" r="5" fill="#37313a" /><circle cx="104.9" cy="100.3" r="1.8" fill="white" /><circle cx="122.9" cy="100.3" r="1.8" fill="white" /><ellipse cx="94.2" cy="111" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><ellipse cx="130.2" cy="111" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><path d="M107.7 111 Q112.2 115.5 116.7 111" stroke="#37313a" stroke-width="2.7" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#f4f1ef" stroke="#5f5660" stroke-width="4" />
      ${face(100, 104, '#37313a')}
    `,
  },
  // Ruthie: Monascus purpureus, the red yeast rice mold: a round, wine-red
  // spore pod (cleistothecium) on a short stalk, and side branches tipped
  // with short chains of pear-shaped spores, on threads divided by cross
  // walls. In the dish she plays like Fumi (see mold.js), and her colonies
  // stain the agar red around them.
  {
    id: 'ruthie',
    name: 'Ruthie',
    looks: 'a wine-red Monascus purpureus mold: a round spore pod on a short stalk, with short chains of pear-shaped spores on side branches',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her thread along the agar, a short stalk up to her pod, and two little side branches -->
      <path d="M 24 180 C 54 172 80 186 100 178 C 122 170 146 184 176 176 M 54 177 C 50 160 46 148 40 136 M 146 176 C 150 160 154 148 160 136" fill="none" stroke="#8c1d3a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 174 L 100 146" fill="none" stroke="#8c1d3a" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 24 180 C 54 172 80 186 100 178 C 122 170 146 184 176 176 M 54 177 C 50 160 46 148 40 136 M 146 176 C 150 160 154 148 160 136" fill="none" stroke="#f8dfe3" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 174 L 100 146" fill="none" stroke="#f8dfe3" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round" />
      <!-- cross walls dividing her threads into compartments, inside the thread -->
      <path d="M 49.9 176.0 L 49.8 179.2 M 83.9 179.0 L 83.9 182.2 M 120.5 174.0 L 120.4 177.1 M 154.6 177.0 L 154.5 180.2 M 46.2 155.1 L 49.3 154.1 M 150.7 154.0 L 153.8 155.0 " stroke="#8c1d3a" stroke-width="1.6" stroke-linecap="butt" />
      <!-- little pear-shaped spores at the branch tips, in short chains -->
      <ellipse cx="40.0" cy="127.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(-14 40.0 127.0)" />
      <ellipse cx="37.0" cy="112.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(-14 37.0 112.0)" />
      <ellipse cx="34.0" cy="97.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(-14 34.0 97.0)" />
      <ellipse cx="160.0" cy="127.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(14 160.0 127.0)" />
      <ellipse cx="163.0" cy="112.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(14 163.0 112.0)" />
      <ellipse cx="166.0" cy="97.0" rx="6.5" ry="8" fill="#f3c7cf" stroke="#8c1d3a" stroke-width="2.4" transform="rotate(14 166.0 97.0)" />
      <!-- her round spore pod, with her face -->
      <circle cx="100" cy="106" r="44" fill="#e48f9f" stroke="#8c1d3a" stroke-width="4" />
      <g class="face"><circle cx="90" cy="104" r="5.2" fill="#4a0c1d" /><circle cx="110" cy="104" r="5.2" fill="#4a0c1d" /><circle cx="91.8" cy="102.2" r="1.9" fill="white" /><circle cx="111.8" cy="102.2" r="1.9" fill="white" /><ellipse cx="80" cy="115" rx="5" ry="2.8" fill="#f9a8d4" opacity="0.95" /><ellipse cx="120" cy="115" rx="5" ry="2.8" fill="#f9a8d4" opacity="0.95" /><path d="M95 115 Q100 120 105 115" stroke="#4a0c1d" stroke-width="2.8" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, pear-shaped spore -->
      <ellipse cx="100" cy="100" rx="38" ry="44" fill="#f8dfe3" stroke="#8c1d3a" stroke-width="4" />
      ${face(100, 104, '#4a0c1d')}
    `,
  },
  // Phoebe: Phycomyces blakesleeanus, a pin mold with giant spore stalks
  // that bend toward light: her face on a young golden pod on a tall stalk,
  // and two even taller stalks with dark ripe pods, all leaning a little
  // toward the light. In the dish she plays like Fumi (see mold.js), and
  // her colonies turn golden on the side facing the light.
  {
    id: 'phoebe',
    name: 'Phoebe',
    looks: 'a golden Phycomyces blakesleeanus pin mold: a round golden spore pod on a tall stalk, with two taller stalks topped with dark ripe pods, all leaning toward the light',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her thread along the agar, and very tall stalks that lean a little toward the light -->
      <path d="M 22 182 C 60 175 140 187 178 179" fill="none" stroke="#a5680a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 58 180 C 58 150 50 122 38 100 M 146 182 C 150 140 154 100 146 64" fill="none" stroke="#a5680a" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 104 181 C 106 158 100 138 98 116" fill="none" stroke="#a5680a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 22 182 C 60 175 140 187 178 179" fill="none" stroke="#fff1cc" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 58 180 C 58 150 50 122 38 100 M 146 182 C 150 140 154 100 146 64" fill="none" stroke="#fff1cc" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 104 181 C 106 158 100 138 98 116" fill="none" stroke="#fff1cc" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" />
      <!-- ripe spore pods, dark and round, on the tall stalks -->
      <circle cx="36" cy="90" r="11" fill="#7a4c08" stroke="#a5680a" stroke-width="3" />
      <circle cx="144" cy="53" r="12.5" fill="#7a4c08" stroke="#a5680a" stroke-width="3" />
      <!-- her pod: a young golden one, with her face -->
      <circle cx="97" cy="84" r="33" fill="#f6c449" stroke="#a5680a" stroke-width="4" />
      <g class="face"><circle cx="88" cy="82" r="5" fill="#4f3000" /><circle cx="106" cy="82" r="5" fill="#4f3000" /><circle cx="89.7" cy="80.3" r="1.8" fill="white" /><circle cx="107.7" cy="80.3" r="1.8" fill="white" /><ellipse cx="79" cy="92" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><ellipse cx="115" cy="92" rx="4.6" ry="2.6" fill="#f9a8d4" opacity="0.95" /><path d="M92.5 92 Q97 96.5 101.5 92" stroke="#4f3000" stroke-width="2.7" fill="none" stroke-linecap="round" /></g>
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#fff1cc" stroke="#a5680a" stroke-width="4" />
      ${face(100, 104, '#4f3000')}
    `,
  },
  // Allie: Alternaria alternata, a chain of beaked, windowpane spores.
  {
    id: 'allie',
    name: 'Allie',
    looks: 'an olive-bronze Alternaria alternata mold: a short chain of club-shaped spores, each tapering to a beak where the next grows, divided into little windowpanes',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her stalk -->
      <path class="bleed" d="M 100 192 L 100 174" stroke="#6b5a2e" stroke-width="9" stroke-linecap="round" />
      <path class="bleed" d="M 100 192 L 100 174" stroke="#f1ead2" stroke-width="4.6" stroke-linecap="round" />
      <!-- her chain of beaked, windowpane spores -->
      <g transform="translate(113.3 55.1) rotate(34)"><path d="M 0 0 C 10.4 0.0 11.0 -4.2 11.0 -11.2 C 11.0 -19.2 3.9 -19.3 2.6 -21.0 L 2.6 -32.4 A 2.6 2.6 0 0 0 -2.6 -32.4 L -2.6 -21.0 C -3.9 -19.3 -11.0 -19.2 -11.0 -11.2 C -11.0 -4.2 -10.4 0.0 0.0 0.0 Z" fill="#d7c48f" stroke="#6b5a2e" stroke-width="3" stroke-linejoin="round" /><path d="M -8.6 -9.5 L 8.6 -9.5 " stroke="#9c8a55" stroke-width="2" stroke-linecap="round" /><path d="M 0 -2.1 L 0 -17.8 " stroke="#b3a26e" stroke-width="1.5" stroke-linecap="round" /></g>
      <g transform="translate(100.0 96.0) rotate(18)"><path d="M 0 0 C 17.1 0.0 18.0 -5.5 18.0 -14.7 C 18.0 -25.3 6.0 -33.1 4.0 -36.0 L 4.0 -42.0 A 4.0 4.0 0 0 0 -4.0 -42.0 L -4.0 -36.0 C -6.0 -33.1 -18.0 -25.3 -18.0 -14.7 C -18.0 -5.5 -17.1 0.0 0.0 0.0 Z" fill="#d7c48f" stroke="#6b5a2e" stroke-width="3" stroke-linejoin="round" /><path d="M -15.5 -10.8 L 15.5 -10.8 M -13.5 -23.0 L 13.5 -23.0 " stroke="#9c8a55" stroke-width="2" stroke-linecap="round" /><path d="M -4 -2.2 L -4 -10.8 M 4 -10.8 L 4 -23.0 M -2.5 -23.0 L -2.5 -31.7 " stroke="#b3a26e" stroke-width="1.5" stroke-linecap="round" /></g>
      <g transform="translate(100.0 178.0) rotate(0)"><path d="M 0 0 C 38.0 0.0 40.0 -10.3 40.0 -27.5 C 40.0 -47.3 9.0 -62.6 6.0 -68.0 L 6.0 -80.0 A 6.0 6.0 0 0 0 -6.0 -80.0 L -6.0 -68.0 C -9.0 -62.6 -40.0 -47.3 -40.0 -27.5 C -40.0 -10.3 -38.0 0.0 0.0 0.0 Z" fill="#f1ead2" stroke="#6b5a2e" stroke-width="3.6" stroke-linejoin="round" /><path d="M -22.5 -53.0 L 22.5 -53.0 " stroke="#9c8a55" stroke-width="2.4" stroke-linecap="round" /><path d="M -8 -54.4 L -8 -61.2 M 8 -54.4 L 8 -61.2 " stroke="#b3a26e" stroke-width="1.8" stroke-linecap="round" /></g>
      ${face(100, 148, '#3a2f12')}
    `,
    dishArt: `
      <!-- one beaked spore -->
      <g transform="translate(100 146)"><path d="M 0 0 C 38.0 0.0 40.0 -11.0 40.0 -29.4 C 40.0 -50.6 7.5 -66.2 5.0 -72.0 L 5.0 -87.0 A 5.0 5.0 0 0 0 -5.0 -87.0 L -5.0 -72.0 C -7.5 -66.2 -40.0 -50.6 -40.0 -29.4 C -40.0 -11.0 -38.0 0.0 0.0 0.0 Z" fill="#f1ead2" stroke="#6b5a2e" stroke-width="4" stroke-linejoin="round" /><path d="M -15.0 -61.9 L 15.0 -61.9" stroke="#9c8a55" stroke-width="2.4" stroke-linecap="round" /><path d="M 0 -61.9 L 0 -69.8" stroke="#b3a26e" stroke-width="1.8" stroke-linecap="round" /></g>
      ${face(100, 114, '#3a2f12')}
    `,
  },
  // Camille: Penicillium camemberti, the white cheese-rind mold, with a small
  // airy brush of spore chains on a soft white stalk.
  {
    id: 'camille',
    name: 'Camille',
    looks: 'a cream-white Penicillium camemberti mold: a small brush of upright spore chains on three short branches, her face on a soft rounded stalk',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her stalk up from the agar -->
      <path class="bleed" d="M 100 192 L 100 168" fill="none" stroke="#8a7867" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
      <path class="bleed" d="M 100 192 L 100 168" fill="none" stroke="#fbf7ee" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" />
      <!-- her brush: three short branches, each with two spore-making tips -->
      <path d="M 100 112 Q 96.4 94.0 78.4 82.0 M 78.4 82.0 L 72.6 71.5 M 78.4 82.0 L 76.2 70.2 M 100 112 Q 100.0 92.2 100.0 79.0 M 100.0 79.0 L 98.1 67.2 M 100.0 79.0 L 101.9 67.2 M 100 112 Q 103.6 94.0 121.6 82.0 M 121.6 82.0 L 123.8 70.2 M 121.6 82.0 L 127.4 71.5 " fill="none" stroke="#8a7867" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 112 Q 96.4 94.0 78.4 82.0 M 78.4 82.0 L 72.6 71.5 M 78.4 82.0 L 76.2 70.2 M 100 112 Q 100.0 92.2 100.0 79.0 M 100.0 79.0 L 98.1 67.2 M 100.0 79.0 L 101.9 67.2 M 100 112 Q 103.6 94.0 121.6 82.0 M 121.6 82.0 L 123.8 70.2 M 121.6 82.0 L 127.4 71.5 " fill="none" stroke="#fbf7ee" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <!-- short chains of little round spores, fanning out like a whisk -->
      <circle cx="68.8" cy="64.5" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="64.1" cy="56.1" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="59.5" cy="47.7" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="54.9" cy="39.2" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="74.8" cy="62.3" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="73.0" cy="52.9" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="71.3" cy="43.5" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="69.5" cy="34.0" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="96.8" cy="59.3" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="95.3" cy="49.8" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="93.8" cy="40.3" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="92.2" cy="30.8" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="103.2" cy="59.3" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="104.7" cy="49.8" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="106.2" cy="40.3" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="107.8" cy="30.8" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="125.2" cy="62.3" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="127.0" cy="52.9" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="128.7" cy="43.5" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="130.5" cy="34.0" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="131.2" cy="64.5" r="5.0" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="135.9" cy="56.1" r="4.6" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="140.5" cy="47.7" r="4.2" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <circle cx="145.1" cy="39.2" r="3.8" fill="#f1e8d6" stroke="#8a7867" stroke-width="2" />
      <!-- a soft, rounded stretch of stalk, with her face -->
      <rect x="69" y="108" width="62" height="64" rx="28" fill="#fbf7ee" stroke="#8a7867" stroke-width="4" />
      ${face(100, 138, '#4a3f35')}
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#fbf7ee" stroke="#8a7867" stroke-width="4" />
      ${face(100, 104, '#4a3f35')}
    `,
  },
  // Molly: Mucor circinelloides, a pin mold: one tall stalk straight up
  // from the agar (no runners or root tufts, unlike Poppy), her face on the
  // big pale spore pod on top, and two curled side branches, each ending in
  // a small dark pod (circinelloides means curled)
  {
    id: 'molly',
    name: 'Molly',
    looks: 'a dusty mauve Mucor circinelloides pin mold: a round pale spore pod on a tall stalk, with two curled side branches ending in small dark pods',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
      <!-- her stalk and its two curled side branches: outline, then fill -->
      <path d="M 100 180 C 101 152 99 128 100 100 M 100 166 C 80 160 48 152 40 126 C 34 106 50 94 62 104 M 100 144 C 118 138 152 134 160 110 C 165 92 152 84 142 92" fill="none" stroke="#8a4f7d" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 100 180 C 101 152 99 128 100 100 M 100 166 C 80 160 48 152 40 126 C 34 106 50 94 62 104 M 100 144 C 118 138 152 134 160 110 C 165 92 152 84 142 92" fill="none" stroke="#ecc8e2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <!-- small ripe spore pods at the ends of the curls -->
      <circle cx="63" cy="116" r="12" fill="#7a3f6c" stroke="#8a4f7d" stroke-width="3" />
      <circle cx="141" cy="103" r="11" fill="#7a3f6c" stroke="#8a4f7d" stroke-width="3" />
      <!-- her pod: a young one, still pale, with her face -->
      <circle cx="100" cy="62" r="38" fill="#ecc8e2" stroke="#8a4f7d" stroke-width="4" />
      ${face(100, 60, '#4a2442')}
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#ecc8e2" stroke="#8a4f7d" stroke-width="4" />
      ${face(100, 104, '#4a2442')}
    `,
  },  // Tessa: Trichoderma reesei, the blue jeans mold: a stalk with paired side
  // branches, longest at the bottom like a little pine tree, each ending in
  // bottle-shaped tips holding sticky green balls of spores, and her face on
  // the big spore ball at the top. In the dish she plays like Fumi (see
  // mold.js), and her colonies ripen in green rings.
  {
    id: 'tessa',
    name: 'Tessa',
    looks: 'a green Trichoderma reesei mold: a stalk with paired branches like a little pine tree, each ending in green balls of spores',
    motion: 'bob',
    frames: { home: '10 10 180 180', picker: '14 14 172 172', dish: '50 50 100 100' },
    art: `
  <!-- her stalk and its paired side branches, longest at the bottom like a little pine tree: outline, then fill -->
  <path class="bleed" d="M 100 190 L 100 92 M 100 172 Q 72 170 44 148 M 100 172 Q 128 170 156 148 M 100 148 Q 76.5 146 53 124 M 100 148 Q 123.5 146 147 124 M 100 124 Q 82 122 64 100 M 100 124 Q 118 122 136 100" fill="none" stroke="#1a8c22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
  <path class="bleed" d="M 100 190 L 100 92 M 100 172 Q 72 170 44 148 M 100 172 Q 128 170 156 148 M 100 148 Q 76.5 146 53 124 M 100 148 Q 123.5 146 147 124 M 100 124 Q 82 122 64 100 M 100 124 Q 118 122 136 100" fill="none" stroke="#ddf6df" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  <!-- bottle-shaped tips (phialides), each holding a sticky green ball of spores -->
  <path d="M 44 148 L 37.1 144 M 44 148 L 43.3 140 M 156 148 L 162.9 144 M 156 148 L 156.7 140 M 53 124 L 46.1 120 M 53 124 L 52.3 116 M 147 124 L 153.9 120 M 147 124 L 147.7 116 M 64 100 L 57.1 96 M 64 100 L 63.3 92 M 136 100 L 142.9 96 M 136 100 L 136.7 92" fill="none" stroke="#1a8c22" stroke-width="4" stroke-linecap="round" />
  <g fill="#4cb84a" stroke="#1a8c22" stroke-width="2"><circle cx="32.3" cy="141.3" r="7" /><circle cx="42.8" cy="134.6" r="7" /><circle cx="167.7" cy="141.3" r="7" /><circle cx="157.2" cy="134.6" r="7" /><circle cx="41.3" cy="117.3" r="7" /><circle cx="51.8" cy="110.6" r="7" /><circle cx="158.7" cy="117.3" r="7" /><circle cx="148.2" cy="110.6" r="7" /><circle cx="52.3" cy="93.3" r="7" /><circle cx="62.8" cy="86.6" r="7" /><circle cx="147.7" cy="93.3" r="7" /><circle cx="137.2" cy="86.6" r="7" /></g>
  <!-- her big spore ball at the top, with her face -->
  <circle cx="100" cy="62" r="32" fill="#ddf6df" stroke="#1a8c22" stroke-width="4" />
  ${face(100, 62, '#0c4a12')}
    `,
    dishArt: `
      <!-- one small, round spore -->
      <circle cx="100" cy="100" r="42" fill="#ddf6df" stroke="#1a8c22" stroke-width="4" />
      ${face(100, 104, '#0c4a12')}
    `,
  },

];

// The home row shows at most HOME_MAX gals, so not every gal is on it.
export const HOME_MAX = 12;

// Yeasts on both ends, with the three molds spread out between them.
// Phones show only the first six.
const HOME = ['yara', 'penelope', 'sasha', 'rosie', 'candi', 'miri', 'peachy', 'neve', 'ruby', 'maizey', 'fumi', 'olive'];
export const HOME_GALS = HOME.map((id) => GALS.find((gal) => gal.id === id));

// How many gals fit on one page of the picker: four across, two down.
export const PAGE_SIZE = 8;

// `gals` split into the picker's pages, in order, PAGE_SIZE to a page (the
// last page has whoever is left over).
export function pickerPages(gals = GALS, size = PAGE_SIZE) {
  const pages = [];
  for (let i = 0; i < gals.length; i += size) pages.push(gals.slice(i, i + size));
  return pages;
}

// A copy of `gals` in A-to-Z order by scientific name (Aspergillus
// fumigatus, Aspergillus oryzae, Batrachochytrium ...), for the picker.
export function byScientificName(gals = GALS) {
  const name = (gal) => plainText(SPECIES[gal.id].scientific);
  return [...gals].sort((a, b) => name(a).localeCompare(name(b)));
}

export function galById(id) {
  return GALS.find((gal) => gal.id === id);
}

// Her drawing as an <svg>, framed for `page` ('home', 'picker' or 'dish').
function drawing(gal, page) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', gal.frames[page]);
  svg.innerHTML = page === 'dish' && gal.dishArt ? gal.dishArt : gal.art;
  // Anything drawn with SVG's own <animate> moves on the home page and in
  // the dish, but stays still on the picker, and for anyone who has asked for
  // less motion (CSS can't pause <animate>).
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (page === 'picker' || reduced) {
    for (const wiggle of svg.querySelectorAll('animate')) wiggle.remove();
  }
  return svg;
}

// For the home page's row of gals.
export function homeGal(gal) {
  const svg = drawing(gal, 'home');
  svg.setAttribute('class', `gal ${gal.motion}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${gal.name}, ${gal.looks}`);
  return svg;
}

// Her picture on a colored tile, for the picker. The name
// next to it says who she is, so the picture is hidden from screen readers.
export function galTile(gal) {
  const tile = document.createElement('div');
  tile.className = `gal-icon ${gal.id}`;
  const svg = drawing(gal, 'picker');
  svg.setAttribute('aria-hidden', 'true');
  tile.append(svg);
  return tile;
}

// For the petri dish, hidden until the game picks her (main.js).
export function dishGal(gal) {
  const svg = drawing(gal, 'dish');
  svg.setAttribute('class', `dish-gal ${gal.motion}`);
  svg.dataset.gal = gal.id;
  svg.dataset.name = gal.name;
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${gal.name}, ${gal.looks}`);
  svg.setAttribute('hidden', '');
  return svg;
}
