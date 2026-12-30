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




const burst = (n, R, col, seed) => {
  let r = seed; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + rnd() * .15, l = R * (.7 + rnd() * .3), r0 = l * .35;
    const x0 = Math.cos(a) * r0, y0 = Math.sin(a) * r0, x1 = Math.cos(a) * l, y1 = Math.sin(a) * l + l * .08;
    out += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="url(#g${seed})" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${(2 + rnd() * 1.8).toFixed(1)}" fill="${col}"/>`;
  }
  return `<svg width="${R * 2.4}" height="${R * 2.4}" viewBox="${-R * 1.2} ${-R * 1.2} ${R * 2.4} ${R * 2.4}" style="overflow:visible">
    <defs><radialGradient id="g${seed}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${R}"><stop offset=".3" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity=".95"/></radialGradient>
    <filter id="f${seed}"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
    <g filter="url(#f${seed})">${out}</g><g opacity=".9">${out}</g></svg>`;
};
const PH = (f, left, h, base, dir = 'vykup/') => `
  <img src="${uri(dir + f)}" style="position:absolute;left:${left}px;top:${base}px;height:${h}px;transform:scaleY(-1);opacity:.28;-webkit-mask:linear-gradient(0deg,#000 0%,transparent 36%)">
  <img src="${uri(dir + f)}" style="position:absolute;left:${left}px;top:${base - h}px;height:${h}px;filter:drop-shadow(-26px 16px 22px rgba(0,0,0,.9)) drop-shadow(-6px 4px 6px rgba(0,0,0,.6)) drop-shadow(0 0 24px rgba(62,196,242,.28))">`;
const B = 1190;
const PS = (f, l, h, b) => PH(f, l, h, b, 'szilveszter/');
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
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;color:#fff;background:#040e26">
  <div style="position:absolute;inset:0;background:url(${uri('karacsony/havas-ej.jpg')}) center top/auto 1350px no-repeat;opacity:.9"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,14,38,.5) 0%,rgba(4,14,38,.1) 40%,rgba(4,14,38,.35) 70%,#040e26 86%)"></div>
  <div style="position:absolute;left:-60px;top:150px;opacity:.75">${burst(26, 150, '#bfeeff', 7)}</div>
  <div style="position:absolute;right:-50px;top:90px;opacity:.6">${burst(22, 120, '#ffffff', 13)}</div>
  <div style="position:absolute;right:120px;top:470px;opacity:.45">${burst(18, 80, '#3EC4F2', 29)}</div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;top:40px;transform:translateX(-50%);height:112px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))">
  <div style="position:absolute;left:0;right:0;top:196px;display:flex;flex-direction:column;align-items:center">
    <div style="${T}font-size:46px;letter-spacing:.08em;color:${CY};${deep(3)}">Közeleg a szilveszter!</div>
    <div style="height:22px"></div>
    ${head('Kezdd az évet',124)}
    <div style="height:14px"></div>
    ${head('egy új telefonnal!',96)}
    <div style="font-family:Poppins;font-weight:300;font-size:36px;margin-top:30px;text-shadow:0 2px 12px rgba(0,0,0,.7)">Začni nový rok s novým telefónom!</div>
  </div>
  <div style="position:absolute;left:0;right:0;top:612px;text-align:center;font-family:Anton;font-size:440px;line-height:1;letter-spacing:.02em;color:rgba(120,200,255,.13);-webkit-text-stroke:2px rgba(170,225,255,.6);text-shadow:0 0 40px rgba(62,196,242,.35)">2027</div>
  <div style="position:absolute;left:380px;right:0;top:${B}px;height:2px;background:linear-gradient(90deg,transparent,${CY} 30%,${CY} 75%,transparent);opacity:.7"></div>
  ${PS('huawei.png', 470, 440, B)}
  ${PS('iphone.png', 800, 420, B)}
  ${PS('xiaomi.png', 700, 370, B)}
  <img src="${uri('szilveszter/samsung.png')}" style="position:absolute;left:-30px;bottom:0;width:620px;filter:drop-shadow(18px 10px 26px rgba(0,0,0,.75)) drop-shadow(0 0 28px rgba(62,196,242,.25))">
  <div style="position:absolute;left:560px;right:40px;bottom:44px;text-align:center">
    <div style="font-family:Poppins;font-weight:600;font-size:30px;line-height:1.25">Válaszd ki a Duntel üzleteiben!</div>
    <div style="font-family:Poppins;font-weight:300;font-size:25px;margin-top:6px;opacity:.9">Vyber si ho v predajniach Duntel!</div>
  </div>
</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-szilveszter-2160x2700.png') });
  await b.close();
})();
