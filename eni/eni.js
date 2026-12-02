// Fire-safety home insurance poster for Eni's insurance team. 1080×1350, Duntel colours + Anton,
// softer family-friendly layout. Statistic: HaZZ 2025, 1 151 fires in family houses = 3.15 a day.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D = path.join(__dirname, '../duntel/assets/');
const b64 = (f, t) => `data:${t};base64,${fs.readFileSync(f).toString('base64')}`;
const W = 1080, H = 1350, NAVY = '#0B2D5B', CY = '#3EC4F2', SKY = '#EAF7FD', ORANGE = '#FF8A3D';
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const deep = (d, c) => `text-shadow:0 ${d}px 0 ${c};`;
// family under a roof, simple friendly shapes
const family = `<svg viewBox="0 0 300 220" width="300" height="220">
  <path d="M20 110 L150 20 L280 110" fill="none" stroke="${NAVY}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M150 52 C150 40 168 40 168 52 C168 64 150 74 150 80 C150 74 132 64 132 52 C132 40 150 40 150 52Z" fill="${ORANGE}"/>
  <g fill="${NAVY}"><circle cx="85" cy="112" r="17"/><path d="M58 210 C58 160 66 138 85 138 C104 138 112 160 112 210Z"/>
  <circle cx="215" cy="112" r="17"/><path d="M188 210 C188 160 196 138 215 138 C234 138 242 160 242 210Z"/></g>
  <g fill="${CY}"><circle cx="133" cy="146" r="13"/><path d="M114 210 C114 180 120 164 133 164 C146 164 152 180 152 210Z"/>
  <circle cx="170" cy="152" r="11"/><path d="M154 210 C154 186 159 172 170 172 C181 172 186 186 186 210Z"/></g>
  <path d="M10 212 H290" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/></svg>`;
const cloud = (x, y, s, o) => `<svg viewBox="0 0 120 60" width="${s}" style="position:absolute;left:${x}px;top:${y}px;opacity:${o}"><path d="M20 55 C2 55 2 32 20 32 C20 12 48 8 55 24 C62 6 96 8 96 30 C116 30 116 55 98 55Z" fill="#fff"/></svg>`;
const html = `<style>
@font-face{font-family:Anton;src:url(${b64(D + 'anton-latin-ext-400-normal.woff2', 'font/woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${b64(D + 'anton-latin-400-normal.woff2', 'font/woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:linear-gradient(180deg,#CFEFFC 0%,${SKY} 40%,#ffffff 100%);font-family:Inter,sans-serif;color:${NAVY}">
  ${cloud(-30, 40, 260, .9)}${cloud(820, 90, 220, .85)}${cloud(700, 300, 140, .7)}
  <div style="position:absolute;left:0;right:0;top:56px;text-align:center">
    <div style="display:inline-block;${T}font-size:40px;color:#fff;background:${CY};border-radius:999px;padding:14px 40px;transform:rotate(-2deg);box-shadow:0 8px 0 ${NAVY}">Tudtad?</div>
    <div style="${T}font-size:70px;margin-top:34px">Szlovákiában naponta</div>
    <div style="display:flex;align-items:center;justify-content:center;gap:26px;margin-top:18px">
      <div style="width:220px;height:220px;border-radius:50%;background:#fff;box-shadow:0 14px 0 ${NAVY},0 24px 40px rgba(11,45,91,.25);display:flex;align-items:center;justify-content:center"><span style="${T}font-size:190px;color:${ORANGE};${deep(8, NAVY)}">3</span></div>
      <div style="text-align:left"><div style="${T}font-size:96px">családi házban</div><div style="${T}font-size:96px;margin-top:22px;color:${CY};${deep(7, NAVY)}">üt ki tűz!</div></div>
    </div>
  </div>
  <div style="position:absolute;left:70px;top:548px;width:940px;height:380px;border-radius:40px;overflow:hidden;border:10px solid #fff;box-shadow:0 22px 50px rgba(11,45,91,.28);transform:rotate(-1.5deg);background:url(${b64(path.join(__dirname, 'tuzolto.jpg'), 'image/jpeg')}) 50% 30%/cover"></div>
  <div style="position:absolute;right:90px;top:526px;transform:rotate(4deg);background:${ORANGE};color:#fff;border-radius:22px;padding:14px 22px;box-shadow:0 8px 0 ${NAVY};text-align:center">
    <div style="${T}font-size:44px">1 151 tűz</div><div style="font-size:17px;font-weight:700;margin-top:4px">családi házakban 2025-ben</div>
  </div>
  <div style="position:absolute;left:70px;right:70px;top:960px;display:flex;align-items:center;gap:30px">
    <div style="flex:none">${family}</div>
    <div>
      <div style="${T}font-size:58px;line-height:1.05">Védd meg az <span style="color:${CY}">otthonodat</span><br>és a <span style="color:${ORANGE}">családodat!</span></div>
      <p style="font-size:24px;line-height:1.4;margin-top:12px;color:#3A5478;font-weight:500">Egy jó lakásbiztosítással a baj után sem maradsz egyedül.</p>
    </div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:46px;display:flex;justify-content:center">
    <div style="display:flex;align-items:center;gap:18px;background:${NAVY};color:#fff;border-radius:999px;padding:18px 40px 18px 20px;box-shadow:0 10px 26px rgba(11,45,91,.3)">
      <div style="width:60px;height:60px;border-radius:50%;background:${CY};display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z" fill="#fff"/><path d="M8.5 12 l2.5 2.5 L15.5 9.5" fill="none" stroke="${CY}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div style="${T}font-size:40px">Kérj ajánlatot <span style="color:${CY}">Eni csapatától!</span></div>
    </div>
  </div>
  <div style="position:absolute;right:30px;bottom:14px;font-size:14px;color:#7a8fab">Forrás: HaZZ SR, rozbor zásahovej činnosti 2025</div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'eni-tuzbiztositas-1080x1350.png') });
  await b.close();
})();
