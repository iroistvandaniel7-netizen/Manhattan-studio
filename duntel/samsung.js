// Duntel: Samsung FLASH December promo, in Duntel's own sale-post style. 1080×1350, Anton.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1350, CY = '#3EC4F2', NAVY = '#06173A';
let seed = 21; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';
const deep = (d, c = '#041029') => `text-shadow:0 ${d}px 0 ${c},0 ${d + 6}px 24px rgba(0,0,0,.5);`;
const brush = (w, h, fill) => {
  const top = [], bot = [], n = 70;
  for (let k = 0; k <= n; k++) { const x = (k / n) * w; top.push(`${x},${(rnd() - .5) * 10}`); bot.unshift(`${x + (k === n ? 30 : 0)},${h + (rnd() - .5) * 12}`); }
  const streaks = Array.from({ length: 9 }, (_, k) => { const y = 6 + k * (h - 12) / 8, len = 30 + rnd() * 70; return `<rect x="${w + 4 + rnd() * 20}" y="${y}" width="${len}" height="${3 + rnd() * 5}" rx="2" fill="${fill}" opacity="${.5 + rnd() * .5}"/><rect x="${-10 - len * rnd()}" y="${y + 3}" width="${len * .6}" height="${2 + rnd() * 4}" rx="2" fill="${fill}" opacity="${.4 + rnd() * .5}"/>`; }).join('');
  return `<svg viewBox="-90 -14 ${w + 200} ${h + 28}" width="${w + 200}" height="${h + 28}" style="position:absolute;left:-90px;top:-14px;overflow:visible"><polygon points="${top.join(' ')} ${bot.join(' ')}" fill="${fill}"/>${streaks}</svg>`;
};
const spray = (w, h, n) => `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0">${Array.from({ length: n }, () => { const x = rnd() * w, y = rnd() * h, r = rnd() < .92 ? rnd() * 2.6 + .4 : rnd() * 5 + 3; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${rnd() < .6 ? CY : '#fff'}" opacity="${.18 + rnd() * .5}"/>`; }).join('')}</svg>`;
const star = s => { const p = []; for (let k = 0; k < 32; k++) { const r = k % 2 ? 41 : 50, a = k / 32 * Math.PI * 2; p.push(`${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`); } return `<svg viewBox="0 0 100 100" width="${s}" height="${s}" style="position:absolute;inset:0"><polygon points="${p.join(' ')}" fill="${CY}"/></svg>`; };
const tag = (x, y, r, model, price, s = 170, sub = '') => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;transform:rotate(${r}deg);filter:drop-shadow(0 10px 14px rgba(0,0,0,.45))">${star(s)}<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;${T}color:${NAVY};text-align:center"><span style="font-size:${s * .13}px;line-height:1.1">${model}</span>${sub ? `<span style="font-size:${s * .1}px;margin-top:2px">${sub}</span>` : ''}<span style="font-size:${s * .27}px;color:#fff;margin-top:4px;${deep(3, NAVY)}">${price}€</span></div></div>`;
const img = (f, css) => `<img src="${uri(f)}" style="position:absolute;${css};filter:drop-shadow(0 26px 30px rgba(0,0,0,.55))">`;
const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:radial-gradient(ellipse 85% 70% at 55% 55%,#2C86D6 0%,#1C5FAE 45%,#0B2D5B 100%);color:#fff">
  ${spray(W, H, 650)}
  <div style="position:absolute;left:0;right:0;top:36px;text-align:center">
    <div style="${T}font-size:104px;${deep(9)}">Samsung</div>
    <div style="${T}font-size:200px;margin-top:20px;${deep(14)}"><span style="color:${CY}">Flash</span> akció</div>
  </div>
  <div style="position:absolute;left:150px;top:372px;width:780px;height:78px;transform:rotate(-2.5deg)">
    ${brush(780, 78, CY)}
    <div style="position:relative;${T}font-size:44px;line-height:78px;text-align:center;color:#fff;${deep(4)}">Csak <span style="color:${NAVY};text-shadow:none">december 8–31.</span> között!</div>
  </div>
  ${img('samsung/ultra-cut.png', 'right:-120px;top:470px;height:600px')}
  ${img('samsung/a-feher.png', 'left:30px;top:520px;height:360px')}
  ${img('samsung/s26-kek.png', 'left:300px;top:820px;height:390px;transform:rotate(-6deg)')}
  ${img('samsung/flip.png', 'right:70px;top:1010px;height:230px;transform:rotate(8deg)')}
  ${tag(20, 860, -10, 'Galaxy A37', '299')}
  ${tag(190, 760, 8, 'Galaxy A57', '439')}
  ${tag(110, 1075, -6, 'S26 FE', '539')}
  ${tag(470, 1110, 9, 'Galaxy S26', '769')}
  ${tag(370, 450, -8, 'S26 Ultra', '1099', 190, '12/256 GB')}
  ${tag(870, 740, 10, 'S26 Ultra', '1249', 190, '12/512 GB')}
  ${tag(700, 1050, -10, 'Galaxy Z Flip8', '999')}
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;bottom:28px;transform:translateX(-50%);height:78px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.6))">
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-samsung-flash-1080x1350.png') });
  await b.close();
})();
