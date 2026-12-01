# Happy Bytes – cukrászda webshop

Önálló statikus weboldal (HTML + CSS + JS), nincs build lépés. Megnyitás: `index.html` duplaklikkel,
vagy feltöltés bármilyen tárhelyre (Netlify, Vercel, cPanel stb.).

## Oldalak
- `index.html` – főoldal: hero, előnyök, kategóriák, **tortatervező**, webshop, rendelés menete, rólunk, vélemények, GYIK, hírlevél, kapcsolat
- `adatvedelem.html` – GDPR adatkezelési tájékoztató + süti szabályzat (sablon)
- `aszf.html` – Általános szerződési feltételek (sablon)

## Mit hol kell átírni
| Mit | Hol |
|---|---|
| E-mail, telefon, cím, pénznem, szállítási díj | `js/data.js` → `CONFIG` |
| Termékek, árak, képek | `js/data.js` → `PRODUCTS`, `CATEGORIES` |
| Tortatervező opciói és árai | `js/data.js` → `BUILDER` |
| Cégadatok a jogi oldalakon | `adatvedelem.html`, `aszf.html` – a **sárgán kiemelt** `[…]` részek |
| Google Analytics / Meta Pixel | `js/common.js` → `loadOptionalScripts()` (csak süti-hozzájárulás után fut) |
| Színek, betűvastagság | `css/style.css` → `:root` (pl. `--w-body: 200`, 100-ra állítva még vékonyabb) |

## Design
- Poppins: címek **700 (bold)**, alcímek 400 (regular), folyószöveg 200 (vékony)
- Sötét bordós-csokis háttér, rózsaszín kiemelés; kulcsszavak `<mark>`-kal rózsaszín aláhúzással

## Működés
- **Kosár**: a böngészőben tárolódik (localStorage), ingyenes szállítás sávval.
- **Rendelés**: a pénztár a kitöltött rendelést a levelezőprogramban nyitja meg (`mailto:`) a `CONFIG.orderEmail` címre.
  Online fizetéshez (Stripe, Barion, SimplePay) vagy automatikus rendelésküldéshez backend kell – ez a következő lépés.
- **Képek**: Unsplash-ről töltődnek. Ha valamelyik nem jön be, automatikusan rózsaszín helyettesítő grafika jelenik meg.
  Élesítéskor érdemes saját fotókra cserélni (és helyben tárolni – GDPR szempontból is jobb).
- **Süti sáv**: szükséges / statisztika / marketing kategóriák, „Mindet elfogadom”, „Csak a szükségesek”, beállítások; a láblécből újranyitható.
