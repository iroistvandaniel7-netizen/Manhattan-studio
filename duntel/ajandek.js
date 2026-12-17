// Duntel Christmas poster: "Még nincs ajándékod?" with the client's Santa photo. 1080×1350, Anton.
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
// gift tag: notched corners, a hole and a string up to the top edge
const tagW = 500, tagH = 420, tagX = 760;
const tagShape = `<svg width="${tagW}" height="${tagH}" style="position:absolute;inset:0;overflow:visible"><path d="M70 0 H${tagW - 70} L${tagW} 70 V${tagH - 70} L${tagW - 70} ${tagH} H70 L0 ${tagH - 70} V70 Z" fill="${NAVY}" stroke="${CY}" stroke-width="5"/><circle cx="${tagW / 2}" cy="48" r="16" fill="none" stroke="${CY}" stroke-width="5"/></svg>`;
const ribbon = (y, h) => `<div style="position:absolute;left:0;right:0;top:${y}px;height:${h}px;background:${CY};box-shadow:0 10px 24px rgba(0,0,0,.35)"></div>`;
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:${NAVY} url(${uri('mikulas-fa.jpg')}) 30% 0/auto ${H}px no-repeat;color:#fff">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,23,58,0) 62%,rgba(6,23,58,.55) 80%,rgba(6,23,58,.9) 100%)"></div>
  ${snow()}
  <svg width="${W}" height="200" style="position:absolute;left:0;top:0"><path d="M${tagX + 40} 0 C ${tagX + 22} 50, ${tagX + 8} 80, ${tagX} 116" fill="none" stroke="#f3e6c9" stroke-width="4"/></svg>
  <div style="position:absolute;left:${tagX - tagW / 2}px;top:68px;width:${tagW}px;height:${tagH}px;transform:rotate(7deg);transform-origin:50% 48px;filter:drop-shadow(0 22px 30px rgba(0,0,0,.5))">
    ${tagShape}
    <div style="position:absolute;left:0;right:0;top:100px;text-align:center">
      <div style="${T}font-size:74px">Még nincs</div>
      <div style="${T}font-size:98px;color:${CY};margin-top:20px">ajándékod?</div>
      <div style="${T}font-size:36px;margin-top:26px;color:#dcecf8">Látogass el hozzánk!</div>
    </div>
  </div>
  ${ribbon(1088, 86)}
  <div style="position:absolute;left:0;right:0;top:1088px;height:86px;display:flex;align-items:center;justify-content:center;${T}font-size:44px;color:${NAVY};letter-spacing:.02em">Telefonok&nbsp; • &nbsp;Okosórák&nbsp; • &nbsp;Kiegészítők</div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;bottom:40px;transform:translateX(-50%);height:90px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-ajandek-1080x1350.png') });
  await b.close();
})();
