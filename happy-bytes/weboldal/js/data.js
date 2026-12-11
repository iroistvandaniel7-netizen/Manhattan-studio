/* ============================================================
   HAPPY BYTES – adatok
   Itt lehet árakat, termékeket, képeket és a cég adatait átírni.
   ============================================================ */

const CONFIG = {
  shopName: "Happy Bites",
  currency: "EUR",
  locale: "hu-HU",
  orderEmail: "rendeles@happybites.example",   // CSERÉLD LE
  phoneOrder: "0915 758 371",
  address: "Csernibrod",
  mapUrl: "https://maps.google.com",            // Google Térkép link – CSERÉLD LE
  deliveryFee: 4.90,
  freeDeliveryFrom: 50,
  minLeadDaysCake: 3,
  social: { facebook: "#", instagram: "#", tiktok: "#", youtube: "#" }
};

const IMG = (name) => `assets/img/${name}.jpg`;

/* Kategóriák – a jakabfidavid.com szerkezetét követve */
const CATEGORIES = [
  { id: "desszertek", name: "Desszertek" },
  { id: "csoki",      name: "Csokoládék és bonbonok" },
  { id: "macaron",    name: "Macaronok" },
  { id: "cupcake",    name: "Cupcake & muffin" },
  { id: "keksz",      name: "Kekszek & fánkok" },
  { id: "bejgli",     name: "Bejglik" },
];

/* Torta méretek (mint a mintaoldalon: 16 / 18 / 22 / 24 cm) */
const CAKE_SIZES = [
  { id: "16", name: "16 cm", note: "kb. 8 szelet",  mult: 1 },
  { id: "18", name: "18 cm", note: "kb. 10 szelet", mult: 1.3 },
  { id: "22", name: "22 cm", note: "kb. 16 szelet", mult: 1.65 },
  { id: "24", name: "24 cm", note: "kb. 20 szelet", mult: 1.94 }
];
const GLAZE_COLORS = [
  { id: "rozsaszin", name: "Rózsaszín", hex: "#ff8cc1" },
  { id: "feher",     name: "Fehér",     hex: "#fbf7f2" },
  { id: "piros",     name: "Piros",     hex: "#e0314b" },
  { id: "lila",      name: "Lila",      hex: "#9b6ad6" },
  { id: "kek",       name: "Kék",       hex: "#5aa6e6" },
  { id: "sarga",     name: "Sárga",     hex: "#f5d04c" },
  { id: "zold",      name: "Zöld",      hex: "#64c48a" },
  { id: "fekete",    name: "Fekete",    hex: "#241820" }
];
const CAKE_EXTRAS = { freeFrom: 7.50, box: 1 };

/*
  Termék mezők:
  price      – alapár (tortánál a 16 cm-es ár)
  oldPrice   – ha akciós, az eredeti ár
  stock      – készlet (ha nincs megadva, nem jelenik meg)
  type       – "simple" | "cake" | "variants" | "assort"
*/
const PRODUCTS = [
  // Minta termékek – a valódi kínálat később kerül ide.
  { id: "d0", cat: "desszertek", type: "assort", name: "Mini desszert válogatás – állítsd össze!", price: 2.50, img: IMG("tartelette"), tags: ["népszerű"], desc: "Válogasd össze a kedvenc mini desszertjeidet, darabra.",
    flavors: [
      { id: "eper", name: "Epres tartelette", price: 2.50 }, { id: "malna", name: "Málnás mousse", price: 3 },
      { id: "citrom", name: "Citromos habcsókos", price: 2.50 }, { id: "maracuja", name: "Maracuja kocka", price: 3 },
      { id: "pisztacia", name: "Pisztácia golyó", price: 3 }, { id: "csoki", name: "Étcsokoládés kupola", price: 2.50 },
      { id: "karamell", name: "Sós karamellás tartelette", price: 3 }, { id: "afonya", name: "Áfonyás sajttorta mini", price: 2.50 }
    ] },
  { id: "d1", cat: "desszertek", name: "Krémes szelet",          price: 3.50, stock: 24, img: IMG("kremes-szelet"),     tags: [],         desc: "Leveles tészta, selymes vaníliás krém, porcukorral." },
  { id: "d2", cat: "desszertek", name: "Tiramisu",               price: 4, stock: 18, img: IMG("tiramisu"),          tags: [],         desc: "Kávéba mártott babapiskóta, mascarpone krém, kakaópor." },
  { id: "d5", cat: "desszertek", name: "Ragacsos brownie",       price: 2.20, oldPrice: 2.50, stock: 30, img: IMG("brownie"), tags: [],     desc: "Roppanós tetejű, ragacsos közepű étcsokis brownie." },
  { id: "c1", cat: "csoki", name: "Bonbon box – 9 db",             price: 13, stock: 14, img: IMG("bonbon"), tags: ["ajándék"], desc: "Kézzel töltött bonbonok: málna, pisztácia, sós karamell." },
  { id: "c3", cat: "csoki", name: "Pisztáciás „Dubai” csoki – tejcsoki", price: 13, oldPrice: 15, stock: 40, img: IMG("pisztacias-csoki"), tags: ["népszerű"], desc: "Ropogós kadayif és pisztáciakrém tejcsokoládéban." },
  { id: "m2", cat: "macaron", name: "10 db-os macaron",  price: 13, stock: 15, img: IMG("macaron-pink"),   tags: ["népszerű"], desc: "Díszdobozban, szalaggal átkötve." },
  { id: "u1", cat: "cupcake", name: "Vaníliás cupcake szórással", price: 2.50, stock: 24, img: IMG("cupcake-vanilia"), tags: [], desc: "Madagaszkári vanília, felvert vajkrém." },
  { id: "k1", cat: "keksz", name: "Csokis cookie",        price: 2,  stock: 40, img: IMG("cookie"), tags: ["népszerű"], desc: "Barnavajas tészta háromféle csokoládéval." },
  { id: "b1", cat: "bejgli", name: "Diós bejgli",      price: 13, stock: 15, img: null, tags: ["szezonális"], desc: "Omlós, vajas tészta, bőséges diós töltelék. Kb. 50 dkg." }
];

/* ============================================================
   TORTATERVEZŐ – opciók és árak (EUR)
   ============================================================ */
const BUILDER = {
  tiers: [
    { id: 1, name: "1 emelet", note: "kis ünneplésekhez", price: 0 },
    { id: 2, name: "2 emelet", note: "születésnap, keresztelő", price: 23 },
    { id: 3, name: "3 emelet", note: "esküvő, nagy buli", price: 56 }
  ],
  sizes: [
    { id: 16, name: "Ø 16 cm", servings: 8,  price: 33 },
    { id: 20, name: "Ø 20 cm", servings: 12, price: 41 },
    { id: 24, name: "Ø 24 cm", servings: 18, price: 56 },
    { id: 28, name: "Ø 28 cm", servings: 26, price: 72 }
  ],
  shapes: [
    { id: "kerek",     name: "Kerek",     price: 0 },
    { id: "sziv",      name: "Szív",      price: 6.50 },
    { id: "szogletes", name: "Szögletes", price: 4 }
  ],
  sponges: [
    { id: "vanilia",   name: "Vaníliás",   color: "#f4d9a6", price: 0 },
    { id: "kakaos",    name: "Kakaós",     color: "#5a3222", price: 0 },
    { id: "redvelvet", name: "Red velvet", color: "#9b1b30", price: 4 },
    { id: "citrom",    name: "Citromos",   color: "#f7e27c", price: 2 },
    { id: "dios",      name: "Diós",       color: "#b78a5c", price: 3 },
    { id: "repa",      name: "Répatorta",  color: "#d08a45", price: 3 }
  ],
  fillings: [
    { id: "etcsoki",    name: "Belga étcsoki ganache", color: "#3b1f14", price: 4 },
    { id: "tejcsoki",   name: "Tejcsokoládé krém",     color: "#8a5a3c", price: 2.50 },
    { id: "fehercsoki", name: "Fehércsoki-vanília",    color: "#fbf1dc", price: 2.50 },
    { id: "ruby",       name: "Ruby csokoládé",        color: "#e58aa6", price: 6.50 },
    { id: "mascarpone", name: "Mascarpone-vanília",    color: "#fff6e8", price: 2 },
    { id: "eper",       name: "Eper",                  color: "#ff6b8b", price: 2.50 },
    { id: "malna",      name: "Málna",                 color: "#d6336c", price: 2.50 },
    { id: "karamell",   name: "Sós karamell",          color: "#c98a3a", price: 4 },
    { id: "pisztacia",  name: "Pisztácia",             color: "#a8c686", price: 7 },
    { id: "mogyoro",    name: "Mogyorós nugát",        color: "#9c6b45", price: 4 }
  ],
  coatings: [
    { id: "vajkrem", name: "Vajkrém",              note: "selymes, színezhető", price: 0 },
    { id: "naked",   name: "Naked (félig bevont)", note: "látszanak a rétegek", price: 0 },
    { id: "fondant", name: "Fondant",              note: "sima, hibátlan felület", price: 12 },
    { id: "tukor",   name: "Tükörglazúr",          note: "fényes, mint az üveg", price: 10 }
  ],
  colors: [
    { id: "pink",   name: "Rózsaszín", hex: "#ff8cc1" },
    { id: "puder",  name: "Púder",     hex: "#f9d3de" },
    { id: "feher",  name: "Fehér",     hex: "#fbf7f2" },
    { id: "menta",  name: "Menta",     hex: "#a9e5cf" },
    { id: "lila",   name: "Levendula", hex: "#c9b3f2" },
    { id: "kek",    name: "Babakék",   hex: "#a8d4f5" },
    { id: "sarga",  name: "Vanília",   hex: "#fbe7a1" },
    { id: "fekete", name: "Fekete",    hex: "#2a1a22" }
  ],
  drips: [
    { id: "nincs",    name: "Nincs",      hex: null,      price: 0 },
    { id: "et",       name: "Étcsoki",    hex: "#3b1f14", price: 5 },
    { id: "tej",      name: "Tejcsoki",   hex: "#7b4a2e", price: 5 },
    { id: "feher",    name: "Fehércsoki", hex: "#fdf3e1", price: 5 },
    { id: "ruby",     name: "Ruby csoki", hex: "#e46d93", price: 6.50 },
    { id: "karamell", name: "Karamell",   hex: "#c98a3a", price: 5 }
  ],
  decorations: [
    { id: "gyumolcs",  name: "Friss gyümölcs",  price: 6.50 },
    { id: "macaron",   name: "Macaronok",       price: 9 },
    { id: "virag",     name: "Ehető virágok",   price: 7.50 },
    { id: "arany",     name: "Aranyfüst",       price: 9 },
    { id: "szoras",    name: "Színes szórás",   price: 2.50 },
    { id: "csokidisz", name: "Csokoládé dekor", price: 5 },
    { id: "gyertya",   name: "Számgyertya",     price: 3 },
    { id: "ostya",     name: "Fotós ostya",     price: 8 }
  ],
  diets: [
    { id: "glutenmentes", name: "Gluténmentes",            price: 7.50 },
    { id: "laktozmentes", name: "Laktózmentes",            price: 7.50 },
    { id: "cukormentes",  name: "Hozzáadott cukor nélkül", price: 7.50 }
  ],
  inscriptionPrice: 3
};
