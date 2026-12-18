// Duntel Christmas poster: a button phone as a gift for grandparents. 1080×1350, Anton.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1350, CY = '#3EC4F2', NAVY = '#06173A';
let seed = 33; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const deep = (d, c = '#041029') => `text-shadow:0 ${d}px 0 ${c},0 ${d + 6}px 24px rgba(0,0,0,.5);`;
const brush = (w, h, fill) => {
  const top = [], bot = [], n = 70;
  for (let k = 0; k <= n; k++) { const x = (k / n) * w; top.push(`${x},${(rnd() - .5) * 10}`); bot.unshift(`${x + (k === n ? 30 : 0)},${h + (rnd() - .5) * 12}`); }
  const streaks = Array.from({ length: 9 }, (_, k) => { const y = 6 + k * (h - 12) / 8, len = 30 + rnd() * 70; return `<rect x="${w + 4 + rnd() * 20}" y="${y}" width="${len}" height="${3 + rnd() * 5}" rx="2" fill="${fill}" opacity="${.5 + rnd() * .5}"/><rect x="${-10 - len * rnd()}" y="${y + 3}" width="${len * .6}" height="${2 + rnd() * 4}" rx="2" fill="${fill}" opacity="${.4 + rnd() * .5}"/>`; }).join('');
  return `<svg viewBox="-90 -14 ${w + 200} ${h + 28}" width="${w + 200}" height="${h + 28}" style="position:absolute;left:-90px;top:-14px;overflow:visible"><polygon points="${top.join(' ')} ${bot.join(' ')}" fill="${fill}"/>${streaks}</svg>`;
};
const snow = () => Array.from({ length: 170 }, () => { const r = 1.5 + rnd() * 4.5; return `<div style="position:absolute;left:${rnd() * W}px;top:${rnd() * H}px;width:${r}px;height:${r}px;border-radius:50%;background:#fff;opacity:${.35 + rnd() * .55}"></div>`; }).join('');
const lights = () => {
  const pts = Array.from({ length: 31 }, (_, k) => [k * 36, 22 + Math.sin(k / 30 * Math.PI * 4) * 12]);
  const cols = ['#3EC4F2', '#FFFFFF', '#E8414A', '#7CFF9B', '#9FE3FF'];
  return `<svg width="${W}" height="80" style="position:absolute;left:0;top:0">
    <polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#041029" stroke-width="3"/>
    ${pts.slice(1, -1).map(([x, y], k) => `<g transform="translate(${x} ${y + 2}) rotate(${(k % 2 ? 1 : -1) * 12})"><rect x="-4" y="0" width="8" height="8" rx="1" fill="#2a2a2a"/><ellipse cx="0" cy="18" rx="16" ry="20" fill="${cols[k % 5]}" opacity=".22"/><ellipse cx="0" cy="18" rx="8" ry="12" fill="${cols[k % 5]}"/></g>`).join('')}</svg>`;
};
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-ext-300-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-300-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#05122e;color:#fff">
  <div style="position:absolute;inset:0;background:url(${uri('vykup/penz2.jpg')}) -330px 0/auto 1350px no-repeat;filter:contrast(1.08) saturate(.9) brightness(.95)"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,18,46,.97) 0%,rgba(5,18,46,.88) 30%,rgba(5,18,46,.35) 58%,rgba(5,18,46,0) 75%)"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,18,46,.55) 0%,rgba(5,18,46,0) 16%,rgba(5,18,46,0) 66%,rgba(5,18,46,.92) 84%,#05122e 100%)"></div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:64px;top:58px;height:84px">
  <div style="position:absolute;right:64px;top:84px;display:flex;align-items:center;gap:16px;font-family:Poppins,sans-serif;font-weight:300;font-size:22px;letter-spacing:.3em">VÝKUP MOBILOV</div>
  <div style="position:absolute;left:64px;top:262px">
    <div style="font-family:Poppins,sans-serif;font-weight:300;font-size:26px;letter-spacing:.28em;color:${CY};margin-bottom:18px">FELVÁSÁRLÁS</div>
    <div style="${T}font-size:138px;line-height:1.02;color:${CY}">Megvesszük</div>
    <div style="${T}font-size:100px;line-height:1.08">a régi</div>
    <div style="${T}font-size:100px;line-height:1.08">telefonodat</div>
    <div style="width:90px;height:4px;background:${CY};margin:34px 0 28px"></div>
    <div style="font-family:Poppins,sans-serif;font-weight:300;font-size:34px;line-height:1.4;max-width:600px">Hozd be bármelyik Duntel üzletbe, és&nbsp;készpénzt kapsz érte.</div>
  </div>
  <div style="position:absolute;left:38px;right:38px;bottom:150px;display:flex;border-top:1px solid rgba(255,255,255,.22);border-bottom:1px solid rgba(255,255,255,.22);padding:26px 0">
    <div style="flex:1;display:flex;align-items:center;gap:16px;padding:0 26px"><svg viewBox="0 0 24 24" width="44" height="44"><rect x="2.5" y="6" width="19" height="12" rx="1.5" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 9.5v5M18 9.5v5" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div style="${T}font-size:30px;letter-spacing:.04em">Készpénz</div><div style="font-family:Poppins,sans-serif;font-weight:300;font-size:22px;opacity:.8;margin-top:2px">a kezedbe</div></div></div><div style="width:1px;background:rgba(255,255,255,.22)"></div><div style="flex:1;display:flex;align-items:center;gap:16px;padding:0 26px"><svg viewBox="0 0 24 24" width="44" height="44"><circle cx="12" cy="13" r="8" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div style="${T}font-size:30px;letter-spacing:.04em">Gyors</div><div style="font-family:Poppins,sans-serif;font-weight:300;font-size:22px;opacity:.8;margin-top:2px">ügyintézés</div></div></div><div style="width:1px;background:rgba(255,255,255,.22)"></div><div style="flex:1;display:flex;align-items:center;gap:16px;padding:0 26px"><svg viewBox="0 0 24 24" width="44" height="44"><rect x="6.5" y="2.5" width="11" height="19" rx="2" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 18.5h3" fill="none" stroke="${CY}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div style="${T}font-size:30px;letter-spacing:.04em">Egyszerű</div><div style="font-family:Poppins,sans-serif;font-weight:300;font-size:22px;opacity:.8;margin-top:2px">csak hozd be</div></div></div>
  </div>
  <div style="position:absolute;left:64px;right:64px;bottom:52px;display:flex;align-items:center;justify-content:space-between">
    <div style="font-family:Poppins,sans-serif;font-weight:300;font-size:26px;opacity:.85">Telefonok • Órák • Kiegészítők</div>
    <div style="display:flex;align-items:center;gap:14px;${T}font-size:34px;color:${CY}">Duntel üzletek
      <svg viewBox="0 0 24 24" width="30" height="30"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="${CY}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  </div>
</div>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-vykup-v4-1080x1350.png') });
  await b.close();
})();
