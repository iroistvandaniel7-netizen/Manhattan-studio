/* ============================================================
   HAPPY BYTES – webshop: kategóriák, szűrés, keresés, termékek
   ============================================================ */
const Shop = { cat: "all", q: "", sort: "default", qty: {} };

function renderCategories() {
  const g = $("#catGrid"); if (!g) return;
  g.innerHTML = CATEGORIES.map((c) => {
    const n = PRODUCTS.filter((p) => p.cat === c.id).length;
    return `<button class="cat" data-cat="${c.id}">
      <img src="${c.img}" alt="${c.name}" loading="lazy" data-fallback="${c.name}">
      <span class="cat__icon">${c.icon}</span>
      <span class="cat__label"><b>${c.name}</b><span>${n} termék →</span></span>
    </button>`;
  }).join("");
  g.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    setCat(b.dataset.cat);
    $("#webshop").scrollIntoView({ behavior: "smooth" });
  });
}

function renderFilters() {
  const f = $("#shopFilters"); if (!f) return;
  const all = [{ id: "all", name: "Összes", icon: "✨" }, ...CATEGORIES];
  f.innerHTML = all.map((c) => `<button class="chip${c.id === Shop.cat ? " active" : ""}" role="tab" aria-selected="${c.id === Shop.cat}" data-filter="${c.id}">${c.icon} ${c.name}</button>`).join("");
}

function setCat(id) { Shop.cat = id; renderFilters(); renderProducts(); }

function renderProducts() {
  const g = $("#productGrid"); if (!g) return;
  const q = Shop.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) =>
    (Shop.cat === "all" || p.cat === Shop.cat) &&
    (!q || (p.name + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().includes(q)));
  if (Shop.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (Shop.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (Shop.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "hu"));

  $("#shopEmpty").hidden = list.length > 0;
  g.innerHTML = list.map((p) => {
    const q = Shop.qty[p.id] || 1;
    return `<article class="product">
      <div class="product__img">
        <img src="${p.img}" alt="${p.name}" loading="lazy" data-fallback="${p.name}">
        <div class="product__tags">${p.tags.map((t, i) => `<span class="tag${i ? " tag--light" : ""}">${t}</span>`).join("")}</div>
      </div>
      <div class="product__body">
        <h3>${p.name}</h3>
        <div class="product__unit">${p.unit}</div>
        <p>${p.desc}</p>
        <div class="product__foot">
          <span class="price">${money(p.price)}</span>
          <div style="display:flex;gap:.5rem;align-items:center">
            <div class="qty"><button data-pdec="${p.id}" aria-label="Kevesebb">−</button><span>${q}</span><button data-pinc="${p.id}" aria-label="Több">+</button></div>
            <button class="add-btn" data-add="${p.id}" aria-label="${p.name} kosárba">+</button>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");
  watchImages(g);
}

function initShop() {
  if (!$("#productGrid")) return;
  renderCategories(); renderFilters(); renderProducts();
  $("#shopFilters").addEventListener("click", (e) => { const b = e.target.closest("[data-filter]"); if (b) setCat(b.dataset.filter); });
  $("#shopSearch").addEventListener("input", (e) => { Shop.q = e.target.value; renderProducts(); });
  $("#shopSort").addEventListener("change", (e) => { Shop.sort = e.target.value; renderProducts(); });
  $("#productGrid").addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.pinc) { Shop.qty[t.dataset.pinc] = (Shop.qty[t.dataset.pinc] || 1) + 1; renderProducts(); }
    if (t.dataset.pdec) { Shop.qty[t.dataset.pdec] = Math.max(1, (Shop.qty[t.dataset.pdec] || 1) - 1); renderProducts(); }
    if (t.dataset.add) {
      const p = PRODUCTS.find((x) => x.id === t.dataset.add), q = Shop.qty[p.id] || 1;
      Cart.add({ key: p.id, id: p.id, name: p.name, price: p.price, img: p.img, details: p.unit }, q);
      Shop.qty[p.id] = 1; renderProducts();
      toast(`${q} × ${p.name} a kosárban 🛒`);
    }
  });
}
document.addEventListener("DOMContentLoaded", initShop);
