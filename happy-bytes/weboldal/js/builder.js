/* ============================================================
   HAPPY BYTES – tortatervező, élő SVG előnézettel
   ============================================================ */
const B = BUILDER;
const state = {
  tiers: 1, size: 20, shape: "kerek", sponge: "vanilia", filling: "etcsoki",
  coating: "vajkrem", color: "pink", drip: "et", decorations: ["gyumolcs"], diets: [], text: ""
};

const STEPS = [
  { key: "tiers",    title: "Emeletek",   sub: "Hány emeletes legyen a torta?" },
  { key: "size",     title: "Méret & forma", sub: "Az alsó emelet mérete határozza meg a szeletszámot." },
  { key: "sponge",   title: "Tészta",     sub: "Milyen piskóta legyen a rétegek között?" },
  { key: "filling",  title: "Krém & csoki", sub: "A töltelék – itt választod ki a csokoládét is." },
  { key: "coating",  title: "Bevonat",    sub: "Kívülről így fog kinézni." },
  { key: "drip",     title: "Csorgatás",  sub: "Csokoládé csorgatás a torta tetején." },
  { key: "decor",    title: "Díszítés",   sub: "Bármennyit választhatsz." },
  { key: "extra",    title: "Felirat & diéta", sub: "Utolsó simítások." }
];
let step = 0;

const find = (arr, id) => arr.find((x) => x.id === id);
const opt = (name, o, checked, type = "radio", extra = "") => `
  <label class="opt"><input type="${type}" name="${name}" value="${o.id}" ${checked ? "checked" : ""}>
  <span>${extra}<b>${o.name}</b>${o.note ? `<small>${o.note}</small>` : ""}${o.servings ? `<small>kb. ${o.servings} szelet</small>` : ""}<em>${o.price ? "+" + money(o.price) : "alapár"}</em></span></label>`;
const dot = (hex) => `<i style="background:${hex}"></i>`;

function stepHtml(i) {
  const s = state;
  switch (STEPS[i].key) {
    case "tiers": return `<div class="opts">${B.tiers.map((o) => opt("tiers", o, s.tiers === o.id)).join("")}</div>`;
    case "size": return `
      <div class="opts">${B.sizes.map((o) => opt("size", o, s.size === o.id)).join("")}</div>
      <span class="field-label">Forma</span>
      <div class="opts">${B.shapes.map((o) => opt("shape", o, s.shape === o.id)).join("")}</div>`;
    case "sponge": return `<div class="opts">${B.sponges.map((o) => opt("sponge", o, s.sponge === o.id, "radio", dot(o.color))).join("")}</div>`;
    case "filling": return `<div class="opts">${B.fillings.map((o) => opt("filling", o, s.filling === o.id, "radio", dot(o.color))).join("")}</div>`;
    case "coating": return `
      <div class="opts">${B.coatings.map((o) => opt("coating", o, s.coating === o.id)).join("")}</div>
      <span class="field-label">Szín</span>
      <div class="swatches">${B.colors.map((c) => `<label class="swatch"><input type="radio" name="color" value="${c.id}" ${s.color === c.id ? "checked" : ""}><i style="background:${c.hex}"></i>${c.name}</label>`).join("")}</div>`;
    case "drip": return `<div class="opts">${B.drips.map((o) => opt("drip", o, s.drip === o.id, "radio", o.hex ? dot(o.hex) : dot("transparent"))).join("")}</div>`;
    case "decor": return `<div class="opts">${B.decorations.map((o) => opt("decorations", o, s.decorations.includes(o.id), "checkbox")).join("")}</div>`;
    case "extra": return `
      <label class="field-label" for="cakeText">Felirat a tortán <small style="color:var(--muted);font-weight:300">(+${money(B.inscriptionPrice)})</small></label>
      <input class="text-input" id="cakeText" name="text" maxlength="28" placeholder="Pl. Boldog szülinapot, Anna!" value="${escapeHtml(s.text)}">
      <span class="field-label">Diétás igény</span>
      <div class="opts">${B.diets.map((o) => opt("diets", o, s.diets.includes(o.id), "checkbox")).join("")}</div>`;
  }
}

function renderSteps() {
  const f = $("#builderForm");
  f.innerHTML = STEPS.map((s, i) => `
    <fieldset class="bstep${i === step ? " active" : ""}" style="border:0;padding:0;margin:0">
      <legend class="sr" style="position:absolute;left:-9999px">${s.title}</legend>
      <h3>${i + 1}. ${s.title}</h3><p class="bstep__sub">${s.sub}</p>
      ${stepHtml(i)}
    </fieldset>`).join("") + `
    <div class="bnav">
      <button type="button" class="btn btn--ghost" id="bPrev" ${step === 0 ? "disabled" : ""}>← Vissza</button>
      ${step < STEPS.length - 1
        ? `<button type="button" class="btn btn--primary" id="bNext">Tovább →</button>`
        : `<button type="button" class="btn btn--primary" id="bFinish">Kosárba 🎂</button>`}
    </div>`;
  $("#builderProgress").innerHTML = STEPS.map((s, i) =>
    `<li><button type="button" data-step="${i}" class="${i === step ? "active" : i < step ? "done" : ""}">${i + 1}. ${s.title}</button></li>`).join("");
}

function readForm() {
  const f = $("#builderForm"), fd = new FormData(f);
  const v = (k) => fd.get(k);
  if (v("tiers")) state.tiers = +v("tiers");
  if (v("size")) state.size = +v("size");
  ["shape", "sponge", "filling", "coating", "color", "drip"].forEach((k) => { if (v(k)) state[k] = v(k); });
  if (f.querySelector("[name=decorations]")) state.decorations = fd.getAll("decorations");
  if (f.querySelector("[name=diets]")) state.diets = fd.getAll("diets");
  if (f.querySelector("[name=text]")) state.text = v("text").trim();
}

/* ---------- ár és szeletszám ---------- */
function servings() {
  const base = find(B.sizes, state.size).servings;
  return Math.round(base * [1, 1.6, 2.1][state.tiers - 1]);
}
function calc() {
  const sz = find(B.sizes, state.size), mult = [1, 1.6, 2.1][state.tiers - 1];
  const perServ = (find(B.sponges, state.sponge).price + find(B.fillings, state.filling).price) / 12; // felár 12 szeletre értve
  let p = sz.price * mult + find(B.tiers, state.tiers).price + perServ * servings()
    + find(B.shapes, state.shape).price + find(B.coatings, state.coating).price * (state.tiers === 1 ? 1 : mult)
    + find(B.drips, state.drip).price * state.tiers
    + state.decorations.reduce((s, d) => s + find(B.decorations, d).price, 0)
    + state.diets.reduce((s, d) => s + find(B.diets, d).price, 0) * mult
    + (state.text ? B.inscriptionPrice : 0);
  return Math.round(p / 100) * 100;
}

function summaryRows() {
  return [
    ["Emelet", find(B.tiers, state.tiers).name],
    ["Méret / forma", `${find(B.sizes, state.size).name}, ${find(B.shapes, state.shape).name.toLowerCase()}`],
    ["Tészta", find(B.sponges, state.sponge).name],
    ["Krém", find(B.fillings, state.filling).name],
    ["Bevonat", `${find(B.coatings, state.coating).name}${state.coating !== "naked" ? ", " + find(B.colors, state.color).name.toLowerCase() : ""}`],
    ["Csorgatás", find(B.drips, state.drip).name],
    ["Díszítés", state.decorations.map((d) => find(B.decorations, d).name).join(", ") || "–"],
    ["Felirat", state.text || "–"],
    ["Diéta", state.diets.map((d) => find(B.diets, d).name).join(", ") || "–"]
  ];
}

function renderSummary() {
  $("#builderSummary").innerHTML = summaryRows().map(([k, v]) => `<li><span>${k}</span><span>${escapeHtml(v)}</span></li>`).join("");
  $("#builderPrice").textContent = money(calc());
  $("#builderServings").textContent = `≈ ${servings()} szelet · legkorábban ${CONFIG.minLeadDaysCake} nap múlva átvehető`;
  renderCake();
}

/* ---------- SVG előnézet ---------- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (x) => Math.max(0, Math.min(255, x + amt));
  return "#" + ((c(n >> 16) << 16) | (c((n >> 8) & 255) << 8) | c(n & 255)).toString(16).padStart(6, "0");
}
function renderCake() {
  const W = 320, H = 300, baseY = 272;
  const sponge = find(B.sponges, state.sponge).color;
  const filling = find(B.fillings, state.filling).color;
  const color = state.coating === "naked" ? "#f8efe4" : find(B.colors, state.color).hex;
  const drip = find(B.drips, state.drip).hex;
  const scale = { 16: .84, 20: .9, 24: .96, 28: 1 }[state.size];
  const tierDims = [[250, 80], [190, 68], [134, 58]].slice(0, state.tiers).map(([w, h]) => [w * scale, h]);
  const radius = state.shape === "szogletes" ? 6 : 14;
  let y = baseY, svg = "", tops = [];

  svg += `<ellipse cx="${W / 2}" cy="${baseY + 8}" rx="${tierDims[0][0] / 2 + 34}" ry="14" fill="#ffffff" opacity=".9"/>
          <ellipse cx="${W / 2}" cy="${baseY + 4}" rx="${tierDims[0][0] / 2 + 28}" ry="9" fill="#f1dfe8"/>`;

  tierDims.forEach(([w, h], i) => {
    const x = W / 2 - w / 2, top = y - h;
    svg += `<g>`;
    if (state.coating === "naked") {
      // látszó rétegek
      svg += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${radius}" fill="${sponge}"/>`;
      const layers = 3, lh = h / layers;
      for (let l = 1; l < layers; l++) svg += `<rect x="${x}" y="${top + l * lh - 4}" width="${w}" height="8" fill="${filling}"/>`;
      svg += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${radius}" fill="#fff" opacity=".35"/>`;
    } else {
      svg += `<rect x="${x}" y="${top}" width="${w}" height="${h}" rx="${radius}" fill="${color}"/>
              <rect x="${x}" y="${top}" width="${w * 0.18}" height="${h}" rx="${radius}" fill="#fff" opacity="${state.coating === "tukor" ? .35 : .15}"/>
              <rect x="${x + w * .82}" y="${top}" width="${w * .18}" height="${h}" rx="${radius}" fill="#000" opacity=".1"/>`;
      if (state.coating === "vajkrem") svg += `<path d="M${x} ${y - 6} ${Array.from({ length: Math.ceil(w / 12) }, (_, k) => `q6 -8 12 0`).join(" ")}" fill="none" stroke="${shade(color, -18)}" stroke-width="3" stroke-linecap="round"/>`;
    }
    // csorgatás
    if (drip) {
      let d = `M${x} ${top + 2} h${w} v6`;
      const n = Math.floor(w / 16);
      for (let k = n; k > 0; k--) {
        const len = 8 + ((k * 37 + i * 13) % 18);
        d += ` q-4 0 -4 ${len} a4 4 0 0 1 -8 0 q0 -${len} -4 -${len}`;
      }
      d += ` L${x} ${top + 8} z`;
      svg += `<path d="${d}" fill="${drip}"/>`;
    }
    svg += `<rect x="${x}" y="${top - 1}" width="${w}" height="${drip ? 8 : 4}" rx="4" fill="${drip || shade(color, 12)}"/>`;
    svg += `</g>`;
    tops.push({ x, w, top });
    y = top;
  });

  // szív forma jelzés
  if (state.shape === "sziv") svg += `<path d="M${W / 2} ${baseY - 18} c-6 -8 -18 -4 -12 6 l12 10 12 -10 c6 -10 -6 -14 -12 -6z" fill="${shade(color, -30)}" opacity=".8"/>`;

  const T = tops[tops.length - 1], ty = T.top;
  const dec = state.decorations;
  if (dec.includes("szoras")) tops.forEach(({ x, w, top }, i) => {
    for (let k = 0; k < 14; k++) {
      const px = x + 10 + ((k * 53 + i * 31) % (w - 20)), py = top + 14 + ((k * 29) % 34);
      svg += `<rect x="${px}" y="${py}" width="7" height="2.6" rx="1.3" fill="${["#ff4f9a", "#fbe7a1", "#a9e5cf", "#a8d4f5", "#fff"][k % 5]}" transform="rotate(${(k * 47) % 180} ${px} ${py})"/>`;
    }
  });
  if (dec.includes("arany")) tops.forEach(({ x, w, top }) => {
    svg += `<path d="M${x + w * .6} ${top + 14} l10 4 -6 8 8 6 -12 2z" fill="#e8c26a" opacity=".95"/>`;
  });
  if (dec.includes("csokidisz")) for (let k = 0; k < 4; k++) svg += `<path d="M${T.x + 18 + k * (T.w - 36) / 3} ${ty - 2} l-5 -22 10 0z" fill="#3b1f14"/>`;
  if (dec.includes("gyumolcs")) for (let k = 0; k < 5; k++) {
    const cx = T.x + 16 + k * (T.w - 32) / 4;
    svg += k % 2
      ? `<circle cx="${cx}" cy="${ty - 6}" r="6" fill="#4b3bc4"/><circle cx="${cx - 2}" cy="${ty - 8}" r="1.6" fill="#fff" opacity=".5"/>`
      : `<path d="M${cx - 7} ${ty - 10} q7 -4 14 0 q-2 12 -7 14 q-5 -2 -7 -14z" fill="#e6304f"/><path d="M${cx - 4} ${ty - 11} l4 -4 4 4z" fill="#3fa34d"/>`;
  }
  if (dec.includes("macaron")) [-1, 1].forEach((s, k) => {
    const cx = W / 2 + s * T.w * .26, cy = ty - 10;
    const mc = ["#ff8cc1", "#a9e5cf"][k];
    svg += `<ellipse cx="${cx}" cy="${cy - 4}" rx="12" ry="5" fill="${mc}"/><rect x="${cx - 10}" y="${cy - 2}" width="20" height="4" fill="#fff4ea"/><ellipse cx="${cx}" cy="${cy + 4}" rx="12" ry="5" fill="${mc}"/>`;
  });
  if (dec.includes("virag")) tops.forEach(({ x, w, top }, i) => {
    const cx = x + (i % 2 ? w * .2 : w * .8), cy = top + 26;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      svg += `<circle cx="${cx + Math.cos(a) * 6}" cy="${cy + Math.sin(a) * 6}" r="5" fill="${["#fff", "#ffd3e6", "#c9b3f2"][i % 3]}"/>`;
    }
    svg += `<circle cx="${cx}" cy="${cy}" r="3.4" fill="#fbe7a1"/>`;
  });
  if (dec.includes("ostya")) svg += `<rect x="${W / 2 - 22}" y="${ty - 34}" width="44" height="30" rx="4" fill="#fff" stroke="${shade(color, -30)}" stroke-width="2"/><circle cx="${W / 2 - 8}" cy="${ty - 22}" r="5" fill="#ff8cc1"/><path d="M${W / 2 - 18} ${ty - 8} l10 -10 8 6 6 -4 10 8z" fill="#a9e5cf"/>`;
  if (dec.includes("gyertya")) svg += `<text x="${W / 2}" y="${ty - 10}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="34" fill="#ff4f9a" stroke="#fff" stroke-width="2" paint-order="stroke">${state.tiers === 3 ? "30" : "18"}</text><path d="M${W / 2} ${ty - 52} q4 6 0 10 q-4 -4 0 -10z" fill="#fbe7a1"/>`;

  // felirat az alsó emeleten
  if (state.text) {
    const bt = tops[0];
    const tc = state.coating === "naked" || ["feher", "puder", "sarga", "menta", "kek"].includes(state.color) ? "#4a1d33" : "#ffffff";
    svg += `<text x="${W / 2}" y="${bt.top + 58}" text-anchor="middle" font-family="Poppins" font-weight="600" font-size="${Math.min(17, 330 / state.text.length)}" fill="${tc}">${escapeHtml(state.text)}</text>`;
  }

  $("#cakePreview").innerHTML = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Torta előnézet">${svg}</svg>`;
}

function go(i) {
  readForm();
  step = Math.max(0, Math.min(STEPS.length - 1, i));
  renderSteps(); renderSummary();
}

function addCakeToCart() {
  readForm();
  const details = summaryRows().filter(([, v]) => v !== "–").map(([k, v]) => `${k}: ${v}`).join(" · ");
  Cart.add({ key: "cake-" + Date.now(), id: "egyedi-torta", custom: true, name: `Egyedi torta (${state.tiers} emelet, ≈${servings()} szelet)`, price: calc(), img: null, icon: "🎂", details });
  toast("Az egyedi tortád a kosárban! 🎂");
  if (window.openCart) window.openCart();
}

function initBuilder() {
  if (!$("#builderForm")) return;
  renderSteps(); renderSummary();
  const f = $("#builderForm");
  f.addEventListener("change", () => { readForm(); renderSummary(); });
  f.addEventListener("input", (e) => { if (e.target.name === "text") { readForm(); renderSummary(); } });
  f.addEventListener("submit", (e) => e.preventDefault());
  f.addEventListener("click", (e) => {
    if (e.target.id === "bNext") go(step + 1);
    if (e.target.id === "bPrev") go(step - 1);
    if (e.target.id === "bFinish") addCakeToCart();
  });
  $("#builderProgress").addEventListener("click", (e) => { const b = e.target.closest("[data-step]"); if (b) go(+b.dataset.step); });
  $("#builderAdd").addEventListener("click", addCakeToCart);
}
document.addEventListener("DOMContentLoaded", initBuilder);
