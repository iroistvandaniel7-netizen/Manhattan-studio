// Duntel: Samsung FLASH December promo (IRDistribution recommended prices), 1080×1350, Duntel style.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1350, CY = '#3EC4F2', NAVY = '#06173A', MID = '#0B2D5B';
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const deep = (d, c = '#020A1C') => `text-shadow:0 ${d}px 0 ${c},0 ${d + 6}px 24px rgba(0,0,0,.55);`;
const models = [
  ['Galaxy A37', '6/128 GB', '299'], ['Galaxy A57', '8/256 GB', '439'], ['Galaxy S26 FE', '8/128 GB', '539'],
  ['Galaxy S26', '12/256 GB', '769'], ['Galaxy S26 Ultra', '12/256 GB', '1 099'], ['Galaxy S26 Ultra', '12/512 GB', '1 249'],
  ['Galaxy Z Flip8', '12/256 GB', '999'],
];
const bolt = `<svg viewBox="0 0 40 64" width="70" height="112" style="display:block"><path d="M24 0 L2 36 H18 L12 64 L38 24 H22 Z" fill="${CY}" stroke="#020A1C" stroke-width="2"/></svg>`;
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:radial-gradient(ellipse 80% 60% at 75% 60%,#1d4f9a 0%,${MID} 45%,${NAVY} 100%);color:#fff;font-family:Inter,sans-serif">
  <div style="position:absolute;right:-60px;top:330px;width:700px;height:1000px;background:url(${uri('samsung/ultra-trio.jpg')}) center/cover;-webkit-mask-image:radial-gradient(ellipse 58% 40% at 56% 68%,#000 50%,transparent 92%);mask-image:radial-gradient(ellipse 58% 40% at 56% 68%,#000 50%,transparent 92%)"></div>
  <img src="${uri('samsung/flip.png')}" style="position:absolute;right:40px;bottom:170px;height:250px;transform:rotate(9deg);filter:drop-shadow(0 20px 28px rgba(0,0,0,.6))">
  <div style="position:absolute;right:-120px;top:64px;width:520px;transform:rotate(38deg);background:${CY};color:${NAVY};${T}font-size:32px;letter-spacing:.1em;text-align:center;padding:14px 0;box-shadow:0 10px 24px rgba(0,0,0,.35)">Dec. 8–31.</div>
  <div style="position:absolute;left:56px;top:48px">
    <div style="${T}font-size:96px;${deep(8)}">Samsung</div>
    <div style="display:flex;align-items:center;gap:14px;margin-top:24px">
      <div style="${T}font-size:190px;color:${CY};${deep(13)}">Flash</div>${bolt}<div style="${T}font-size:190px;${deep(13)}">akció</div>
    </div>
  </div>
  <div style="position:absolute;left:56px;top:390px;width:560px;background:rgba(6,23,58,.72);border:2px solid rgba(62,196,242,.35);border-radius:22px;padding:10px 30px">
    ${models.map(([m, s, p], i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 0;${i ? 'border-top:1px solid rgba(255,255,255,.12)' : ''}">
      <div><div style="${T}font-size:34px">${m}</div><div style="font-size:18px;font-weight:600;color:#9fb7d6;margin-top:6px">${s}</div></div>
      <div style="${T}font-size:52px;color:${CY};${deep(4)}">${p} €</div></div>`).join('')}
  </div>
  <div style="position:absolute;left:56px;top:1100px;width:540px;font-size:16px;line-height:1.45;color:#9fb7d6">Ajánlott akciós fogyasztói árak. Az akció 2026. december 8–31. között érvényes.</div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;bottom:38px;transform:translateX(-50%);height:90px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-samsung-flash-1080x1350.png') });
  await b.close();
})();
