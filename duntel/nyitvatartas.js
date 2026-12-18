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
const stores = [
 { file:'max', name:'Duntel Max Dunaszerdahely', rows:[['dec. 23.','szerda','09:00 – 21:00'],['dec. 24.','csütörtök','09:00 – 12:00'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 31.','csütörtök','09:00 – 16:00'],['jan. 1.','péntek',null],['jan. 6.','szerda','09:00 – 21:00']] },
 { file:'tesco', name:'Duntel Tesco Dunaszerdahely', rows:[['dec. 24.','csütörtök','11:00-ig'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 31.','csütörtök','18:00-ig'],['jan. 1.','péntek',null]] },
 { file:'komarom', name:'Duntel Komárom Tesco', rows:[['dec. 24.','csütörtök','11:00-ig'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 31.','csütörtök','18:00-ig'],['jan. 1.','péntek',null]] },
  { file:'somorja', name:'Duntel Somorja', rows:[['dec. 19.','szombat','09:00 – 12:00'],['dec. 20.','vasárnap',null],['dec. 21.','hétfő','08:00 – 18:00'],['dec. 22.','kedd','08:00 – 18:00'],['dec. 23.','szerda','08:00 – 18:00'],['dec. 24.','csütörtök','08:00 – 11:00'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 27.','vasárnap',null],['dec. 28.','hétfő','08:00 – 18:00'],['dec. 29.','kedd','08:00 – 18:00'],['dec. 30.','szerda','08:00 – 18:00'],['dec. 31.','csütörtök','08:00 – 16:00'],['jan. 1.','péntek',null],['jan. 2.','szombat','09:00 – 12:00'],['jan. 3.','vasárnap',null],['jan. 4.','hétfő','08:00 – 18:00'],['jan. 5.','kedd','08:00 – 18:00'],['jan. 6.','szerda',null]] },
  { file:'fo-utca', name:'Duntel Fő utca Dunaszerdahely', rows:[['dec. 19.','szombat','09:00 – 17:00'],['dec. 20.','vasárnap',null],['dec. 21.','hétfő','08:00 – 18:00'],['dec. 22.','kedd','08:00 – 18:00'],['dec. 23.','szerda','08:00 – 18:00'],['dec. 24.','csütörtök','08:00 – 11:30'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 27.','vasárnap',null],['dec. 28.','hétfő','08:00 – 18:00'],['dec. 29.','kedd','08:00 – 18:00'],['dec. 30.','szerda','08:00 – 18:00'],['dec. 31.','csütörtök','08:00 – 16:00'],['jan. 1.','péntek',null],['jan. 2.','szombat','09:00 – 12:00'],['jan. 3.','vasárnap',null],['jan. 4.','hétfő','08:00 – 18:00'],['jan. 5.','kedd','08:00 – 18:00'],['jan. 6.','szerda',null]] },
  { file:'denesd', name:'Duntel Dénesd', rows:[['dec. 19.','szombat',null],['dec. 20.','vasárnap',null],['dec. 21.','hétfő','09:00 – 18:00'],['dec. 22.','kedd','09:00 – 18:00'],['dec. 23.','szerda','09:00 – 18:00'],['dec. 24.','csütörtök','09:00 – 11:00'],['dec. 25.','péntek',null],['dec. 26.','szombat',null],['dec. 27.','vasárnap',null],['dec. 28.','hétfő','09:00 – 18:00'],['dec. 29.','kedd','09:00 – 18:00'],['dec. 30.','szerda','09:00 – 18:00'],['dec. 31.','csütörtök','09:00 – 14:00'],['jan. 1.','péntek',null],['jan. 2.','szombat',null],['jan. 3.','vasárnap',null],['jan. 4.','hétfő','09:00 – 18:00'],['jan. 5.','kedd','09:00 – 18:00'],['jan. 6.','szerda',null]] },
];
const page = st => {
  const big = st.rows.length > 10; const rh = big ? 41 : st.rows.length > 5 ? 76 : 92, fs = big ? 30 : st.rows.length > 5 ? 48 : 54;
  const rows = st.rows.map(([d,day,h],k)=>`<div style="display:flex;align-items:center;justify-content:space-between;height:${rh}px;padding:0 ${big?36:44}px;${k?'border-top:1px solid rgba(255,255,255,.16);':''}">
     <div style="display:flex;align-items:baseline;gap:18px"><span style="${T}font-size:${fs}px">${d}</span><span style="font-family:Poppins;font-weight:300;font-size:${Math.round(fs*.56)}px;opacity:.85">${day}</span></div>
     <span style="${T}font-size:${fs}px;color:${h?'#fff':CY}">${h?h.replace('-ig','<span style="text-transform:none">-ig</span>'):'Zárva'}</span></div>`).join('');
  return `<style>
@font-face{font-family:Anton;src:url(${uri('anton-latin-ext-400-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Anton;src:url(${uri('anton-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-ext-300-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:300;src:url(${uri('poppins-latin-300-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-ext-600-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:600;src:url(${uri('poppins-latin-600-normal.woff2')}) format('woff2')}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-ext-800-normal.woff2')}) format('woff2');unicode-range:U+0100-02AF,U+1E00-1EFF}
@font-face{font-family:Poppins;font-weight:800;src:url(${uri('poppins-latin-800-normal.woff2')}) format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
*{margin:0;padding:0;box-sizing:border-box}
</style>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden;color:#fff;background:#06173a">
  <div style="position:absolute;inset:0;background:url(${uri('vykup/xmas-bg.jpg')}) -560px 0/auto 1350px no-repeat;filter:saturate(1.35) contrast(1.15) brightness(1.05)"></div>
  <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,23,58,.55) 0%,rgba(10,50,150,.2) 35%,rgba(6,23,58,.35) 70%,rgba(6,23,58,.75) 100%)"></div>
  <img src="${uri('duntel-logo-white.png')}" style="position:absolute;left:50%;top:${big?28:40}px;transform:translateX(-50%);height:${big?90:104}px;filter:drop-shadow(0 4px 12px rgba(0,0,0,.5))">
  <div style="position:absolute;left:0;right:0;top:${big?140:178}px;display:flex;flex-direction:column;align-items:center;transform:rotate(-2deg)">
    ${big ? head('Ünnepi nyitvatartás',92) : head('Ünnepi',132)+head('nyitvatartás',118)}
  </div>
  <div style="position:absolute;left:0;right:0;top:${big?276:st.rows.length>5?468:490}px;text-align:center;${T}font-size:${big?68:52}px;color:${CY};${deep(5)}">${st.name}</div>
  <div style="position:absolute;left:70px;right:70px;top:${big?372:st.rows.length>5?560:600}px;background:rgba(5,18,50,.72);border:2px solid rgba(62,196,242,.55);border-radius:28px;padding:12px 0;box-shadow:0 24px 60px rgba(0,0,0,.5);backdrop-filter:blur(6px)">${rows}</div>
  <div style="position:absolute;left:0;right:0;bottom:${big?34:62}px;text-align:center;font-family:Poppins;font-weight:300;font-size:${big?32:36}px;text-shadow:0 2px 12px rgba(0,0,0,.8)">Kellemes ünnepeket kíván a <span style="font-weight:600;color:${CY}">Duntel</span> csapata!</div>
</div>`;
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const st of stores.filter(x=>!process.argv[2]||x.file===process.argv[2])) { await p.setContent(page(st)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(__dirname, `duntel-nyitvatartas-${st.file}-2160x2700.png`) }); }
  await b.close();
})();
