# Happy Bites – cukrászda webshop

Önálló statikus weboldal (HTML + CSS + JS), nincs build lépés. Megnyitás: `index.html` duplaklikkel,
vagy feltöltés bármilyen tárhelyre (Netlify, Vercel, cPanel stb.).

A szerkezet a jakabfidavid.com felépítését követi (menü, szekciók sorrendje, kategóriák, termékopciók, esküvői csomagok), a design a Happy Bites saját rózsaszín-sötét stílusa.

## Oldalak
- `index.html` – főoldal: teljes képernyős vetítés (hero), három kártya (tortatervező, esküvői desszertek, karácsonyi akciók), galéria (ideiglenes képek), kapcsolat
- `desszertek.html` – desszertek (most 10 minta termék)
- `galeria.html` – galéria (ideiglenes képek)
- `rolunk.html` – Rólunk (a szöveg később kerül ide)
- `tortatervezo.html` – a tortatervező külön oldalon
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
- **Árak euróban** (`CONFIG.currency = "EUR"`). Tortát csak a tortatervezővel lehet rendelni.
- **Termék opciók**: a mini desszert válogatásnál ízenként darabszám.
- **Kosár**: a böngészőben tárolódik (localStorage), ingyenes szállítás sávval.
- **Rendelés**: a pénztár a kitöltött rendelést a levelezőprogramban nyitja meg (`mailto:`) a `CONFIG.orderEmail` címre.
  Online fizetéshez (Stripe, Barion, SimplePay) vagy automatikus rendelésküldéshez backend kell – ez a következő lépés.
- **Képek**: ingyenes Unsplash fotók, letöltve az `assets/img/` mappába. Ha egy kép hiányzik, rózsaszín helyettesítő csempe jelenik meg.
- **Süti sáv**: szükséges / statisztika / marketing kategóriák, „Mindet elfogadom”, „Csak a szükségesek”, beállítások; a láblécből újranyitható.
