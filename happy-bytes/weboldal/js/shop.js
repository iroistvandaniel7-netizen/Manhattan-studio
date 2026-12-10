/* ============================================================
   HAPPY BYTES – „Termékeink”: kategória fülek, keresés, rendezés
   ============================================================ */
const Shop = { cat: "tortak", q: "", sort: "default", qty: {}, showAll: false };
const PREVIEW_COUNT = 8;
/* Csak két fül látszik: Torták és Desszertek. A desszertek csoportba minden más termék tartozik
   (a workshopok a Szolgáltatások oldalon, az utalványok a menüből érhetők el). */
const GROUPS = {
  tortak: { name: "Torták", cats: ["tortak"] },
  desszertek: { name: "Desszertek", cats: CATEGORIES.map((c) => c.id).filter((id) => !["tortak", "workshop", "utalvany"].includes(id)) },
};
const inCat = (p, cat) => (GROUPS[cat] ? GROUPS[cat].cats.includes(p.cat) : p.cat === cat);

function renderFilters() {
  const all = Object.entries(GROUPS).map(([id, g]) => ({ id, name: g.name }));
  if (!GROUPS[Shop.cat]) all.push(CATEGORIES.find((c) => c.id === Shop.cat));
  $("#shopFilters").innerHTML = all.map((c) =>
    `<button class="chip${c.id === Shop.cat ? " active" : ""}" role="tab" aria-selected="${c.id === Shop.cat}" data-filter="${c.id}">${c.name}</button>`).join("");
}
function setCat(id) {
  if (!GROUPS[id] && !CATEGORIES.some((c) => c.id === id)) id = "tortak";
  Shop.cat = id; Shop.showAll = false; renderFilters(); renderProducts();
}

function renderProducts() {
  const q = Shop.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) =>
    inCat(p, Shop.cat) &&
    (!q || (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().includes(q)));
  if (Shop.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (Shop.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (Shop.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "hu"));
  $("#shopEmpty").hidden = list.length > 0;
  $("#shopCount").textContent = `${list.length} termék`;
  const total = list.length, limited = !q && !Shop.showAll && total > PREVIEW_COUNT;
  if (limited) list = list.slice(0, PREVIEW_COUNT);
  $("#shopMore").hidden = !limited;
  $("#shopMore").textContent = `Mind a ${total} megjelenítése`;

  $("#productGrid").innerHTML = list.map((p) => {
    const simple = !p.type || p.type === "simple" || p.type === "voucher";
    const q = Shop.qty[p.id] || 1;
    const badges = [p.oldPrice ? `<span class="tag tag--sale">Akció</span>` : "", ].join("");
    return `<article class="product">
      <button class="product__img" ${simple ? "" : `data-options="${p.id}"`} aria-label="${p.name}" ${simple ? "tabindex=-1" : ""}>
        ${media(p)}
        <div class="product__tags">${badges}</div>
      </button>
      <div class="product__body">
        <h3>${p.name}</h3>
        ${priceHtml(p)}
        ${p.stock ? `<span class="stock">${p.stock} készleten</span>` : `<span class="stock stock--order">${p.type === "voucher" ? "e-mailben küldjük" : "előrendelésre"}</span>`}
        <div class="product__foot">
          ${simple ? `<div class="qty"><button data-pdec="${p.id}" aria-label="Kevesebb">−</button><span>${q}</span><button data-pinc="${p.id}" aria-label="Több">+</button></div>` : ""}
          ${productButton(p)}
        </div>
      </div>
    </article>`;
  }).join("");
  watchImages($("#productGrid"));
}

function routeHash() {
  const h = location.hash.slice(1);
  if (h.startsWith("kat-")) { setCat(h.slice(4)); $("#webshop").scrollIntoView({ behavior: "smooth" }); }
}

function initShop() {
  if (!$("#productGrid")) return;
  renderFilters(); renderProducts();
  $("#shopFilters").addEventListener("click", (e) => { const b = e.target.closest("[data-filter]"); if (b) setCat(b.dataset.filter); });
  $("#shopSearch").addEventListener("input", (e) => { Shop.q = e.target.value; renderProducts(); });
  $("#shopSort").addEventListener("change", (e) => { Shop.sort = e.target.value; renderProducts(); });
  $("#shopMore").addEventListener("click", () => { Shop.showAll = true; renderProducts(); });
  $("#productGrid").addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.pinc) { Shop.qty[t.dataset.pinc] = (Shop.qty[t.dataset.pinc] || 1) + 1; renderProducts(); }
    if (t.dataset.pdec) { Shop.qty[t.dataset.pdec] = Math.max(1, (Shop.qty[t.dataset.pdec] || 1) - 1); renderProducts(); }
    if (t.dataset.add) { addSimple(t.dataset.add, Shop.qty[t.dataset.add] || 1); Shop.qty[t.dataset.add] = 1; renderProducts(); }
  });
  $$("[data-cat-link]").forEach((a) => a.addEventListener("click", () => setCat(a.dataset.catLink)));
  window.addEventListener("hashchange", routeHash);
  routeHash();
}

/* ---------- hero: egymásra rakott diák, szavankénti beúszás, idővonalas fülek ---------- */
function splitWords(el) {
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(part); return; }
        const w = document.createElement("span"); w.className = "w";
        const inner = document.createElement("span"); inner.textContent = part; inner.style.setProperty("--i", i++);
        w.append(inner); frag.append(w);
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) walk(n);
  });
  walk(el);
}
function initHero() {
  const hero = $("#hero"); if (!hero) return;
  const slides = $$(".slide", hero), dots = $("#heroDots"), num = $("#heroNum");
  const DUR = 6500, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  slides.forEach((s) => splitWords($(".slide__title", s)));
  hero.style.setProperty("--dur", DUR + "ms");
  dots.innerHTML = slides.map((s, i) => `<button role="tab" aria-label="${i + 1}. dia: ${s.dataset.tab}"><span class="hero__tabnum">0${i + 1}</span><span class="hero__tablabel">${s.dataset.tab}</span><i></i></button>`).join("");
  const tabs = $$("button", dots);
  let idx = 0, timer;
  const show = (i) => {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, k) => {
      const on = k === idx;
      s.classList.remove("is-active"); s.toggleAttribute("inert", !on); s.setAttribute("aria-hidden", String(!on));
      if (on) { void s.offsetWidth; s.classList.add("is-active"); }
    });
    tabs.forEach((t, k) => { t.classList.remove("active"); t.setAttribute("aria-selected", String(k === idx)); });
    void dots.offsetWidth; tabs[idx].classList.add("active");
    num.textContent = String(idx + 1).padStart(2, "0");
    num.classList.remove("tick"); void num.offsetWidth; num.classList.add("tick");
  };
  const restart = () => { clearTimeout(timer); if (!reduce && !hero.matches(":hover")) timer = setTimeout(() => { show(idx + 1); restart(); }, DUR); };
  $("#heroPrev").addEventListener("click", () => { show(idx - 1); restart(); });
  $("#heroNext").addEventListener("click", () => { show(idx + 1); restart(); });
  dots.addEventListener("click", (e) => { const t = e.target.closest("button"); if (t) { show(tabs.indexOf(t)); restart(); } });
  hero.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { show(idx + 1); restart(); } if (e.key === "ArrowLeft") { show(idx - 1); restart(); } });
  hero.addEventListener("mouseenter", () => { clearTimeout(timer); hero.classList.add("paused"); });
  hero.addEventListener("mouseleave", () => { hero.classList.remove("paused"); restart(); });
  let x0 = null;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) { show(idx + (dx < 0 ? 1 : -1)); restart(); } x0 = null; });
  show(0); hero.classList.add("ready"); restart();
}

document.addEventListener("DOMContentLoaded", () => { initShop(); initHero(); });
