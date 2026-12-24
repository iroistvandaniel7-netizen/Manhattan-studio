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
const ext = Array.from({length:14},(_,i)=>`0 ${i+1}px 0 ${i<10?'#2a63e8':'#173fae'}`).join(',')+',0 16px 0 #0b2370,0 28px 36px rgba(0,0,0,.5)';
const H3 = 'font-family:Anton;text-transform:uppercase;letter-spacing:.01em;line-height:1.02;white-space:nowrap;';
const head = (t,sz) => `<div style="position:relative"><div style="${H3}font-size:${sz}px;color:#fff;text-shadow:${ext}">${t}</div><div style="${H3}font-size:${sz}px;position:absolute;inset:0;background:linear-gradient(180deg,#fff 40%,#cfe6ff 100%);-webkit-background-clip:text;color:transparent">${t}</div></div>`;


const variants = {
  ej:   { img:'karacsony/havas-ej.jpg',   pos:'center center/auto 1350px', top:'rgba(4,14,38,.55)', mid:'rgba(4,14,38,0)' },
  hegy: { img:'karacsony/havas-hegy.jpg', pos:'42% center/auto 1350px',   top:'rgba(4,14,38,.7)',  mid:'rgba(4,14,38,.15)' },
};
const L = 'font-family:Poppins;font-weight:300;text-shadow:0 2px 14px rgba(0,0,0,.6);';
const build = v => `<style>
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
  <div style="position:absolute;inset:0;background:url(${uri(v.img)}) ${v.pos} no-repeat"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,${v.top} 0%,${v.mid} 45%,rgba(4,14,38,.55) 70%,rgba(4,14,38,.94) 88%,#040e26 100%)"></div>
  <div style="position:absolute;left:0;right:0;top:56px;text-align:center"><img src="${uri('duntel-logo-white.png')}" style="height:96px"></div>
  <div style="position:absolute;left:0;right:0;top:232px;display:flex;flex-direction:column;align-items:center">
    ${head('Boldog',190)}
    <div style="height:34px"></div>
    ${head('karácsonyt!',190)}
    <div style="${L}font-size:48px;margin-top:40px">Prajeme vám krásne Vianoce</div>
    <div style="width:110px;height:3px;background:${CY};margin:34px 0 28px"></div>
    <div style="${L}font-size:36px">kívánják a <span style="font-weight:600;color:${CY}">Duntel üzletei</span></div>
    <div style="${L}font-size:30px;margin-top:8px;opacity:.85">vaše predajne Duntel</div>
  </div>
  <div style="position:absolute;left:60px;right:60px;bottom:64px;text-align:center">
    <div style="font-family:Poppins;font-weight:600;font-size:36px;line-height:1.3">Az ünnepek alatt is nyitva vagyunk,<br>sok szeretettel várunk!</div>
    <div style="${L}font-size:30px;line-height:1.35;margin-top:14px;opacity:.9">Aj počas sviatkov máme otvorené,<br>tešíme sa na vašu návštevu!</div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch();
  for (const k of Object.keys(variants)) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
    await p.setContent(build(variants[k])); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, `duntel-boldog-karacsonyt-${k}-2160x2700.png`) });
    await p.close();
  }
  await b.close();
})();
