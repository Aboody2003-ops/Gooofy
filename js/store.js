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
    // "care" holds the products of "supplements" and "grooming", and old links with those names still work.
    catSlug: function (slug) {
      var parts = window.GOOFY_CAT_PARTS || {};
      return Object.keys(parts).filter(function (k) { return parts[k].indexOf(slug) !== -1; })[0] || slug;
    },
    inCat: function (p, slug) { return !slug || Store.catSlug(p.cat) === Store.catSlug(slug); },
    // The groups of a category that have products for this pet: [{ group, list }]
    groupsFor: function (pet, slug) {
      return ((window.GOOFY_GROUPS || {})[slug] || []).map(function (g) {
        return { group: g, list: window.GOOFY_PRODUCTS.filter(function (p) { return Store.inCat(p, slug) && Store.isFor(p, pet) && g.items.indexOf(p.id) !== -1; }) };
      }).filter(function (x) { return x.list.length; });
    },
    // The picture cards of a category: "All" first, then its groups. Empty when the category has no cards for this pet.
    cardsFor: function (pet, slug) {
      var all = (window.GOOFY_CARDS || {})[slug], list = all ? Store.groupsFor(pet, slug).map(function (x) { return x.group; }) : [];
      return list.length < 2 ? [] : [{ slug: "all", tile: all.tile, name: all.name, nameAr: all.nameAr }].concat(list);
    },
    catName: function (pet, slug) {
      slug = Store.catSlug(slug);
      var list = window.GOOFY_CATEGORIES[pet === "both" ? "dogs" : pet] || [];
      var hit = list.filter(function (c) { return c.slug === slug; })[0];
      return hit ? I18N.loc(hit, "name") : slug;
    },
    // Old price, crossed out, for products listed in js/config.js (offers).
    wasPrice: function (p) {
      return p.was ? '<s class="price-was"><span class="sr">' + Store.esc(I18N.t("price.was")) + ' </span>' + Store.esc(Store.price(p.was)) + '</s>' : '';
    },
    // Buy more, pay less (tips.multi in js/config.js): the % off for this product at this quantity.
    multiPct: function (p, qty) {
      var m = (G.tips || {}).multi || {};
      if (!p || p.price == null || (m.ids || []).indexOf(p.id) === -1) return 0;
      return (qty >= 3 ? m.three : qty === 2 ? m.two : 0) || 0;
    },
    linePrice: function (p, qty) { return p.price == null ? null : Math.round(p.price * qty * (100 - Store.multiPct(p, qty)) / 100); },
    // What the line would cost without the offer and without the quantity discount
    lineBefore: function (p, qty) { return p.price == null ? null : ((G.tips || {}).savings && p.was ? p.was : p.price) * qty; },
    // Free delivery (freeDeliveryOver in js/config.js): how much is still missing, 0 when reached, null when there is no offer
    freeLeft: function () {
      var over = G.freeDeliveryOver, sum = Store.total().sum;
      return !over ? null : sum > over ? 0 : Math.max(1, over - sum);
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
    // A scent marked "stock":false in products.js is shown with an X and cannot be ordered.
    scentOut: function (s) { return !!s && s.stock === false; },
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
        return n + Store.linePrice(p, i.qty);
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

  // Pack sizes written only in English get an Arabic version (30 ml -> 30 مل).
  // A sizeAr written in products.js always wins.
  function sizeAr(size) {
    function count(n, word) { return n + " " + word + (n > 10 && n < 100 ? "ًا" : ""); } // 30 قرصًا, 100 قرص
    var s = size
      .replace(/^(\d+) strip x (\d+) tablets$/i, function (_, a, b) { return (a === "1" ? "شريط " : a + " شرائط × ") + count(b, "قرص"); })
      .replace(/^(\d+) sachets × (\d+) g$/i, "$1 أكياس × $2 جم")
      .replace(/^(\d+) g pouch$/i, "كيس $1 جم")
      .replace(/(\d) ?droppers/i, "$1 أمبولات")
      .replace(/(\d) ?ml\b/gi, "$1 مل").replace(/(\d) ?kg\b/gi, "$1 كجم").replace(/(\d) ?g\b/gi, "$1 جم").replace(/(\d) ?L\b/g, "$1 لتر")
      .replace(/(\d) ?capsules/i, "$1 كبسولة").replace(/(\d+) ?tablets/i, function (_, n) { return count(n, "قرص"); }).replace(/(\d+) ?wipes/i, function (_, n) { return count(n, "منديل"); });
    return /[a-z]/i.test(s) ? "" : s;
  }
  window.GOOFY_PRODUCTS.forEach(function (p) {
    if (p.size && !p.sizeAr) { var a = sizeAr(p.size); if (a !== p.size) p.sizeAr = a; }
  });

  /* Search. Customers write brand names in Arabic letters, skip the hamza, and say "اكل قطط".
     SOUNDS: the Arabic spellings people use for a word in the product name or brand. Add more here. */
  var SOUNDS = {
    "royal": "رويال", "canin": "كانين كنين كانن", "virbac": "فيرباك فايرباك", "bravecto": "برافيكتو برافكتو",
    "zoetis": "زويتس زوتس", "simparica": "سيمباريكا سمباريكا", "trio": "تريو", "revolution": "ريفوليوشن ريفليوشن",
    "bestpet": "بست بيست بيت بستبيت بيستبيت", "purina": "بورينا", "felix": "فيليكس فلكس", "procat": "بروكات برو كات",
    "wanpy": "وانبي ونبي", "forvet": "فورفيت", "vetplus": "فيت بلس فيتبلس", "vetexpert": "فيت اكسبرت", "future": "فيوتشر",
    "omniguard": "اومني جارد اومنيجارد", "alpha": "الفا", "kiki": "كيكي", "mi": "مي", "gato": "جاتو", "candy": "كاندي", "cat": "كات",
    "legends": "ليجندز", "doodzy": "دودزي", "primigo": "بريميجو", "quinorin": "كوينورين كينورين", "effitix": "ايفيتكس افيتكس",
    "livisto": "ليفيستو لفيستو", "caninua": "كانينوا", "eva": "ايفا", "pharma": "فارما", "covalent": "كوفالنت", "cova": "كوفا", "foam": "فوم", "vetalix": "فيتاليكس فيتالكس", "petalax": "بيتالاكس بيتالكس", "waterless": "بدون ماء", "pronefra": "برونيفرا", "complivit": "كومبليفيت كومبليفت", "lunever": "لونيفر", "caninu": "كانينو", "otox": "اوتوكس", "pti": "بي تي اي", "vitara": "فيتارا",
    "urinary": "يوريناري", "renal": "رينال", "hairball": "هيربول", "kitten": "كيتن", "calciron": "كالسيرون", "mento": "مينتو", "fresh": "فريش",
    "samylin": "ساميلين", "bublo": "بوبلو", "shampoo": "شامبو", "spray": "سبراي بخاخ", "wipes": "مناديل وايبس", "litter": "رمل ليتر", "treat": "تريت تريتس"
  };
  var CAT_WORDS = {
    "dry-food": "dry food دراي فود اكل طعام جاف", "wet-food": "wet food ويت فود اكل طعام رطب باوتش",
    "supplements": "healthcare رعايه صحيه دواء ادويه علاج فيتامينات", "grooming": "grooming عنايه نظافه استحمام", "litter": "litter رمل ليتر"
  };
  var PET_WORDS = { dogs: "dog dogs كلب كلاب", cats: "cat cats قطه قطط", both: "dog dogs cat cats كلب كلاب قطه قطط" };
  function words(text) {
    return String(text || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .split(/[^a-z0-9\u0621-\u064A]+/).filter(Boolean)
      .map(function (w) { return w.length > 4 ? w.replace(/^(وال|بال|لل|ال)/, "") : w; });
  }
  function hasAll(list, terms) {
    return terms.every(function (t) { return list.some(function (w) { return w.indexOf(t) === 0; }); });
  }
  Store.search = function (list, query) {
    var terms = words(query);
    if (!terms.length) return list;
    function main(p) {
      if (!p._main) {
        var base = words([p.name, p.nameAr, p.brand, p.id].join(" "));
        var groups = ((window.GOOFY_GROUPS || {})[p.cat] || []).concat((window.GOOFY_FLAVOURS || {})[p.cat] || []).filter(function (g) { return g.items.indexOf(p.id) !== -1; })
          .map(function (g) { return g.name + " " + g.nameAr; }).join(" ");
        p._main = base.concat(words([base.map(function (w) { return SOUNDS[w] || ""; }).join(" "),
          CAT_WORDS[p.cat], PET_WORDS[p.pet], groups, Store.isBest(p) ? Store.bestWords : ""].join(" ")));
      }
      return p._main;
    }
    // Names, brands, categories first. Only when nothing fits there, look inside the descriptions.
    var hits = list.filter(function (p) { return hasAll(main(p), terms); });
    return hits.length ? hits : list.filter(function (p) { return hasAll(main(p).concat(words(p.desc + " " + p.descAr)), terms); });
  };

  // Brands page search: English or Arabic spelling, with or without spaces ("best pet", "bestpet", "بست بيت").
  Store.brandMatches = function (name, query) {
    var terms = words(query);
    if (!terms.length) return true;
    var base = words(name), all = base.slice();
    base.forEach(function (w) { all = all.concat(words(SOUNDS[w])); });
    return hasAll(all, terms) || base.join("").indexOf(terms.join("")) === 0;
  };

  // A product photo with no small version yet still shows: use the full photo instead.
  document.addEventListener("error", function (e) {
    var full = e.target.getAttribute && e.target.getAttribute("data-full");
    if (!full) return;
    e.target.removeAttribute("data-full");
    e.target.src = "assets/products/" + full;
  }, true);

  window.Store = Store;
})();
