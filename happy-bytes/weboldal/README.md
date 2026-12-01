# Happy Bytes – cukrászda webshop

Önálló statikus weboldal (HTML + CSS + JS), nincs build lépés. Megnyitás: `index.html` duplaklikkel,
vagy feltöltés bármilyen tárhelyre (Netlify, Vercel, cPanel stb.).

A szerkezet a jakabfidavid.com felépítését követi (menü, szekciók sorrendje, kategóriák, termékopciók, esküvői csomagok), a design a Happy Bytes saját rózsaszín-sötét stílusa.

## Oldalak
- `index.html` – főoldal: vetítés (hero), szolgáltatások, termékeink kategória-fülekkel, **tortatervező**, workshop sáv, küldetésünk, vélemények, asztalfoglalás, kapcsolat + nyitvatartás
- `szolgaltatasok.html` – esküvői csomagok (Basic / Delux / Royal), rendezvények, workshopok
- A fejlécet, menüt, láblécet, kosarat és süti sávot a `js/common.js` rajzolja ki minden oldalra
- `adatvedelem.html` – GDPR adatkezelési tájékoztató + süti szabályzat (sablon)
- `aszf.html` – Általános szerződési feltételek (sablon)

## Mit hol kell átírni
| Mit | Hol |
|---|---|
| E-mail, telefon, cím, pénznem, szállítási díj | `js/data.js` → `CONFIG` |
| Termékek, árak, készlet, akciók | `js/data.js` → `PRODUCTS`, `CATEGORIES`, `CAKE_SIZES`, `WEDDING_PACKAGES` |
| Képek | `assets/img/` (Unsplash fotók, helyben tárolva) |
| Tortatervező opciói és árai | `js/data.js` → `BUILDER` |
| Cégadatok a jogi oldalakon | `adatvedelem.html`, `aszf.html` – a **sárgán kiemelt** `[…]` részek |
| Google Analytics / Meta Pixel | `js/common.js` → `loadOptionalScripts()` (csak süti-hozzájárulás után fut) |
| Színek, betűvastagság | `css/style.css` → `:root` (pl. `--w-body: 200`, 100-ra állítva még vékonyabb) |

## Design
- Poppins: címek **700 (bold)**, alcímek 400 (regular), folyószöveg 200 (vékony)
- Sötét bordós-csokis háttér, rózsaszín kiemelés; kulcsszavak `<mark>`-kal rózsaszín aláhúzással

## Működés
- **Termék opciók**: tortáknál méret (16/18/22/24 cm), glazúr szín, mentes változat (+3000 Ft), doboz (+450 Ft); a mini desszert válogatásnál ízenként darabszám.
- **Kosár**: a böngészőben tárolódik (localStorage), ingyenes szállítás sávval.
- **Rendelés**: a pénztár a kitöltött rendelést a levelezőprogramban nyitja meg (`mailto:`) a `CONFIG.orderEmail` címre.
  Online fizetéshez (Stripe, Barion, SimplePay) vagy automatikus rendelésküldéshez backend kell – ez a következő lépés.
- **Képek**: ingyenes Unsplash fotók, letöltve az `assets/img/` mappába. Ha egy kép hiányzik, rózsaszín helyettesítő csempe jelenik meg.
- **Süti sáv**: szükséges / statisztika / marketing kategóriák, „Mindet elfogadom”, „Csak a szükségesek”, beállítások; a láblécből újranyitható.
