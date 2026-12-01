// Duntel Santa teaser poster, 1080×1350, Anton, Christmas dressing.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1350, RED = '#D9353A', DEEP = '#5E0A10', CY = '#3EC4F2', GOLD = '#FFD36B';
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const deep = (d, c) => `text-shadow:0 ${d}px 0 ${c},0 ${d + 6}px 24px rgba(0,0,0,.45);`;
const T = 'font-family:Anton;text-transform:uppercase;line-height:1;white-space:nowrap;';

const brush = (w, h, fill) => {
  const top = [], bot = [], n = 70;
  for (let k = 0; k <= n; k++) { const x = (k / n) * w; top.push(`${x},${(rnd() - .5) * 10}`); bot.unshift(`${x + (k === n ? 30 : 0)},${h + (rnd() - .5) * 12}`); }
  const streaks = Array.from({ length: 9 }, (_, k) => { const y = 6 + k * (h - 12) / 8, len = 30 + rnd() * 70; return `<rect x="${w + 4 + rnd() * 20}" y="${y}" width="${len}" height="${3 + rnd() * 5}" rx="2" fill="${fill}" opacity="${.5 + rnd() * .5}"/><rect x="${-10 - len * rnd()}" y="${y + 3}" width="${len * .6}" height="${2 + rnd() * 4}" rx="2" fill="${fill}" opacity="${.4 + rnd() * .5}"/>`; }).join('');
  return `<svg viewBox="-90 -14 ${w + 200} ${h + 28}" width="${w + 200}" height="${h + 28}" style="position:absolute;left:-90px;top:-14px;overflow:visible"><polygon points="${top.join(' ')} ${bot.join(' ')}" fill="${fill}"/>${streaks}</svg>`;
};
// string of Christmas lights along the top edge
const lights = () => {
  const pts = Array.from({ length: 31 }, (_, k) => [k * 36, 26 + Math.sin(k / 30 * Math.PI * 4) * 14]);
  const cols = ['#FFD36B', '#3EC4F2', '#7CFF9B', '#FF6FAE', '#FFFFFF'];
  return `<svg width="${W}" height="90" style="position:absolute;left:0;top:0"><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#2b0508" stroke-width="3"/>${pts.slice(1, -1).map(([x, y], k) => `<g transform="translate(${x} ${y + 2}) rotate(${(k % 2 ? 1 : -1) * 12})"><rect x="-4" y="0" width="8" height="8" rx="1" fill="#3a3a3a"/><ellipse cx="0" cy="18" rx="8" ry="12" fill="${cols[k % 5]}"/><ellipse cx="0" cy="18" rx="16" ry="20" fill="${cols[k % 5]}" opacity=".22"/></g>`).join('')}</svg>`;
};
const flake = (x, y, s, o) => `<svg viewBox="-12 -12 24 24" width="${s}" height="${s}" style="position:absolute;left:${x}px;top:${y}px;opacity:${o}">${[0, 60, 120].map(a => `<g transform="rotate(${a})"><line x1="-10" y1="0" x2="10" y2="0" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M6 0 l3 -3 M6 0 l3 3 M-6 0 l-3 -3 M-6 0 l-3 3" stroke="#fff" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>`).join('')}</svg>`;
const snow = () => Array.from({ length: 160 }, () => `<div style="position:absolute;left:${rnd() * W}px;top:${rnd() * H}px;width:${r = 2 + rnd() * 5}px;height:${r}px;border-radius:50%;background:#fff;opacity:${.35 + rnd() * .55}"></div>`).join('') + Array.from({ length: 14 }, () => flake(rnd() * (W - 40), 100 + rnd() * 1050, 26 + rnd() * 30, .5 + rnd() * .4)).join('');
let r;
const drift = `<svg viewBox="0 0 ${W} 160" width="${W}" height="160" style="position:absolute;left:0;bottom:0"><path d="M0 70 C120 20 220 90 360 55 C500 20 600 85 760 50 C900 20 990 70 ${W} 45 L${W} 160 L0 160 Z" fill="#ffffff"/><path d="M0 96 C160 60 300 110 460 84 C640 56 760 104 ${W} 78 L${W} 160 L0 160 Z" fill="#E8F3FB"/></svg>`;

const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 30%,#E8434A 0%,${RED} 45%,#A5141E 100%)">
  <div style="position:absolute;left:0;top:350px;width:${W}px;height:1000px;background:url(${uri('mikulas.jpg')}) 49% 0/auto 1000px no-repeat"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,#C92A31 0%,#D9353A 24%,rgba(217,53,58,.6) 30%,rgba(217,53,58,0) 36%,rgba(0,0,0,0) 68%,rgba(94,10,16,.55) 86%,rgba(94,10,16,.8) 100%)"></div>
  <div class="d" style="position:absolute;left:40px;top:520px;${T}font-size:240px;color:#fff;opacity:.85;transform:rotate(-14deg);${deep(10, DEEP)}">?</div>
  <div class="d" style="position:absolute;right:46px;top:470px;${T}font-size:300px;color:${GOLD};transform:rotate(12deg);${deep(12, DEEP)}">?</div>
  ${snow()}
  ${lights()}
  <div style="position:absolute;left:0;right:0;top:88px;text-align:center">
    <div style="${T}font-size:92px;color:#fff;${deep(8, DEEP)}">Vajon idén ki lesz</div>
    <div style="${T}font-size:200px;color:#fff;margin-top:4px;${deep(13, DEEP)}">a <span style="color:${GOLD}">Mikulás</span></div>
    <div style="${T}font-size:104px;color:${CY};margin-top:6px;${deep(9, '#0B2D5B')}">a Duntelben?</div>
  </div>
  <div style="position:absolute;left:60px;top:968px;width:960px;height:88px;transform:rotate(-2.5deg)">
    ${brush(960, 88, '#ffffff')}
    <div style="position:relative;${T}font-size:44px;line-height:88px;text-align:center;color:#B3121D">A Mikulás idén is ellátogatott a Duntelbe!</div>
  </div>
  <div style="position:absolute;left:50%;top:1092px;transform:translateX(-50%) rotate(1.5deg);display:flex;align-items:center;gap:18px;background:#0B2D5B;border-radius:999px;padding:16px 34px 16px 18px;box-shadow:0 14px 30px rgba(0,0,0,.4);white-space:nowrap">
    <div style="width:62px;height:62px;border-radius:50%;background:${CY};display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5l12 7-12 7z" fill="#fff"/></svg></div>
    <div style="${T}font-size:36px;color:#fff">A következő videóban <span style="color:${CY}">kiderül, ki a Mikulás!</span></div>
  </div>
  ${drift}
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;bottom:26px;transform:translateX(-50%);height:96px;filter:brightness(0) saturate(100%) invert(14%) sepia(60%) saturate(2500%) hue-rotate(200deg) brightness(70%)">
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-mikulas-1080x1350.png') });
  await b.close();
})();
