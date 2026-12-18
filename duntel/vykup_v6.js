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
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;color:#fff;background:radial-gradient(70% 45% at 50% 30%,#1f6bff 0%,rgba(31,107,255,0) 70%),radial-gradient(60% 40% at 85% 85%,#00b4ff 0%,rgba(0,180,255,0) 70%),linear-gradient(180deg,#071a4a 0%,#0b2d8a 55%,#0a3fc2 100%)">
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;top:40px;transform:translateX(-50%);height:72px">
  <div style="position:absolute;left:0;right:0;top:190px;text-align:center;transform:rotate(-4deg)">
    <div style="${T}font-size:185px;line-height:1;letter-spacing:.01em;text-shadow:0 1px 0 #1d4fd6,0 2px 0 #1d4fd6,0 3px 0 #1d4fd6,0 4px 0 #1d4fd6,0 5px 0 #1d4fd6,0 6px 0 #1d4fd6,0 7px 0 #1d4fd6,0 8px 0 #1d4fd6,0 9px 0 #1d4fd6,0 10px 0 #1d4fd6,0 11px 0 #1d4fd6,0 12px 0 #1d4fd6,0 13px 0 #1d4fd6,0 14px 0 #1d4fd6,0 16px 0 #0b2370,0 26px 34px rgba(0,0,0,.55)">Výkup</div>
    <div style="${T}font-size:160px;line-height:1;margin-top:4px;text-shadow:0 1px 0 #1d4fd6,0 2px 0 #1d4fd6,0 3px 0 #1d4fd6,0 4px 0 #1d4fd6,0 5px 0 #1d4fd6,0 6px 0 #1d4fd6,0 7px 0 #1d4fd6,0 8px 0 #1d4fd6,0 9px 0 #1d4fd6,0 10px 0 #1d4fd6,0 11px 0 #1d4fd6,0 12px 0 #1d4fd6,0 13px 0 #1d4fd6,0 14px 0 #1d4fd6,0 16px 0 #0b2370,0 26px 34px rgba(0,0,0,.55)">mobilov</div>
  </div>
  <div style="position:absolute;left:50%;top:600px;transform:translateX(-50%) rotate(-2deg);background:#fff;color:${NAVY};border-radius:999px;padding:14px 40px;font-family:Poppins,sans-serif;font-weight:600;font-size:40px;white-space:nowrap;box-shadow:0 10px 26px rgba(0,0,0,.35)">Megvesszük a régi telefonod!</div>
  <img src="${uri('samsung/s26-kek.png')}" style="position:absolute;left:130px;top:745px;height:510px;transform:rotate(-12deg);filter:drop-shadow(0 0 28px rgba(62,196,242,.55)) drop-shadow(0 26px 30px rgba(0,0,0,.55))">
  <svg viewBox="0 0 120 60" width="150" height="75" style="position:absolute;left:428px;top:905px;transform:rotate(-8deg);filter:drop-shadow(0 6px 10px rgba(0,0,0,.4))"><path d="M6 38 C 40 6, 80 6, 104 26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M88 12 L108 28 L86 40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
  <div style="position:absolute;right:70px;top:780px;width:420px;height:420px;border-radius:50%;border:12px solid ${CY};background:url(${uri('vykup/penz2.jpg')}) 54% 46%/auto 900px;box-shadow:0 24px 50px rgba(0,0,0,.5)"></div>
  <div style="position:absolute;right:300px;top:735px;width:196px;height:196px;border-radius:50%;background:${CY};color:${NAVY};display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-10deg);box-shadow:0 14px 30px rgba(0,0,0,.4)">
    <div style="${T}font-size:40px">Készpénz</div><div style="font-family:Poppins,sans-serif;font-weight:600;font-size:24px;margin-top:4px">a kezedbe</div></div>
  <div style="position:absolute;left:0;bottom:56px;background:${CY};color:${NAVY};border-radius:0 999px 999px 0;padding:20px 50px 20px 60px;${T}font-size:40px;box-shadow:0 10px 26px rgba(0,0,0,.35)">A Duntel üzleteiben</div>
</div>`;

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'duntel-vykup-v6-1080x1350.png') });
  await b.close();
})();
