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
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;background:linear-gradient(160deg,#0B2D5B 0%,${NAVY} 70%);color:#fff">
  <div style="position:absolute;left:0;top:0;width:${W}px;height:1080px;background:url(${uri('nagyszulo/kezek.jpg')}) 38% 0/auto 1080px no-repeat;clip-path:polygon(0 0,100% 0,100% 76%,0 92%)"></div>
  <svg width="${W}" height="${H}" style="position:absolute;inset:0"><line x1="0" y1="${1080 * .92}" x2="${W}" y2="${1080 * .76}" stroke="${CY}" stroke-width="10"/></svg>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50px;top:44px;height:112px;filter:drop-shadow(0 4px 14px rgba(0,0,0,.65))">
  <div style="position:absolute;right:-120px;top:300px;width:760px;height:780px;border-radius:50%;background:radial-gradient(closest-side,rgba(6,23,58,.8),rgba(6,23,58,.55) 50%,rgba(6,23,58,0) 100%)"></div>
  <img src="${uri('nagyszulo/nokia-zold.png')}" style="position:absolute;right:190px;top:330px;height:520px;transform:rotate(-9deg);filter:drop-shadow(0 0 22px rgba(62,196,242,.55)) drop-shadow(0 30px 40px rgba(0,0,0,.75))">
  <img src="${uri('nagyszulo/nokia-elol.png')}" style="position:absolute;right:50px;top:350px;height:570px;transform:rotate(7deg);filter:drop-shadow(0 0 22px rgba(62,196,242,.55)) drop-shadow(0 30px 40px rgba(0,0,0,.75))">
  <img src="${uri('nagyszulo/senior.png')}" style="position:absolute;right:40px;bottom:0;height:400px;filter:drop-shadow(-14px 6px 20px rgba(0,0,0,.75))">
  <div style="position:absolute;left:60px;top:990px">
    <div style="${T}font-size:58px;${deep(6)}">Még nincs ajándékod</div>
    <div style="${T}font-size:92px;color:${CY};margin-top:16px;${deep(9)}">a nagyszüleidnek?</div>
    <div style="font-family:Poppins,sans-serif;font-weight:300;font-size:36px;margin-top:14px;color:#fff">Lepd meg őket egy gombos telefonnal!</div>
    <div style="display:inline-flex;align-items:center;gap:16px;margin-top:20px;background:${CY};color:${NAVY};padding:14px 26px;${T}font-size:38px">Kapható a Duntel üzleteiben
      <svg viewBox="0 0 24 24" width="28" height="28"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="${NAVY}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  </div>
</div>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-nagyszulo-1080x1350.png') });
  await b.close();
})();
