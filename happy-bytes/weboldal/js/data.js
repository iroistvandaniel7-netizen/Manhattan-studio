/* ============================================================
   HAPPY BYTES – adatok
   Itt lehet árakat, termékeket, képeket és a cég adatait átírni.
   ============================================================ */

const CONFIG = {
  shopName: "Happy Bytes",
  currency: "Ft",
  locale: "hu-HU",
  orderEmail: "rendeles@happybytes.example",   // CSERÉLD LE
  phoneOrder: "+36 30 000 0000",                // rendelés leadás – CSERÉLD LE
  phoneWorkshop: "+36 30 000 0001",             // workshop jelentkezés – CSERÉLD LE
  address: "[Irányítószám, Város, Utca házszám]", // CSERÉLD LE
  mapUrl: "https://maps.google.com",            // Google Térkép link – CSERÉLD LE
  deliveryFee: 1990,
  freeDeliveryFrom: 20000,
  minLeadDaysCake: 3,
  social: { facebook: "#", instagram: "#", tiktok: "#", youtube: "#" }
};

const IMG = (name) => `assets/img/${name}.jpg`;

/* Kategóriák – a jakabfidavid.com szerkezetét követve */
const CATEGORIES = [
  { id: "tortak",     name: "Torták",                 icon: "🎂" },
  { id: "desszertek", name: "Desszertek",             icon: "🍰" },
  { id: "csoki",      name: "Csokoládék és bonbonok", icon: "🍫" },
  { id: "macaron",    name: "Macaronok",              icon: "🌸" },
  { id: "cupcake",    name: "Cupcake & muffin",       icon: "🧁" },
  { id: "keksz",      name: "Kekszek & fánkok",       icon: "🍩" },
  { id: "bejgli",     name: "Bejglik",                icon: "🎄" },
  { id: "pogacsa",    name: "Pogácsák & sós",         icon: "🥐" },
  { id: "workshop",   name: "Workshopok",             icon: "👩‍🍳" },
  { id: "utalvany",   name: "Ajándékutalványok",      icon: "🎁" },
  { id: "kiegeszito", name: "Kiegészítők",            icon: "🎀" }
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
const CAKE_EXTRAS = { freeFrom: 3000, box: 450 };

/*
  Termék mezők:
  price      – alapár (tortánál a 16 cm-es ár)
  oldPrice   – ha akciós, az eredeti ár
  stock      – készlet (ha nincs megadva, nem jelenik meg)
  type       – "simple" | "cake" | "variants" | "assort"
*/
const PRODUCTS = [
  // ---------- TORTÁK ----------
  { id: "t1", cat: "tortak", type: "cake", name: "Rózsaszín drip torta",       price: 14900, img: IMG("pink-drip-torta"), tags: ["népszerű"], desc: "Vaníliás piskóta, eperkrém, fehércsokis csorgatás és színes szórás." },
  { id: "t2", cat: "tortak", type: "cake", name: "Belga csokoládétorta",        price: 13900, img: IMG("csoki-torta"),    tags: [],          desc: "Kakaós piskóta, 70%-os étcsokoládé ganache, csokoládé rozetták." },
  { id: "t3", cat: "tortak", type: "cake", name: "Red velvet torta",            price: 13900, img: IMG("red-velvet"),     tags: [],          desc: "Bársonyos vörös piskóta, krémsajtos vaníliakrém." },
  { id: "t4", cat: "tortak", type: "cake", name: "Eper-mascarpone torta",       price: 12900, img: IMG("eper-torta"),     tags: [],          desc: "Vaníliás piskóta, mascarpone krém, friss eper rétegek." },
  { id: "t5", cat: "tortak", type: "cake", name: "Erdei gyümölcsös naked torta",price: 13900, img: IMG("naked-torta"),    tags: ["új"],      desc: "Félig bevont, látszó rétegek, szezonális gyümölcsökkel." },
  { id: "t6", cat: "tortak", type: "cake", name: "Szederkrémes torta",          price: 13900, img: IMG("szeder-torta"),   tags: [],          desc: "Citromos piskóta, szederkrém, ehető virágok." },
  { id: "t7", cat: "tortak", type: "cake", name: "Szivárvány szülinapi torta",  price: 14900, img: IMG("szivarvany-torta"), tags: ["gyerekparti"], desc: "Hat színes réteg vaníliás vajkrémmel és rengeteg szórással." },
  { id: "t8", cat: "tortak", type: "cake", name: "Áfonyás sajttorta",           price: 12900, img: IMG("afonyas-sajttorta"), tags: [],       desc: "Krémes New York sajttorta kekszalapon, áfonyaöntettel." },
  { id: "t9", cat: "tortak", type: "variants", name: "Esküvői torta – 3 szintes", price: 59000, img: IMG("eskuvoi-torta"), tags: ["egyedi"], desc: "Háromszintes torta friss gyümölccsel. Az ízeket egyeztetjük.",
    variants: [{ id: "50", name: "50 főre", price: 59000 }, { id: "80", name: "80 főre", price: 89000 }, { id: "120", name: "120 főre", price: 129000 }] },

  // ---------- DESSZERTEK ----------
  { id: "d0", cat: "desszertek", type: "assort", name: "Mini desszert válogatás – állítsd össze!", price: 890, img: IMG("tartelette"), tags: ["népszerű"], desc: "Válogasd össze a kedvenc mini desszertjeidet, darabra.",
    flavors: [
      { id: "eper", name: "Epres tartelette", price: 990 }, { id: "malna", name: "Málnás mousse", price: 1090 },
      { id: "citrom", name: "Citromos habcsókos", price: 990 }, { id: "maracuja", name: "Maracuja kocka", price: 1090 },
      { id: "pisztacia", name: "Pisztácia golyó", price: 1190 }, { id: "csoki", name: "Étcsokoládés kupola", price: 990 },
      { id: "karamell", name: "Sós karamellás tartelette", price: 1090 }, { id: "afonya", name: "Áfonyás sajttorta mini", price: 890 }
    ] },
  { id: "d1", cat: "desszertek", name: "Krémes szelet",          price: 1290, stock: 24, img: IMG("kremes-szelet"),     tags: [],         desc: "Leveles tészta, selymes vaníliás krém, porcukorral." },
  { id: "d2", cat: "desszertek", name: "Tiramisu",               price: 1490, stock: 18, img: IMG("tiramisu"),          tags: [],         desc: "Kávéba mártott babapiskóta, mascarpone krém, kakaópor." },
  { id: "d3", cat: "desszertek", name: "Áfonyás cheesecake szelet", price: 1390, stock: 12, img: IMG("afonyas-sajttorta"), tags: [],   desc: "Krémes sajttorta szelet erdei gyümölcs öntettel." },
  { id: "d4", cat: "desszertek", name: "Eper-mascarpone pohárkrém", price: 1290, stock: 20, img: IMG("poharkrem-eper"), tags: ["gluténmentes"], desc: "Mascarpone hab, eperpüré, friss eper." },
  { id: "d5", cat: "desszertek", name: "Ragacsos brownie",       price: 890, oldPrice: 990, stock: 30, img: IMG("brownie"), tags: [],     desc: "Roppanós tetejű, ragacsos közepű étcsokis brownie." },
  { id: "d6", cat: "desszertek", name: "Epres palacsinta-torta szelet", price: 1190, stock: 8, img: IMG("palacsinta"),   tags: ["új"],     desc: "Vékony palacsintarétegek, vaníliakrém, friss eper." },
  { id: "d7", cat: "desszertek", name: "Gyümölcsös pite",        price: 4900, stock: 6, img: IMG("pite"),               tags: [],         desc: "Egész, rácsos tetejű vajas pite meggyel vagy áfonyával." },

  // ---------- CSOKOLÁDÉK ÉS BONBONOK ----------
  { id: "c1", cat: "csoki", name: "Bonbon box – 9 db",             price: 4990, stock: 14, img: IMG("bonbon"), tags: ["ajándék"], desc: "Kézzel töltött bonbonok: málna, pisztácia, sós karamell." },
  { id: "c2", cat: "csoki", name: "Bonbon box – 16 db",            price: 7490, oldPrice: 7990, stock: 10, img: IMG("bonbon"), tags: [], desc: "Nagy díszdoboz nyolcféle ízzel." },
  { id: "c3", cat: "csoki", name: "Pisztáciás „Dubai” csoki – tejcsoki", price: 4900, oldPrice: 5900, stock: 40, img: IMG("pisztacias-csoki"), tags: ["népszerű"], desc: "Ropogós kadayif és pisztáciakrém tejcsokoládéban." },
  { id: "c4", cat: "csoki", name: "Pisztáciás „Dubai” csoki – ruby", price: 7900, stock: 12, img: IMG("pisztacias-csoki"), tags: [], desc: "Ugyanaz a töltelék rózsaszín ruby csokoládéban." },
  { id: "c5", cat: "csoki", name: "Fehércsokoládé tábla málnával",  price: 3150, stock: 21, img: IMG("fehercsokolade"), tags: [], desc: "Belga fehércsokoládé liofilizált málnadarabokkal." },
  { id: "c6", cat: "csoki", name: "Étcsokoládé egész mogyoróval",   price: 3900, stock: 10, img: IMG("etcsokolade"), tags: [], desc: "70%-os étcsokoládé pörkölt egész mogyoróval." },
  { id: "c7", cat: "csoki", name: "Márványos csokitört",            price: 2950, stock: 16, img: IMG("marvany-csoki"), tags: [], desc: "Ét- és fehércsokoládé tört karamellizált mandulával." },
  { id: "c8", cat: "csoki", name: "Forró csoki bomba",              price: 1290, stock: 35, img: IMG("forro-csoki"), tags: ["új"], desc: "Forró tejbe dobva kinyílik: kakaó és mályvacukor." },

  // ---------- MACARONOK ----------
  { id: "m1", cat: "macaron", name: "5 db-os macaron",   price: 2600, stock: 20, img: IMG("macaron"),        tags: [], desc: "Válogatás: málna, pisztácia, citrom, csoki, vanília." },
  { id: "m2", cat: "macaron", name: "10 db-os macaron",  price: 4990, stock: 15, img: IMG("macaron-pink"),   tags: ["népszerű"], desc: "Díszdobozban, szalaggal átkötve." },
  { id: "m3", cat: "macaron", name: "Macaron torony 80 db-os születésnapra", price: 32000, img: IMG("macaron-torony"), tags: ["egyedi"], desc: "Színben a parti témájához igazítjuk." },
  { id: "m4", cat: "macaron", type: "variants", name: "Macaron torta 2 szintes", price: 7800, img: IMG("macaron-pink"), tags: [], desc: "Két óriás macaron héj között krém és friss gyümölcs.",
    variants: [{ id: "s", name: "Kicsi (Ø 14 cm)", price: 7800 }, { id: "l", name: "Nagy (Ø 20 cm)", price: 12300 }] },

  // ---------- CUPCAKE & MUFFIN ----------
  { id: "u1", cat: "cupcake", name: "Vaníliás cupcake szórással", price: 990, stock: 24, img: IMG("cupcake-vanilia"), tags: [], desc: "Madagaszkári vanília, felvert vajkrém." },
  { id: "u2", cat: "cupcake", name: "Oreo cupcake",       price: 1090, stock: 18, img: IMG("cupcake-oreo"),   tags: ["népszerű"], desc: "Kakaós muffin, oreos krémsajt hab." },
  { id: "u3", cat: "cupcake", name: "Csokis cupcake",     price: 1090, stock: 12, img: IMG("cupcake-csoki"),  tags: [], desc: "Dupla csokoládé, ganache rozetta." },
  { id: "u4", cat: "cupcake", name: "Meggyes cupcake",    price: 1090, stock: 10, img: IMG("cupcake-meggy"),  tags: [], desc: "Meggyes töltelék, rózsaszín vajkrém." },
  { id: "u5", cat: "cupcake", name: "Habcsókos cupcake",  price: 990,  stock: 14, img: IMG("habcsok-cupcake"),tags: ["új"], desc: "Pörkölt habcsók korona, málnás közép." },
  { id: "u6", cat: "cupcake", name: "Menta cupcake",      price: 990,  stock: 9,  img: IMG("cupcake-menta"),  tags: [], desc: "Mentás vajkrém, étcsokis piskóta." },
  { id: "u7", cat: "cupcake", name: "Áfonyás muffin",     price: 790,  stock: 20, img: IMG("muffin"),         tags: [], desc: "Puha muffin rengeteg áfonyával." },

  // ---------- KEKSZEK & FÁNKOK ----------
  { id: "k1", cat: "keksz", name: "Csokis cookie",        price: 690,  stock: 40, img: IMG("cookie"), tags: ["népszerű"], desc: "Barnavajas tészta háromféle csokoládéval." },
  { id: "k2", cat: "keksz", name: "Cookie kosár – 12 db", price: 6900, stock: 8,  img: IMG("keksz"),  tags: ["ajándék"], desc: "Vegyes cookie válogatás ajándékkosárban." },
  { id: "k3", cat: "keksz", name: "Glazúros fánk",        price: 790,  stock: 30, img: IMG("fank"),   tags: [], desc: "Kelt fánk csokis glazúrral és színes szórással." },
  { id: "k4", cat: "keksz", name: "Mini fánk – 6 db",     price: 2490, stock: 12, img: IMG("mini-fank"), tags: [], desc: "Sütött mini fánkok pasztell glazúrral." },

  // ---------- BEJGLIK (szezonális) ----------
  { id: "b1", cat: "bejgli", name: "Diós bejgli",      price: 5200, stock: 15, img: null, tags: ["szezonális"], desc: "Omlós, vajas tészta, bőséges diós töltelék. Kb. 50 dkg." },
  { id: "b2", cat: "bejgli", name: "Mákos bejgli",     price: 4900, stock: 15, img: null, tags: ["szezonális"], desc: "Citromhéjas mákos töltelék. Kb. 50 dkg." },
  { id: "b3", cat: "bejgli", name: "Gesztenyés bejgli",price: 5250, stock: 10, img: null, tags: ["szezonális"], desc: "Rumos gesztenyekrém, étcsokoládé csíkkal. Kb. 50 dkg." },

  // ---------- POGÁCSÁK & SÓS ----------
  { id: "p1", cat: "pogacsa", name: "Vajas croissant",   price: 690,  stock: 25, img: IMG("croissant"), tags: [], desc: "Francia vajjal hajtogatott, ropogós." },
  { id: "p2", cat: "pogacsa", name: "Sajtos pogácsa – 50 dkg", price: 3490, stock: 10, img: null, tags: ["népszerű"], desc: "Omlós, sajtos tetejű pogácsa." },
  { id: "p3", cat: "pogacsa", name: "Kovászos kenyér",   price: 1890, stock: 6,  img: IMG("kenyer"), tags: [], desc: "24 órán át érlelt kovászos vekni." },

  // ---------- WORKSHOPOK ----------
  { id: "w1", cat: "workshop", name: "Cupcake díszítő workshop – 3 óra", price: 19900, stock: 8, img: IMG("workshop"), tags: ["csoportos"], desc: "Vajkrém, habzsák, díszítés. A 6 cupcake-et hazaviheted." },
  { id: "w2", cat: "workshop", name: "Macaron workshop – 4 óra",         price: 27900, stock: 6, img: IMG("macaron"),  tags: ["csoportos"], desc: "A tökéletes héjtól a töltelékig, lépésről lépésre." },
  { id: "w3", cat: "workshop", name: "Privát tortadíszítő óra",          price: 39900, img: IMG("pink-drip-torta"), tags: ["privát"], desc: "Egyéni óra időpont-egyeztetéssel, a saját tortáddal." },

  // ---------- AJÁNDÉKUTALVÁNYOK ----------
  ...[5000, 10000, 15000, 25000, 50000].map((v) => ({ id: "g" + v, cat: "utalvany", type: "voucher", name: `Utalvány ${v.toLocaleString("hu-HU")} Ft`, price: v, img: null, tags: [], desc: "Bármely termékre és workshopra beváltható, 1 évig érvényes." })),

  // ---------- KIEGÉSZÍTŐK ----------
  { id: "x1", cat: "kiegeszito", name: "Happy Bytes hímzett kötény", price: 6900, stock: 12, img: null, tags: [], desc: "Rózsaszín logós pamutkötény, állítható pánttal." },
  { id: "x2", cat: "kiegeszito", name: "Tortagyertya szett",         price: 990,  stock: 50, img: null, tags: [], desc: "12 db pasztell gyertya + számgyertya." },
  { id: "x3", cat: "kiegeszito", name: "Üdvözlőkártya",              price: 390,  stock: 80, img: null, tags: [], desc: "Kézzel írt üzenettel tesszük a csomagba." }
];

/* Szolgáltatások – esküvői csomagok (mint a mintaoldalon) */
const WEDDING_PACKAGES = [
  { name: "Basic",  price: 149000, guests: "30–50 fő",   items: ["Macaron torony 80 db-os", "5 féle mini desszert", "1 emeletes torta"] },
  { name: "Delux",  price: 249000, guests: "50–80 fő",   items: ["Macaron torony 80 db-os", "7 féle mini desszert", "3 különböző torta"], featured: true },
  { name: "Royal",  price: 389000, guests: "90 főtől",   items: ["Macaron torony 200 db-os", "10 féle mini desszert", "5 féle torta"] }
];

/* ============================================================
   TORTATERVEZŐ – opciók és árak (Ft)
   ============================================================ */
const BUILDER = {
  tiers: [
    { id: 1, name: "1 emelet", note: "kis ünneplésekhez", price: 0 },
    { id: 2, name: "2 emelet", note: "születésnap, keresztelő", price: 9000 },
    { id: 3, name: "3 emelet", note: "esküvő, nagy buli", price: 22000 }
  ],
  sizes: [
    { id: 16, name: "Ø 16 cm", servings: 8,  price: 12900 },
    { id: 20, name: "Ø 20 cm", servings: 12, price: 15900 },
    { id: 24, name: "Ø 24 cm", servings: 18, price: 21900 },
    { id: 28, name: "Ø 28 cm", servings: 26, price: 27900 }
  ],
  shapes: [
    { id: "kerek",     name: "Kerek",     price: 0 },
    { id: "sziv",      name: "Szív",      price: 2500 },
    { id: "szogletes", name: "Szögletes", price: 1500 }
  ],
  sponges: [
    { id: "vanilia",   name: "Vaníliás",   color: "#f4d9a6", price: 0 },
    { id: "kakaos",    name: "Kakaós",     color: "#5a3222", price: 0 },
    { id: "redvelvet", name: "Red velvet", color: "#9b1b30", price: 1500 },
    { id: "citrom",    name: "Citromos",   color: "#f7e27c", price: 800 },
    { id: "dios",      name: "Diós",       color: "#b78a5c", price: 1200 },
    { id: "repa",      name: "Répatorta",  color: "#d08a45", price: 1200 }
  ],
  fillings: [
    { id: "etcsoki",    name: "Belga étcsoki ganache", color: "#3b1f14", price: 1500 },
    { id: "tejcsoki",   name: "Tejcsokoládé krém",     color: "#8a5a3c", price: 1000 },
    { id: "fehercsoki", name: "Fehércsoki-vanília",    color: "#fbf1dc", price: 1000 },
    { id: "ruby",       name: "Ruby csokoládé",        color: "#e58aa6", price: 2500 },
    { id: "mascarpone", name: "Mascarpone-vanília",    color: "#fff6e8", price: 800 },
    { id: "eper",       name: "Eper",                  color: "#ff6b8b", price: 1000 },
    { id: "malna",      name: "Málna",                 color: "#d6336c", price: 1000 },
    { id: "karamell",   name: "Sós karamell",          color: "#c98a3a", price: 1500 },
    { id: "pisztacia",  name: "Pisztácia",             color: "#a8c686", price: 2800 },
    { id: "mogyoro",    name: "Mogyorós nugát",        color: "#9c6b45", price: 1500 }
  ],
  coatings: [
    { id: "vajkrem", name: "Vajkrém",              note: "selymes, színezhető", price: 0 },
    { id: "naked",   name: "Naked (félig bevont)", note: "látszanak a rétegek", price: 0 },
    { id: "fondant", name: "Fondant",              note: "sima, hibátlan felület", price: 4500 },
    { id: "tukor",   name: "Tükörglazúr",          note: "fényes, mint az üveg", price: 3900 }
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
    { id: "et",       name: "Étcsoki",    hex: "#3b1f14", price: 1900 },
    { id: "tej",      name: "Tejcsoki",   hex: "#7b4a2e", price: 1900 },
    { id: "feher",    name: "Fehércsoki", hex: "#fdf3e1", price: 1900 },
    { id: "ruby",     name: "Ruby csoki", hex: "#e46d93", price: 2500 },
    { id: "karamell", name: "Karamell",   hex: "#c98a3a", price: 1900 }
  ],
  decorations: [
    { id: "gyumolcs",  name: "Friss gyümölcs",  price: 2500 },
    { id: "macaron",   name: "Macaronok",       price: 3500 },
    { id: "virag",     name: "Ehető virágok",   price: 2900 },
    { id: "arany",     name: "Aranyfüst",       price: 3500 },
    { id: "szoras",    name: "Színes szórás",   price: 900 },
    { id: "csokidisz", name: "Csokoládé dekor", price: 1900 },
    { id: "gyertya",   name: "Számgyertya",     price: 1200 },
    { id: "ostya",     name: "Fotós ostya",     price: 3200 }
  ],
  diets: [
    { id: "glutenmentes", name: "Gluténmentes",            price: 3000 },
    { id: "laktozmentes", name: "Laktózmentes",            price: 3000 },
    { id: "cukormentes",  name: "Hozzáadott cukor nélkül", price: 3000 }
  ],
  inscriptionPrice: 1200
};
