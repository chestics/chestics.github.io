/* =====================================================================
   CheeseSMP Store — edit the settings and products below.
   ===================================================================== */

const CONFIG = {
  serverIp: "cheesesmp.net",        // shown in the header; also used for the live player count
  discordUrl: "",                   // e.g. "https://discord.gg/yourcode"
  currency: "USD",
  // Where the Checkout button sends people once payments are set up
  // (e.g. your Tebex store URL). Leave empty to show a "coming soon" notice.
  checkoutUrl: "",
};

const CATEGORIES = [
  { id: "ranks",     name: "Ranks",       icon: "\u{1F451}", blurb: "Permanent ranks with cosmetic perks. Higher ranks include everything from the ones below." },
  { id: "cosmetics", name: "Cosmetics",   icon: "✨",    blurb: "Stand out in the lobby and the world. Purely visual, no gameplay advantage." },
  { id: "keys",      name: "Crate Keys",  icon: "\u{1F5DD}️", blurb: "Open cosmetic crates at spawn for hats, trails, tags and more." },
  { id: "support",   name: "Support",     icon: "\u{1F49B}", blurb: "Help cover hosting costs directly. Every bit keeps the server running." },
];

// tier = card accent colour. maxQty 1 = can only buy once per basket.
const PRODUCTS = [
  // ---- Ranks ----  (iconType: wedge | cube | crown | shield)
  { id: "basic", cat: "ranks", name: "CheeseSMP Basic", price: 4.99, tier: "#f6c232", iconType: "wedge", maxQty: 1,
    perks: ["[Basic] chat prefix", "Yellow name colour", "/hat command", "Basic Discord role"] },
  { id: "pro", cat: "ranks", name: "CheeseSMP Pro", price: 9.99, tier: "#4fc3f7", iconType: "cube", maxQty: 1, badge: "Popular",
    perks: ["Everything in Basic", "[Pro] chat prefix", "Coloured chat messages", "/nick command", "1 particle trail"] },
  { id: "ultra", cat: "ranks", name: "CheeseSMP Ultra", price: 19.99, tier: "#c792ff", iconType: "crown", maxQty: 1, badge: "Best value",
    perks: ["Everything in Pro", "Animated [Ultra] prefix", "Custom join message", "All particle trails", "Cosmetic pet", "Reserved slot when full"] },
  // featured: full-width animated card. stackable: can be bought alongside a regular rank.
  { id: "og", cat: "ranks", name: "OG", price: 2.99, tier: "#ff7a45", iconType: "shield", maxQty: 1,
    featured: true, stackable: true, banner: "Limited time only",
    tagline: "A one-of-a-kind badge for early supporters. Once it's gone, it's gone for good.",
    perks: ["Exclusive [OG] prefix", "OG name colour", "OG Discord role", "Name in the server credits", "Stacks with any other rank", "Never sold again after this offer"] },

  // ---- Cosmetics ----
  { id: "trail-pack", cat: "cosmetics", name: "Trail Pack", price: 2.99, icon: "\u{1F4AB}",
    desc: "Unlock 6 particle trails: flames, hearts, notes, sparkles, smoke and cheese crumbs." },
  { id: "pet-mouse", cat: "cosmetics", name: "Pet Mouse", price: 3.99, icon: "\u{1F42D}",
    desc: "A tiny cosmetic mouse that follows you around. Very cute, very hungry." },
  { id: "chat-tag", cat: "cosmetics", name: "Custom Chat Tag", price: 4.49, icon: "\u{1F3F7}️",
    desc: "Your own tag next to your name, up to 10 characters. Staff approve it first." },
  { id: "hat-pack", cat: "cosmetics", name: "Hat Pack", price: 2.49, icon: "\u{1F3A9}",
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
    // Pro: an isometric "blue cheese" block with veins and a sparkle
    cube: `<path d="M16 3 L29 10 L16 17 L3 10 Z" fill="#b9ecff"/>
      <path d="M3 10 L16 17 L16 30 L3 23 Z" fill="${c}"/>
      <path d="M16 17 L29 10 L29 23 L16 30 Z" fill="#2a8fc4"/>
      <path d="M16 3 L29 10 L16 17 L3 10 Z" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>
      <ellipse cx="11" cy="9.5" rx="2.4" ry="1.2" fill="#2a8fc4" opacity=".55"/>
      <ellipse cx="19" cy="11" rx="1.6" ry=".8" fill="#2a8fc4" opacity=".55"/>
      <path d="M5 14 Q8 16 7 19 T10 23" fill="none" stroke="#1d5f86" stroke-width="1.1" opacity=".7"/>
      <path d="M12 17.5 Q11 21 13.5 24" fill="none" stroke="#1d5f86" stroke-width="1" opacity=".6"/>
      <circle cx="21" cy="19" r="1.8" fill="#0f3d57" opacity=".45"/>
      <circle cx="25" cy="22" r="1.2" fill="#0f3d57" opacity=".45"/>
      <circle cx="24" cy="15.5" r="1" fill="#0f3d57" opacity=".45"/>
      <path d="M27 1 L28 3.6 L30.6 4.6 L28 5.6 L27 8.2 L26 5.6 L23.4 4.6 L26 3.6 Z" fill="#fff"/>`,
    // Ultra: a jewelled crown with gold trim and sparkles
    crown: `<path d="M4 24 L4 9 L10.5 15 L16 4.5 L21.5 15 L28 9 L28 24 Z" fill="${c}"/>
      <path d="M16 4.5 L21.5 15 L28 9 L28 24 L16 24 Z" fill="#000" opacity=".14"/>
      <path d="M4 9 L10.5 15 L16 4.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".9"/>
      <rect x="3" y="23" width="26" height="5" rx="1" fill="#ffd54a"/>
      <rect x="3" y="26" width="26" height="2" rx="1" fill="#d99a12"/>
      <circle cx="4" cy="9" r="1.9" fill="#ffd54a"/>
      <circle cx="16" cy="4.5" r="2.1" fill="#ffd54a"/>
      <circle cx="28" cy="9" r="1.9" fill="#ffd54a"/>
      <path d="M16 15 L18.6 18.5 L16 22 L13.4 18.5 Z" fill="#ff4d8d"/>
      <path d="M16 15 L18.6 18.5 L16 18.5 Z" fill="#fff" opacity=".45"/>
      <circle cx="9" cy="20" r="1.6" fill="#4fc3f7"/>
      <circle cx="23" cy="20" r="1.6" fill="#5ccb6a"/>
      <circle cx="9.5" cy="25.5" r=".9" fill="#b07c0c"/><circle cx="16" cy="25.5" r=".9" fill="#b07c0c"/><circle cx="22.5" cy="25.5" r=".9" fill="#b07c0c"/>
      <path d="M28.5 13 L29.2 14.8 L31 15.5 L29.2 16.2 L28.5 18 L27.8 16.2 L26 15.5 L27.8 14.8 Z" fill="#fff"/>
      <path d="M3 1.5 L3.6 3 L5.1 3.6 L3.6 4.2 L3 5.7 L2.4 4.2 L.9 3.6 L2.4 3 Z" fill="#fff" opacity=".85"/>`,
    shield: `<path d="M16 2 L28 6.5 V15 C28 22.5 22.5 27.5 16 30 C9.5 27.5 4 22.5 4 15 V6.5 Z" fill="${c}"/>
      <path d="M16 4.5 L25.5 8 V15 C25.5 21 21 25.2 16 27.3 Z" fill="#fff" opacity=".12"/>
      <text x="16" y="20" text-anchor="middle" font-family="Silkscreen, monospace" font-size="10" font-weight="700" fill="#2a1200">OG</text>`,
  };
  return `<svg viewBox="0 0 32 32" aria-hidden="true">${shapes[type] || shapes.wedge}</svg>`;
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
    const icon = p.tier ? rankIcon(p.iconType, p.tier) : p.icon;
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
        <h3>${esc(p.name)}</h3>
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
    const amount = Math.round(Number($(`#amount-${id}`).value) * 100) / 100;
    if (!(amount >= 1 && amount <= 500)) return toast("Enter an amount between $1 and $500");
    const existing = basket.find((l) => l.id === id);
    if (existing) existing.price += amount; else basket.push({ id, qty: 1, price: amount });
  } else {
    const existing = basket.find((l) => l.id === id);
    const max = p.maxQty || 99;
    if (existing && existing.qty >= max) return toast(max === 1 ? `${p.name} is already in your basket` : `Max ${max} per order`);
    if (existing) existing.qty++; else basket.push({ id, qty: 1, price: p.price });
    // Only one rank at a time — buying a higher rank replaces a lower one.
    if (p.cat === "ranks" && !p.stackable) basket = basket.filter((l) => l.id === id || byId(l.id).cat !== "ranks" || byId(l.id).stackable);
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

function checkout() {
  const name = $("#username").value.trim();
  const valid = /^[A-Za-z0-9_]{3,16}$/.test(name);
  $("#usernameError").hidden = valid;
  if (!valid) return $("#username").focus();
  localStorage.setItem("cheesesmp-username", name);
  if (CONFIG.checkoutUrl) {
    window.location.href = CONFIG.checkoutUrl;
  } else {
    showModal("Checkout coming soon",
      `Payments aren't set up yet, so nothing has been charged. Thanks for wanting to support CheeseSMP, ${name}!`);
  }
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
