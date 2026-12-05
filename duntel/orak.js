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
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:radial-gradient(ellipse 70% 50% at 62% 58%,#1d5fae 0%,${MID} 45%,${NAVY} 100%);color:#fff">
  ${spray(W, H, 520)}
  <div style="position:absolute;right:-60px;top:470px;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(62,196,242,.55) 0%,rgba(62,196,242,0) 65%)"></div>
  <div style="position:absolute;left:0;right:0;top:40px;text-align:center">
    <div style="${T}font-size:100px;${deep(9)}">Új Cubot</div>
    <div style="${T}font-size:210px;color:${CY};margin-top:34px;${deep(14)}">okosórák</div>
    <div style="${T}font-size:78px;margin-top:10px;${deep(8)}">a Duntelben!</div>
  </div>
  <img src="${uri('ora/c28-nagy.png')}" style="position:absolute;right:10px;top:470px;height:600px;transform:rotate(-8deg);filter:drop-shadow(0 30px 40px rgba(0,0,0,.6))">
  <div style="position:absolute;left:44px;top:560px;width:400px;padding:11px 11px 52px;background:#fff;transform:rotate(-6deg);box-shadow:0 22px 40px rgba(0,0,0,.5)">
    <div style="height:440px;background:url(${uri('ora/dobozok.jpg')}) 50% 45%/cover"></div>
    <div style="${T}position:absolute;left:0;right:0;bottom:12px;text-align:center;color:${MID};font-size:30px">Már a boltban!</div>
  </div>
  <div style="position:absolute;left:330px;top:560px;width:170px;height:170px;transform:rotate(-12deg)">
    ${star(170, CY)}
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;${T}color:${NAVY};text-align:center"><span style="font-size:44px">4</span><span style="font-size:26px">modell</span></div>
  </div>
  <div style="position:absolute;left:60px;top:1040px;width:960px;height:84px;transform:rotate(-2.5deg)">
    ${brush(960, 84, CY)}
    <div style="position:relative;${T}font-size:50px;line-height:84px;text-align:center;color:#fff;${deep(5)}">Tökéletes <span style="color:${NAVY};text-shadow:none">karácsonyi</span> ajándék!</div>
  </div>
  <div style="position:absolute;left:0;right:0;top:1150px;display:flex;justify-content:center;gap:16px">
    ${['U2', 'U3', 'C28', 'C29'].map(m => `<div style="${T}font-size:34px;padding:10px 26px;border:3px solid ${CY};border-radius:999px;background:rgba(6,23,58,.6)">${m}</div>`).join('')}
  </div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:130px;background:${NAVY};border-top:5px solid ${CY};display:flex;align-items:center;gap:34px;padding:0 50px">
    <img src="${uri('duntel-logo-white.png')}" style="height:84px;flex:none">
    <div>
      <div style="${T}font-size:44px;${deep(4, '#000')}">Gyere be és <span style="color:${CY}">válaszd ki a tiéd!</span></div>
      <div style="font-family:Inter,sans-serif;font-weight:600;font-size:18px;letter-spacing:.06em;color:#8fb0cf;margin-top:8px">SMART HODINKY CUBOT – TERAZ V PREDAJNI DUNTEL</div>
    </div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-okosorak-1080x1350.png') });
  await b.close();
})();
