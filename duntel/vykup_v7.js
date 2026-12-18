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
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-ext-600-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-600-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-ext-800-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-800-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;color:#fff;background:radial-gradient(70% 40% at 50% 30%,#1f5ff0 0%,rgba(31,95,240,0) 70%),linear-gradient(180deg,#081a52 0%,#0c2f9a 50%,#0a62d8 82%,#12a8f0 100%)">
  <svg viewBox="0 0 1040 600" width="1040" height="600" style="position:absolute;left:20px;top:120px">
<defs><filter id="sp" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="130"/></filter>
<filter id="sp2" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="90"/></filter></defs>
<g filter="url(#sp)"><ellipse cx="300" cy="260" rx="230" ry="170" fill="#1f8bff"/><ellipse cx="720" cy="230" rx="250" ry="160" fill="#3EC4F2"/><ellipse cx="520" cy="380" rx="300" ry="130" fill="#0f5ee8"/></g>
<g filter="url(#sp2)" opacity=".95"><ellipse cx="200" cy="150" rx="110" ry="80" fill="#7fd8ff"/><ellipse cx="860" cy="380" rx="120" ry="80" fill="#e5243b"/><ellipse cx="620" cy="120" rx="90" ry="60" fill="#ffffff" opacity=".85"/></g>
<circle cx="90" cy="120" r="14" fill="#3EC4F2"/><circle cx="940" cy="90" r="10" fill="#fff"/><circle cx="60" cy="420" r="18" fill="#1f8bff"/><circle cx="985" cy="380" r="16" fill="#3EC4F2"/><circle cx="150" cy="40" r="8" fill="#fff"/><circle cx="870" cy="520" r="12" fill="#e5243b"/><circle cx="120" cy="540" r="9" fill="#fff"/><circle cx="820" cy="30" r="14" fill="#7fd8ff"/><circle cx="30" cy="250" r="7" fill="#e5243b"/><circle cx="1000" cy="220" r="9" fill="#fff"/></svg>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;top:38px;transform:translateX(-50%);height:66px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))">
  <div style="position:absolute;left:0;right:0;top:200px;display:flex;flex-direction:column;align-items:center;transform:rotate(-3deg)">
    <div style="position:relative;margin-top:0px"><div style="font-family:Poppins;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:.98;white-space:nowrap;font-size:196px;color:#fff;text-shadow:0 1px 0 #2a63e8,0 2px 0 #2a63e8,0 3px 0 #2a63e8,0 4px 0 #2a63e8,0 5px 0 #2a63e8,0 6px 0 #2a63e8,0 7px 0 #2a63e8,0 8px 0 #2a63e8,0 9px 0 #2a63e8,0 10px 0 #2a63e8,0 11px 0 #2a63e8,0 12px 0 #173fae,0 13px 0 #173fae,0 14px 0 #173fae,0 15px 0 #173fae,0 16px 0 #173fae,0 18px 0 #0b2370,0 30px 40px rgba(0,0,0,.5)">Výkup</div><div style="font-family:Poppins;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:.98;white-space:nowrap;font-size:196px;position:absolute;inset:0;background:linear-gradient(180deg,#ffffff 40%,#cfe6ff 100%);-webkit-background-clip:text;color:transparent">Výkup</div></div><div style="position:relative;margin-top:0px"><div style="font-family:Poppins;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:.98;white-space:nowrap;font-size:158px;color:#fff;text-shadow:0 1px 0 #2a63e8,0 2px 0 #2a63e8,0 3px 0 #2a63e8,0 4px 0 #2a63e8,0 5px 0 #2a63e8,0 6px 0 #2a63e8,0 7px 0 #2a63e8,0 8px 0 #2a63e8,0 9px 0 #2a63e8,0 10px 0 #2a63e8,0 11px 0 #2a63e8,0 12px 0 #173fae,0 13px 0 #173fae,0 14px 0 #173fae,0 15px 0 #173fae,0 16px 0 #173fae,0 18px 0 #0b2370,0 30px 40px rgba(0,0,0,.5)">mobilov</div><div style="font-family:Poppins;font-weight:800;text-transform:uppercase;letter-spacing:-.02em;line-height:.98;white-space:nowrap;font-size:158px;position:absolute;inset:0;background:linear-gradient(180deg,#ffffff 40%,#cfe6ff 100%);-webkit-background-clip:text;color:transparent">mobilov</div></div>
  </div>
  <div style="position:absolute;right:120px;top:560px;transform:rotate(-5deg);background:#e5243b;color:#fff;border-radius:999px;padding:10px 30px;font-family:Poppins;font-weight:600;font-size:32px;text-transform:uppercase;box-shadow:0 8px 20px rgba(0,0,0,.35)">Készpénzért!</div>
  <div style="position:absolute;left:50%;top:668px;transform:translateX(-50%);background:${CY};color:${NAVY};border-radius:999px;padding:14px 44px;font-family:Poppins;font-weight:600;font-size:40px;white-space:nowrap;box-shadow:0 10px 24px rgba(0,0,0,.35)">Megvesszük a régi telefonod!</div>
  <div style="position:absolute;left:50%;top:1215px;transform:translateX(-50%);width:360px;height:40px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),rgba(0,0,0,0))"></div>
  <img src="${uri('samsung/a-feher.png')}" style="position:absolute;left:30px;top:800px;height:340px;transform:rotate(-14deg);filter:drop-shadow(0 0 18px rgba(62,196,242,.45)) drop-shadow(0 16px 20px rgba(0,0,0,.45))">
  <img src="${uri('samsung/s26-kek.png')}" style="position:absolute;left:50%;top:770px;height:470px;transform:translateX(-50%) rotate(-4deg);filter:drop-shadow(0 0 22px rgba(62,196,242,.5)) drop-shadow(0 18px 22px rgba(0,0,0,.45))">
  <div style="position:absolute;right:46px;top:850px;width:290px;height:290px;border-radius:50%;border:10px solid #fff;background:url(${uri('vykup/penz2.jpg')}) 54% 46%/auto 640px;box-shadow:0 20px 40px rgba(0,0,0,.45);transform:rotate(8deg)"></div>
  <div style="position:absolute;right:230px;top:800px;width:150px;height:150px;border-radius:50%;background:${CY};color:${NAVY};display:flex;align-items:center;justify-content:center;font-family:Poppins;font-weight:800;font-size:84px;transform:rotate(-12deg);box-shadow:0 12px 26px rgba(0,0,0,.4)">€</div>
  <div style="position:absolute;left:0;bottom:70px;background:#e5243b;color:#fff;border-radius:0 999px 999px 0;padding:22px 46px 22px 50px;font-family:Poppins;font-size:28px;line-height:1.3;box-shadow:0 10px 24px rgba(0,0,0,.35)">Felvásárlás<br><b style="font-weight:800">a Duntel üzleteiben</b></div>
</div>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-vykup-v7-1080x1350.png') });
  await b.close();
})();
