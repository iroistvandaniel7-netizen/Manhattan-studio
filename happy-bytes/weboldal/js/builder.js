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
        : `<button type="button" class="btn btn--primary" id="bFinish">Kosárba</button>`}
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
  return Math.round(p);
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

/* ---------- előnézet: a választásokhoz leginkább illő valódi tortafotó ---------- */
function pickPhoto() {
  const s = state, d = s.decorations, choco = ["etcsoki", "tejcsoki", "mogyoro", "karamell"].includes(s.filling);
  if (s.tiers > 1) return d.includes("gyumolcs") && !d.includes("virag") ? "eskuvoi-torta" : "torta-emeletes";
  if (s.coating === "naked") return d.includes("virag") ? "szeder-torta" : "naked-torta";
  if (s.coating === "fondant") return "torta-fondant";
  if (s.coating === "tukor") return "torta-tukor";
  if (d.includes("macaron")) return "torta-macaron";
  if (s.drip !== "nincs") {
    if (["pink", "puder"].includes(s.color)) return "pink-drip-torta";
    if (s.drip === "ruby") return "torta-feher-pink-drip";
    if (s.color === "fekete" || s.sponge === "kakaos") return "csoki-torta";
    return "torta-csoki-drip";
  }
  if (s.sponge === "redvelvet") return "red-velvet";
  if (d.includes("szoras")) return "szivarvany-torta";
  if (choco) return "torta-vajkrem-csoki";
  if (["eper", "malna"].includes(s.filling)) return "eper-torta";
  return "szeder-torta";
}
function renderCake() {
  const stage = $("#cakePreview"), src = IMG(pickPhoto());
  const cur = stage.querySelector("img.on");
  if (cur && cur.getAttribute("src") === src) return;
  const img = new Image();
  img.src = src; img.alt = "Hasonló torta a választásaid alapján";
  stage.append(img);
  const show = () => { requestAnimationFrame(() => img.classList.add("on")); if (cur) { cur.classList.remove("on"); setTimeout(() => cur.remove(), 600); } };
  img.complete ? show() : (img.onload = show, img.onerror = show);
}

function go(i) {
  readForm();
  step = Math.max(0, Math.min(STEPS.length - 1, i));
  renderSteps(); renderSummary();
}

function addCakeToCart() {
  readForm();
  const details = summaryRows().filter(([, v]) => v !== "–").map(([k, v]) => `${k}: ${v}`).join(" · ");
  Cart.add({ key: "cake-" + Date.now(), id: "egyedi-torta", custom: true, name: `Egyedi torta (${state.tiers} emelet, ≈${servings()} szelet)`, price: calc(), img: null, details });
  toast("Kosárba téve: egyedi torta");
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
