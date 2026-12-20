// ===== AUTO-FIX PHOTO ENDINGS (jpg / jpeg / png / webp) =====
document.addEventListener("error", function (e) {
  const img = e.target;
  if (!img || img.tagName !== "IMG" || !img.src.includes("images/products/")) return;
  const exts = ["jpg", "jpeg", "png", "webp"];
  const i = Number(img.dataset.extTry || 0);
  if (i >= exts.length) return;
  img.dataset.extTry = i + 1;
  img.src = img.src.replace(/\.\w+$/, "." + exts[i]);
}, true);

// ===== SETTINGS YOU CAN EDIT =====
const WHATSAPP_NUMBER = "923245091761"; // country code + number, no + or spaces
const IMG_EXT = "webp";                  // change to "jpeg" or "png" if needed

// WhatsApp icon (built-in, always loads)
const WA_ICON = '<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';

// ===== YOUR PRODUCTS (edit names, prices, categories here) =====
// category: "him", "her", "unisex" or "oud"
const products = [
  { slug: "midnight-aura",   name: "Midnight Aura",   category: "him",    size: "50ml", price: 2250, oldPrice: 3000 },
  { slug: "office-elite",    name: "Office Elite",    category: "him",    size: "50ml", price: 2550, oldPrice: 3000 },
  { slug: "oud-sultan",      name: "Oud Sultan",      category: "oud",    size: "50ml", price: 2500, oldPrice: 3000 },
  { slug: "royal-edge",      name: "Royal Edge",      category: "him",    size: "50ml", price: 2350, oldPrice: 3000 },
  { slug: "velvet-rush",     name: "Velvet Rush",     category: "unisex", size: "50ml", price: 2450, oldPrice: 3000 },
  { slug: "aventus-crown",   name: "Aventus Crown",   category: "him",    size: "50ml", price: 2550, oldPrice: 3500 },
  { slug: "eclipse-desire",  name: "Eclipse Desire",  category: "him",    size: "50ml", price: 2350, oldPrice: 3000 },
  { slug: "imperial-gold",   name: "Imperial Gold",   category: "unisex", size: "50ml", price: 2550, oldPrice: 3500 },
  { slug: "janan",           name: "Janan",           category: "her",    size: "50ml", price: 2750, oldPrice: 3500 }
];

const categoryNames = {
  him: "For Him",
  her: "For Her",
  unisex: "Unisex",
  oud: "Oud & Attar"
};

// ===== HELPER FUNCTIONS =====
const money = n => "Rs. " + n.toLocaleString("en-US");
const photo = (p, n) => `images/products/${p.slug}/${n}.${IMG_EXT}`;

function whatsappLink(p) {
  const msg = p
    ? `Assalam o Alaikum! I want to order *${p.name}* (${p.size}) - ${money(p.price)}. Please confirm availability.`
    : "Assalam o Alaikum! I want to know more about BIN SULTAN Fragrance perfumes.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ===== SHOP PAGE =====
const grid = document.getElementById("productGrid");

if (grid) {
  function renderProducts(cat) {
    const list = cat === "all" ? products : products.filter(p => p.category === cat);

    grid.innerHTML = list.map(p => {
      const save = p.oldPrice ? p.oldPrice - p.price : 0;
      return `
        <div class="shop-card">
          ${save ? `<span class="save-badge">Save ${money(save)}</span>` : ""}
          <div class="card-img" onclick="openModal('${p.slug}')">
            <img class="img-main" src="${photo(p, 1)}" alt="${p.name} perfume" loading="lazy">
            <img class="img-hover" src="${photo(p, 2)}" alt="${p.name} perfume photo 2" loading="lazy">
          </div>
          <div class="card-body">
            <h3>${p.name}</h3>
            <p class="card-meta">${p.size} | ${categoryNames[p.category]}</p>
            <p class="card-price">${money(p.price)}${p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : ""}</p>
            <div class="card-buttons">
              <button class="btn small outline" onclick="openModal('${p.slug}')">View</button>
              <a class="btn small" href="${whatsappLink(p)}" target="_blank" rel="noopener">${WA_ICON} Order</a>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  const buttons = document.querySelectorAll(".filter-btn");

  function setFilter(cat) {
    buttons.forEach(b => b.classList.toggle("active", b.dataset.cat === cat));
    renderProducts(cat);
  }

  buttons.forEach(b => b.addEventListener("click", () => setFilter(b.dataset.cat)));

  // Open a category directly from the Home page, e.g. shop.html#him
  const start = location.hash.replace("#", "");
  setFilter(categoryNames[start] ? start : "all");

  // ===== POPUP (quick view) =====
  const modal = document.getElementById("modal");
  const modalMain = document.getElementById("modalMain");
  const modalThumbs = document.getElementById("modalThumbs");

  window.openModal = function (slug) {
    const p = products.find(x => x.slug === slug);
    modalMain.src = photo(p, 1);
    modalMain.alt = p.name;
    modalThumbs.innerHTML = [1, 2, 3].map(n =>
      `<img src="${photo(p, n)}" alt="${p.name} photo ${n}" class="${n === 1 ? "active" : ""}">`
    ).join("");

    modalThumbs.querySelectorAll("img").forEach(img => {
      img.addEventListener("click", () => {
        modalMain.src = img.src;
        modalThumbs.querySelectorAll("img").forEach(i => i.classList.remove("active"));
        img.classList.add("active");
      });
    });

    document.getElementById("modalCat").textContent = categoryNames[p.category];
    document.getElementById("modalName").textContent = p.name;
    document.getElementById("modalSize").textContent = p.size + " | Eau de Parfum";
    document.getElementById("modalPrice").innerHTML =
      money(p.price) + (p.oldPrice ? `<span class="old">${money(p.oldPrice)}</span>` : "");
    document.getElementById("modalDesc").textContent =
      "Long-lasting premium fragrance by BIN SULTAN. Order now on WhatsApp for fast delivery.";

    const orderBtn = document.getElementById("modalOrder");
    orderBtn.href = whatsappLink(p);
    orderBtn.innerHTML = WA_ICON + " Order on WhatsApp";

    modal.classList.add("open");
  };

  function closeModal() { modal.classList.remove("open"); }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

// ===== HOME PAGE: FEATURED PERFUMES =====
const featuredGrid = document.getElementById("featuredGrid");

if (featuredGrid) {
  // Choose which 3 perfumes to feature (use the "slug" names)
  const featuredSlugs = ["oud-sultan", "royal-edge", "aventus-crown"];

  featuredGrid.innerHTML = featuredSlugs
    .map(slug => products.find(p => p.slug === slug))
    .map(p => `
      <div class="shop-card">
        <span class="save-badge">Save ${money(p.oldPrice - p.price)}</span>
        <a href="shop.html" class="card-img">
          <img class="img-main" src="${photo(p, 1)}" alt="${p.name} perfume">
          <img class="img-hover" src="${photo(p, 2)}" alt="${p.name} perfume photo 2">
        </a>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="card-meta">${p.size} | ${categoryNames[p.category]}</p>
          <p class="card-price">${money(p.price)}<span class="old">${money(p.oldPrice)}</span></p>
          <a class="btn small" href="${whatsappLink(p)}" target="_blank" rel="noopener">${WA_ICON} Order on WhatsApp</a>
        </div>
      </div>`)
    .join("");
}

// ===== FLOATING WHATSAPP BUTTON + "CHAT ON WHATSAPP" LINKS =====
const waFloat = document.getElementById("waFloat");
if (waFloat) {
  waFloat.href = whatsappLink();
  waFloat.innerHTML = WA_ICON;
}

document.querySelectorAll("[data-whatsapp]").forEach(a => { a.href = whatsappLink(); });

// ===== MOBILE APP-STYLE TAB BAR =====
(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const tab = (href, icon, label) =>
    `<a href="${href}" class="${page === href ? "active" : ""}"><i class="fa-solid ${icon}"></i><span>${label}</span></a>`;

  document.body.insertAdjacentHTML("beforeend", `
    <nav class="tabbar" aria-label="Quick menu">
      ${tab("index.html", "fa-house", "Home")}
      ${tab("shop.html", "fa-bag-shopping", "Shop")}
      <a href="${whatsappLink()}" class="tab-wa" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_ICON}</a>
      ${tab("about.html", "fa-circle-info", "About")}
      ${tab("contact.html", "fa-envelope", "Contact")}
    </nav>`);
})();

// ===== CONNECT ALL WHATSAPP BUTTONS =====
document.querySelectorAll("[data-whatsapp], #waFloat").forEach(link => {
  link.href = whatsappLink(null);
  link.target = "_blank";
  link.rel = "noopener";
});



