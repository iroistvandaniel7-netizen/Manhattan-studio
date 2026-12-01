/* ============================================================
   HAPPY BYTES – adatok
   Itt lehet árakat, termékeket, képeket és a cég adatait átírni.
   ============================================================ */

const CONFIG = {
  shopName: "Happy Bytes",
  currency: "€",            // pl. "Ft" – a formázás automatikusan igazodik
  locale: "hu-HU",
  orderEmail: "rendeles@happybytes.example", // ide érkeznek a rendelések (CSERÉLD LE)
  phone: "+36 00 000 0000",                  // CSERÉLD LE
  address: "[Utca, házszám, város]",         // CSERÉLD LE
  deliveryFee: 4.9,
  freeDeliveryFrom: 60,
  minLeadDaysCake: 3        // egyedi tortát legkorábban ennyi nap múlva lehet átvenni
};

/* Képek: Unsplash (ingyenesen felhasználható). Ha egy kép nem töltődik be,
   az oldal automatikusan egy rózsaszín helyettesítő grafikát rak a helyére. */
const IMG = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

const CATEGORIES = [
  { id: "tortak",     name: "Torták",           icon: "🎂", img: IMG("1578985545062-69928b1d9587") },
  { id: "sutemenyek", name: "Sütemények",       icon: "🍰", img: IMG("1565958011703-44f9829ba187") },
  { id: "macaron",    name: "Macaronok",        icon: "🌸", img: IMG("1569864358642-9d1684040f43") },
  { id: "cupcake",    name: "Cupcake & muffin", icon: "🧁", img: IMG("1486427944299-d1955d23e34d") },
  { id: "cookie",     name: "Kekszek & cookie", icon: "🍪", img: IMG("1499636136210-6f4ee915583e") },
  { id: "pohar",      name: "Pohárkrémek",      icon: "🍨", img: IMG("1488477181946-6428a0291777") },
  { id: "fank",       name: "Fánk & cake pop",  icon: "🍩", img: IMG("1551024601-bec78aea704b") },
  { id: "sos",        name: "Sós falatok",      icon: "🥐", img: IMG("1509440159596-0249088772ff") }
];

const PRODUCTS = [
  // Torták
  { id: "t1", cat: "tortak", name: "Belga csokoládétorta", price: 39.9, unit: "12 szelet", tags: ["népszerű"], desc: "Három réteg kakaós piskóta, 70%-os belga étcsoki ganache, tükörfényes bevonat.", img: IMG("1578985545062-69928b1d9587") },
  { id: "t2", cat: "tortak", name: "Red velvet torta", price: 42.0, unit: "12 szelet", tags: ["új"], desc: "Bársonyos vörös piskóta, krémsajtos vaníliakrém, fehércsoki forgács.", img: IMG("1586788680434-30d324b2d46f") },
  { id: "t3", cat: "tortak", name: "Eper-mascarpone torta", price: 38.5, unit: "12 szelet", tags: [], desc: "Vaníliás piskóta, könnyű mascarpone krém és friss eper rétegek.", img: IMG("1565958011703-44f9829ba187") },
  { id: "t4", cat: "tortak", name: "Sós karamellás drip torta", price: 44.0, unit: "14 szelet", tags: ["népszerű"], desc: "Karamellás piskóta, sós karamell töltelék, csorgatott tejcsoki.", img: IMG("1621303837174-89787a7d4729") },
  { id: "t5", cat: "tortak", name: "Klasszikus Sacher", price: 36.0, unit: "12 szelet", tags: [], desc: "A bécsi klasszikus: csokoládés tészta, sárgabaracklekvár, étcsokoládé máz.", img: IMG("1563729784474-d77dbb933a9e") },
  { id: "t6", cat: "tortak", name: "Esküvői naked cake", price: 129.0, unit: "3 emelet / 40 szelet", tags: ["egyedi"], desc: "Háromemeletes, félig bevont torta friss virágokkal és gyümölccsel.", img: IMG("1535141192574-5d4897c12636") },

  // Sütemények
  { id: "s1", cat: "sutemenyek", name: "Krémes", price: 2.9, unit: "1 szelet", tags: ["népszerű"], desc: "Leveles tészta, selymes vaníliás krém, porcukorral.", img: IMG("1464305795204-6f5bbfc7fb81") },
  { id: "s2", cat: "sutemenyek", name: "Zserbó", price: 2.4, unit: "1 szelet", tags: [], desc: "Dió, sárgabaracklekvár és étcsoki – ahogy a nagyi csinálta.", img: IMG("1606313564200-e75d5e30476c") },
  { id: "s3", cat: "sutemenyek", name: "New York cheesecake", price: 3.8, unit: "1 szelet", tags: [], desc: "Krémes sajttorta kekszalapon, erdei gyümölcs öntettel.", img: IMG("1533134242443-d4fd215305ad") },
  { id: "s4", cat: "sutemenyek", name: "Tiramisu", price: 3.5, unit: "1 szelet", tags: [], desc: "Kávéba mártott babapiskóta, mascarpone krém, kakaópor.", img: IMG("1571877227200-a0d98ea607e9") },
  { id: "s5", cat: "sutemenyek", name: "Gluténmentes brownie", price: 2.6, unit: "1 db", tags: ["gluténmentes"], desc: "Ragacsos közepű, roppanós tetejű étcsokis brownie.", img: IMG("1606313564200-e75d5e30476c") },
  { id: "s6", cat: "sutemenyek", name: "Gyümölcsös tartelette", price: 3.2, unit: "1 db", tags: ["új"], desc: "Vajas omlós kosárka, vaníliakrém, szezonális gyümölcs.", img: IMG("1488477181946-6428a0291777") },

  // Macaron
  { id: "m1", cat: "macaron", name: "Macaron válogatás – 6 db", price: 9.9, unit: "6 db", tags: ["népszerű"], desc: "Málna, pisztácia, sós karamell, citrom, csoki, vanília.", img: IMG("1569864358642-9d1684040f43") },
  { id: "m2", cat: "macaron", name: "Macaron díszdoboz – 12 db", price: 18.5, unit: "12 db", tags: ["ajándék"], desc: "Szalaggal átkötött díszdoboz, választható üdvözlőkártyával.", img: IMG("1558326567-98ae2405596b") },
  { id: "m3", cat: "macaron", name: "Rózsa-licsi macaron", price: 1.8, unit: "1 db", tags: ["új"], desc: "Rózsavizes héj, licsis fehércsoki ganache.", img: IMG("1569864358642-9d1684040f43") },

  // Cupcake
  { id: "c1", cat: "cupcake", name: "Vaníliás cupcake", price: 3.2, unit: "1 db", tags: [], desc: "Madagaszkári vanília, felvert vajkrém, színes cukorszórás.", img: IMG("1486427944299-d1955d23e34d") },
  { id: "c2", cat: "cupcake", name: "Oreo cupcake", price: 3.5, unit: "1 db", tags: ["népszerű"], desc: "Kakaós muffin, oreos krémsajt hab, kekszmorzsa.", img: IMG("1599785209707-a456fc1337bb") },
  { id: "c3", cat: "cupcake", name: "Áfonyás muffin", price: 2.4, unit: "1 db", tags: [], desc: "Puha muffin rengeteg áfonyával és morzsás tetővel.", img: IMG("1607958996333-41aef7caefaa") },

  // Cookie
  { id: "k1", cat: "cookie", name: "Csokis cookie", price: 1.9, unit: "1 db", tags: ["népszerű"], desc: "Barnavajas tészta, három féle csokoládé darabokkal.", img: IMG("1499636136210-6f4ee915583e") },
  { id: "k2", cat: "cookie", name: "Linzer szív", price: 1.2, unit: "1 db", tags: [], desc: "Omlós linzer, házi málnalekvárral töltve.", img: IMG("1558961363-fa8fdf82db35") },
  { id: "k3", cat: "cookie", name: "Mézeskalács csomag", price: 7.9, unit: "8 db", tags: ["ajándék"], desc: "Kézzel díszített mézeskalácsok díszcsomagolásban.", img: IMG("1481391032119-d89fee407e44") },

  // Pohárkrémek
  { id: "p1", cat: "pohar", name: "Eper-mascarpone pohárkrém", price: 3.9, unit: "1 pohár", tags: [], desc: "Kekszmorzsa, mascarpone hab, eperpüré.", img: IMG("1488477181946-6428a0291777") },
  { id: "p2", cat: "pohar", name: "Panna cotta málnával", price: 3.4, unit: "1 pohár", tags: ["gluténmentes"], desc: "Vaníliás tejszínes panna cotta, friss málnaöntet.", img: IMG("1488900128323-21503983a07e") },

  // Fánk & cake pop
  { id: "f1", cat: "fank", name: "Glazúros fánk", price: 2.2, unit: "1 db", tags: [], desc: "Puha kelt fánk rózsaszín glazúrral és szórással.", img: IMG("1551024601-bec78aea704b") },
  { id: "f2", cat: "fank", name: "Cake pop – 6 db", price: 8.5, unit: "6 db", tags: ["gyerekparti"], desc: "Pálcikás tortagombócok csokibevonattal, színes díszítéssel.", img: IMG("1607920591413-4ec007e70023") },

  // Sós
  { id: "o1", cat: "sos", name: "Vajas croissant", price: 1.8, unit: "1 db", tags: [], desc: "Francia vajjal hajtogatott, ropogós croissant.", img: IMG("1555507036-ab1f4038808a") },
  { id: "o2", cat: "sos", name: "Sajtos pogácsa", price: 6.5, unit: "500 g", tags: ["népszerű"], desc: "Tepertős vagy sajtos – omlós, frissen sütve.", img: IMG("1509440159596-0249088772ff") }
];

/* ============================================================
   TORTATERVEZŐ – opciók és árak
   ============================================================ */
const BUILDER = {
  tiers: [
    { id: 1, name: "1 emelet", note: "kis ünneplésekhez", price: 0 },
    { id: 2, name: "2 emelet", note: "születésnap, keresztelő", price: 25 },
    { id: 3, name: "3 emelet", note: "esküvő, nagy buli", price: 55 }
  ],
  sizes: [
    { id: 16, name: "Ø 16 cm", servings: 8,  price: 26 },
    { id: 20, name: "Ø 20 cm", servings: 12, price: 34 },
    { id: 24, name: "Ø 24 cm", servings: 18, price: 46 },
    { id: 28, name: "Ø 28 cm", servings: 26, price: 62 }
  ],
  shapes: [
    { id: "kerek",     name: "Kerek",     price: 0 },
    { id: "sziv",      name: "Szív",      price: 6 },
    { id: "szogletes", name: "Szögletes", price: 4 }
  ],
  sponges: [
    { id: "vanilia",  name: "Vaníliás",      color: "#f4d9a6", price: 0 },
    { id: "kakaos",   name: "Kakaós",        color: "#5a3222", price: 0 },
    { id: "redvelvet",name: "Red velvet",    color: "#9b1b30", price: 4 },
    { id: "citrom",   name: "Citromos",      color: "#f7e27c", price: 2 },
    { id: "dios",     name: "Diós",          color: "#b78a5c", price: 3 },
    { id: "repa",     name: "Répatorta",     color: "#d08a45", price: 3 }
  ],
  fillings: [
    { id: "etcsoki",   name: "Belga étcsoki ganache", color: "#3b1f14", price: 4 },
    { id: "tejcsoki",  name: "Tejcsokoládé krém",     color: "#8a5a3c", price: 3 },
    { id: "fehercsoki",name: "Fehércsoki-vanília",    color: "#fbf1dc", price: 3 },
    { id: "ruby",      name: "Ruby csokoládé",        color: "#e58aa6", price: 6 },
    { id: "mascarpone",name: "Mascarpone-vanília",    color: "#fff6e8", price: 2 },
    { id: "eper",      name: "Eper",                  color: "#ff6b8b", price: 3 },
    { id: "malna",     name: "Málna",                 color: "#d6336c", price: 3 },
    { id: "karamell",  name: "Sós karamell",          color: "#c98a3a", price: 4 },
    { id: "pisztacia", name: "Pisztácia",             color: "#a8c686", price: 7 },
    { id: "mogyoro",   name: "Mogyorós nugát",        color: "#9c6b45", price: 4 }
  ],
  coatings: [
    { id: "vajkrem",  name: "Vajkrém",               note: "selymes, színezhető", price: 0 },
    { id: "naked",    name: "Naked (félig bevont)",  note: "látszanak a rétegek", price: 0 },
    { id: "fondant",  name: "Fondant",               note: "sima, hibátlan felület", price: 12 },
    { id: "tukor",    name: "Tükörglazúr",           note: "fényes, mint az üveg", price: 10 }
  ],
  colors: [
    { id: "pink",    name: "Rózsaszín",   hex: "#ff8cc1" },
    { id: "puder",   name: "Púder",       hex: "#f9d3de" },
    { id: "feher",   name: "Fehér",       hex: "#fbf7f2" },
    { id: "menta",   name: "Menta",       hex: "#a9e5cf" },
    { id: "lila",    name: "Levendula",   hex: "#c9b3f2" },
    { id: "kek",     name: "Babakék",     hex: "#a8d4f5" },
    { id: "sarga",   name: "Vanília",     hex: "#fbe7a1" },
    { id: "fekete",  name: "Fekete",      hex: "#2a1a22" }
  ],
  drips: [
    { id: "nincs",   name: "Nincs",        hex: null,      price: 0 },
    { id: "et",      name: "Étcsoki",      hex: "#3b1f14", price: 5 },
    { id: "tej",     name: "Tejcsoki",     hex: "#7b4a2e", price: 5 },
    { id: "feher",   name: "Fehércsoki",   hex: "#fdf3e1", price: 5 },
    { id: "ruby",    name: "Ruby csoki",   hex: "#e46d93", price: 7 },
    { id: "karamell",name: "Karamell",     hex: "#c98a3a", price: 5 }
  ],
  decorations: [
    { id: "gyumolcs", name: "Friss gyümölcs",   price: 6 },
    { id: "macaron",  name: "Macaronok",        price: 8 },
    { id: "virag",    name: "Ehető virágok",    price: 7 },
    { id: "arany",    name: "Aranyfüst",        price: 9 },
    { id: "szoras",   name: "Színes szórás",    price: 2 },
    { id: "csokidisz",name: "Csokoládé dekor",  price: 5 },
    { id: "gyertya",  name: "Számgyertya",      price: 3 },
    { id: "ostya",    name: "Fotós ostya",      price: 8 }
  ],
  diets: [
    { id: "glutenmentes", name: "Gluténmentes",  price: 8 },
    { id: "laktozmentes", name: "Laktózmentes",  price: 6 },
    { id: "cukormentes",  name: "Hozzáadott cukor nélkül", price: 8 }
  ],
  inscriptionPrice: 3
};
