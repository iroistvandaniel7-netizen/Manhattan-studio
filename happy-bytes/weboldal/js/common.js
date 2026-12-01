/* ============================================================
   HAPPY BYTES – közös funkciók: kosár, sütik, menü, űrlapok
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const money = (n) => {
  const v = new Intl.NumberFormat(CONFIG.locale, {
    minimumFractionDigits: CONFIG.currency === "Ft" ? 0 : 2,
    maximumFractionDigits: CONFIG.currency === "Ft" ? 0 : 2
  }).format(n);
  return `${v} ${CONFIG.currency}`;
};

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privát mód */ } }
};

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- képhelyettesítő, ha a netes kép nem töltődik be ---------- */
function imgFallback(img) {
  const label = img.dataset.fallback || img.alt || "Happy Bytes";
  const div = document.createElement("div");
  div.className = "img-fallback " + (img.className || "");
  div.setAttribute("role", "img");
  div.setAttribute("aria-label", img.alt || label);
  div.innerHTML = `<div><span>🧁</span>${escapeHtml(label)}</div>`;
  img.replaceWith(div);
}
function watchImages(root = document) {
  $$("img", root).forEach((img) => {
    if (img.src.endsWith(".svg")) return;
    if (img.complete && img.naturalWidth === 0) imgFallback(img);
    else img.addEventListener("error", () => imgFallback(img), { once: true });
  });
}

/* ---------- konfigurációs adatok kiírása ---------- */
function fillConfig() {
  $$("[data-free-from]").forEach((e) => (e.textContent = money(CONFIG.freeDeliveryFrom)));
  $$("[data-delivery-fee]").forEach((e) => (e.textContent = money(CONFIG.deliveryFee)));
  $$("[data-address]").forEach((e) => (e.textContent = CONFIG.address));
  $$("[data-phone]").forEach((e) => { e.textContent = CONFIG.phone; e.href = "tel:" + CONFIG.phone.replace(/\s/g, ""); });
  $$("[data-email]").forEach((e) => { e.textContent = CONFIG.orderEmail; e.href = "mailto:" + CONFIG.orderEmail; });
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
}

/* ---------- toast ---------- */
let toastT;
function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- mobil menü ---------- */
function initNav() {
  const b = $("#burger"), n = $("#nav"); if (!b || !n) return;
  b.addEventListener("click", () => {
    const o = n.classList.toggle("open"); b.classList.toggle("open", o); b.setAttribute("aria-expanded", o);
  });
  $$("a", n).forEach((a) => a.addEventListener("click", () => { n.classList.remove("open"); b.classList.remove("open"); }));
}

/* ============================================================
   KOSÁR
   tétel: { key, id, name, price, qty, img, details? }
   ============================================================ */
const Cart = {
  items: store.get("hb_cart", []),
  save() { store.set("hb_cart", this.items); this.render(); },
  add(item, qty = 1) {
    const ex = this.items.find((i) => i.key === item.key);
    if (ex) ex.qty += qty; else this.items.push({ ...item, qty });
    this.save();
    const c = $("#cartCount"); if (c) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  },
  setQty(key, qty) {
    const it = this.items.find((i) => i.key === key); if (!it) return;
    it.qty = qty; if (it.qty <= 0) this.items = this.items.filter((i) => i.key !== key);
    this.save();
  },
  remove(key) { this.items = this.items.filter((i) => i.key !== key); this.save(); },
  clear() { this.items = []; this.save(); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.items.reduce((s, i) => s + i.qty * i.price, 0); },
  render() {
    const cnt = $("#cartCount"); if (cnt) cnt.textContent = this.count();
    const box = $("#cartItems"); if (!box) return;
    if (!this.items.length) {
      box.innerHTML = `<div class="cart-empty"><span>🧁</span><p>Még üres a kosarad.<br>Nézz körül a <a href="#webshop" data-close-cart>webshopban</a>!</p></div>`;
    } else {
      box.innerHTML = this.items.map((i) => `
        <div class="cart-item">
          <div class="cart-item__img">${i.img ? `<img src="${i.img}" alt="" data-fallback="🍰">` : "🎂"}</div>
          <div>
            <h4>${escapeHtml(i.name)}</h4>
            ${i.details ? `<small>${escapeHtml(i.details)}</small>` : ""}
            <div class="qty" style="margin-top:.4rem;width:max-content">
              <button data-dec="${i.key}" aria-label="Kevesebb">−</button><span>${i.qty}</span><button data-inc="${i.key}" aria-label="Több">+</button>
            </div>
          </div>
          <div class="cart-item__right"><b>${money(i.price * i.qty)}</b><button class="remove" data-rm="${i.key}">Törlés</button></div>
        </div>`).join("");
      watchImages(box);
    }
    const sub = this.subtotal();
    $("#cartSubtotal").textContent = money(sub);
    const left = CONFIG.freeDeliveryFrom - sub;
    $("#freeBar").style.width = Math.min(100, (sub / CONFIG.freeDeliveryFrom) * 100) + "%";
    $("#freeText").textContent = left > 0 ? `Még ${money(left)} és ingyen visszük házhoz! 🚚` : "Ingyenes házhoz szállítás jár! 🎉";
    $("#checkoutOpen").disabled = !this.items.length;
  }
};

function initCart() {
  const drawer = $("#cart"), ov = $("#overlay"); if (!drawer) return;
  const open = () => { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); ov.hidden = false; };
  const close = () => { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); ov.hidden = true; };
  window.openCart = open;
  $("#cartOpen").addEventListener("click", open);
  $("#cartClose").addEventListener("click", close);
  ov.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); closeCheckout(); } });
  $("#cartItems").addEventListener("click", (e) => {
    const t = e.target;
    if (t.dataset.inc) Cart.setQty(t.dataset.inc, Cart.items.find((i) => i.key === t.dataset.inc).qty + 1);
    if (t.dataset.dec) Cart.setQty(t.dataset.dec, Cart.items.find((i) => i.key === t.dataset.dec).qty - 1);
    if (t.dataset.rm) Cart.remove(t.dataset.rm);
    if (t.hasAttribute("data-close-cart")) close();
  });
  $("#checkoutOpen").addEventListener("click", () => { close(); openCheckout(); });
  Cart.render();
}

/* ============================================================
   PÉNZTÁR – a rendelést e-mailben küldi el (mailto)
   Valódi fizetéshez / backendhez lásd README.md
   ============================================================ */
function deliveryCost() {
  const f = $("#checkoutForm"); if (!f) return 0;
  const home = f.atvetel.value === "Házhoz szállítás";
  return home && Cart.subtotal() < CONFIG.freeDeliveryFrom ? CONFIG.deliveryFee : 0;
}
function renderCheckoutSum() {
  const sub = Cart.subtotal(), d = deliveryCost();
  $("#checkoutSum").innerHTML =
    Cart.items.map((i) => `<div><span>${i.qty} × ${escapeHtml(i.name)}</span><span>${money(i.qty * i.price)}</span></div>`).join("") +
    `<div><span>Szállítás</span><span>${d ? money(d) : "ingyenes"}</span></div>` +
    `<div class="total"><span>Összesen</span><b>${money(sub + d)}</b></div>`;
}
function minPickupDate() {
  const hasCake = Cart.items.some((i) => i.custom);
  const d = new Date(); d.setDate(d.getDate() + (hasCake ? CONFIG.minLeadDaysCake : 1));
  return d.toISOString().slice(0, 10);
}
function openCheckout() {
  const m = $("#checkout"); if (!m) return;
  const date = $("#pickupDate"); date.min = minPickupDate(); if (!date.value || date.value < date.min) date.value = date.min;
  renderCheckoutSum(); m.hidden = false; document.body.style.overflow = "hidden";
}
function closeCheckout() { const m = $("#checkout"); if (m && !m.hidden) { m.hidden = true; document.body.style.overflow = ""; } }

function initCheckout() {
  const f = $("#checkoutForm"); if (!f) return;
  $$("[data-close]", $("#checkout")).forEach((b) => b.addEventListener("click", closeCheckout));
  $("#checkout").addEventListener("click", (e) => { if (e.target.id === "checkout") closeCheckout(); });
  $$("input[name=atvetel]", f).forEach((r) => r.addEventListener("change", () => {
    const home = f.atvetel.value === "Házhoz szállítás";
    $("#addressField").hidden = !home; f.cim.required = home; renderCheckoutSum();
  }));
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const no = "HB-" + Date.now().toString().slice(-6);
    const d = deliveryCost();
    const lines = [
      `Rendelésszám: ${no}`, "",
      ...Cart.items.map((i) => `• ${i.qty} × ${i.name} – ${money(i.qty * i.price)}${i.details ? `\n   ${i.details}` : ""}`),
      "", `Szállítás: ${d ? money(d) : "ingyenes"}`, `ÖSSZESEN: ${money(Cart.subtotal() + d)}`, "",
      `Név: ${f.nev.value}`, `Telefon: ${f.telefon.value}`, `E-mail: ${f.email.value}`,
      `Átvétel: ${f.atvetel.value}${f.cim.value ? " – " + f.cim.value : ""}`,
      `Dátum: ${f.datum.value}, ${f.ido.value}`, `Fizetés: ${f.fizetes.value}`,
      `Megjegyzés: ${f.megjegyzes.value || "–"}`
    ];
    location.href = `mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent(`Rendelés ${no} – ${f.nev.value}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    closeCheckout(); Cart.clear(); f.reset(); $("#addressField").hidden = true;
    toast(`Köszönjük! A ${no} rendelés megnyílt a levelezőben – küldd el, és visszaigazoljuk. 💗`);
  });
}

/* ---------- kapcsolat + hírlevél ---------- */
function initForms() {
  const c = $("#contactForm");
  if (c) c.addEventListener("submit", (e) => {
    e.preventDefault();
    location.href = `mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent("Üzenet a weboldalról – " + c.nev.value)}&body=${encodeURIComponent(`${c.uzenet.value}\n\n${c.nev.value}\n${c.email.value}`)}`;
    c.reset(); toast("Köszönjük az üzenetet! Hamarosan válaszolunk. 💌");
  });
  const n = $("#newsletterForm");
  if (n) n.addEventListener("submit", (e) => { e.preventDefault(); n.reset(); toast("Szuper! Feliratkoztál – hamarosan jön az édes hírlevél. 🍭"); });
}

/* ============================================================
   SÜTIK (cookie hozzájárulás – GDPR)
   A döntés a "hb_consent" kulcs alatt tárolódik.
   Statisztikai / marketing szkripteket csak hozzájárulás után tölts be:
   lásd loadOptionalScripts().
   ============================================================ */
const Consent = {
  get() { return store.get("hb_consent", null); },
  set(stats, marketing) {
    const v = { necessary: true, stats, marketing, date: new Date().toISOString(), version: 1 };
    store.set("hb_consent", v); loadOptionalScripts(v); return v;
  }
};
function loadOptionalScripts(c) {
  if (!c) return;
  if (c.stats) {
    // Ide jöhet pl. a Google Analytics kód (GA4) – csak hozzájárulás után fut le.
  }
  if (c.marketing) {
    // Ide jöhet pl. a Meta Pixel kód – csak hozzájárulás után fut le.
  }
}
function initCookies() {
  const b = $("#cookieBanner"); if (!b) return;
  const prefs = $("#cookiePrefs"), save = $("#cookieSave"), settings = $("#cookieSettings");
  const show = (withPrefs = false) => {
    const c = Consent.get();
    $("#ckStats").checked = !!c?.stats; $("#ckMarketing").checked = !!c?.marketing;
    prefs.hidden = !withPrefs; save.hidden = !withPrefs; settings.hidden = withPrefs;
    b.hidden = false;
  };
  const hide = () => (b.hidden = true);
  const current = Consent.get();
  if (!current) setTimeout(() => show(), 700); else loadOptionalScripts(current);
  settings.addEventListener("click", () => show(true));
  $("#cookieAccept").addEventListener("click", () => { Consent.set(true, true); hide(); toast("Sütik elfogadva – jó étvágyat! 🍪"); });
  $("#cookieReject").addEventListener("click", () => { Consent.set(false, false); hide(); toast("Csak a szükséges sütiket használjuk."); });
  save.addEventListener("click", () => { Consent.set($("#ckStats").checked, $("#ckMarketing").checked); hide(); toast("Beállítások mentve."); });
  $$("[data-cookie-settings]").forEach((x) => x.addEventListener("click", () => show(true)));
}

document.addEventListener("DOMContentLoaded", () => {
  fillConfig(); initNav(); initCart(); initCheckout(); initForms(); initCookies(); watchImages();
});
