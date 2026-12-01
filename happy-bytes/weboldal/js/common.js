/* ============================================================
   HAPPY BYTES – közös részek minden oldalon:
   fejléc + menü, lábléc, kosár, pénztár, termék opciók, sütik
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const IS_HOME = document.body.dataset.page === "home";
const HOME = IS_HOME ? "" : "index.html";

const money = (n) => new Intl.NumberFormat(CONFIG.locale, { maximumFractionDigits: 0 }).format(n) + " " + CONFIG.currency;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* privát mód */ } }
};
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tel = (p) => "tel:" + p.replace(/[^\d+]/g, "");

/* ---------- ikonok ---------- */
const ICON = {
  pin: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  fb: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M14 8V6.5c0-.7.5-1 1-1h2V2h-3c-3 0-4 2-4 4.3V8H8v3.5h2V22h4V11.5h2.7L17 8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  tt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M16.5 2h-3.3v13.2a2.9 2.9 0 1 1-2-2.8V9a6.3 6.3 0 1 0 5.3 6.2V8.7a8 8 0 0 0 4.5 1.4V6.8a4.5 4.5 0 0 1-4.5-4.8z"/></svg>',
  yt: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2-2.1C19.2 4.6 12 4.6 12 4.6s-7.2 0-9 .5a3 3 0 0 0-2 2.1A31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2 2.1c1.8.5 9 .5 9 .5s7.2 0 9-.5a3 3 0 0 0 2-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l6 3z"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="m6 9 6 6 6-6"/></svg>'
};
const socials = () => `
  <a href="${CONFIG.social.facebook}" aria-label="Facebook" rel="noopener">${ICON.fb}</a>
  <a href="${CONFIG.social.instagram}" aria-label="Instagram" rel="noopener">${ICON.ig}</a>
  <a href="${CONFIG.social.tiktok}" aria-label="TikTok" rel="noopener">${ICON.tt}</a>
  <a href="${CONFIG.social.youtube}" aria-label="YouTube" rel="noopener">${ICON.yt}</a>`;

/* ---------- kép, vagy márkás helyettesítő csempe ---------- */
function media(p, cls = "") {
  if (p.img) return `<img class="${cls}" src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" data-fallback="${escapeHtml(p.name)}">`;
  const cat = CATEGORIES.find((c) => c.id === p.cat);
  if (p.type === "voucher") return `<div class="tile tile--voucher ${cls}"><span>Ajándékutalvány</span><b>${money(p.price)}</b><small>Happy Bytes</small></div>`;
  return `<div class="tile ${cls}" role="img" aria-label="${escapeHtml(p.name)}"><span>${cat ? cat.icon : "🧁"}</span><small>${escapeHtml(p.name)}</small></div>`;
}
function imgFallback(img) {
  const div = document.createElement("div");
  div.className = "tile " + (img.className || "");
  div.innerHTML = `<span>🧁</span><small>${escapeHtml(img.dataset.fallback || img.alt || "")}</small>`;
  img.replaceWith(div);
}
function watchImages(root = document) {
  $$("img[data-fallback]", root).forEach((img) => {
    if (img.complete && img.naturalWidth === 0) imgFallback(img);
    else img.addEventListener("error", () => imgFallback(img), { once: true });
  });
}

/* ============================================================
   FEJLÉC + MENÜ (a mintaoldal menüszerkezete szerint)
   ============================================================ */
function renderHeader() {
  const catLinks = CATEGORIES.filter((c) => !["workshop", "utalvany"].includes(c.id))
    .map((c) => `<a href="${HOME}#kat-${c.id}">${c.name}</a>`).join("");
  const html = `
  <div class="infobar">
    <div class="container infobar__inner">
      <a href="${CONFIG.mapUrl}" class="infobar__addr" rel="noopener">${ICON.pin}<span data-address></span></a>
      <div class="infobar__right">
        <a href="${tel(CONFIG.phoneOrder)}">${ICON.phone}Rendelés: <b>${CONFIG.phoneOrder}</b></a>
        <a href="${tel(CONFIG.phoneWorkshop)}" class="hide-sm">${ICON.phone}Workshop: <b>${CONFIG.phoneWorkshop}</b></a>
        <span class="infobar__social">${socials()}</span>
      </div>
    </div>
  </div>
  <header class="header" id="top">
    <div class="container header__inner">
      <a href="${HOME || "#top"}" class="logo" aria-label="Happy Bytes – kezdőlap">
        <img src="assets/logo.svg" alt="" width="40" height="40"><span>Happy<b>Bytes</b></span>
      </a>
      <nav class="nav" id="nav" aria-label="Fő menü">
        <a href="${HOME || "#top"}" class="nav__link">Kezdőlap</a>
        <div class="nav__item">
          <button class="nav__link nav__toggle" aria-expanded="false">Termékek ${ICON.chev}</button>
          <div class="nav__drop"><a href="${HOME}#kat-all"><b>Összes termék</b></a>${catLinks}</div>
        </div>
        <a href="${HOME}#tortatervezo" class="nav__link nav__link--hl">Tortatervező</a>
        <div class="nav__item">
          <button class="nav__link nav__toggle" aria-expanded="false">Workshopok ${ICON.chev}</button>
          <div class="nav__drop">
            <a href="${HOME}#kat-workshop">Csoportos workshopok</a>
            <a href="${HOME}#kat-workshop">Privát órák</a>
            <a href="szolgaltatasok.html#workshop">Céges csapatépítő</a>
          </div>
        </div>
        <a href="${HOME}#kat-utalvany" class="nav__link">Ajándékutalvány</a>
        <div class="nav__item">
          <button class="nav__link nav__toggle" aria-expanded="false">Szolgáltatások ${ICON.chev}</button>
          <div class="nav__drop">
            <a href="szolgaltatasok.html#eskuvo">Esküvő</a>
            <a href="szolgaltatasok.html#rendezvenyek">Rendezvények</a>
            <a href="szolgaltatasok.html#workshop">Workshopok</a>
          </div>
        </div>
        <a href="${HOME}#kapcsolat" class="nav__link">Kapcsolat</a>
      </nav>
      <div class="header__actions">
        <button class="cart-btn" id="cartOpen" aria-label="Kosár megnyitása">${ICON.cart}<span class="cart-count" id="cartCount">0</span></button>
        <button class="burger" id="burger" aria-label="Menü" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
  document.body.insertAdjacentHTML("afterbegin", html);
}

function renderFooter() {
  const html = `
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <a href="${HOME || "#top"}" class="logo"><img src="assets/logo.svg" alt="" width="36" height="36"><span>Happy<b>Bytes</b></span></a>
        <p class="body">Minőségi alapanyagokból készült desszert minden alkalomra: <mark>születésnapra</mark>, esküvőre, céges rendezvényre, vagy csak egy átlagos keddre.</p>
        <p class="body">Nézz körül a kínálatban, vagy gyere be hozzánk!</p>
      </div>
      <div>
        <h4>Elérhetőség</h4>
        <a href="${tel(CONFIG.phoneOrder)}">Rendelés leadás: ${CONFIG.phoneOrder}</a>
        <a href="${tel(CONFIG.phoneWorkshop)}">Workshop jelentkezés: ${CONFIG.phoneWorkshop}</a>
        <a href="${CONFIG.mapUrl}" rel="noopener">Címünk: <span data-address></span></a>
        <a data-email></a>
      </div>
      <div>
        <h4>Kövess minket!</h4>
        <div class="footer__social">${socials()}</div>
        <h4 class="mt">Nyitvatartás</h4>
        <span>H–P: 09:30 – 17:30</span><span>Szo–V: 08:30 – 17:30</span>
      </div>
      <div>
        <h4>Általános információk</h4>
        <a href="aszf.html">ÁSZF</a>
        <a href="adatvedelem.html">Adatkezelés (GDPR)</a>
        <a href="adatvedelem.html#sutik">Sütik</a>
        <a href="aszf.html#elallas">Elállás a szerződéstől</a>
        <a href="${HOME}#kapcsolat">Kapcsolat</a>
        <button type="button" class="linkbtn" data-cookie-settings>Süti beállítások</button>
      </div>
    </div>
    <p class="footer__copy">Happy Bytes © <span id="year"></span> · Minden jog fenntartva</p>
  </footer>

  <div class="overlay" id="overlay" hidden></div>
  <aside class="drawer" id="cart" aria-label="Kosár" aria-hidden="true">
    <div class="drawer__head"><h3>Kosár</h3><button class="icon-btn" id="cartClose" aria-label="Bezárás">✕</button></div>
    <div class="drawer__body" id="cartItems"></div>
    <div class="drawer__foot">
      <div class="free-bar"><div class="free-bar__fill" id="freeBar"></div></div>
      <p class="fine" id="freeText"></p>
      <div class="row"><span>Részösszeg</span><b id="cartSubtotal">0</b></div>
      <button class="btn btn--primary btn--block" id="checkoutOpen">Tovább a rendeléshez</button>
    </div>
  </aside>

  <div class="modal" id="productModal" hidden role="dialog" aria-modal="true" aria-labelledby="pmTitle">
    <div class="modal__box modal__box--wide"><button class="icon-btn modal__close" data-close aria-label="Bezárás">✕</button><div id="pmBody"></div></div>
  </div>

  <div class="modal" id="checkout" hidden role="dialog" aria-modal="true" aria-labelledby="checkoutTitle">
    <div class="modal__box">
      <button class="icon-btn modal__close" data-close aria-label="Bezárás">✕</button>
      <h2 id="checkoutTitle">Rendelés <span class="hl-strong">leadása</span></h2>
      <form id="checkoutForm" class="checkout">
        <div class="grid2">
          <label>Teljes név<input id="coName" name="nev" required autocomplete="name"></label>
          <label>Telefonszám<input id="coPhone" name="telefon" required autocomplete="tel"></label>
        </div>
        <label>E-mail<input id="coEmail" type="email" name="email" required autocomplete="email"></label>
        <fieldset class="radio-row">
          <legend>Átvétel módja</legend>
          <label class="pill"><input type="radio" name="atvetel" value="Személyes átvétel" checked><span>Személyesen az üzletben</span></label>
          <label class="pill"><input type="radio" name="atvetel" value="Házhoz szállítás"><span>Házhoz szállítás</span></label>
        </fieldset>
        <label id="addressField" hidden>Szállítási cím<input id="coAddr" name="cim" autocomplete="street-address"></label>
        <div class="grid2">
          <label>Átvétel napja<input type="date" name="datum" id="pickupDate" required></label>
          <label>Időpont<select id="coTime" name="ido"><option>9:30 – 11:30</option><option>11:30 – 13:30</option><option>13:30 – 15:30</option><option>15:30 – 17:30</option></select></label>
        </div>
        <fieldset class="radio-row">
          <legend>Fizetés</legend>
          <label class="pill"><input type="radio" name="fizetes" value="Átvételkor" checked><span>Átvételkor</span></label>
          <label class="pill"><input type="radio" name="fizetes" value="Előre utalás"><span>Előre utalással</span></label>
        </fieldset>
        <label>Megjegyzés<textarea id="coNote" name="megjegyzes" rows="3" placeholder="Allergia, felirat, kérés…"></textarea></label>
        <div class="checkout__sum" id="checkoutSum"></div>
        <label class="check"><input type="checkbox" id="coAccept" required> <span>Elfogadom az <a href="aszf.html" target="_blank">ÁSZF-et</a> és az <a href="adatvedelem.html" target="_blank">adatkezelési tájékoztatót</a>.</span></label>
        <button class="btn btn--primary btn--block" type="submit">Rendelés elküldése</button>
        <p class="fine">A rendelést e-mailben küldjük el nekünk, 24 órán belül visszaigazoljuk.</p>
      </form>
      <div id="orderDone" hidden></div>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <div class="cookie" id="cookieBanner" hidden role="dialog" aria-labelledby="cookieTitle">
    <div class="cookie__main"><span class="cookie__icon">🍪</span><div>
      <h3 id="cookieTitle">Nálunk a <span class="hl-strong">sütik</span> is finomak</h3>
      <p class="body">Az oldal működéséhez <mark>szükséges sütiket</mark> használunk. Hozzájárulásoddal statisztikai és marketing sütiket is. Részletek az <a href="adatvedelem.html#sutik">adatkezelési tájékoztatóban</a>.</p>
    </div></div>
    <div class="cookie__prefs" id="cookiePrefs" hidden>
      <label class="toggle"><input type="checkbox" checked disabled><span></span><b>Szükséges</b><small>Kosár, süti beállítások mentése. Mindig aktív.</small></label>
      <label class="toggle"><input type="checkbox" id="ckStats"><span></span><b>Statisztika</b><small>Látogatottság mérése (pl. Google Analytics).</small></label>
      <label class="toggle"><input type="checkbox" id="ckMarketing"><span></span><b>Marketing</b><small>Személyre szabott hirdetések (pl. Meta Pixel).</small></label>
    </div>
    <div class="cookie__btns">
      <button class="btn btn--ghost btn--sm" id="cookieSettings">Beállítások</button>
      <button class="btn btn--ghost btn--sm" id="cookieReject">Csak a szükségesek</button>
      <button class="btn btn--ghost btn--sm" id="cookieSave" hidden>Mentés</button>
      <button class="btn btn--primary btn--sm" id="cookieAccept">Mindet elfogadom</button>
    </div>
  </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
}

function fillConfig() {
  $$("[data-free-from]").forEach((e) => (e.textContent = money(CONFIG.freeDeliveryFrom)));
  $$("[data-delivery-fee]").forEach((e) => (e.textContent = money(CONFIG.deliveryFee)));
  $$("[data-address]").forEach((e) => (e.textContent = CONFIG.address));
  $$("[data-phone]").forEach((e) => { e.textContent = CONFIG.phoneOrder; e.href = tel(CONFIG.phoneOrder); });
  $$("[data-email]").forEach((e) => { e.textContent = "E-mail: " + CONFIG.orderEmail; e.href = "mailto:" + CONFIG.orderEmail; });
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
}

let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2800);
}

function initNav() {
  const b = $("#burger"), n = $("#nav");
  b.addEventListener("click", () => { const o = n.classList.toggle("open"); b.classList.toggle("open", o); b.setAttribute("aria-expanded", o); });
  $$(".nav__toggle", n).forEach((t) => t.addEventListener("click", (e) => {
    e.stopPropagation();
    const item = t.parentElement, open = !item.classList.contains("open");
    $$(".nav__item.open", n).forEach((i) => { i.classList.remove("open"); $(".nav__toggle", i).setAttribute("aria-expanded", "false"); });
    item.classList.toggle("open", open); t.setAttribute("aria-expanded", open);
  }));
  document.addEventListener("click", () => $$(".nav__item.open", n).forEach((i) => i.classList.remove("open")));
  $$("a", n).forEach((a) => a.addEventListener("click", () => { n.classList.remove("open"); b.classList.remove("open"); $$(".nav__item.open", n).forEach((i) => i.classList.remove("open")); }));
}

/* ============================================================
   KOSÁR
   ============================================================ */
const Cart = {
  items: store.get("hb_cart", []),
  save() { store.set("hb_cart", this.items); this.render(); },
  add(item, qty = 1) {
    const ex = this.items.find((i) => i.key === item.key);
    if (ex) ex.qty += qty; else this.items.push({ ...item, qty });
    this.save();
    const c = $("#cartCount"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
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
    $("#cartCount").textContent = this.count();
    const box = $("#cartItems");
    box.innerHTML = !this.items.length
      ? `<div class="cart-empty"><span>🧁</span><p>Még üres a kosarad.<br>Nézz körül a <a href="${HOME}#webshop" data-close-cart>termékeink</a> között!</p></div>`
      : this.items.map((i) => `
        <div class="cart-item">
          <div class="cart-item__img">${i.img ? `<img src="${i.img}" alt="" data-fallback="">` : `<span>${i.icon || "🎂"}</span>`}</div>
          <div>
            <h4>${escapeHtml(i.name)}</h4>
            ${i.details ? `<small>${escapeHtml(i.details)}</small>` : ""}
            <div class="qty qty--sm"><button data-dec="${i.key}" aria-label="Kevesebb">−</button><span>${i.qty}</span><button data-inc="${i.key}" aria-label="Több">+</button></div>
          </div>
          <div class="cart-item__right"><b>${money(i.price * i.qty)}</b><button class="remove" data-rm="${i.key}">Törlés</button></div>
        </div>`).join("");
    watchImages(box);
    const sub = this.subtotal(), left = CONFIG.freeDeliveryFrom - sub;
    $("#cartSubtotal").textContent = money(sub);
    $("#freeBar").style.width = Math.min(100, (sub / CONFIG.freeDeliveryFrom) * 100) + "%";
    $("#freeText").textContent = left > 0 ? `Még ${money(left)} és ingyen visszük házhoz!` : "Ingyenes házhoz szállítás jár! 🎉";
    $("#checkoutOpen").disabled = !this.items.length;
  }
};
function openCart() { $("#cart").classList.add("open"); $("#cart").setAttribute("aria-hidden", "false"); $("#overlay").hidden = false; }
function closeCart() { $("#cart").classList.remove("open"); $("#cart").setAttribute("aria-hidden", "true"); $("#overlay").hidden = true; }
function initCart() {
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", closeCart);
  $("#cartItems").addEventListener("click", (e) => {
    const t = e.target, find = (k) => Cart.items.find((i) => i.key === k);
    if (t.dataset.inc) Cart.setQty(t.dataset.inc, find(t.dataset.inc).qty + 1);
    if (t.dataset.dec) Cart.setQty(t.dataset.dec, find(t.dataset.dec).qty - 1);
    if (t.dataset.rm) Cart.remove(t.dataset.rm);
    if (t.hasAttribute("data-close-cart")) closeCart();
  });
  $("#checkoutOpen").addEventListener("click", () => { closeCart(); openCheckout(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); $$(".modal").forEach(closeModal); } });
  Cart.render();
}

/* ---------- modálok ---------- */
function openModal(m) { m.hidden = false; document.body.style.overflow = "hidden"; }
function closeModal(m) { if (!m.hidden) { m.hidden = true; document.body.style.overflow = ""; } }
function initModals() {
  $$(".modal").forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("[data-close]")) closeModal(m); });
  });
}

/* ============================================================
   TERMÉK OPCIÓK – mint a mintaoldal termékoldala:
   méret, glazúr szín, mentes változat, doboz, mennyiség
   ============================================================ */
function productButton(p) {
  return p.type && p.type !== "simple" && p.type !== "voucher"
    ? `<button class="btn btn--ghost btn--sm" data-options="${p.id}">Opciók</button>`
    : `<button class="btn btn--primary btn--sm" data-add="${p.id}">Kosárba teszem</button>`;
}
function priceHtml(p) {
  if (p.type === "cake") return `<span class="price">${money(p.price)} – ${money(Math.round(p.price * CAKE_SIZES.at(-1).mult / 100) * 100)}</span>`;
  if (p.type === "variants") return `<span class="price">${money(p.variants[0].price)} – ${money(p.variants.at(-1).price)}</span>`;
  if (p.type === "assort") return `<span class="price"><small>darabja</small> ${money(Math.min(...p.flavors.map((f) => f.price)))}-tól</span>`;
  return p.oldPrice
    ? `<span class="price"><s>${money(p.oldPrice)}</s> ${money(p.price)}</span>`
    : `<span class="price">${money(p.price)}</span>`;
}
const cakeSizePrice = (p, s) => Math.round((p.price * s.mult) / 100) * 100;

function openProduct(id) {
  const p = PRODUCTS.find((x) => x.id === id); if (!p) return;
  let form = "";
  if (p.type === "cake") form = `
    <span class="field-label">Milyen méretben kéred? *</span>
    <div class="opts opts--4">${CAKE_SIZES.map((s, i) => `<label class="opt"><input type="radio" name="pmSize" value="${s.id}" ${i === 0 ? "checked" : ""}><span><b>${s.name}</b><small>${s.note}</small><em>${money(cakeSizePrice(p, s))}</em></span></label>`).join("")}</div>
    <div id="pmGlazeWrap"><span class="field-label">Milyen színű glazúrt kérsz a tortára? *</span>
    <div class="swatches">${GLAZE_COLORS.map((c, i) => `<label class="swatch"><input type="radio" name="pmGlaze" value="${c.id}" ${i === 0 ? "checked" : ""}><i style="background:${c.hex}"></i>${c.name}</label>`).join("")}</div></div>
    <label class="check check--box"><input type="checkbox" id="pmFree"> <span>Mentes tortát kérek, glazúr nélkül (+${money(CAKE_EXTRAS.freeFrom)})</span></label>
    <div class="pm-free" id="pmFreeOpts" hidden>
      ${["Hozzáadott cukor nélkül", "Gluténmentes", "Tejmentes"].map((t, i) => `<label class="pill"><input type="checkbox" name="pmFreeType" value="${t}" ${i === 0 ? "checked" : ""}><span>${t}</span></label>`).join("")}
    </div>
    <label class="check check--box"><input type="checkbox" id="pmBox" checked> <span>Kérek dobozt a tortához (+${money(CAKE_EXTRAS.box)})</span></label>
    <label class="field-label" for="pmText">Felirat (nem kötelező)</label>
    <input class="text-input" id="pmText" maxlength="30" placeholder="Pl. Boldog szülinapot, Anna!">`;
  if (p.type === "variants") form = `
    <span class="field-label">Válassz egy lehetőséget *</span>
    <div class="opts">${p.variants.map((v, i) => `<label class="opt"><input type="radio" name="pmVar" value="${v.id}" ${i === 0 ? "checked" : ""}><span><b>${v.name}</b><em>${money(v.price)}</em></span></label>`).join("")}</div>`;
  if (p.type === "assort") form = `
    <span class="field-label">Milyen ízeket szeretnél? *</span>
    <div class="assort">${p.flavors.map((f) => `<div class="assort__row"><span>${f.name} <em>(× ${money(f.price)})</em></span><div class="qty"><button type="button" data-fdec="${f.id}" aria-label="Kevesebb">−</button><span id="fq-${f.id}">0</span><button type="button" data-finc="${f.id}" aria-label="Több">+</button></div></div>`).join("")}</div>`;
  const qtyRow = p.type === "assort" ? "" : `<div class="pm-qty"><span>Mennyiség</span><div class="qty"><button type="button" id="pmDec" aria-label="Kevesebb">−</button><span id="pmQty">1</span><button type="button" id="pmInc" aria-label="Több">+</button></div></div>`;

  $("#pmBody").innerHTML = `
    <div class="pm">
      <div class="pm__media">${media(p)}</div>
      <div class="pm__info">
        <span class="eyebrow">${CATEGORIES.find((c) => c.id === p.cat).name}</span>
        <h2 id="pmTitle">${escapeHtml(p.name)}</h2>
        <p class="body">${escapeHtml(p.desc)}</p>
        <p class="fine">Átvétel helyszíne: <span data-address></span>. Telefonos rendelés: <a href="${tel(CONFIG.phoneOrder)}">${CONFIG.phoneOrder}</a></p>
        <form id="pmForm" class="pm__form">${form}${qtyRow}
          <div class="pm-total"><div><small>Termék összesen</small><span id="pmBase"></span></div><div><small>Opciók összesen</small><span id="pmExtra"></span></div><div class="pm-total__sum"><small>Összesen</small><b id="pmSum"></b></div></div>
          <button class="btn btn--primary btn--block" type="submit">Kosárba teszem</button>
        </form>
      </div>
    </div>`;
  fillConfig(); watchImages($("#pmBody"));
  const f = $("#pmForm"); let qty = 1; const fq = {};
  const calc = () => {
    let base = 0, extra = 0, details = [];
    if (p.type === "cake") {
      const s = CAKE_SIZES.find((x) => x.id === f.pmSize.value);
      base = cakeSizePrice(p, s); details.push(s.name);
      const free = $("#pmFree").checked;
      $("#pmFreeOpts").hidden = !free; $("#pmGlazeWrap").hidden = free;
      if (free) { extra += CAKE_EXTRAS.freeFrom; details.push("mentes: " + $$("[name=pmFreeType]:checked", f).map((x) => x.value).join(", ")); }
      else details.push("glazúr: " + GLAZE_COLORS.find((c) => c.id === f.pmGlaze.value).name.toLowerCase());
      if ($("#pmBox").checked) { extra += CAKE_EXTRAS.box; details.push("dobozzal"); }
      const t = $("#pmText").value.trim(); if (t) details.push(`felirat: „${t}”`);
    } else if (p.type === "variants") {
      const v = p.variants.find((x) => x.id === f.pmVar.value); base = v.price; details.push(v.name);
    } else if (p.type === "assort") {
      p.flavors.forEach((fl) => { if (fq[fl.id]) { base += fl.price * fq[fl.id]; details.push(`${fq[fl.id]}× ${fl.name}`); } });
    } else base = p.price;
    const mult = p.type === "assort" ? 1 : qty;
    $("#pmBase").textContent = money(base * mult); $("#pmExtra").textContent = money(extra * mult); $("#pmSum").textContent = money((base + extra) * mult);
    return { unit: base + extra, details: details.join(" · ") };
  };
  f.addEventListener("change", calc); f.addEventListener("input", calc);
  f.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.id === "pmInc") qty++; if (t.id === "pmDec") qty = Math.max(1, qty - 1);
    if (t.dataset.finc) fq[t.dataset.finc] = (fq[t.dataset.finc] || 0) + 1;
    if (t.dataset.fdec) fq[t.dataset.fdec] = Math.max(0, (fq[t.dataset.fdec] || 0) - 1);
    if (t.id === "pmInc" || t.id === "pmDec") $("#pmQty").textContent = qty;
    if (t.dataset.finc || t.dataset.fdec) { const k = t.dataset.finc || t.dataset.fdec; $("#fq-" + k).textContent = fq[k] || 0; }
    calc();
  });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = calc();
    if (!r.unit) { toast("Válassz legalább egy ízt!"); return; }
    const icon = CATEGORIES.find((c) => c.id === p.cat).icon;
    if (p.type === "assort") Cart.add({ key: p.id + "-" + Date.now(), name: p.name.replace(/ –.*/, ""), price: r.unit, img: p.img, icon, details: r.details }, 1);
    else Cart.add({ key: p.id + "|" + r.details, name: p.name, price: r.unit, img: p.img, icon, details: r.details, custom: p.cat === "tortak" }, qty);
    closeModal($("#productModal")); toast(`${p.name} a kosárban 🛒`); openCart();
  });
  calc(); openModal($("#productModal"));
}
function addSimple(id, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === id);
  Cart.add({ key: p.id, name: p.name, price: p.price, img: p.img, icon: CATEGORIES.find((c) => c.id === p.cat).icon, details: p.type === "voucher" ? "elektronikus utalvány e-mailben" : "" }, qty);
  toast(`${qty} × ${p.name} a kosárban 🛒`);
}
document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-options]"); if (o) openProduct(o.dataset.options);
  const a = e.target.closest("[data-add]"); if (a && !a.closest("#productGrid")) addSimple(a.dataset.add);
});

/* ============================================================
   PÉNZTÁR
   ============================================================ */
function deliveryCost() {
  const home = $("#checkoutForm").atvetel.value === "Házhoz szállítás";
  return home && Cart.subtotal() < CONFIG.freeDeliveryFrom ? CONFIG.deliveryFee : 0;
}
function renderCheckoutSum() {
  const sub = Cart.subtotal(), d = deliveryCost();
  $("#checkoutSum").innerHTML =
    Cart.items.map((i) => `<div><span>${i.qty} × ${escapeHtml(i.name)}</span><span>${money(i.qty * i.price)}</span></div>`).join("") +
    `<div><span>Szállítás</span><span>${d ? money(d) : "ingyenes"}</span></div>` +
    `<div class="total"><span>Összesen</span><b>${money(sub + d)}</b></div>`;
}
function openCheckout() {
  const date = $("#pickupDate"), d = new Date();
  d.setDate(d.getDate() + (Cart.items.some((i) => i.custom) ? CONFIG.minLeadDaysCake : 1));
  date.min = d.toISOString().slice(0, 10); if (!date.value || date.value < date.min) date.value = date.min;
  $("#checkoutForm").hidden = false; $("#orderDone").hidden = true;
  renderCheckoutSum(); openModal($("#checkout"));
}
function initCheckout() {
  const f = $("#checkoutForm");
  $$("input[name=atvetel]", f).forEach((r) => r.addEventListener("change", () => {
    const home = f.atvetel.value === "Házhoz szállítás";
    $("#addressField").hidden = !home; f.cim.required = home; renderCheckoutSum();
  }));
  f.addEventListener("submit", (e) => {
    e.preventDefault(); if (!f.reportValidity()) return;
    const no = "HB-" + Date.now().toString().slice(-6), d = deliveryCost();
    const lines = [
      `Rendelésszám: ${no}`, "",
      ...Cart.items.map((i) => `• ${i.qty} × ${i.name} – ${money(i.qty * i.price)}${i.details ? `\n   ${i.details}` : ""}`),
      "", `Szállítás: ${d ? money(d) : "ingyenes"}`, `ÖSSZESEN: ${money(Cart.subtotal() + d)}`, "",
      `Név: ${f.nev.value}`, `Telefon: ${f.telefon.value}`, `E-mail: ${f.email.value}`,
      `Átvétel: ${f.atvetel.value}${f.cim.value ? " – " + f.cim.value : ""}`,
      `Dátum: ${f.datum.value}, ${f.ido.value}`, `Fizetés: ${f.fizetes.value}`, `Megjegyzés: ${f.megjegyzes.value || "–"}`
    ].join("\n");
    const mail = `mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent(`Rendelés ${no} – ${f.nev.value}`)}&body=${encodeURIComponent(lines)}`;
    f.hidden = true;
    $("#orderDone").hidden = false;
    $("#orderDone").innerHTML = `
      <p class="lead">Még egy lépés: küldd el a rendelést e-mailben.</p>
      <p class="body">Rendelésszám: <mark>${no}</mark>. Az alábbi gomb megnyitja a levelezőt a kitöltött rendeléssel. Ha nem nyílik meg, másold ki a szöveget, és küldd el a <b>${CONFIG.orderEmail}</b> címre, vagy hívj minket: <b>${CONFIG.phoneOrder}</b>.</p>
      <textarea class="text-input" id="orderText" rows="8" readonly>${escapeHtml(lines)}</textarea>
      <div class="done-btns"><a class="btn btn--primary" href="${mail}">Levelező megnyitása</a><button type="button" class="btn btn--ghost" id="copyOrder">Szöveg másolása</button></div>`;
    $("#copyOrder").addEventListener("click", () => {
      const ta = $("#orderText");
      (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => toast("Kimásolva!"), () => { ta.select(); toast("Jelöld ki és másold (Ctrl+C)."); });
    });
    Cart.clear(); f.reset(); $("#addressField").hidden = true;
  });
}

/* ---------- kapcsolat ---------- */
function initForms() {
  const c = $("#contactForm"); if (!c) return;
  c.addEventListener("submit", (e) => {
    e.preventDefault();
    c.hidden = true;
    $("#contactDone").hidden = false;
    $("#contactDone").innerHTML = `<p class="lead">Köszönjük, ${escapeHtml(c.nev.value)}!</p><p class="body">Az üzenet elküldéséhez kattints ide: <a href="mailto:${CONFIG.orderEmail}?subject=${encodeURIComponent("Üzenet a weboldalról – " + c.nev.value)}&body=${encodeURIComponent(c.uzenet.value + "\n\n" + c.nev.value + "\n" + c.email.value)}">${CONFIG.orderEmail}</a>, vagy hívj minket: <b>${CONFIG.phoneOrder}</b>.</p>`;
  });
}

/* ============================================================
   SÜTIK (GDPR hozzájárulás) – a döntés a "hb_consent" kulcsban.
   Statisztikai/marketing kódot csak a loadOptionalScripts()-be tegyél.
   ============================================================ */
const Consent = {
  get() { return store.get("hb_consent", null); },
  set(stats, marketing) { const v = { necessary: true, stats, marketing, date: new Date().toISOString(), version: 1 }; store.set("hb_consent", v); loadOptionalScripts(v); return v; }
};
function loadOptionalScripts(c) {
  if (!c) return;
  if (c.stats) { /* Google Analytics (GA4) kód ide – csak hozzájárulás után fut. */ }
  if (c.marketing) { /* Meta Pixel kód ide – csak hozzájárulás után fut. */ }
}
function initCookies() {
  const b = $("#cookieBanner"), prefs = $("#cookiePrefs"), save = $("#cookieSave"), settings = $("#cookieSettings");
  const show = (withPrefs = false) => {
    const c = Consent.get();
    $("#ckStats").checked = !!c?.stats; $("#ckMarketing").checked = !!c?.marketing;
    prefs.hidden = !withPrefs; save.hidden = !withPrefs; settings.hidden = withPrefs; b.hidden = false;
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

renderHeader(); renderFooter();
document.addEventListener("DOMContentLoaded", () => {
  fillConfig(); initNav(); initCart(); initModals(); initCheckout(); initForms(); initCookies(); watchImages();
});
