/* ============================================================
   HAPPY BYTES – „Termékeink”: kategória fülek, keresés, rendezés
   ============================================================ */
const Shop = { cat: "all", q: "", sort: "default", qty: {}, showAll: false };
const PREVIEW_COUNT = 8;

function renderFilters() {
  const all = [{ id: "all", name: "Összes" }, ...CATEGORIES];
  $("#shopFilters").innerHTML = all.map((c) =>
    `<button class="chip${c.id === Shop.cat ? " active" : ""}" role="tab" aria-selected="${c.id === Shop.cat}" data-filter="${c.id}">${c.name}</button>`).join("");
}
function setCat(id) {
  if (id !== "all" && !CATEGORIES.some((c) => c.id === id)) id = "all";
  Shop.cat = id; Shop.showAll = false; renderFilters(); renderProducts();
}

function renderProducts() {
  const q = Shop.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) =>
    (Shop.cat === "all" || p.cat === Shop.cat) &&
    (!q || (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().includes(q)));
  if (Shop.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (Shop.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (Shop.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "hu"));
  $("#shopEmpty").hidden = list.length > 0;
  $("#shopCount").textContent = `${list.length} termék`;
  const total = list.length, limited = Shop.cat === "all" && !q && !Shop.showAll && total > PREVIEW_COUNT;
  if (limited) list = list.slice(0, PREVIEW_COUNT);
  $("#shopMore").hidden = !limited;
  $("#shopMore").textContent = `Összes termék (${total})`;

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

/* ---------- hero vetítés: natív görgetés, nyilak, automatikus lapozás ---------- */
function initHero() {
  const track = $("#heroTrack"); if (!track) return;
  const slides = $$(".slide", track), dots = $("#heroDots");
  dots.innerHTML = slides.map((_, i) => `<button aria-label="${i + 1}. dia"></button>`).join("");
  let idx = 0, timer;
  const go = (i) => { idx = (i + slides.length) % slides.length; track.scrollTo({ left: slides[idx].offsetLeft, behavior: "smooth" }); };
  const mark = () => $$("button", dots).forEach((d, i) => d.classList.toggle("active", i === idx));
  track.addEventListener("scroll", () => { idx = Math.round(track.scrollLeft / track.clientWidth); mark(); }, { passive: true });
  $("#heroPrev").addEventListener("click", () => { go(idx - 1); restart(); });
  $("#heroNext").addEventListener("click", () => { go(idx + 1); restart(); });
  dots.addEventListener("click", (e) => { const i = $$("button", dots).indexOf(e.target); if (i >= 0) { go(i); restart(); } });
  track.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(idx + 1); if (e.key === "ArrowLeft") go(idx - 1); });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(idx + 1), 6000); };
  mark(); restart();
}

document.addEventListener("DOMContentLoaded", () => { initShop(); initHero(); });
