/* =====================================================================
   CheeseSMP Store — edit the settings and products below.
   ===================================================================== */

const CONFIG = {
  serverIp: "cheesesmp.net",        // shown in the header; also used for the live player count
  discordUrl: "https://discord.gg/6Dsn5vmmPA",
  currency: "USD",
  // Your Tebex store's PUBLIC token (Tebex panel → Integrations → API Keys).
  // Never put the private key or secret key here — this file is public.
  // Leave empty to show a "coming soon" notice at checkout.
  tebexToken: "15igy-32202cc97a28eae61a5f0660f0e9b812a9032fab",
};

// Link each product below to its Tebex package: paste the package ID (the
// number in the package's URL in the Tebex panel). Products left empty can't
// be checked out. "donate" must be a $1.00 package: the amount the player
// picks is bought as that many $1 packages.
const TEBEX_PACKAGES = {
  "basic": "7863496", "pro": "7863498", "ultra": "7863499", "og": "7863501",
  "trail-pack": "7863503", "pet-mouse": "7863505", "chat-tag": "7863507", "hat-pack": "7863508",
  "key-1": "7863512", "key-3": "7863513", "key-5": "7863514", "key-10": "7863516",
  "donate": "7863517", "hosting-day": "7863518", "hosting-month": "7863520", "hosting-year": "7863521",
};

const CATEGORIES = [
  { id: "ranks",     name: "Ranks",       icon: "\u{1F451}", blurb: "Permanent ranks with cosmetic perks. Higher ranks include everything from the ones below." },
  { id: "cosmetics", name: "Cosmetics",   icon: "✨",    blurb: "Stand out in the lobby and the world. Purely visual, no gameplay advantage." },
  { id: "keys",      name: "Crate Keys",  icon: "\u{1F5DD}️", blurb: "Open cosmetic crates at spawn for hats, trails, tags and more." },
  { id: "support",   name: "Support",     icon: "\u{1F49B}", blurb: "Help cover hosting costs directly. Every bit keeps the server running." },
];

// tier = card accent colour. maxQty 1 = can only buy once per basket.
const PRODUCTS = [
  // ---- Ranks ----  (iconType: circle | roundStar | pointyStar | shield)
  { id: "basic", cat: "ranks", name: "CheeseSMP Basic", price: 4.99, tier: "#b4b4b4", iconType: "circle", iconColor: "#f6c232", maxQty: 1,
    perks: ["[Basic] chat prefix", "Yellow name colour", "/hat command", "Basic Discord role"] },
  { id: "pro", cat: "ranks", name: "CheeseSMP Pro", price: 9.99, tier: "#4fc3f7", iconType: "roundStar", iconColor: "#f6c232", maxQty: 1, badge: "Popular",
    perks: ["Everything in Basic", "[Pro] chat prefix", "Coloured chat messages", "/nick command", "1 particle trail"] },
  { id: "ultra", cat: "ranks", name: "CheeseSMP Ultra", price: 19.99, tier: "#c792ff", iconType: "pointyStar", nameStyle: "rainbow", iconColor: "#f6c232", maxQty: 1, badge: "Best value",
    perks: ["Everything in Pro", "Animated [Ultra] prefix", "Custom join message", "All particle trails", "Cosmetic pet", "Reserved slot when full"] },
  // featured: full-width animated card. stackable: can be bought alongside a regular rank.
  { id: "og", cat: "ranks", name: "OG", price: 2.99, tier: "#ff7a45", iconType: "shield", maxQty: 1,
    featured: true, stackable: true, banner: "Limited time only",
    tagline: "A one-of-a-kind badge for early supporters. Once it's gone, it's gone for good.",
    perks: ["Exclusive [OG] prefix", "OG name colour", "OG Discord role", "Name in the server credits", "Stacks with any other rank", "Never sold again after this offer"] },

  // ---- Cosmetics ----
  { id: "trail-pack", cat: "cosmetics", name: "Trail Pack", price: 2.99, maxQty: 1, icon: "\u{1F4AB}",
    desc: "Unlock 6 particle trails: flames, hearts, notes, sparkles, smoke and cheese crumbs." },
  { id: "pet-mouse", cat: "cosmetics", name: "Pet Mouse", price: 3.99, maxQty: 1, icon: "\u{1F42D}",
    desc: "A tiny cosmetic mouse that follows you around. Very cute, very hungry." },
  { id: "chat-tag", cat: "cosmetics", name: "Custom Chat Tag", price: 4.49, maxQty: 1, icon: "\u{1F3F7}️",
    desc: "Your own tag next to your name, up to 10 characters. Staff approve it first." },
  { id: "hat-pack", cat: "cosmetics", name: "Hat Pack", price: 2.49, maxQty: 1, icon: "\u{1F3A9}",
    desc: "5 decorative hats, including the legendary Cheese Wheel Crown." },

  // ---- Crate keys ----
  { id: "key-1", cat: "keys", name: "1 Crate Key", price: 5.00, icon: "\u{1F5DD}\uFE0F", maxQty: 20,
    desc: "One cosmetic crate key." },
  { id: "key-3", cat: "keys", name: "3 Crate Keys", price: 13.50, icon: "\u{1F5DD}\uFE0F", maxQty: 20, badge: "Save 10%",
    desc: "Three cosmetic crate keys. Normally $15.00." },
  { id: "key-5", cat: "keys", name: "5 Crate Keys", price: 25.00, icon: "\u{1F5DD}\uFE0F", maxQty: 20,
    desc: "Five cosmetic crate keys." },
  { id: "key-10", cat: "keys", name: "10 Crate Keys", price: 40.00, icon: "\u{1F5DD}\uFE0F", maxQty: 20, badge: "Save 20%",
    desc: "Ten cosmetic crate keys. Normally $50.00." },

  // ---- Support ----
  { id: "donate", cat: "support", name: "Support the Server", price: null, icon: "\u{1F49B}", custom: true,
    desc: "Pick any amount. Supporters get a thank-you in Discord." },
  { id: "hosting-day", cat: "support", name: "Cover a Hosting Day", price: 0.50, icon: "\u{1F5A5}\uFE0F", maxQty: 30,
    desc: "Helps cover one day of hosting. Thank you!" },
  { id: "hosting-month", cat: "support", name: "Cover a Month", price: 15.00, icon: "\u{1F4C5}", maxQty: 12,
    desc: "Covers a full month of hosting ($15). Thank you!" },
  { id: "hosting-year", cat: "support", name: "Cover a Year", price: 180.00, icon: "\u{1F3C6}", maxQty: 5,
    desc: "Covers a whole year of hosting ($180). You're a legend!" },
];

/* =====================================================================
   Store logic — you shouldn't need to edit below this line.
   ===================================================================== */

const $ = (sel) => document.querySelector(sel);
const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: CONFIG.currency }).format(n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = (id) => PRODUCTS.find((p) => p.id === id);

const BASKET_KEY = "cheesesmp-basket";
let basket = loadBasket();
let activeCat = CATEGORIES[0].id;

function loadBasket() {
  try {
    const raw = JSON.parse(localStorage.getItem(BASKET_KEY)) || [];
    return raw
      .filter((l) => byId(l.id) && l.qty > 0 && l.price > 0)
      .map((l) => (byId(l.id).custom ? l : { ...l, price: byId(l.id).price }));
  } catch { return []; }
}
function saveBasket() { localStorage.setItem(BASKET_KEY, JSON.stringify(basket)); }

function rankIcon(type, c) {
  const hole = `fill="#000" opacity=".18"`;
  const shapes = {
    wedge: `<path d="M2 24 L30 24 L30 12 L8 6 Z" fill="${c}"/>
      <path d="M2 24 L30 24 L30 27 L2 27 Z" fill="${c}" opacity=".65"/>
      <circle cx="12" cy="17" r="2.5" ${hole}/><circle cx="22" cy="19" r="2" ${hole}/><circle cx="24" cy="14" r="1.4" ${hole}/>`,
    // Basic: a perfectly round cheese wheel
    circle: `<circle cx="16" cy="16" r="14" fill="${c}"/>
      <circle cx="16" cy="16" r="12.6" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="2.8"/>
      <path d="M7 10 A10.5 10.5 0 0 1 16 5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="11.5" cy="13" r="2.6" ${hole}/><circle cx="20" cy="11" r="1.7" ${hole}/>
      <circle cx="19.5" cy="20" r="3" ${hole}/><circle cx="11" cy="21" r="1.4" ${hole}/>`,
    // Pro: a chunky cheese star with rounded points
    roundStar: `<path d="M16.00 4.80 L19.88 11.66 L27.60 13.23 L22.28 19.04 L23.17 26.87 L16.00 23.60 L8.83 26.87 L9.72 19.04 L4.40 13.23 L12.12 11.66 Z" fill="${c}" stroke="${c}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="13" cy="15" r="2" ${hole}/><circle cx="19.5" cy="18.5" r="2.4" ${hole}/><circle cx="14.5" cy="21.5" r="1.2" ${hole}/>
      <path d="M11 9.5 Q13 7.5 14.5 5.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.4" stroke-linecap="round"/>`,
    // Ultra: a sharp, pointy cheese star
    pointyStar: `<path d="M16.00 2.00 L19.29 12.47 L30.27 12.36 L21.33 18.73 L24.82 29.14 L16.00 22.60 L7.18 29.14 L10.67 18.73 L1.73 12.36 L12.71 12.47 Z" fill="${c}" stroke="#000" stroke-opacity=".15" stroke-width=".7" stroke-linejoin="miter" stroke-miterlimit="12"/>
      <circle cx="14" cy="16.5" r="1.8" ${hole}/><circle cx="18.5" cy="19.5" r="1.4" ${hole}/><circle cx="16.5" cy="13" r=".9" ${hole}/>`,
    shield: `<path d="M16 2 L28 6.5 V15 C28 22.5 22.5 27.5 16 30 C9.5 27.5 4 22.5 4 15 V6.5 Z" fill="${c}"/>
      <path d="M16 4.5 L25.5 8 V15 C25.5 21 21 25.2 16 27.3 Z" fill="#fff" opacity=".12"/>
      <text x="16" y="20" text-anchor="middle" font-family="Silkscreen, monospace" font-size="10" font-weight="700" fill="#2a1200">OG</text>`,
  };
  return `<svg viewBox="0 0 32 32" overflow="visible" aria-hidden="true">${shapes[type] || shapes.wedge}</svg>`;
}

/* ---------- Rendering ---------- */
function renderCategories() {
  $("#categoryNav").innerHTML = CATEGORIES.map((c) => `
    <button class="cat ${c.id === activeCat ? "active" : ""}" data-cat="${c.id}" type="button">
      <span class="cat-icon">${c.icon}</span>${esc(c.name)}
    </button>`).join("");
}

function renderProducts() {
  const cat = CATEGORIES.find((c) => c.id === activeCat);
  $("#categoryTitle").textContent = cat.name;
  $("#categoryBlurb").textContent = cat.blurb;

  $("#productGrid").innerHTML = PRODUCTS.filter((p) => p.cat === activeCat).map((p) => {
    const style = p.tier ? `style="--tier:${p.tier}"` : "";
    const icon = p.tier ? rankIcon(p.iconType, p.iconColor || p.tier) : p.icon;
    const badge = p.badge ? `<span class="card-badge ${p.badgeStyle || ""}">${esc(p.badge)}</span>` : "";
    const perks = p.perks ? `<ul class="perks">${p.perks.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    const desc = p.desc ? `<p class="desc">${esc(p.desc)}</p>` : "";
    const price = p.custom
      ? `<div class="custom-amount"><span>$</span><input type="number" min="1" max="500" step="1" value="5" id="amount-${p.id}" aria-label="Amount"></div>`
      : `<p class="price">${money(p.price)}${p.cat === "ranks" ? " <small>one-time</small>" : ""}</p>`;
    if (p.featured) return `
      <article class="card featured" ${style}>
        <div class="featured-banner"><span class="blink">\u23F3</span> ${esc(p.banner)} <span class="blink">\u23F3</span></div>
        <div class="featured-body">
          <div class="featured-main">
            <div class="card-icon featured-icon">${icon}</div>
            <div>
              <h3>${esc(p.name)} <span class="featured-tag">Rank</span></h3>
              <p class="desc">${esc(p.tagline)}</p>
            </div>
          </div>
          ${perks}
          <div class="featured-buy">
            <p class="price">${money(p.price)} <small>one-time</small></p>
            <button class="btn btn-primary btn-block" data-add="${p.id}" type="button">Grab it now</button>
          </div>
        </div>
      </article>`;
    return `
      <article class="card" ${style}>
        ${badge}
        <div class="card-icon">${icon}</div>
        <h3 class="${p.nameStyle || ""}">${esc(p.name)}</h3>
        ${price}
        ${desc}${perks}
        <button class="btn btn-primary btn-block" data-add="${p.id}" type="button">Add to basket</button>
      </article>`;
  }).join("");
}

function renderBasket() {
  const count = basket.reduce((n, l) => n + l.qty, 0);
  const total = basket.reduce((n, l) => n + l.qty * l.price, 0);
  $("#basketCount").textContent = count;
  $("#basketTotal").textContent = money(total);
  $("#checkoutBtn").disabled = count === 0;

  $("#basketItems").innerHTML = basket.length === 0
    ? `<p class="empty">Your basket is empty.<br>Go grab some cheese!</p>`
    : basket.map((l, i) => {
        const p = byId(l.id);
        const stepper = (p.maxQty === 1 || p.custom) ? "" : `
          <div class="qty">
            <button type="button" data-dec="${i}" aria-label="Decrease">&minus;</button>
            <span>${l.qty}</span>
            <button type="button" data-inc="${i}" aria-label="Increase">+</button>
          </div>`;
        return `
          <div class="line">
            <span class="line-name">${esc(p.name)}</span>
            <span class="line-price">${money(l.qty * l.price)}</span>
            ${stepper || "<span></span>"}
            <button class="remove" type="button" data-remove="${i}">Remove</button>
          </div>`;
      }).join("");
}

/* ---------- Basket actions ---------- */
function addToBasket(id) {
  const p = byId(id);
  if (p.custom) {
    const amount = Math.round(Number($(`#amount-${id}`).value)); // whole dollars (sold as $1 Tebex packages)
    if (!(amount >= 1 && amount <= 500)) return toast("Enter an amount between $1 and $500");
    basket.push({ id, qty: 1, price: amount }); // each donation is its own basket line
  } else {
    const existing = basket.find((l) => l.id === id);
    const max = p.maxQty || 99;
    if (existing && existing.qty >= max) return toast(max === 1 ? `${p.name} is already in your basket` : `Max ${max} per order`);
    if (existing) existing.qty++; else basket.push({ id, qty: 1, price: p.price });
  }
  saveBasket(); renderBasket();
  toast(`Added ${p.name} to basket`);
}

function changeQty(i, delta) {
  const line = basket[i];
  const max = byId(line.id).maxQty || 99;
  line.qty = Math.min(max, line.qty + delta);
  if (line.qty <= 0) basket.splice(i, 1);
  saveBasket(); renderBasket();
}

/* ---------- Drawer / modal / toast ---------- */
function openDrawer() {
  $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
}
function closeDrawer() {
  $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}
function showModal(title, text) {
  $("#modalTitle").textContent = title; $("#modalText").textContent = text;
  $("#modal").hidden = false; $("#modalClose").focus();
}
let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- Tebex (payments) ---------- */
const TEBEX_API = "https://headless.tebex.io/api";

async function tebex(path, body) {
  const res = await fetch(TEBEX_API + path, body === undefined ? {} : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || data.title || data.message || `Tebex error ${res.status}`);
  return data.data;
}

// Show the live prices from Tebex so the page can never disagree with checkout.
async function syncTebexPrices() {
  if (!CONFIG.tebexToken) return;
  try {
    const cats = await tebex(`/accounts/${encodeURIComponent(CONFIG.tebexToken)}/categories?includePackages=1`);
    const prices = {};
    for (const c of cats || []) for (const pkg of c.packages || []) {
      prices[String(pkg.id)] = pkg.base_price;
      if (pkg.ident) prices[pkg.ident] = pkg.base_price;
    }
    for (const p of PRODUCTS) {
      const pkgId = TEBEX_PACKAGES[p.id];
      if (!p.custom && pkgId && typeof prices[pkgId] === "number") p.price = prices[pkgId];
    }
    basket = basket.map((l) => (byId(l.id).custom ? l : { ...l, price: byId(l.id).price }));
    saveBasket(); renderProducts(); renderBasket();
  } catch { /* keep the prices written in this file */ }
}

function setCheckoutBusy(busy) {
  const btn = $("#checkoutBtn");
  btn.disabled = busy || basket.length === 0;
  btn.textContent = busy ? "Opening checkout…" : "Checkout";
}

async function checkout() {
  const name = $("#username").value.trim();
  const valid = /^[A-Za-z0-9_]{3,16}$/.test(name);
  $("#usernameError").hidden = valid;
  if (!valid) return $("#username").focus();
  localStorage.setItem("cheesesmp-username", name);

  if (!CONFIG.tebexToken) {
    return showModal("Checkout coming soon",
      `Payments aren't set up yet, so nothing has been charged. Thanks for wanting to support CheeseSMP, ${name}!`);
  }
  const missing = basket.filter((l) => !TEBEX_PACKAGES[l.id]).map((l) => byId(l.id).name);
  if (missing.length) {
    return showModal("Not available yet", `These can't be bought yet: ${missing.join(", ")}. Remove them to continue.`);
  }

  setCheckoutBusy(true);
  try {
    const here = location.origin + location.pathname;
    const created = await tebex(`/accounts/${encodeURIComponent(CONFIG.tebexToken)}/baskets`, {
      username: name,
      complete_url: here + "?purchase=complete",
      cancel_url: here,
      complete_auto_redirect: true,
    });
    let result = created;
    // Combine lines for the same Tebex package (e.g. several donations) into one quantity.
    const quantities = new Map();
    for (const l of basket) {
      const pkgId = TEBEX_PACKAGES[l.id];
      const qty = byId(l.id).custom ? Math.round(l.price) : l.qty;
      quantities.set(pkgId, (quantities.get(pkgId) || 0) + qty);
    }
    for (const [pkgId, quantity] of quantities) {
      result = await tebex(`/baskets/${encodeURIComponent(created.ident)}/packages`, { package_id: pkgId, quantity });
    }
    const checkoutUrl = result && result.links && result.links.checkout;
    if (window.Tebex && Tebex.checkout) {
      Tebex.checkout.init({
        ident: created.ident,
        theme: "dark",
        colors: [{ name: "primary", color: "#f6c232" }],
        closeOnPaymentComplete: true,
      });
      if (typeof Tebex.checkout.on === "function") {
        Tebex.checkout.on("payment:complete", purchaseComplete);
      }
      Tebex.checkout.launch();
    } else if (checkoutUrl) {
      window.location.href = checkoutUrl;
    } else {
      throw new Error("Tebex didn't return a checkout link.");
    }
  } catch (err) {
    showModal("Checkout problem", `${err.message} Nothing has been charged. Please try again, or ask for help on Discord.`);
  } finally {
    setCheckoutBusy(false);
  }
}

function purchaseComplete() {
  basket = [];
  saveBasket(); renderBasket(); closeDrawer();
  showModal("Thank you!", "Your purchase is complete. Items arrive in-game within a few minutes; you may need to rejoin.");
}

/* ---------- Server status ---------- */
async function loadServerStatus() {
  if (!CONFIG.serverIp) return;
  try {
    const res = await fetch(`https://api.mcsrvstat.us/3/${encodeURIComponent(CONFIG.serverIp)}`);
    const data = await res.json();
    if (data.online) {
      $("#statusDot").classList.add("online");
      if (data.players) $("#playerCount").textContent = `${data.players.online} online`;
    } else {
      $("#statusDot").classList.add("offline");
    }
  } catch { /* status is optional — ignore network errors */ }
}

/* ---------- Wire up ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.cat) { activeCat = t.dataset.cat; renderCategories(); renderProducts(); }
  else if (t.dataset.add) addToBasket(t.dataset.add);
  else if (t.dataset.inc) changeQty(Number(t.dataset.inc), 1);
  else if (t.dataset.dec) changeQty(Number(t.dataset.dec), -1);
  else if (t.dataset.remove) { basket.splice(Number(t.dataset.remove), 1); saveBasket(); renderBasket(); }
});

$("#basketOpen").addEventListener("click", openDrawer);
$("#basketClose").addEventListener("click", closeDrawer);
$("#overlay").addEventListener("click", closeDrawer);
$("#checkoutBtn").addEventListener("click", checkout);
$("#modalClose").addEventListener("click", () => { $("#modal").hidden = true; });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("#modal").hidden) $("#modal").hidden = true; else closeDrawer();
});

$("#ipButton").addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONFIG.serverIp); toast("Server IP copied!"); }
  catch { toast(CONFIG.serverIp); }
});

$("#ipText").textContent = CONFIG.serverIp;
$("#year").textContent = new Date().getFullYear();
$("#username").value = localStorage.getItem("cheesesmp-username") || "";
if (CONFIG.discordUrl) $("#discordLink").href = CONFIG.discordUrl;
else $("#discordLink").closest(".side-card").hidden = true;

renderCategories();
renderProducts();
renderBasket();
loadServerStatus();
syncTebexPrices();

// Tebex sends players back here with ?purchase=complete after paying.
if (new URLSearchParams(location.search).get("purchase") === "complete") {
  history.replaceState(null, "", location.pathname);
  purchaseComplete();
}
