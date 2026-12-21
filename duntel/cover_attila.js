// Duntel Christmas poster: a button phone as a gift for grandparents. 1080×1350, Anton.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const A = f => path.join(__dirname, 'assets', f);
const uri = f => `data:${{ png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' }[f.split('.').pop()]};base64,${fs.readFileSync(A(f)).toString('base64')}`;
const W = 1080, H = 1920, CY = '#3EC4F2', NAVY = '#06173A';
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
const ext = Array.from({length:14},(_,i)=>`0 ${i+1}px 0 ${i<10?'#2a63e8':'#173fae'}`).join(',')+',0 16px 0 #0b2370,0 28px 36px rgba(0,0,0,.5)';
const H3 = 'font-family:Anton;text-transform:uppercase;letter-spacing:.01em;line-height:1.02;white-space:nowrap;';
const head = (t,sz) => `<div style="position:relative"><div style="${H3}font-size:${sz}px;color:#fff;text-shadow:${ext}">${t}</div><div style="${H3}font-size:${sz}px;position:absolute;inset:0;background:linear-gradient(180deg,#fff 40%,#cfe6ff 100%);-webkit-background-clip:text;color:transparent">${t}</div></div>`;

const html = `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-ext-300-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-300-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-ext-600-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-600-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-ext-800-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-800-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;color:#fff;background:#06173a">
  <div style="position:absolute;inset:-40px;background:url(${uri('cover/attila-ipse.jpg')}) center/cover;filter:blur(28px) brightness(.55) saturate(1.2)"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,23,58,.85) 0%,rgba(6,23,58,.55) 30%,rgba(6,23,58,.55) 70%,rgba(6,23,58,.92) 100%)"></div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;top:250px;transform:translateX(-50%);height:96px;filter:drop-shadow(0 4px 12px rgba(0,0,0,.5))">
  <div style="position:absolute;left:0;right:0;top:390px;display:flex;flex-direction:column;align-items:center;transform:rotate(-2deg)">
    <div style="display:flex;align-items:center;gap:26px">${head('Attila',170)}<div style="${T}font-size:110px;color:${NAVY};background:${CY};border-radius:50%;width:150px;height:150px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px rgba(0,0,0,.5)">VS</div>${head('Ipse',170)}</div>
  </div>
  <div style="position:absolute;left:-60px;right:-60px;top:660px;height:760px;background:url(${uri('cover/attila-ipse.jpg')}) 50% 40%/auto 760px no-repeat;border-top:8px solid ${CY};border-bottom:8px solid ${CY};box-shadow:0 30px 60px rgba(0,0,0,.6);transform:rotate(-2deg)"></div>
  <div style="position:absolute;left:0;right:0;top:1468px;text-align:center;${T}font-size:118px;color:${CY};${deep(8)}">Ki ismeri jobban?</div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-cover-attila-ipse-2160x3840.png') });
  await b.close();
})();
