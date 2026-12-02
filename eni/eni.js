// Fire-safety home insurance poster for Eni's insurance team. 1080×1350, Duntel colours + Anton,
// calm professional layout. Statistic: HaZZ 2025, 1 151 fires in family houses = 3.15 a day.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = path.join(__dirname, '../duntel/assets/');
const b64 = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`;
const W = 1080, H = 1350, NAVY = '#0B2D5B', CY = '#3EC4F2', INK = '#3A5478', PALE = '#EAF7FD';
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const L = 'font-family:Inter,sans-serif;font-size:18px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;';
// line icon: family under a roof, inside a shield
const icon = `<svg viewBox="0 0 120 130" width="150" height="162" fill="none" stroke="${CY}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M60 6 L110 22 V62 C110 94 88 116 60 126 C32 116 10 94 10 62 V22 Z"/>
  <path d="M28 64 L60 40 L92 64"/>
  <circle cx="44" cy="70" r="6"/><path d="M34 100 C34 86 38 80 44 80 C50 80 54 86 54 100"/>
  <circle cx="76" cy="70" r="6"/><path d="M66 100 C66 86 70 80 76 80 C82 80 86 86 86 100"/>
  <circle cx="60" cy="82" r="4.5"/><path d="M53 100 C53 92 56 89 60 89 C64 89 67 92 67 100"/></svg>`;
const html = `<style>
@font-face{font-family:Anton;src:url(${b64(D + 'anton-latin-ext-400-normal.woff2', 'font/woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${b64(D + 'anton-latin-400-normal.woff2', 'font/woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#fff;color:${NAVY}">
  <div style="position:absolute;left:72px;right:72px;top:70px">
    <div style="${L}color:${CY};display:flex;align-items:center;gap:16px"><span style="width:44px;height:3px;background:${CY}"></span>Tudtad?</div>
    <div style="${T}font-size:64px;margin-top:26px">Szlovákiában naponta</div>
    <div style="display:flex;align-items:flex-end;gap:26px;margin-top:34px">
      <div style="${T}font-size:300px;color:${CY};line-height:.82">3</div>
      <div style="padding-bottom:6px"><div style="${T}font-size:100px">családi házban</div><div style="${T}font-size:100px;margin-top:14px">üt ki tűz.</div></div>
    </div>
  </div>
  <div style="position:absolute;left:72px;right:72px;top:500px;height:400px;border-radius:24px;overflow:hidden;background:url(${b64(path.join(__dirname, 'tuzolto.jpg'), 'image/jpeg')}) 50% 30%/cover">
    <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,45,91,.55) 0%,rgba(11,45,91,0) 45%)"></div>
    <div style="position:absolute;left:30px;bottom:30px;color:#fff">
      <div style="${T}font-size:64px">1 151</div>
      <div style="font-family:Inter,sans-serif;font-size:19px;font-weight:600;margin-top:8px;opacity:.92">tűz családi házakban 2025-ben</div>
    </div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:420px;background:${NAVY};color:#fff">
    <div style="position:absolute;left:72px;right:72px;top:62px;display:flex;gap:40px;align-items:center">
      <div style="flex:none">${icon}</div>
      <div>
        <div style="${T}font-size:56px;line-height:1.08">Védd meg az <span style="color:${CY}">otthonodat</span><br>és a <span style="color:${CY}">családodat.</span></div>
        <p style="font-family:Inter,sans-serif;font-size:23px;line-height:1.45;margin-top:14px;color:#C9DBF5">Egy jó lakásbiztosítással a baj után sem maradsz egyedül. Segítünk kiválasztani a megfelelőt.</p>
      </div>
    </div>
    <div style="position:absolute;left:72px;bottom:64px;display:flex;align-items:center;gap:16px;background:${CY};color:${NAVY};border-radius:999px;padding:20px 40px">
      <div style="${T}font-size:36px">Kérj ajánlatot Eni csapatától</div>
      <svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="${NAVY}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <div style="position:absolute;right:72px;bottom:30px;font-family:Inter,sans-serif;font-size:14px;color:#7f9cc2">Forrás: HaZZ SR, rozbor zásahovej činnosti 2025</div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'eni-tuzbiztositas-1080x1350.png') });
  await b.close();
})();
