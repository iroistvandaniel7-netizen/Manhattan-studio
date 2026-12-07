// Duntel: Cubot smartwatch poster (U2, U3, C28, C29), 1080×1350, Duntel style with Anton.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1350, CY = '#3EC4F2', NAVY = '#06173A', MID = '#0B2D5B';
let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const deep = (d, c = '#020A1C') => `text-shadow:0 ${d}px 0 ${c},0 ${d + 6}px 24px rgba(0,0,0,.55);`;
const brush = (w, h, fill) => {
  const top = [], bot = [], n = 70;
  for (let k = 0; k <= n; k++) { const x = (k / n) * w; top.push(`${x},${(rnd() - .5) * 10}`); bot.unshift(`${x + (k === n ? 30 : 0)},${h + (rnd() - .5) * 12}`); }
  const streaks = Array.from({ length: 9 }, (_, k) => { const y = 6 + k * (h - 12) / 8, len = 30 + rnd() * 70; return `<rect x="${w + 4 + rnd() * 20}" y="${y}" width="${len}" height="${3 + rnd() * 5}" rx="2" fill="${fill}" opacity="${.5 + rnd() * .5}"/><rect x="${-10 - len * rnd()}" y="${y + 3}" width="${len * .6}" height="${2 + rnd() * 4}" rx="2" fill="${fill}" opacity="${.4 + rnd() * .5}"/>`; }).join('');
  return `<svg viewBox="-90 -14 ${w + 200} ${h + 28}" width="${w + 200}" height="${h + 28}" style="position:absolute;left:-90px;top:-14px;overflow:visible"><polygon points="${top.join(' ')} ${bot.join(' ')}" fill="${fill}"/>${streaks}</svg>`;
};
const spray = (w, h, n) => `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${Array.from({ length: n }, () => { const x = rnd() * w, y = rnd() * h, r = rnd() < .93 ? rnd() * 2.4 + .4 : rnd() * 3.5 + 2.5; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${rnd() < .7 ? CY : '#fff'}" opacity="${.2 + rnd() * .55}"/>`; }).join('')}</svg>`;
const star = (size, fill) => { const p = []; for (let k = 0; k < 32; k++) { const r = k % 2 ? 41 : 50, a = k / 32 * Math.PI * 2; p.push(`${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`); } return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="position:absolute;inset:0"><polygon points="${p.join(' ')}" fill="${fill}"/></svg>`; };
const tape = (label) => `<div style="position:absolute;right:-118px;top:70px;width:520px;transform:rotate(38deg);background:${CY};color:${NAVY};${T}font-size:34px;letter-spacing:.12em;text-align:center;padding:14px 0;box-shadow:0 10px 24px rgba(0,0,0,.35)">${label}</div>`;
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:${NAVY} url(${uri('ora/dobozok.jpg')}) 50% 62%/cover;color:#fff">
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,23,58,.9) 0%,rgba(6,23,58,.6) 26%,rgba(6,23,58,.05) 46%,rgba(6,23,58,0) 66%,rgba(6,23,58,.75) 86%)"></div>
  ${tape('Újdonság')}
  <div style="position:absolute;left:60px;top:56px">
    <div style="${T}font-size:96px;${deep(8)}">Új Cubot</div>
    <div style="${T}font-size:200px;color:${CY};margin-top:24px;${deep(13)}">okosórák</div>
  </div>
  <div style="position:absolute;left:70px;top:400px;width:640px;height:76px;transform:rotate(-3deg)">
    ${brush(640, 76, CY)}
    <div style="position:relative;${T}font-size:40px;line-height:76px;text-align:center;color:#fff;${deep(4)}">Tökéletes <span style="color:${NAVY};text-shadow:none">karácsonyi</span> ajándék!</div>
  </div>
  <img src="${uri('ora/c28-nagy.png')}" style="position:absolute;right:-40px;bottom:70px;height:470px;transform:rotate(-12deg);filter:drop-shadow(0 26px 34px rgba(0,0,0,.65))">
  ${[['U2', '39,90', 30, 520, -10], ['U3', '39,90', 440, 480, 8], ['C29', '49,90', 770, 500, -6], ['C28', '54,90', 560, 860, 10]].map(([m, pr, x, y, r]) => `<div style="position:absolute;left:${x}px;top:${y}px;width:180px;height:180px;transform:rotate(${r}deg);filter:drop-shadow(0 10px 16px rgba(0,0,0,.45))">${star(180, CY)}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;${T}color:${NAVY}"><span style="font-size:26px">${m}</span><span style="font-size:42px;color:#fff;margin-top:4px;${deep(3, NAVY)}">${pr}€</span></div></div>`).join('')}
  <div style="position:absolute;left:0;right:0;bottom:0;height:150px;background:${NAVY};border-top:5px solid ${CY};display:flex;align-items:center;gap:30px;padding:0 60px">
    <img src="${uri('duntel-logo-white.png')}" style="height:84px;flex:none">
    <div style="display:flex;gap:12px">${['U2', 'U3', 'C28', 'C29'].map(m => `<div style="${T}font-size:32px;padding:9px 20px;border:3px solid ${CY};border-radius:999px">${m}</div>`).join('')}</div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-okosorak-1080x1350.png') });
  await b.close();
})();
