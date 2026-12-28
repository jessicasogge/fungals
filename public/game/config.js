// Gals are budding yeasts with clustered daughters, or molds (Fumi) that play
// as a spore planting colonies (see mold.js).
//
// `zone`: inhibition diameter (mm), scaled by ZONE_*; null = resistant.
// Candi: CLSI M44 approximations. Sasha/Olive: efficacy estimates.
//
// `antifungals`: disks in level order, with standard codes.
// `scientific`: species above dish; gal's name uses her `color`.
// Italics throughout unless *asterisks* mark specific parts.
// `colors`: daughter-cell colors.
// `facts`: random win/lose pop-up facts (game/facts.js); *names* italicize.
export const SPECIES = {
  sasha: {
    facts: [
      "Sasha's genus name, Saccharomyces, means \"sugar fungus.\"",
      "Sasha makes bread rise: the carbon dioxide she gives off puffs the dough up with bubbles.",
      "Sasha turns sugar into alcohol and carbon dioxide, which is how beer and wine are made.",
      "Sasha reproduces by budding: a small daughter swells out of her side and pinches off.",
      "Each time Sasha buds, she gets a ring-shaped bud scar, so you can count her daughters.",
      "In 1996, Sasha became the first eukaryote to have her whole genome sequenced.",
      "Unlike bacteria, Sasha keeps her DNA in a nucleus, just like your cells do.",
      "Fungi like Sasha are more closely related to animals than to plants.",
      "In the 1850s, Louis Pasteur showed that living yeast like Sasha causes fermentation.",
      "Scientists study Sasha to learn how cell division, aging and DNA repair work in us.",
      "Sasha's cell wall has a little chitin in it, the same tough stuff as insect shells.",
      "Sasha can live with one set of chromosomes (haploid) or two (diploid).",
      "Sasha makes alcohol from sugar even with oxygen around, called the Crabtree effect.",
      "Engineered cells of Sasha's species help make insulin for people with diabetes.",
    ],
    scientific: 'Saccharomyces cerevisiae',
    color: '#8a5a2b', // for her name above the dish
    kind: 'yeast',
    colors: { fill: '#f3dfbf', stroke: '#8a5a2b', highlight: '#fbf3e4', dark: '#5b3a1e' },
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 17 },
      { code: 'NY', name: 'nystatin', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 25 },
      { code: 'CAS', name: 'caspofungin', zone: 20 },
      { code: 'FLC', name: 'fluconazole', zone: 15 },
    ],
  },
  candi: {
    facts: [
      "Candi lives harmlessly in the mouth, gut and skin of most people.",
      "Candi can switch shapes: round budding yeast cells or long threads called hyphae.",
      "Switching to hyphae helps Candi push into tissue, part of how she causes disease.",
      "Candi causes thrush, white patches inside the mouth.",
      "Candi is the most common cause of yeast infections.",
      "Candi's genus, *Candida*, comes from candidus, Latin for white, like her creamy colonies.",
      "In serum at body temperature, Candi sprouts germ tubes within hours, a classic lab test.",
      "On a special agar called CHROMagar Candida, Candi's colonies turn green.",
      "Candi builds slimy biofilms on catheters and other medical devices.",
      "Antibiotics can let Candi overgrow by killing the bacteria that usually keep her in check.",
      "Candi makes a toxin called candidalysin that punches holes in human cells.",
      "On cornmeal agar, Candi makes chlamydospores: big, round, thick-walled cells.",
      "Candi's cousin *Candida auris* was first described in 2009 and resists many antifungals.",
    ],
    scientific: 'Candida albicans',
    color: '#1d4ed8', // for her name above the dish
    kind: 'yeast',
    colors: { fill: '#d6e8ff', stroke: '#2563eb', highlight: '#ffffff', dark: '#1e3a8a' },
    antifungals: [
      { code: 'FLC', name: 'fluconazole', zone: 30 },
      { code: 'NY', name: 'nystatin', zone: 21 },
      { code: 'VOR', name: 'voriconazole', zone: 31 },
      { code: 'MCF', name: 'micafungin', zone: 27 },
      { code: 'CAS', name: 'caspofungin', zone: 22 },
    ],
  },
  olive: {
    facts: [
      "Olive's genus, *Malassezia*, is named for Louis-Charles Malassez, a French scientist.",
      "Olive's species name, *furfur*, is Latin for \"bran,\" after the flaky scales she causes.",
      "Yeasts in Olive's genus were once called *Pityrosporum*, a name meaning \"bran spore.\"",
      "Yeasts in Olive's genus live on most people's skin, especially oily spots like the scalp.",
      "Olive can't make her own fatty acids, so she eats the oils on your skin.",
      "One way to grow Olive in the lab is to add a thin layer of olive oil to her culture plate.",
      "Olive buds again and again from one end, so her cells can look like little bowling pins.",
      "Olive has a little collar at her budding site, called a collarette.",
      "*Malassezia* yeasts like Olive play a part in dandruff.",
      "Olive can cause pityriasis versicolor: patches of skin that turn lighter or darker.",
      "Scraped from her rash, Olive's hyphae and yeasts look like \"spaghetti and meatballs.\"",
      "Olive can infect preemies' blood via IV lines that feed them fats, which help her grow.",
      "Olive is a basidiomycete yeast, on the same big fungal branch as cap-and-stem mushrooms.",
    ],
    scientific: 'Malassezia furfur',
    color: '#556b14', // for her name above the dish
    kind: 'yeast',
    // She buds again and again from the same end of her cell (monopolar
    // budding), so her bud always grows from the top.
    budsFromOneEnd: true,
    colors: { fill: '#d9e6a6', stroke: '#6b7a2a', highlight: '#f7faea', dark: '#3a4410' },
    // Malassezia has no standard disk sizes, so these are estimates
    antifungals: [
      { code: 'KCA', name: 'ketoconazole', zone: 32 },
      { code: 'ITC', name: 'itraconazole', zone: 28 },
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'AMB', name: 'amphotericin B', zone: 17 },
    ],
  },
  yara: {
    facts: [
      "Yara's species name, *lipolytica*, means \"fat-breaking\": she can feed on fats.",
      "Yara's genus is named for David Yarrow, a yeast scientist.",
      "Yara stores fat in cell droplets, sometimes over a third of her dry weight.",
      "Yara can bud as single cells or grow attached chains called pseudohyphae.",
      "Yara can also grow true hyphae, long threads like a mold's.",
      "Yara turns up in cheese, sausages, soil and oil-polluted seawater.",
      "Yara can eat some oil hydrocarbons, so scientists study her for pollution cleanup.",
      "Companies use engineered Yara strains to make omega-3 fats for feed and supplements.",
      "Yara can make citric acid, which gives many fruit drinks their sour taste.",
      "Most Yara strains can't grow at 37°C, and she only rarely causes infections.",
      "Bioengineers study Yara for making biofuels because she's good at storing fat.",
      "Yara is an ascomycete, in the same broad fungal group as Sasha and Candi.",
    ],
    scientific: 'Yarrowia lipolytica',
    color: '#b4532f', // for her name above the dish
    kind: 'yeast',
    // Plump, egg-shaped cells that bud from their ends, with daughters that
    // line up end to end in chains instead of bunching (see yeast.js).
    chains: true,
    // All apricot; `oil` is the droplets of fat inside her cells.
    colors: { fill: '#fbd3bd', stroke: '#b4532f', highlight: '#fff4ec', dark: '#6e2f17', oil: '#fde9a8' },
    // There are no standard disk sizes for Yarrowia, so these are estimates
    // from how well each drug works on her in the lab. Fluconazole works
    // only weakly on her, so its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'CAS', name: 'caspofungin', zone: 20 },
      { code: 'ITC', name: 'itraconazole', zone: 22 },
      { code: 'FLC', name: 'fluconazole', zone: 14 },
    ],
  },
  peachy: {
    facts: [
      "Peachy can live on methanol, a simple alcohol that's an unusual food for a yeast.",
      "On methanol, Peachy grows larger and more numerous peroxisomes inside her cells.",
      "Peachy starts breaking down methanol in peroxisomes that help contain toxic byproducts.",
      "Engineered Peachy strains make useful proteins, including insulin and vaccine parts.",
      "Scientists can engineer Peachy to release useful proteins, making collection easier.",
      "With enough oxygen, Peachy favors respiration over fermentation and grows densely.",
      "Peachy's biotech strains trace back to yeast collected from California black oak trees.",
      "In the 1970s, Phillips Petroleum grew Peachy on methanol for an animal-feed project.",
      "Labs often call Peachy *Pichia pastoris*, but she's now *Komagataella phaffii*.",
      "Peachy is an ascomycete, in the same broad fungal group as Sasha and Candi.",
      "Peachy is not considered a human pathogen.",
    ],
    scientific: 'Komagataella phaffii',
    color: '#be3f73', // for her name above the dish
    kind: 'yeast',
    // Pink peroxisomes inside her cells (see yeast.js).
    peroxisomes: true,
    // All rose; `perox` is her peroxisomes.
    colors: { fill: '#fcd5e3', stroke: '#be3f73', highlight: '#fff1f6', dark: '#6d1d3f', perox: '#f6a6c6' },
    // There are no standard disk sizes for Komagataella, so these are estimates.
    // She's a lab yeast that common antifungals work on well.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 17 },
      { code: 'FLC', name: 'fluconazole', zone: 22 },
      { code: 'VOR', name: 'voriconazole', zone: 28 },
      { code: 'CAS', name: 'caspofungin', zone: 21 },
      { code: 'NY', name: 'nystatin', zone: 19 },
    ],
  },
  maizey: {
    facts: [
      "Maizey causes corn smut, swelling kernels into galls that darken as spores mature.",
      "In Mexico, Maizey's young galls are eaten as huitlacoche, the \"Mexican truffle.\"",
      "Alone, Maizey grows as a cigar-shaped budding yeast that doesn't infect corn.",
      "To infect corn, two Maizey cells with compatible mating types normally fuse first.",
      "After mating, Maizey grows as threads called hyphae that enter the corn plant.",
      "Maizey's galls can grow on corn's ears, tassels, leaves and stems.",
      "Maizey's mature galls produce masses of dark resting spores called teliospores.",
      "Maizey's resting spores can survive in soil and corn debris for several years.",
      "Maizey is a basidiomycete, more closely related to mushrooms than to Sasha.",
      "Scientists study Maizey to learn how fungi trick plants and cause disease.",
      "Maizey's species name, *maydis*, means \"of maize,\" another word for corn.",
    ],
    scientific: 'Ustilago maydis',
    color: '#6b3f96', // for her name above the dish
    kind: 'yeast',
    // Long cigar-shaped cells that bud from their tips (see yeast.js).
    cigars: true,
    // All plum, a nod to huitlacoche's inky color.
    colors: { fill: '#e6d8f2', stroke: '#6b3f96', highlight: '#f7f0fd', dark: '#3b1f57' },
    // There are no standard disk sizes for Ustilago, so these are estimates.
    // Like many basidiomycete yeasts, she's thought to shrug off caspofungin,
    // so its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'ITC', name: 'itraconazole', zone: 24 },
      { code: 'FLC', name: 'fluconazole', zone: 17 },
      { code: 'CAS', name: 'caspofungin', zone: 12 },
    ],
  },
  esme: {
    facts: [
      "Esme is a wild rice smut that makes her host's stems swell into a crunchy vegetable.",
      "People in China have eaten the stems Esme swells, called *jiaobai*, for centuries.",
      "Unlike most smuts, Esme is welcomed by farmers for the vegetable she helps create.",
      "Esme's species name, *esculenta*, means \"good to eat.\"",
      "The stems Esme swells are called water bamboo, but her host is not bamboo.",
      "Esme suppresses flowering in her wild rice host and makes its stems swell.",
      "Outside her host, Esme can grow as elongated, bean-shaped yeast cells.",
      "Esme's yeast cells reproduce by budding, growing small daughters from larger cells.",
      "Esme is a cousin of Maizey, the corn smut: both belong to the genus *Ustilago*.",
      "The stems Esme swells can fill with dark spores, making them grey or black inside.",
    ],
    scientific: 'Ustilago esculenta',
    color: '#4d7a24', // for her name above the dish
    kind: 'yeast',
    // Long cells that bud from their tips, like Maizey's (see yeast.js).
    cigars: true,
    // All sage green, like the vegetable she makes. Her highlight is barely
    // lighter than her fill, so her cells have no white shine.
    colors: { fill: '#e3f0d2', stroke: '#5b8a2e', highlight: '#eef6e4', dark: '#2d4a12' },
    // There are no standard disk sizes for Ustilago, so these are estimates
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'ITC', name: 'itraconazole', zone: 24 },
      { code: 'FLC', name: 'fluconazole', zone: 17 },
      { code: 'CAS', name: 'caspofungin', zone: 12 },
    ],
  },
  fiona: {
    facts: [
      "Fiona doesn't bud: she grows longer, then splits down the middle into two equal cells.",
      "Fiona was first isolated from East African millet beer; *pombe* means \"beer\" in Swahili.",
      "Studying Fiona helped win a 2001 Nobel Prize for how cells control their division.",
      "Fiona's genus name, *Schizosaccharomyces*, means \"splitting sugar fungus.\"",
      "Fiona grows mainly from her ends, so her rod-shaped cells lengthen, not widen.",
      "Fiona builds a new wall, called a septum, across her middle before she splits in two.",
      "Fiona's two halves are nearly equal in size, unlike a budding yeast's mother and bud.",
      "Fiona is a sac fungus on an old branch of her own, apart from budding yeasts like Sasha.",
      "Scientists grow Fiona in labs worldwide to learn how cells grow, copy DNA and divide.",
      "Fiona can ferment sugar into alcohol and has been found in fermented drinks.",
    ],
    scientific: 'Schizosaccharomyces pombe',
    color: '#4a4fb8', // for her name above the dish
    kind: 'yeast',
    // Capsule-shaped cells that split in two instead of budding (see
    // yeast.js), with a new wall (septum) in her `wall` color.
    fission: true,
    // All periwinkle. Her cells have no glint, so `highlight` goes unused.
    colors: { fill: '#e2e4fb', stroke: '#5b5fc7', highlight: '#eef0fd', dark: '#2b2d6e', wall: '#a3a8ee' },
    // There are no standard disk sizes for Schizosaccharomyces, so these are
    // estimates.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'TRB', name: 'terbinafine', zone: 24 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'ITC', name: 'itraconazole', zone: 20 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  lacey: {
    facts: [
      "Lacey's species name, *lactis*, comes from the Latin word for milk.",
      "Lacey can eat lactose, the sugar in milk, which her cousin Sasha can't.",
      "Lacey makes lactase, an enzyme that splits milk sugar into two smaller sugars.",
      "Lactase from yeasts like Lacey is used to make lactose-free milk.",
      "Lacey is often found in milk and cheese, and was named for them.",
      "Scientists use Lacey to make chymosin, the enzyme that curdles milk into cheese.",
      "Lacey's ancestors couldn't eat lactose until they borrowed genes from a relative.",
      "Lacey buds from different spots around her cell, so daughters can pop out anywhere.",
      "With oxygen around, Lacey mostly breathes instead of making alcohol, unlike Sasha.",
      "Lacey's genus, *Kluyveromyces*, is named for Albert Kluyver, a Dutch microbiologist.",
    ],
    scientific: 'Kluyveromyces lactis',
    color: '#857600', // for her name above the dish
    kind: 'yeast',
    // All lemon yellow. Her cells have no glint, so `highlight` goes unused.
    colors: { fill: '#fff6ad', stroke: '#a89600', highlight: '#fffbd9', dark: '#4a4200' },
    // There are no standard disk sizes for Kluyveromyces, so these are
    // estimates, close to Sasha's.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 17 },
      { code: 'NY', name: 'nystatin', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'CAS', name: 'caspofungin', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 15 },
    ],
  },
  ruby: {
    facts: [
      "Ruby is the \"bleeding tooth fungus\": her young white cap oozes bright red drops.",
      "Ruby's red drops aren't blood: they're watery fluid released by \"guttation.\"",
      "Instead of gills, Ruby has tiny \"teeth\" under her cap that release spores.",
      "Ruby lives with pine and spruce trees, trading nutrients with their roots.",
      "Atromentin, a pigment linked to Ruby, has slowed blood clotting in lab tests.",
      "Ruby gets sugars from tree roots and helps her tree partner gather soil nutrients.",
      "Ruby's young caps are white and fuzzy, and they turn brown as they get older.",
      "Ruby can grow around forest litter, trapping little bits as she grows.",
      "Ruby is a basidiomycete, a mushroom-making cousin of Maizey.",
      "Ruby's species name, *peckii*, honors American mycologist Charles Horton Peck.",
      "Ruby is too acrid to eat, but people use her to dye wool.",
    ],
    scientific: 'Hydnellum peckii',
    color: '#b0283a', // for her name above the dish
    kind: 'mold',
    // Her colonies bead with red drops as they ripen (see mold.js).
    drops: true,
    colors: {
      fill: '#fdf4f2', stroke: '#a8323f', highlight: '#ffffff', dark: '#5c1a22', spores: '#c4917c', drop: '#e0283a',
    },
    // There are no standard disk sizes for Hydnellum, so these are
    // estimates. Like many basidiomycetes she's thought to shrug off
    // caspofungin, so its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'VOR', name: 'voriconazole', zone: 24 },
      { code: 'ITC', name: 'itraconazole', zone: 22 },
      { code: 'POS', name: 'posaconazole', zone: 26 },
      { code: 'CAS', name: 'caspofungin', zone: 13 },
    ],
  },
  rosie: {
    facts: [
      "Rosie can cause \"rose gardener's disease\" after entering skin through a thorn prick.",
      "Rosie lives in soil, sphagnum moss, hay and on plants like rose bushes.",
      "Rosie's tiny spores form flower-like bunches at the tips of her threads.",
      "Rosie also makes dark spores that sit right along her threads.",
      "Rosie is two-faced: a mold at cooler temperatures, but a budding yeast in a warm body.",
      "Rosie's colonies start white or cream and can become wrinkled and brown-black.",
      "Rosie's dark pigment is melanin, a pigment family that also includes our skin pigments.",
      "Rosie's skin infections can form a line of bumps up an arm along lymph vessels.",
      "Itraconazole is the usual medicine for Rosie's skin infections.",
      "In Brazil, Rosie's cousin *Sporothrix brasiliensis* spreads among cats and to people.",
      "Rosie's genus name, *Sporothrix*, comes from words meaning \"spore\" and \"hair\".",
    ],
    scientific: 'Sporothrix schenckii',
    color: '#3d3632', // for her name above the dish
    kind: 'mold',
    // Her colonies darken and wrinkle as they ripen (see mold.js).
    wrinkled: true,
    // Cream and charcoal-brown: `fill`/`stroke`/`highlight`/`dark` for her
    // stalk, crown and spore, and `spores` for the dark brown-black her
    // colonies turn from the middle out.
    colors: { fill: '#f4ece6', stroke: '#3d3632', highlight: '#ffffff', dark: '#1f1a17', spores: '#3d3632' },
    // There are no standard disk sizes for Sporothrix, so these are
    // estimates. Itraconazole is her usual treatment and terbinafine works
    // well too; fluconazole works poorly on her, so its zone is small.
    antifungals: [
      { code: 'ITC', name: 'itraconazole', zone: 28 },
      { code: 'TRB', name: 'terbinafine', zone: 26 },
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'POS', name: 'posaconazole', zone: 22 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  neve: {
    facts: [
      "Neve's sugar capsule appears as a clear halo against dark India ink.",
      "Neve's capsule helps protect her from the immune system.",
      "Neve lives in soil and old pigeon droppings, and infection starts by breathing her in.",
      "Neve can cause meningitis, especially in people with weakened immune systems.",
      "Neve makes buds attached by a narrow neck.",
      "Neve can grow at body temperature, 37 °C, which helps her cause disease.",
      "Neve makes melanin, a dark pigment that helps protect her from damage.",
      "On birdseed agar, Neve makes melanin that turns her colonies brown.",
      "Neve is a basidiomycete, a yeast cousin of Maizey and Ruby.",
      "Neve's meningitis is treated with amphotericin B and flucytosine, then fluconazole.",
      "Neve is naturally resistant to echinocandin drugs like caspofungin.",
      "Neve's species name, *neoformans*, means \"new-forming.\"",
    ],
    scientific: 'Cryptococcus neoformans',
    color: '#0e7490', // for her name above the dish
    kind: 'yeast',
    capsule: true,
    // `capsule` is her capsule's rim and `capsuleFill` its faint cyan tint,
    // so in the dish her cells stand out a little from the white disks.
    colors: {
      fill: '#b9e1e8', stroke: '#0e7490', highlight: '#ffffff', dark: '#0b3b46', capsule: '#a8d6de', capsuleFill: '#e3f5f8',
    },
    // There are no standard disk sizes for Cryptococcus, so these are
    // estimates. She's treated with amphotericin B and flucytosine, then
    // fluconazole. Echinocandins like caspofungin don't work on her at all,
    // so she gets no CAS disk, the way Fumi gets no FLC disk.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: '5FC', name: 'flucytosine', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 24 },
      { code: 'VOR', name: 'voriconazole', zone: 28 },
      { code: 'ITC', name: 'itraconazole', zone: 22 },
    ],
  },
  trixie: {
    facts: [
      "Trixie is a dermatophyte, a mold that can infect skin, hair and nails.",
      "Trixie can spread from animals such as guinea pigs and rabbits to people.",
      "Trixie can cause an itchy, ring-shaped \"ringworm\" rash, but she isn't a worm.",
      "Trixie feeds on keratin, the tough protein in skin, hair and nails.",
      "Trixie's round spores often grow in dense bunches, like grapes.",
      "Some of Trixie's threads curl into spirals, like springs.",
      "Trixie has many animal hosts, including rodents, cats and rabbits.",
      "Trixie can spread through infected animals, people or contaminated objects.",
      "Trixie's colonies can be white and powdery, with a yellowish or brown underside.",
      "Terbinafine is one antifungal medicine used to treat Trixie's infections.",
      "Trixie's genus name, *Trichophyton*, means \"hair plant.\"",
    ],
    scientific: 'Trichophyton mentagrophytes',
    color: '#1c8a60', // for her name above the dish
    kind: 'mold',
    powdery: true,
    colors: { fill: '#d3f3e3', stroke: '#1c8a60', highlight: '#ffffff', dark: '#0e4a33', spores: '#c99a5e' },
    // There are no standard disk sizes for Trichophyton, so these are
    // estimates. Terbinafine is her usual treatment; itraconazole and the
    // older griseofulvin work too, and fluconazole works poorly.
    antifungals: [
      { code: 'TRB', name: 'terbinafine', zone: 30 },
      { code: 'ITC', name: 'itraconazole', zone: 24 },
      { code: 'GRI', name: 'griseofulvin', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  velma: {
    facts: [
      "Velma is the \"velvet shank,\" with orange caps and dark, velvety lower stems.",
      "Velma's cousin, *Flammulina filiformis*, is the long, pale enoki sold in stores.",
      "Velma's stems become dark and velvety near the bottom, like little stockings.",
      "Velma fruits in cold weather and can resume growing after freezing and thawing.",
      "Velma's species name, *velutipes*, means \"velvet foot,\" for her fuzzy lower stem.",
      "Velma's genus name, *Flammulina*, means \"little flame,\" for her orange caps.",
      "Velma breaks down dead wood, helping recycle its nutrients.",
      "Velma is a basidiomycete, a mushroom-making cousin of Ruby and Maizey.",
      "Velma grows in tight bunches, with many stems rising together from wood.",
      "Velma has pale gills under her caps, where she makes her spores.",
    ],
    scientific: 'Flammulina velutipes',
    color: '#b4500a', // for her name above the dish
    kind: 'mold',
    caps: true,
    colors: { fill: '#ffd9a0', stroke: '#d2600a', highlight: '#fff4e3', dark: '#6b2c05', spores: '#f2b46a' },
    // There are no standard disk sizes for Flammulina, so these are
    // estimates. Like many basidiomycetes she's thought to shrug off
    // fluconazole, so its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'TRB', name: 'terbinafine', zone: 26 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'ITC', name: 'itraconazole', zone: 20 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  bea: {
    facts: [
      "Bea is a chytrid, one of the few kinds of fungi with swimming spores.",
      "Bea's spores swim through water with one tail, called a flagellum.",
      "Bea's genus name, *Batrachochytrium*, means \"frog chytrid.\"",
      "Bea's species name, *dendrobatidis*, refers to the poison dart frogs she was found on.",
      "Scientists call Bea \"Bd\" for short.",
      "Bea infects the outer skin of frogs and other amphibians.",
      "Bea causes chytridiomycosis, a skin disease that disrupts water and salt balance.",
      "Bea has spread worldwide and helped drive many amphibian species into decline.",
      "Bea's spores settle and grow into round pods with tiny threads called rhizoids.",
      "Bea's mature pods release new swimming spores through little discharge tubes.",
      "Vets can treat Bea infections in captive frogs with itraconazole baths."
    ],
    scientific: 'Batrachochytrium dendrobatidis',
    color: '#9d1fa8', // for her name above the dish
    kind: 'mold',
    // Her spores settle into round pods that burst into little swimmers,
    // which start new pods on their own (see mold.js).
    pods: true,
    colors: { fill: '#f3d6f7', stroke: '#9d1fa8', highlight: '#ffffff', dark: '#4f0b55', spores: '#c25fcb' },
    // There are no standard disk sizes for Batrachochytrium, so these are
    // estimates. Itraconazole baths are the usual treatment for infected
    // frogs, and terbinafine and voriconazole work on her in the lab too.
    antifungals: [
      { code: 'ITC', name: 'itraconazole', zone: 28 },
      { code: 'TRB', name: 'terbinafine', zone: 24 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 14 },
    ],
  },
  claudia: {
    facts: [
      "Claudia is a chytrid, a fungus whose spores swim with one tail each.",
      "Claudia lives in ponds and wet soil, feeding on dead leaves and stems.",
      "Claudia's genus name, *Cladochytrium*, means \"branched little pot.\"",
      "Claudia grows a network of threads that creeps through the plant bits she eats.",
      "Claudia makes many spore pods along her threads, not just one like Bea.",
      "Claudia's threads have little spindle-shaped swellings along them.",
      "Claudia's spore pods let their swimmers out through a little spout.",
      "Claudia helps break down plants in water, so their food goes back to the pond.",
      "Claudia can be grown in the lab on agar, with bits of plant to feed on.",
      "Scientists study chytrids like Claudia to learn how early fungi lived.",
    ],
    scientific: 'Cladochytrium replicatum',
    color: '#6823c7', // for her name above the dish
    kind: 'mold',
    // Pods burst into swimmers, like Bea's (see mold.js).
    pods: true,
    colors: { fill: '#e9dff6', stroke: '#6823c7', highlight: '#ffffff', dark: '#33105f', spores: '#9a6fe0' },
    // Estimates: Cladochytrium is untested, so borrowed from chytrids.
    antifungals: [
      { code: 'ITC', name: 'itraconazole', zone: 26 },
      { code: 'TRB', name: 'terbinafine', zone: 22 },
      { code: 'VOR', name: 'voriconazole', zone: 19 },
      { code: 'AMB', name: 'amphotericin B', zone: 16 },
    ],
  },
  ember: {
    facts: [
      "Ember can quickly colonize burnt sugarcane after a fire.",
      "Heat can wake Ember's resting spores, helping her grow after a fire.",
      "Ember grows fast: her threads can spread several millimeters an hour.",
      "In Indonesia, Ember ferments soy pulp into a food called red oncom.",
      "Ember's orange color comes from carotenoids, the pigment family found in carrots.",
      "Ember's genus name, *Neurospora*, means \"nerve spore,\" for ridges on some spores.",
      "Ember makes branching chains of spores that break apart into orange powder.",
      "Ember's cousin *Neurospora crassa* helped scientists link genes to enzymes.",
      "Ember is a sac fungus, making some spores in tiny sacs inside flasklike bodies.",
      "Ember's powdery spores ride the wind to reach new places to grow."
    ],
    scientific: 'Neurospora intermedia',
    color: '#c2361a', // for her name above the dish
    kind: 'mold',
    // Her colonies grow faster than anyone else's, and a little wider, and
    // turn orange with tufts of spores as they ripen (see mold.js).
    fast: true,
    tufts: true,
    colors: { fill: '#ffe1bf', stroke: '#e0421b', highlight: '#fff4ea', dark: '#6e1a06', spores: '#ff8a3d' },
    // There are no standard disk sizes for Neurospora, so these are
    // estimates. Lab strains are killed by amphotericin B and the azoles
    // voriconazole, itraconazole and posaconazole, and fluconazole works poorly.
    antifungals: [
      { code: 'VOR', name: 'voriconazole', zone: 24 },
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'POS', name: 'posaconazole', zone: 24 },
      { code: 'ITC', name: 'itraconazole', zone: 20 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  quinn: {
    facts: [
      "Quinn is grown to make mycoprotein, the fungal food ingredient used in Quorn.",
      "Quinn grows in huge tanks supplied with sugar, nutrients and air.",
      "Quinn was discovered in 1967 in soil from Buckinghamshire, England.",
      "Quinn's long spores curve like canoes, with thin walls dividing them into cells.",
      "Quinn's genus name, *Fusarium*, comes from the Latin word for spindle.",
      "Quinn's cousins include *Fusarium* molds that cause wilts and blights in crops.",
      "Quinn was first mistaken for her cousin *Fusarium graminearum*.",
      "Quinn's mycoprotein supplies both protein and fiber.",
      "Quinn's colonies can be fluffy and white, with pink or reddish colors.",
      "Quinn belongs to the filamentous sac fungi, a branch called Pezizomycotina.",
    ],
    scientific: 'Fusarium venenatum',
    color: '#a01c72', // for her name above the dish
    kind: 'mold',
    colors: { fill: '#f9d6ec', stroke: '#b3207f', highlight: '#fdeef6', dark: '#5a0b3e', spores: '#c2479a' },
    // There are no standard disk sizes for Fusarium, so these are estimates.
    // Like other Fusarium molds she's naturally resistant to caspofungin and
    // fluconazole (no zone at all), and amphotericin B and voriconazole are
    // what work on her.
    antifungals: [
      { code: 'VOR', name: 'voriconazole', zone: 24 },
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'POS', name: 'posaconazole', zone: 14 },
    ],
  },
  inka: {
    facts: [
      "Inka is the shaggy ink cap, a tall white mushroom covered in shaggy scales.",
      "As Inka matures, her cap melts from its lower edge upward into black, spore-filled ink.",
      "People once used Inka's ink for writing and drawing.",
      "Inka's threads can attack and digest tiny roundworms called nematodes.",
      "Inka's species name, *comatus*, means \"hairy,\" for her shaggy scales.",
      "Inka's genus name, *Coprinus*, comes from a Greek word for dung.",
      "Inka often pops up in lawns, fields and along roadsides.",
      "Inka's shaggy white cap also earned her the nickname \"lawyer's wig.\"",
      "Inka leaves a black spore print when her spores collect on a surface.",
      "Inka is a basidiomycete, a fungus that makes spores on cells called basidia.",
    ],
    scientific: 'Coprinus comatus',
    color: '#2b2d3a', // for her name above the dish
    kind: 'mold',
    // Her full-size colonies melt into black ink (see mold.js).
    inky: true,
    colors: { fill: '#fbfbfd', stroke: '#2b2d3a', highlight: '#ffffff', dark: '#1a1b24', spores: '#22232e' },
    // There are no standard disk sizes for Coprinus, so these are estimates.
    // Like many basidiomycetes she's thought to shrug off fluconazole, so
    // its zone is small.
    antifungals: [
      { code: 'TRB', name: 'terbinafine', zone: 24 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'ITC', name: 'itraconazole', zone: 20 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  poppy: {
    facts: [
      "Poppy is the black bread mold, with white fuzz and dark spore cases on old bread.",
      "Poppy's tiny black spore cases can each hold thousands of spores.",
      "Poppy's species name, *stolonifer*, means \"runner-bearer,\" for her runners.",
      "Poppy's root-like threads, called rhizoids, anchor her and absorb nutrients.",
      "Poppy's genus name, *Rhizopus*, means \"root foot,\" for her rhizoids.",
      "Poppy grows quickly and can spread across moist bread in just a few days.",
      "Poppy also grows on soft fruit, like strawberries and peaches, causing soft rot.",
      "Poppy is a pin mold, outside the sac-fungus and club-fungus branches.",
      "Poppy's spore stalks grow in groups above her root-like rhizoids.",
      "Poppy's threads have few cross-walls, so much of their inside is one connected space.",
    ],
    scientific: 'Rhizopus stolonifer',
    color: '#3a2f28', // for her name above the dish
    kind: 'mold',
    // Her colonies fill with tiny dark gray pinhead pods (see mold.js).
    pinheads: true,
    colors: { fill: '#efe2cc', stroke: '#3a2f28', highlight: '#fffaf0', dark: '#241c17', spores: '#5a5658' },
    // There are no standard disk sizes for Rhizopus, so these are estimates.
    // Like other pin molds she's naturally resistant to voriconazole and
    // fluconazole (no zone at all); amphotericin B and posaconazole are what
    // doctors use against her.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 24 },
      { code: 'POS', name: 'posaconazole', zone: 20 },
      { code: 'ITC', name: 'itraconazole', zone: 13 },
    ],
  },
  luna: {
    facts: [
      "Luna is the bitter oyster, a little fan-shaped mushroom that grows on dead wood.",
      "Luna is a glowing strain: some members of her species don't glow at all.",
      "Luna makes green light in the dark, a phenomenon called bioluminescence.",
      "Even Luna's network of fungal threads can give off a faint green glow.",
      "Luna uses an enzyme called luciferase to help turn a chemical reaction into light.",
      "Luna's tiny caps are often 0.5 to 2 cm across and grow in crowded clusters.",
      "Luna's short stems attach at the side, holding her caps out like little shelves.",
      "Luna breaks down dead wood, helping recycle its nutrients.",
      "Luna's name, stipticus, refers to an old belief that she could stop bleeding.",
      "Luna is a basidiomycete, a mushroom cousin of Velma, Ruby and Inka.",
      "Luna's glow might attract insects, but its purpose is still being studied.",
    ],
    scientific: 'Panellus stipticus',
    color: '#5a7a0c', // for her name above the dish
    kind: 'mold',
    // Her colonies take on a soft glow as they ripen (see mold.js).
    glowing: true,
    colors: { fill: '#f1fad9', stroke: '#6a8f10', highlight: '#ffffff', dark: '#34470a', spores: '#cdf078' },
    // There are no standard disk sizes for Panellus, so these are estimates.
    // Like many basidiomycetes she's thought to shrug off fluconazole, so
    // its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'TRB', name: 'terbinafine', zone: 24 },
      { code: 'ITC', name: 'itraconazole', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  opal: {
    facts: [
      "Opal is the oyster mushroom, the soft, fan-shaped mushroom sold in grocery stores.",
      "Opal grows in overlapping tiers out of the sides of dead and dying trees.",
      "Opal eats meat: her threads stun tiny roundworms, then grow into them.",
      "Opal's species name, *ostreatus*, means \"oyster-like,\" for her shell-shaped caps.",
      "Opal's genus name, *Pleurotus*, means \"side ear,\" for her caps growing sideways.",
      "Opal's gills run down onto her stem, which is usually short and off to one side.",
      "Opal rots wood; in experiments, she helps break down some oil pollutants and plastics.",
      "Opal is one of the easiest mushrooms to grow, even on straw or coffee grounds.",
      "Opal is a basidiomycete, a mushroom cousin of Velma, Inka and Luna.",
      "Opal's caps can be white, gray, blue-gray or tan, often with a pearly sheen.",
    ],
    scientific: 'Pleurotus ostreatus',
    color: '#5f5660', // for her name above the dish
    kind: 'mold',
    // Her colonies take on a pearly sheen as they ripen (see mold.js).
    pearly: true,
    colors: { fill: '#f4f1ef', stroke: '#5f5660', highlight: '#ffffff', dark: '#37313a', spores: '#d9cce4' },
    // There are no standard disk sizes for Pleurotus, so these are estimates.
    // Like many basidiomycetes she's thought to shrug off fluconazole, so
    // its zone is small.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'TRB', name: 'terbinafine', zone: 26 },
      { code: 'ITC', name: 'itraconazole', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  ruthie: {
    facts: [
      "Ruthie is the red yeast rice mold: grown on rice, she turns it deep red-purple.",
      "People in Asia have used Ruthie and her relatives for centuries to color food red.",
      "Ruthie's red pigments give red fermented tofu and some sausages their color.",
      "Ruthie's pigments can seep out of her colonies and stain the food she grows on.",
      "Ruthie's round spore pods, called cleistothecia, hold her spores sealed inside.",
      "Ruthie's genus name, *Monascus*, means \"one sac.\"",
      "Ruthie's species name, *purpureus*, means \"purple,\" for her red-purple color.",
      "Ruthie's threads are divided into little compartments by thin cross-walls.",
      "Ruthie is a sac fungus, a cousin of Fumi, Miri and Penelope.",
      "Ruthie's little pear-shaped spores grow one at a time or in short chains.",
    ],
    scientific: 'Monascus purpureus',
    color: '#8c1d3a', // for her name above the dish
    kind: 'mold',
    // Her colonies turn deep red, and her pigment stains the agar around
    // them as they ripen (see mold.js).
    staining: true,
    colors: { fill: '#f8dfe3', stroke: '#8c1d3a', highlight: '#ffffff', dark: '#4a0c1d', spores: '#a3203f' },
    // There are no standard disk sizes for Monascus, so these are estimates.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 20 },
      { code: 'VOR', name: 'voriconazole', zone: 24 },
      { code: 'ITC', name: 'itraconazole', zone: 22 },
      { code: 'TRB', name: 'terbinafine', zone: 18 },
      { code: 'FLC', name: 'fluconazole', zone: 12 },
    ],
  },
  phoebe: {
    facts: [
      "Phoebe is a pin mold whose spore stalks can reach 10 cm tall, huge for a mold.",
      "Phoebe's stalks bend toward light, helping scientists study how cells sense it.",
      "Phoebe's stalks can bend away from nearby objects without touching them.",
      "Phoebe makes beta-carotene, the same pigment that helps make carrots orange.",
      "Phoebe's round spore sacs sit atop her stalks and turn dark as they mature.",
      "Each of Phoebe's tall spore stalks is a single giant cell with many nuclei.",
      "Phoebe grows on dung and decaying plant material in damp habitats.",
      "Phoebe is a pin mold, outside the sac-fungus and club-fungus branches.",
      "Phoebe's threads have few cross-walls, leaving much of their inside connected.",
      "Phoebe's stalks sense gravity, helping them grow upward even in darkness.",
    ],
    scientific: 'Phycomyces blakesleeanus',
    color: '#95600a', // for her name above the dish
    kind: 'mold',
    // Her colonies turn golden as they ripen, gathered on the side facing
    // the light (see mold.js).
    leaning: true,
    colors: { fill: '#fff1cc', stroke: '#a5680a', highlight: '#ffffff', dark: '#4f3000', spores: '#eba91e' },
    // There are no standard disk sizes for Phycomyces, so these are
    // estimates. Like other pin molds she's naturally resistant to
    // voriconazole and fluconazole, so those aren't used.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 24 },
      { code: 'POS', name: 'posaconazole', zone: 20 },
      { code: 'ITC', name: 'itraconazole', zone: 13 },
    ],
  },
  allie: {
    facts: [
      "Allie is among the most common airborne molds and a well-known cause of allergies.",
      "Allie's spores often peak on warm, dry, windy days, when allergy counts climb.",
      "Allie and her close relatives cause dark leaf spots and fruit rots on many crops.",
      "Allie's spores grow in chains, the youngest at the tip, each on the beak of the last.",
      "Allie's big spores are split into little \"windowpanes\" by walls running both ways.",
      "Allie's spores are dark from melanin, a pigment that also colors skin and hair.",
      "Allie's dark pigment can help her spores survive sunlight and drying out.",
      "Allie lives on plants and in soil, and indoors where damp builds up.",
      "Allie is a sac fungus, on a branch with many molds that spot leaves.",
      "Allie's colonies on agar are fast-growing, dark olive-brown, and suede-like.",
    ],
    scientific: 'Alternaria alternata',
    color: '#6b5a2e', // for her name above the dish
    kind: 'mold',
    // Colonies darken to a velvety olive-brown (mold.js).
    velvety: true,
    colors: { fill: '#f1ead2', stroke: '#6b5a2e', highlight: '#ffffff', dark: '#3a2f12', spores: '#4f4626' },
    // Estimated zones. No fluconazole: she shrugs it off.
    antifungals: [
      { code: 'POS', name: 'posaconazole', zone: 24 },
      { code: 'AMB', name: 'amphotericin B', zone: 22 },
      { code: 'VOR', name: 'voriconazole', zone: 16 },
      { code: 'ITC', name: 'itraconazole', zone: 14 },
    ],
  },
  camille: {
    facts: [
      "Camille makes the white, fuzzy rind on brie and camembert cheese.",
      "Cheesemakers add Camille's spores to milk or spray them on young cheese.",
      "Camille softens cheese from the outside in, making it creamy and gooey.",
      "Camille's species is named for Camembert cheese, which is named for a Normandy village.",
      "Camille's white coat comes from a white mutant of a gray-green mold.",
      "Camille is a clone, so her spore supply may be fading.",
      "Camille is a cousin of Penelope, the penicillin mold, with the same brush-shaped stalks.",
      "Camille's colonies on agar are white and fluffy, like cotton.",
      "Camille likes it cool and damp, like the cellars where cheeses ripen.",
      "Camille is a sac fungus, like her cousin Penelope and Fumi.",
    ],
    scientific: 'Penicillium camemberti',
    color: '#7a6857', // for her name above the dish
    kind: 'mold',
    // Snow-white colonies that merge into one rind (mold.js).
    rind: true,
    colors: { fill: '#fbf7ee', stroke: '#8a7867', highlight: '#ffffff', dark: '#4a3f35', spores: '#f1e8d6' },
    // Estimated zones. No fluconazole: she shrugs it off.
    antifungals: [
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'POS', name: 'posaconazole', zone: 22 },
      { code: 'ITC', name: 'itraconazole', zone: 18 },
      { code: 'AMB', name: 'amphotericin B', zone: 16 },
    ],
  },
  molly: {
    facts: [
      "Molly is a pin mold that grows fast and fluffy on bread, fruit and lab plates.",
      "Molly's species name, *circinelloides*, nods to her curled, hooked side branches.",
      "Molly's genus name, *Mucor*, is the Latin word for mold.",
      "Without air, Molly can switch to growing as round, yeast-like cells.",
      "Molly's cousins help turn tofu into *sufu*, a creamy, cheese-like treat.",
      "Molly has no runners or root tufts, unlike her cousin Poppy.",
      "Molly's stalks branch, and each branch ends in its own round spore pod.",
      "Scientists study Molly to learn how fungi switch between mold and yeast shapes.",
      "Molly can make beta-carotene, the pigment that makes carrots orange.",
      "Molly is naturally resistant to some antifungals, like voriconazole.",
    ],
    scientific: 'Mucor circinelloides',
    color: '#8a4f7d', // for her name above the dish
    kind: 'mold',
    colors: { fill: '#ecc8e2', stroke: '#8a4f7d', highlight: '#ffffff', dark: '#4a2442', spores: '#9a6a8e' },
    // There are no standard disk sizes for Mucor, so these are estimates.
    // Like other pin molds she's naturally resistant to voriconazole and
    // fluconazole (no disks for them); amphotericin B is what doctors use.
    antifungals: [
      { code: 'AMB', name: 'amphotericin B', zone: 23 },
      { code: 'POS', name: 'posaconazole', zone: 17 },
      { code: 'ITC', name: 'itraconazole', zone: 12 },
    ],
  },  tessa: {
    facts: [
      "Tessa is a fast mold that spreads across agar in bright green rings.",
      "Tessa's enzymes help give stonewashed jeans their soft, faded look.",
      "Tessa's enzymes break down cellulose, the tough stuff in plant walls.",
      "Tessa was first found munching on army tent canvas in the Solomon Islands.",
      "Tessa's species name, *reesei*, honors Elwyn Reese, the scientist who studied her.",
      "Tessa's genus name, *Trichoderma*, means \"hair skin\" in Greek.",
      "Tessa's spores sit in sticky green balls at the tips of bottle-shaped branches.",
      "Tessa's branches pair up on her stalk, longest at the bottom, like a tiny pine tree.",
      "Tessa's cousins guard plant roots by attacking harmful molds.",
      "Tessa's enzymes help turn plant scraps into sugar for making fuel.",
    ],
    scientific: 'Trichoderma reesei',
    color: '#1a8c22', // for her name above the dish
    kind: 'mold',
    // Her colonies ripen in green rings, the way she grows on agar (see mold.js).
    ringed: true,
    colors: { fill: '#ddf6df', stroke: '#1a8c22', highlight: '#ffffff', dark: '#0c4a12', spores: '#3fa83c' },
    // There are no standard disk sizes for Trichoderma, so these are
    // estimates. Terbinafine works best on her; she shrugs off fluconazole
    // (no disk for it), and itraconazole barely touches her.
    antifungals: [
      { code: 'TRB', name: 'terbinafine', zone: 27 },
      { code: 'VOR', name: 'voriconazole', zone: 19 },
      { code: 'AMB', name: 'amphotericin B', zone: 15 },
      { code: 'POS', name: 'posaconazole', zone: 12 },
    ],
  },

  fumi: {
    facts: [
      "Fumi's species name, *fumigatus*, means \"smoky,\" for her smoky grey-green colonies.",
      "Fumi's genus is named for the aspergillum, a sprinkler used for holy water.",
      "Fumi's spores are only 2 to 3 micrometers across, so tiny they float on the air.",
      "Most people breathe in hundreds of Fumi's spores every day, and healthy lungs clear them.",
      "Fumi can grow at 50 °C, so she thrives in hot, rotting compost heaps.",
      "Fumi can cause aspergillosis, a lung infection in people with weak immune systems.",
      "Fumi's spores wear a coat of protein rodlets that hides them from the immune system.",
      "Fumi's spores get their grey-green color from a pigment called DHN-melanin.",
      "Fumi extends and branches her hyphae, often forming a circular colony on a plate.",
      "Fumi's colonies usually start white, then turn grey-green as she makes spores.",
      "Fumi makes chains of spores around a swollen stalk tip, forming a column-like head.",
      "Voriconazole is a first-line treatment for invasive aspergillosis caused by Fumi.",
      "Fumi is naturally resistant to fluconazole, a drug that works on many yeasts.",
      "Agricultural azole fungicides can select Fumi strains that resist azole medicines.",
    ],
    scientific: 'Aspergillus fumigatus',
    color: '#2f6b5e', // for her name above the dish
    kind: 'mold',
    // `fill`/`stroke`/`highlight`/`dark` are her spore's colors; `spores` is
    // the smoky green her colonies turn as they make spores.
    colors: { fill: '#dcebe5', stroke: '#3f7a6c', highlight: '#f4faf7', dark: '#1f4d43', spores: '#5b8c80' },
    // Molds have a CLSI disk test too (M51), but there are no settled zone
    // sizes for Aspergillus, so these are rough estimates. Like most molds,
    // she's naturally resistant to fluconazole, so she gets no FLC disk.
    antifungals: [
      { code: 'VOR', name: 'voriconazole', zone: 28 },
      { code: 'ITC', name: 'itraconazole', zone: 18 },
      { code: 'POS', name: 'posaconazole', zone: 30 },
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'CAS', name: 'caspofungin', zone: 16 },
    ],
  },
  penelope: {
    facts: [
      "Alexander Fleming found Penelope's penicillin in 1928, when she spoiled one of his plates.",
      "Penelope's genus, *Penicillium*, means \"little paintbrush,\" for her spore stalks.",
      "Penelope's penicillin blocks bacterial cell-wall building.",
      "Modern penicillin-producing strains descend from Penelope on a moldy cantaloupe in Peoria.",
      "Mary Hunt, nicknamed \"Moldy Mary,\" found Penelope on a moldy cantaloupe in 1943.",
      "By D-Day in 1944, enough of Penelope's penicillin was made to treat wounded soldiers.",
      "Penelope's colonies are blue-green and velvety, with a fluffy white edge.",
      "Penelope's cousins make blue cheese like Roquefort and the white rind on Brie.",
      "Penelope's spores are so light they float on the air, so she turns up on bread and fruit.",
      "Penelope is an ascomycete, in the same big fungal group as Fumi, Sasha and Candi.",
      "Penelope's species name, *rubens*, means \"reddish.\"",
      "Fleming's mold was long called *Penicillium notatum*, but it turned out to be Penelope.",
    ],
    scientific: 'Penicillium rubens',
    color: '#3d5a8f', // for her name above the dish
    kind: 'mold',
    // All denim blue: `fill`/`stroke`/`highlight`/`dark` for her stalk,
    // and `spores` for the blue her colonies turn as they make spores.
    colors: { fill: '#dde6f0', stroke: '#3d5a80', highlight: '#f5f8fc', dark: '#26385a', spores: '#5f7fa8' },
    // There are no standard disk sizes for Penicillium, so these are
    // estimates from how well each drug works on her in the lab. Like most
    // molds, she's naturally resistant to fluconazole, so she gets no FLC disk.
    antifungals: [
      { code: 'ITC', name: 'itraconazole', zone: 24 },
      { code: 'AMB', name: 'amphotericin B', zone: 18 },
      { code: 'POS', name: 'posaconazole', zone: 26 },
      { code: 'VOR', name: 'voriconazole', zone: 20 },
      { code: 'CAS', name: 'caspofungin', zone: 16 },
    ],
  },
  isla: {
    facts: [
      "Isla is the blue mold that grows on old oranges, lemons and limes.",
      "Isla's species name, *italicum*, means \"Italian.\"",
      "Isla gets into fruit through tiny cuts and scrapes in the peel.",
      "Isla can spread from a moldy orange to the healthy ones touching it.",
      "Isla keeps growing in the cold, only more slowly, so chilled fruit can still spoil.",
      "Isla's cousin, the green mold *Penicillium digitatum*, often shows up on the same fruit.",
      "Isla's stalks can bundle together into little tufts on fruit.",
      "Isla's spores grow in chains on brush-shaped stalks, like Penelope's and Camille's.",
      "Isla's colonies on agar are blue-green and velvety, with a white edge.",
      "Fruit packers handle oranges gently, since an unbroken peel keeps Isla out.",
      "Isla is a sac fungus, in the same big group as Penelope, Camille and Fumi.",
    ],
    scientific: 'Penicillium italicum',
    color: '#172554', // for her name above the dish
    kind: 'mold',
    colors: { fill: '#dce4f5', stroke: '#1e3a8a', highlight: '#ffffff', dark: '#0f1d4a', spores: '#4a6cc4' },
    // Estimated zones. No fluconazole: she shrugs it off.
    antifungals: [
      { code: 'POS', name: 'posaconazole', zone: 25 },
      { code: 'VOR', name: 'voriconazole', zone: 22 },
      { code: 'ITC', name: 'itraconazole', zone: 19 },
      { code: 'AMB', name: 'amphotericin B', zone: 14 },
    ],
  },
  miri: {
    facts: [
      "Miri is koji mold, grown on rice and soybeans to make miso and soy sauce.",
      "Miri turns rice starch into sugar for yeast to ferment into sake.",
      "Miri's enzymes unlock the savory umami taste in miso and soy sauce.",
      "In 2006, Japan's Brewing Society named Miri a national fungus.",
      "Miri is kin to *A. flavus*, but food strains do not make aflatoxin.",
      "Miri has been cultivated in East Asia for more than 1,000 years.",
      "Miri often grows radiating spore chains, making a round puff-like head.",
      "Miri's colonies can start white, then turn yellow-green to olive.",
      "In 1894, Jokichi Takamine patented Miri enzymes as Taka-diastase.",
      "Miri helps make mirin, rice vinegar, and amazake, a sweet rice drink.",
      "Miri and Fumi are cousins in the genus *Aspergillus*.",
      "Miri's species name, *oryzae*, means of rice.",
    ],
    scientific: 'Aspergillus oryzae',
    color: '#8c6d0f', // for her name above the dish
    kind: 'mold',
    // All golden honey: `fill`/`stroke`/`highlight`/`dark` for her spore
    // head and stalk, and `spores` for the olive yellow-green her colonies
    // turn as they make spores.
    colors: { fill: '#f7e6a0', stroke: '#8c6d0f', highlight: '#fffaf0', dark: '#4f3d06', spores: '#7d8a22' },
    // There are no standard disk sizes for Aspergillus, so these are
    // estimates from how well each drug works on her in the lab. Like Fumi,
    // she's naturally resistant to fluconazole, so she gets no FLC disk.
    antifungals: [
      { code: 'VOR', name: 'voriconazole', zone: 26 },
      { code: 'AMB', name: 'amphotericin B', zone: 16 },
      { code: 'POS', name: 'posaconazole', zone: 28 },
      { code: 'ITC', name: 'itraconazole', zone: 20 },
      { code: 'CAS', name: 'caspofungin', zone: 18 },
    ],
  },
};

// How each antifungal works, keyed by its disk's code. On a game over, the
// "Did you know?" line shows the one for the disk she hit (facts.js).
export const ANTIFUNGAL_FACTS = {
  VOR: 'Voriconazole blocks ergosterol production, weakening her cell membrane.',
  AMB: 'Amphotericin B binds ergosterol and makes her cell membrane leak.',
  ITC: 'Itraconazole blocks ergosterol production, weakening her cell membrane.',
  CAS: 'Caspofungin blocks production of a cell wall building block, weakening her wall.',
  FLC: 'Fluconazole blocks ergosterol production, weakening her cell membrane.',
  POS: 'Posaconazole blocks ergosterol production, weakening her cell membrane.',
  NY: 'Nystatin binds ergosterol and makes her cell membrane leak.',
  TRB: 'Terbinafine blocks ergosterol production and makes harmful squalene build up.',
  MCF: 'Micafungin blocks production of a cell wall building block, weakening her wall.',
  KCA: 'Ketoconazole blocks ergosterol production, weakening her cell membrane.',
  '5FC': 'Flucytosine turns into chemicals that disrupt her DNA and protein production.',
  GRI: 'Griseofulvin disrupts the tiny fibers that separate her chromosomes during division.',
};

// Each level adds an antifungal disk and doubles the colony you need to grow.
// A mold (Fumi) needs `colonies` colonies instead: 6 on level 1, and 6 more
// each level.
export const LEVELS = [
  { disks: 1, target: 4, colonies: 6 },
  { disks: 2, target: 8, colonies: 12 },
  { disks: 3, target: 16, colonies: 18 },
  { disks: 4, target: 32, colonies: 24 },
  { disks: 5, target: 64, colonies: 30 },
  { disks: 6, target: 128, colonies: 36 },
  { disks: 7, target: 256, colonies: 42 },
];

export const GAME = {
  GROUP_CAP: 8, // max cells per cluster
  CHAIN_CAP: 4, // max cells per chain, for a yeast that grows in chains (Yara)
  SNAP_REACH: 0.3, // bud attachment range, relative to dish radius
  NUTRIENTS_PER_DIVISION: 1, // nutrients per bud
  SPEED: 0.8, // dish radii per second
  ARRIVE: 0.01, // pointer tolerance, relative to dish radius
  DRAG_SPEED: 2, // drag cap in radii/sec; prevents skipping zones
  BURST_SPEED: 0.1, // split-off push; travel ≈ 0.5 × speed / settle rate
  SETTLE_RATE: 4, // slowdown rate; higher stops sooner
  SETTLE_MS: 1500, // time until offspring stay put
  SPACING: 0.5, // minimum spacing as a fraction of combined cell reach
  DIVIDE_MS: 600,

  // Disk size, center distance, and center-to-center gap in dish radii.
  DISK_RADIUS: 0.085,
  DISK_MIN_DISTANCE: 0.4,
  DISK_MAX_DISTANCE: 0.65,
  DISK_MIN_GAP: 0.4,

  // Zones block offspring and kill the player; mm maps linearly to width,
  // clamped to these limits. Widths are fractions of the dish radius.
  ZONE_MM_SMALL: 13,
  ZONE_MM_BIG: 40,
  ZONE_MIN_WIDTH: 0.02,
  ZONE_MAX_WIDTH: 0.075,

  // Zones grow from this fraction to full width over this many seconds.
  ZONE_START: 0.1,
  ZONE_SPREAD_SECONDS: 20,
  SWIM_ROOM: 0.13, // minimum gap between zones, in dish radii
  YEAST_NUTRIENTS: 8, // nutrient flecks on the agar at a time for a yeast

  // Molds (mold.js): the spore floats a little faster than a yeast swims.
  // A colony starts at COLONY_START and spreads at a steady pace, as hyphae
  // grow from its edge, to COLONY_FULL (dish radii) over COLONY_GROW_SECONDS.
  SPORE_SPEED: 1,
  MOLD_NUTRIENTS: 3, // flecks on the agar at a time (yeasts get YEAST_NUTRIENTS)
  COLONY_START: 0.025,
  COLONY_FULL: 0.15,
  COLONY_GROW_SECONDS: 5,
  // Bea's pods (mold.js) are this much the size of a colony. A ripe pod
  // bursts into SWIMMERS little swimmers that paddle at SWIM_SPEED (dish
  // radii a second) to the nearest nutrient within SWIM_RANGE, and give up
  // after SWIM_SECONDS. SWIMMER_R is a swimmer's radius.
  POD_SCALE: 0.5,
  // Ember's colonies (mold.js) grow to FAST_FULL over FAST_GROW_SECONDS:
  // about a third faster than anyone else's, and just a little wider.
  FAST_FULL: 0.16,
  FAST_GROW_SECONDS: 4,
  // Inka's colonies (mold.js) melt into ink over MELT_SECONDS once they're
  // full size.
  MELT_SECONDS: 3,
  SWIMMERS: 3,
  SWIM_SPEED: 0.32,
  SWIM_RANGE: 0.5,
  SWIM_SECONDS: 5,
  SWIMMER_R: 0.016,
};
