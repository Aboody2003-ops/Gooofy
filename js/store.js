/* Shared helpers: cart (saved in the visitor's browser), prices, WhatsApp links. */
(function () {
  var G = window.GOOFY;
  var KEY = "goofy_cart_v1";

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function write(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("goofy:cart"));
  }

  // One cart line per product, or per product + scent when the product has scents.
  function key(i) { return i.scent ? i.id + "|" + i.scent : i.id; }

  var Store = {
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },
    price: function (n) {
      if (n == null) return I18N.t("price.request");
      var num = n.toLocaleString("en-US");
      // "EGP" in English, "ج.م" in Arabic (other currencies are shown as written in config.js)
      return G.currency === "EGP" ? I18N.t("price.cur", { n: num }) : num + " " + G.currency;
    },
    // Text in the visitor's language: loc(product, "name") uses nameAr on the Arabic site.
    loc: function (obj, field) { return I18N.loc(obj, field); },
    // Phone numbers stay left-to-right inside Arabic text.
    num: function (n) { return '<bdi dir="ltr">' + Store.esc(n) + "</bdi>"; },
    product: function (id) {
      return window.GOOFY_PRODUCTS.filter(function (p) { return p.id === id; })[0];
    },
    petName: function (pet) { return I18N.t(pet === "cats" ? "pet.cats" : (pet === "both" ? "pet.both" : "pet.dogs")); },
    // true when a product is for the chosen pet ("both" products show under dogs and cats)
    isFor: function (p, pet) { return !pet || p.pet === pet || p.pet === "both"; },
    catName: function (pet, slug) {
      var list = window.GOOFY_CATEGORIES[pet === "both" ? "dogs" : pet] || [];
      var hit = list.filter(function (c) { return c.slug === slug; })[0];
      return hit ? I18N.loc(hit, "name") : slug;
    },
    // Old price, crossed out, for products listed in js/config.js (offers).
    wasPrice: function (p) {
      return p.was ? '<s class="price-was"><span class="sr">' + Store.esc(I18N.t("price.was")) + ' </span>' + Store.esc(Store.price(p.was)) + '</s>' : '';
    },
    // Best sellers are the ids listed in js/config.js (bestSellers).
    isBest: function (p) { return (window.GOOFY.bestSellers || []).indexOf(p.id) !== -1; },
    // Extra words the shop search accepts for a best seller, in English and Arabic spellings.
    bestWords: "best seller best sellers best-seller best-sellers bestseller bestsellers الأكثر مبيعًا الأكثر مبيعا الاكثر مبيعا بيست سيلر",
    cart: function () {
      // Drop items whose product no longer exists.
      return read().filter(function (i) { return Store.product(i.id); }).map(function (i) { i.key = key(i); return i; });
    },
    // The scent object of a product (scents are listed in products.js), or null.
    scent: function (p, scentId) {
      return ((p && p.scents) || []).filter(function (s) { return s.id === scentId; })[0] || null;
    },
    hasScents: function (p) { return !!(p && p.scents && p.scents.length); },
    count: function () {
      return Store.cart().reduce(function (n, i) { return n + i.qty; }, 0);
    },
    add: function (id, qty, scent) {
      var items = read();
      var item = { id: id, qty: qty || 1 };
      if (scent) item.scent = scent;
      var hit = items.filter(function (i) { return key(i) === key(item); })[0];
      if (hit) { hit.qty += item.qty; } else { items.push(item); }
      write(items);
    },
    setQty: function (lineKey, qty) {
      var items = read();
      items.forEach(function (i) { if (key(i) === lineKey) { i.qty = qty; } });
      write(items.filter(function (i) { return i.qty > 0; }));
    },
    remove: function (lineKey) {
      write(read().filter(function (i) { return key(i) !== lineKey; }));
    },
    clear: function () { write([]); },
    total: function () {
      var unknown = false;
      var sum = Store.cart().reduce(function (n, i) {
        var p = Store.product(i.id);
        if (p.price == null) { unknown = true; return n; }
        return n + p.price * i.qty;
      }, 0);
      return { sum: sum, unknown: unknown };
    },
    // Brands taken from the product list. Skips empty names.
    brands: function () {
      var map = {};
      window.GOOFY_PRODUCTS.forEach(function (p) {
        var b = (p.brand || "").trim();
        if (!b || !(window.GOOFY_BRAND_LOGOS || {})[b]) return;
        if (!map[b]) map[b] = { name: b, count: 0, dogs: 0, cats: 0 };
        map[b].count++;
        if (p.pet === "both") { map[b].dogs++; map[b].cats++; } else { map[b][p.pet]++; }
      });
      return Object.keys(map).sort(function (a, b) { return a.localeCompare(b); }).map(function (k) { return map[k]; });
    },
    brandUrl: function (name) { return "shop.html?brand=" + encodeURIComponent(name); },
    brandLogo: function (name) {
      var f = (window.GOOFY_BRAND_LOGOS || {})[name];
      return f ? "assets/brands/" + f : "";
    },
    waReady: function () { return !/X/i.test(G.whatsapp); },
    waLink: function (text) {
      return "https://wa.me/" + G.whatsapp + "?text=" + encodeURIComponent(text);
    },
    placeholder: function (label) {
      return '<div class="ph" role="img" aria-label="' + Store.esc(I18N.t("photo.aria")) + '">' + Store.esc(label || I18N.t("photo")) + "</div>";
    },
    // Small photo for shop cards, cart lines and thumbnails: assets/products/card/NAME.webp (made by tools/photos.py).
    cardSrc: function (image) { return "assets/products/card/" + image.replace(/\.\w+$/, "") + ".webp"; },
    photo: function (p) {
      if (p.image) {
        return '<img src="' + Store.esc(Store.cardSrc(p.image)) + '" data-full="' + Store.esc(p.image) + '" alt="' + Store.esc(I18N.loc(p, "name")) + '" loading="lazy" decoding="async">';
      }
      return Store.placeholder();
    },
    // Full-size photo for the product page. It is the first thing visitors look at, so it loads right away.
    photoFull: function (p) {
      if (p.image) {
        return '<img src="assets/products/' + Store.esc(p.image) + '" alt="' + Store.esc(I18N.loc(p, "name")) + '" fetchpriority="high">';
      }
      return Store.placeholder();
    }
  };

  // Product offers from js/config.js: keep the old price in "was" and sell at the new one everywhere.
  (window.GOOFY.offers || []).forEach(function (o) {
    var p = window.GOOFY_PRODUCTS.filter(function (x) { return x.id === o.id; })[0];
    if (p && !p.was && p.price != null && o.price > 0 && o.price < p.price) { p.was = p.price; p.price = o.price; }
  });

  // A product photo with no small version yet still shows: use the full photo instead.
  document.addEventListener("error", function (e) {
    var full = e.target.getAttribute && e.target.getAttribute("data-full");
    if (!full) return;
    e.target.removeAttribute("data-full");
    e.target.src = "assets/products/" + full;
  }, true);

  window.Store = Store;
})();
