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
const INK = '#0B2D5B', PRICE = '#0E6FAE', GREY = '#4F5F7A';
const tile = (img, imgH, rows) => `<div style="flex:${rows.length};min-width:0;display:flex;flex-direction:column;align-items:center">
  <div style="height:330px;display:flex;align-items:flex-end;justify-content:center"><img src="${img}" style="height:${imgH}px;display:block;filter:drop-shadow(0 18px 22px rgba(11,45,91,.25))"></div>
  <div style="width:100%;margin-top:28px;display:flex;justify-content:center;gap:26px">${rows.map(([m, sp, pr]) => `<div style="text-align:center">
    <div style="${T}font-size:${rows.length > 1 ? 26 : 32}px;color:${INK}">${m}</div>
    <div style="font-size:17px;font-weight:600;color:${GREY};margin-top:6px">${sp}</div>
    <div style="${T}font-size:${rows.length > 1 ? 46 : 54}px;color:${PRICE};margin-top:8px">${pr} €</div></div>`).join('')}</div></div>`;
const edge = 'linear-gradient(180deg,#CECFE4 0%,#D0D1E6 30%,#CACAE2 60%,#BCBDDC 78%,#AAABCC 100%)';
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:linear-gradient(180deg,#CECFE4 0%,#CDCEE4 30%,#C4C5E0 42%,#BDBEDC 70%,#B3B4D5 100%);font-family:Inter,sans-serif;color:${INK}">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:560px">
    <div style="position:absolute;right:0;top:0;width:630px;height:560px;background:url(${uri('samsung/ultra-trio.jpg')}) 0 -330px/630px 900px no-repeat;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 60px),linear-gradient(180deg,#000 75%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent 0,#000 60px),linear-gradient(180deg,#000 75%,transparent 100%);mask-composite:intersect"></div>
    <div style="position:absolute;left:60px;top:60px">
      <div style="font-size:20px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:${INK}">December 8–31.</div>
      <div style="${T}font-size:80px;margin-top:22px">Samsung</div>
      <div style="${T}font-size:132px;margin-top:14px">Flash</div>
      <div style="${T}font-size:132px;margin-top:14px;color:${PRICE}">akció</div>
    </div>
    <div style="position:absolute;left:60px;bottom:0;transform:translateY(50%);background:${INK};color:#fff;padding:22px 30px;display:flex;gap:34px;align-items:center">
      <div style="${T}font-size:30px">Galaxy S26 Ultra</div>
      <div style="width:1px;height:46px;background:rgba(255,255,255,.3)"></div>
      <div><div style="font-size:15px;font-weight:600;color:#9fb7d6">12/256 GB</div><div style="${T}font-size:40px;color:${CY};margin-top:4px">1 099 €</div></div>
      <div><div style="font-size:15px;font-weight:600;color:#9fb7d6">12/512 GB</div><div style="${T}font-size:40px;color:${CY};margin-top:4px">1 249 €</div></div>
    </div>
  </div>
  <div style="position:absolute;left:40px;right:40px;top:680px;display:flex;gap:20px">
    ${tile(uri('samsung/a-feher.png'), 320, [['Galaxy A37', '6/128 GB', '299'], ['Galaxy A57', '8/256 GB', '439']])}
    ${tile(uri('samsung/s26-kek.png'), 330, [['Galaxy S26 FE', '8/128 GB', '539'], ['Galaxy S26', '12/256 GB', '769']])}
    ${tile(uri('samsung/flip.png'), 240, [['Galaxy Z Flip8', '12/256 GB', '999']])}
  </div>
  <div style="position:absolute;left:60px;right:60px;bottom:40px;display:flex;justify-content:space-between;align-items:flex-end;border-top:2px solid rgba(11,45,91,.15);padding-top:24px">
    <img src="${uri('duntel-logo-white.png')}" style="height:70px;filter:brightness(0) saturate(100%) invert(14%) sepia(60%) saturate(2500%) hue-rotate(200deg) brightness(70%)">
    <div style="font-size:15px;color:${GREY};text-align:right;line-height:1.5">Ajánlott akciós fogyasztói árak.<br>Érvényes 2026. december 8–31.</div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-samsung-flash-1080x1350.png') });
  await b.close();
})();
