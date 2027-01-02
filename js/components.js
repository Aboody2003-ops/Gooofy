/* Header, footer, WhatsApp button, cart counter, product cards.
   Every page has <div id="site-header"></div> and <div id="site-footer"></div>. */
I18N.part(function () {
  var G = window.GOOFY, S = window.Store, T = window.I18N.t, C = window.GOOFY_CATEGORIES, ICONS = window.GOOFY_ICONS;
  var page = document.body.getAttribute("data-page") || "", tips = G.tips || {};

  function icon(slug, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[slug] || "") + "</svg>";
  }

  var ARROW = '<svg class="arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
  // The picture cards of a category (dry food, wet food, Healthcare & Grooming) for one pet, like the ones on the home page
  function groupCards(pet, slug) {
    return S.cardsFor(pet, slug).map(function (g) {
      var tile = typeof g.tile === "object" ? g.tile[pet] : g.tile;
      var group = g.slug === "all" && !window.GOOFY_CARDS[slug].page ? "" : "&amp;group=" + g.slug;
      return '<a class="ht" href="shop.html?pet=' + pet + "&amp;cat=" + slug + group + '"><img src="assets/home/card-' + tile + '.webp?v=2" alt="" width="534" height="960" loading="lazy"><b>' + S.esc(S.loc(g, "name")) + "</b></a>";
    }).join("");
  }

  function subLinks(pet) {
    return '<a class="sub-all" href="shop.html?pet=' + pet + '">' + S.esc(T("shop.all." + pet)) + "</a>" + C[pet].map(function (c) {
      // Pointing at a category with cards opens them beside the list
      var n = S.cardsFor(pet, c.slug).length;
      if (n) return '<div class="sub-care"><a href="shop.html?pet=' + pet + '&amp;cat=' + c.slug + '">' + S.esc(S.loc(c, "name")) + ARROW + '</a><div class="care-pop" style="--n:' + (n === 6 ? 3 : Math.min(n, 5)) + '">' + groupCards(pet, c.slug) + "</div></div>";
      return '<a href="shop.html?pet=' + pet + "&amp;cat=" + c.slug + '">' + S.esc(S.loc(c, "name")) + "</a>";
    }).join("");
  }

  // Every brand with a logo, shown when the visitor points at Brands. New brands appear here by themselves.
  function brandLinks() {
    var list = S.brands();
    // "See all brands" fills what is left of the last row (6 logos per row)
    return list.map(function (b) {
      return '<a class="home-brand-logo" href="' + S.brandUrl(b.name) + '" title="' + S.esc(b.name) + '" aria-label="' + S.esc(b.name) + '"><img src="' + S.esc(S.brandLogo(b.name)) + '" alt="" loading="lazy"></a>';
    }).join("") + '<a class="brand-pop-all" style="grid-column:span ' + (6 - list.length % 6) + '" href="brands.html">' + S.esc(T("home.allbrands")) + "</a>";
  }

  function hoursText() { return S.loc(G, "hours"); }
  var FAV_KEY = "goofy_favorites_v1";
  function favorites() {
    try { var ids = JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); return Array.isArray(ids) ? ids : []; }
    catch (_) { return []; }
  }

  // Small drawn flags for the language button (flag emoji do not show on Windows)
  var FLAG_EGYPT = '<svg class="flag" viewBox="0 0 30 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#fff" d="M0 0h30v30H0z"/><path fill="#CE1126" d="M0 0h30v10H0z"/><path fill="#111" d="M0 20h30v10H0z"/>' +
    '<path fill="#C09300" d="M15 10.7c.8 0 1.3.5 1.3 1.2 0 .3-.1.5-.3.8l3.2-.9c.3 2.2-.1 4.300-1.500 5.500l-1-.5.5 1.600h-4.400l.5-1.600-1 .5c-1.400-1.200-1.800-3.300-1.500-5.500l3.200.9c-.2-.2-.300-.5-.300-.8 0-.7.5-1.200 1.300-1.200z"/></svg>';
  var FLAG_UK = '<svg class="flag" viewBox="0 0 30 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#012169" d="M0 0h30v30H0z"/><path stroke="#fff" stroke-width="5.6" d="M0 0l30 30M30 0L0 30"/>' +
    '<path stroke="#C8102E" stroke-width="2" d="M-1 1l15 15M1 31l15-15M29-1L14 14M31 29L16 14"/><path stroke="#fff" stroke-width="9.600" d="M15 0v30M0 15h30"/><path stroke="#C8102E" stroke-width="5.600" d="M15 0v30M0 15h30"/></svg>';

  function header() {
    var cls = function (name) { return page === name ? ' aria-current="page"' : ""; };
    var e = S.esc;
    return '' +
      '<div class="topbar news" role="region" aria-label="' + e(T("news.label")) + '"><div class="wrap news-in">' +
        '<div class="news-track" data-news aria-live="off">' +
          '<p class="news-item is-on">' + e(T("news.1")) + '</p>' +
          '<p class="news-item"><span class="news-long">' + e(T("news.2")) + '</span><span class="news-short">' + e(T("news.2s")) + '</span></p>' +
          (tips.freeDeliveryNews && G.freeDeliveryOver ? '<p class="news-item">' + e(T("news.free", { p: S.price(G.freeDeliveryOver) })) + '</p>' : '') +
          '<p class="news-item">' + e(T("news.3")) + '</p>' +
        '</div>' +
      '</div></div>' +
      '<header class="site-header"><div class="wrap hdr">' +
        '<a class="brand" href="index.html"><img src="assets/goofy-logo-small.webp" alt="" width="58" height="58">' +
          '<span class="brand-text"><span class="brand-name">' + "Goofy" + '</span><span class="brand-sub">' + e(T("brand.sub")) + '</span></span></a>' +
        '<button class="menu-btn" aria-expanded="false" aria-controls="nav"><span>' + e(T("menu")) + '</span></button>' +
        '<nav id="nav" class="nav" aria-label="Main">' +
          '<div class="has-sub"><a class="pill" href="shop.html?pet=dogs"' + cls("dogs") + '>' + e(T("nav.dogs")) + '</a><div class="sub">' + subLinks("dogs") + '</div></div>' +
          '<div class="has-sub"><a class="pill" href="shop.html?pet=cats"' + cls("cats") + '>' + e(T("nav.cats")) + '</a><div class="sub">' + subLinks("cats") + '</div></div>' +
          '<div class="has-brands"><a class="plain" href="brands.html"' + cls("brands") + '>' + e(T("nav.brands")) + '</a><div class="brand-pop"><div class="brand-pop-in">' + brandLinks() + '</div></div></div>' +
          '<a class="plain" href="book.html"' + cls("book") + '>' + e(T("nav.book")) + '</a>' +
          '<a class="plain" href="' + S.waLink(T("wa.hello")) + '" target="_blank" rel="noopener">' + e(T("nav.contact")) + '</a>' +
        '</nav>' +
        '<form class="search" action="shop.html" method="get" role="search">' +
          '<label class="sr" for="hq">' + e(T("search.label")) + '</label>' +
          '<input id="hq" name="q" type="search" placeholder="' + e(T("search.ph")) + '">' +
        '</form>' +
        '<button type="button" class="theme-btn" id="theme-btn">' +
          '<svg class="moon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>' +
          '<svg class="sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg></button>' +
        '<button type="button" class="lang-btn" id="lang-btn" lang="' + (window.I18N.isAr ? "en" : "ar") + '" aria-label="' + e(T("lang.aria")) + '">' + '<span class="lb-coin">' + (window.I18N.isAr ? FLAG_UK : FLAG_EGYPT) + '</span><span class="lb-word">' + e(T("lang.other")) + '</span></button>' +
        '<a class="cart-btn" href="cart.html" aria-label="' + e(T("cart.aria")) + '">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>' +
          '<span class="count" data-cart-count>0</span></a>' +
      '</div></header>' + quickNav();
  }

  // Phones: Dogs, Cats, Brands and Book a Visit always in view under the search box,
  // and they stay on top while the visitor scrolls. Dogs and Cats open their categories.
  // Photo of each category: a file in assets/tiles/ (product cut out, transparent background, 144 x 144),
  // named after its product id. A category that is not listed shows its first product in stock.
  var TILE_PHOTOS = {
    dogs: { "dry-food": "alpha-adult-dogs-1kg", "wet-food": "royal-canin-recovery-100g", "care": "omniguard-shampoo" },
    cats: { "dry-food": "royal-canin-urinary-care-400g", "wet-food": "bestpet-adult-chicken-400g", "care": "primigo-boost-feline", "litter": "kiki-cat-lavender-5l" }
  };
  function quickNav() {
    var e = S.esc, now = new URLSearchParams(location.search);
    function pet(p) {
      return '<button type="button" class="qn-item' + (page === "shop" && now.get("pet") === p ? " is-here" : "") + '" data-qn="' + p + '" aria-expanded="false" aria-controls="qn-' + p + '">' + e(T("nav." + p)) +
        '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>';
    }
    function tile(href, src, label, cls, slug) {
      return '<a class="qn-tile' + (cls || "") + '" href="' + href + '"' + (slug ? ' data-qn-cat="' + slug + '" role="button" aria-expanded="false"' : "") + '><span><img src="' + e(src) + '" alt="" loading="lazy"></span><em>' + e(label) + (slug ? ARROW : "") + '</em></a>';
    }
    // The categories of one pet, with a photo each. The first tile shows everything for that pet.
    // Tapping a category that has picture cards drops them down here, small, without opening a page.
    function panel(p) {
      return '<div class="qn-panel ' + p + '" id="qn-' + p + '" hidden>' +
        tile("shop.html?pet=" + p, "assets/pets/" + (p === "dogs" ? "dog-corgi.webp" : "cat-orange.webp"), T("shop.all." + p), " qn-all") +
        C[p].map(function (c) {
          var href = "shop.html?pet=" + p + "&amp;cat=" + c.slug, cut = TILE_PHOTOS[p][c.slug];
          var drop = S.cardsFor(p, c.slug).length ? c.slug : "";
          if (cut) return tile(href, "assets/tiles/" + cut + ".webp", S.loc(c, "name"), " qn-cut", drop);
          var pick = window.GOOFY_PRODUCTS.filter(function (x) { return S.isFor(x, p) && S.inCat(x, c.slug) && x.stock && x.image; })[0];
          return tile(href, pick ? S.cardSrc(pick.image) : "assets/goofy-logo-small.webp", S.loc(c, "name"), "", drop);
        }).join("") + '<div class="qn-cards" hidden></div></div>';
    }
    return '<nav class="quick-nav" aria-label="' + e(T("bar.label")) + '"><div class="qn-row">' + pet("dogs") + pet("cats") +
      '<a class="qn-item' + (page === "brands" ? " is-here" : "") + '" href="brands.html">' + e(T("nav.brands")) + '</a>' +
      '<a class="qn-item qn-book" href="book.html">' + e(T("nav.book")) + '</a></div>' + panel("dogs") + panel("cats") + '</nav>';
  }

  // Phones: bar at the bottom of every page (hidden by CSS where the product or cart page shows its own bar)
  function bottomBar() {
    var e = S.esc;
    function item(tag, attrs, path, label, extra) {
      return '<' + tag + ' class="bb-item" ' + attrs + '><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg><span>' + e(label) + '</span>' + (extra || "") + '</' + tag + '>';
    }
    return '<nav class="bottom-bar" aria-label="' + e(T("bar.label")) + '">' +
      item("a", 'href="index.html"' + (page === "home" ? ' aria-current="page"' : ""), '<path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z"/>', T("bar.home")) +
      item("button", 'type="button" data-open-search', '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', T("bar.search")) +
      item("a", 'href="cart.html"', '<path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>', T("bar.cart"), '<span class="count" data-cart-count>0</span>') +
      item("a", 'class="bb-item bb-wa" href="' + S.waLink(T("wa.hello")) + '" target="_blank" rel="noopener"', '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.7a3.5 3.5 0 0 1-1.7-1.7l.7-.8-1-2z"/>', T("bar.wa")).replace('class="bb-item" class="bb-item bb-wa"', 'class="bb-item bb-wa"') +
      '</nav>';
  }

  function footer() {
    var e = S.esc;
    var ico = {
      wa: '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.7a3.5 3.5 0 0 1-1.7-1.7l.7-.8-1-2z"/>',
      fb: '<path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5z"/>',
      ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/>'
    };
    function social(href, key, label) {
      return '<a class="foot-social" href="' + e(href) + '" target="_blank" rel="noopener" aria-label="' + e(label) + '"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ico[key] + '</svg></a>';
    }
    var socials = social(S.waLink(T("wa.hello")), "wa", "WhatsApp") +
      (G.facebook ? social(G.facebook, "fb", "Facebook") : "") +
      (G.instagram ? social(G.instagram, "ig", "Instagram") : "");
    return '' +
      '<footer class="site-footer" id="contact"><div class="wrap foot">' +
        '<div class="foot-col wide"><a class="foot-logo" href="index.html"><img src="assets/goofy-logo-small.webp" alt="" width="64" height="64"><span class="foot-brand">' + e(S.loc(G, "name")) + '</span></a></div>' +
        '<div class="foot-col"><b>' + e(T("foot.shop")) + '</b><a href="shop.html?pet=dogs">' + e(T("nav.dogs")) + '</a><a href="shop.html?pet=cats">' + e(T("nav.cats")) + '</a><a href="brands.html">' + e(T("nav.brands")) + '</a><a class="foot-book" href="book.html">' + e(T("nav.book")) + '</a><a class="foot-cart" href="cart.html">' + e(T("foot.cart")) + '</a></div>' +
        '<div class="foot-col foot-visits"><b>' + e(T("foot.visits")) + '</b><a href="book.html">' + e(T("nav.book")) + '</a></div>' +
        '<div class="foot-col"><b>' + e(T("foot.help")) + '</b><a href="faq.html">' + e(T("foot.faq")) + '</a><a href="policies.html#shipping">' + e(T("foot.shipping")) + '</a><a href="policies.html#returns">' + e(T("foot.returns")) + '</a><a href="policies.html#privacy">' + e(T("foot.privacy")) + '</a><a class="foot-terms" href="policies.html#terms">' + e(T("foot.terms")) + '</a></div>' +
        '<div class="foot-col foot-contact"><b>' + e(T("foot.contact")) + '</b>' +
          '<div class="foot-socials" role="group" aria-label="' + e(T("foot.contact")) + '">' + socials + '</div>' +
          '<span>' + e(T("foot.hours", { h: hoursText() })) + '</span>' +
          '<span>' + e(T("foot.area")) + '</span></div>' +
      '</div>' +
      '<div class="wrap foot-pay"><span class="foot-pay-label">' + e(T("foot.pay")) + '</span><span class="pay-badge">' + e(T("foot.cod")) + '</span><span class="pay-badge">' + e(T("foot.wallet")) + '</span></div>' +
      '<div class="wrap foot-bottom"><div class="foot-legal"><span>&copy; ' + new Date().getFullYear() + ' ' + e(S.loc(G, "name")) + '. ' + e(T("foot.rights")) + '</span>' +
        '<nav class="foot-legal-links" aria-label="' + e(T("foot.help")) + '"><a href="policies.html#terms">' + e(T("foot.terms")) + '</a><a href="policies.html#privacy">' + e(T("foot.privacy")) + '</a><a href="policies.html#returns">' + e(T("foot.returns")) + '</a><a href="policies.html">' + e(T("foot.policies")) + '</a></nav></div>' +
        '<p class="foot-note">' + e(T("foot.note")) + '</p></div></footer>' +
      '<a class="wa-float" href="' + S.waLink(T("wa.hello")) + '" target="_blank" rel="noopener" aria-label="' + e(T("wa.aria")) + '">' +
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.8.7a3.5 3.5 0 0 1-1.7-1.7l.7-.8-1-2z"/></svg>' +
        '<span>' + e(T("wa.label")) + '</span></a>' +
      '<a class="cart-float" href="cart.html" aria-label="' + e(T("cart.aria")) + '">' +
        '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>' +
        '<span class="count" data-cart-count>0</span></a>' +
      bottomBar() +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
  }

  var C2 = {
    icon: icon,
    arrow: ARROW,
    groupCards: groupCards,
    card: function (p) {
      var link = "product.html?id=" + encodeURIComponent(p.id);
      var ctx = new URLSearchParams(location.search).get("pet");
      var saved = favorites().indexOf(p.id) !== -1;
      if (p.pet === "both" && (ctx === "dogs" || ctx === "cats")) link += "&pet=" + ctx;
      return '' +
        '<article class="card">' +
          '<div class="card-media"><a class="card-img" href="' + link + '">' + S.photo(p) + '</a>' +
            (S.isBest(p) ? '<span class="card-best">' + S.esc(T("card.best")) + '</span>' : '') +
            '<button type="button" class="card-fav' + (saved ? ' is-active' : '') + '" data-fav="' + S.esc(p.id) + '" aria-label="' + S.esc(T(saved ? "card.fav.remove" : "card.fav.add")) + '" title="' + S.esc(T(saved ? "card.fav.remove" : "card.fav.add")) + '" aria-pressed="' + (saved ? 'true' : 'false') + '"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/></svg></button>' +
            // Products with scents open the product page, so the visitor picks a scent first
            (p.stock ? (S.hasScents(p) ? '<a class="add" href="' + link + '" aria-label="' + S.esc(T("card.scent")) + '" title="' + S.esc(T("card.scent")) + '">' : '<button type="button" class="add" data-add="' + S.esc(p.id) + '" aria-label="' + S.esc(T("card.add")) + '" title="' + S.esc(T("card.add")) + '">') + '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>' + (S.hasScents(p) ? '</a>' : '</button>') : '') +
          '</div>' +
          '<span class="card-brand">' + S.esc(p.brand || "") + '</span>' +
          '<a class="card-name" href="' + link + '">' + S.esc(S.loc(p, "name")) + '</a>' +
          // Stars show only once a product has real reviews (add rating: 4.8, reviews: 12 in products.js)
          (p.rating ? '<div class="card-rating" aria-label="' + S.esc(p.rating + " / 5") + '"><span aria-hidden="true">★</span> ' + S.esc(String(p.rating)) + (p.reviews ? ' <small>(' + S.esc(String(p.reviews)) + ')</small>' : '') + '</div>' : '') +
          (S.loc(p, "size") ? '<span class="card-quantity">' + S.esc(S.loc(p, "size") + (S.hasScents(p) ? " · " + T("scents.count", { n: p.scents.filter(function (s) { return !S.scentOut(s); }).length }) : "")) + '</span>' : '') +
          '<div class="card-foot"><span class="price ' + (p.price == null ? "ask" : "has") + '">' + S.esc(S.price(p.price)) + '</span>' +
            S.wasPrice(p) +
            (!p.stock ? '<span class="oos">' + S.esc(T("card.oos")) + '</span>' : '') +
          '</div>' +
        '</article>';
    },
    toast: function (msg) {
      var t = document.getElementById("toast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(C2._t);
      C2._t = setTimeout(function () { t.classList.remove("show"); }, 2200);
    }
  };
  window.Components = C2;

  function updateCount() {
    var n = S.count();
    Array.prototype.forEach.call(document.querySelectorAll("[data-cart-count]"), function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function init() {
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if (h) h.innerHTML = header();
    if (h && G.isNewYear && page === "home") h.insertAdjacentHTML("afterend", '<div class="ny-lights" aria-hidden="true"></div>');
    if (f) f.innerHTML = footer();
    updateCount();

    var lb = document.getElementById("lang-btn");
    // A press slides the flag to the other side, where it becomes the other flag. Then the page changes language (js/i18n.js).
    if (lb) lb.addEventListener("click", function () {
      var ar = window.I18N.isAr, next = ar ? "en" : "ar";
      if (lb.classList.contains("go")) return;
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { window.I18N.setLang(next); return; }
      var coin = lb.querySelector(".lb-coin"), a = lb.getBoundingClientRect(), b = coin.getBoundingClientRect();
      lb.style.setProperty("--go", (ar ? -1 : 1) * Math.round(a.width - b.width - 2 * (ar ? a.right - b.right : b.left - a.left)) + "px");
      lb.style.setProperty("--coin", b.width + 5 + "px");
      coin.insertAdjacentHTML("beforeend", ar ? FLAG_EGYPT : FLAG_UK);
      lb.insertAdjacentHTML("beforeend", '<span class="lb-word lb-next" aria-hidden="true">' + (ar ? "العربية" : "English") + "</span>");
      void lb.offsetWidth;
      lb.classList.add("go");
      window.I18N.setLang(next, 200);
    });

    // Moon / sun button (js/theme.js)
    var tb = document.getElementById("theme-btn");
    function themeLabel() {
      var label = T(window.Theme.isDark() ? "theme.light" : "theme.dark");
      tb.setAttribute("aria-label", label);
      tb.title = label;
    }
    if (tb && window.Theme) {
      themeLabel();
      tb.addEventListener("click", window.Theme.toggle);
      document.addEventListener("goofy:theme", themeLabel);
    }

    // News strip: one message at a time, slides sideways every 4.5 s, pauses on hover
    var track = document.querySelector("[data-news]");
    if (track) {
      var items = track.querySelectorAll(".news-item"), cur = 0, paused = false;
      track.addEventListener("mouseenter", function () { paused = true; });
      track.addEventListener("mouseleave", function () { paused = false; });
      if (items.length > 1) setInterval(function () {
        if (paused || document.hidden) return;
        var old = items[cur]; cur = (cur + 1) % items.length; var nxt = items[cur];
        old.classList.remove("is-on"); old.classList.add("is-out");
        nxt.classList.remove("is-out"); nxt.classList.add("is-in");
        void nxt.offsetWidth; nxt.classList.remove("is-in"); nxt.classList.add("is-on");
        setTimeout(function () { old.classList.remove("is-out"); }, 600);
      }, 4500);
    }

    // Computers: while the page scrolls, a clear sheet lies over it, so the cards passing under the mouse do not
    // run their hover effects (each one redrew the page, and scrolling stuttered). It goes as soon as the scroll stops or the mouse moves.
    if (window.matchMedia && matchMedia("(hover: hover)").matches) {
      var sheet = document.createElement("div"), sheetTimer;
      sheet.className = "scroll-sheet"; sheet.hidden = true; sheet.setAttribute("aria-hidden", "true");
      document.body.appendChild(sheet);
      var lift = function () { clearTimeout(sheetTimer); sheet.hidden = true; };
      window.addEventListener("scroll", function () {
        sheet.hidden = false;
        clearTimeout(sheetTimer); sheetTimer = setTimeout(lift, 150);
      }, { passive: true });
      window.addEventListener("mousemove", function (e) { if (e.movementX || e.movementY) lift(); }, { passive: true });
    }

    // Get the brand logos as soon as the mouse reaches the menu, so they are ready when the brands open
    var menu = document.getElementById("nav");
    if (menu) menu.addEventListener("mouseenter", function () {
      Array.prototype.forEach.call(menu.querySelectorAll(".brand-pop img"), function (i) { i.loading = "eager"; });
    }, { once: true });

    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    if (btn && nav) {
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    // Phones: Dogs and Cats inside the menu open and close, so the menu stays short
    if (nav) nav.addEventListener("click", function (e) {
      var pill = e.target.closest(".has-sub > .pill");
      if (!pill || window.innerWidth > 960) return;
      e.preventDefault();
      var box = pill.parentNode, open = !box.classList.contains("open");
      Array.prototype.forEach.call(nav.querySelectorAll(".has-sub"), function (b) { b.classList.toggle("open", b === box && open); });
      pill.setAttribute("aria-expanded", open ? "true" : "false");
    });

    function closePanels(except) {
      Array.prototype.forEach.call(document.querySelectorAll("[data-qn]"), function (b) {
        var open = b === except && b.getAttribute("aria-expanded") !== "true";
        b.setAttribute("aria-expanded", open ? "true" : "false");
        document.getElementById("qn-" + b.getAttribute("data-qn")).hidden = !open;
      });
      dropCards(null);
    }
    // Phones: the small picture cards under the category that was tapped. Tapping it again closes them.
    function dropCards(tile) {
      var open = !!tile && tile.getAttribute("aria-expanded") !== "true";
      Array.prototype.forEach.call(document.querySelectorAll("[data-qn-cat]"), function (t) { t.setAttribute("aria-expanded", t === tile && open ? "true" : "false"); });
      Array.prototype.forEach.call(document.querySelectorAll(".qn-cards"), function (box) { box.hidden = true; });
      if (!open) return;
      var panel = tile.closest(".qn-panel"), drop = panel.querySelector(".qn-cards");
      drop.innerHTML = groupCards(panel.id.slice(3), tile.getAttribute("data-qn-cat"));
      drop.hidden = false;
      // As tall as the space above the bottom bar; the rest scrolls inside
      var bar = document.querySelector(".bottom-bar"), end = window.innerHeight - (bar ? bar.offsetHeight : 0);
      drop.style.maxHeight = Math.max(200, end - drop.parentNode.getBoundingClientRect().bottom + drop.offsetHeight) + "px";
      drop.scrollTop = 0;
    }
    document.addEventListener("click", function (e) {
      var q = e.target.closest("[data-qn]");
      if (q || !e.target.closest(".qn-panel")) closePanels(q);
      var cat = e.target.closest("[data-qn-cat]");
      if (cat && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); dropCards(cat); }
      if (e.target.closest("[data-open-search]")) {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.getElementById("hq").focus({ preventScroll: true });
      }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closePanels(null); });
    if (page === "shop") document.getElementById("hq").value = new URLSearchParams(location.search).get("q") || "";

    document.addEventListener("click", function (e) {
      var fav = e.target.closest ? e.target.closest("[data-fav]") : null;
      if (fav) {
        var id = fav.getAttribute("data-fav"), ids = favorites(), index = ids.indexOf(id), saved;
        if (index === -1) { ids.push(id); saved = true; } else { ids.splice(index, 1); saved = false; }
        try { localStorage.setItem(FAV_KEY, JSON.stringify(ids)); } catch (_) {}
        fav.classList.toggle("is-active", saved);
        fav.setAttribute("aria-pressed", saved ? "true" : "false");
        fav.setAttribute("aria-label", T(saved ? "card.fav.remove" : "card.fav.add"));
        fav.setAttribute("title", T(saved ? "card.fav.remove" : "card.fav.add"));
        C2.toast(T(saved ? "toast.fav.added" : "toast.fav.removed"));
        return;
      }
      var b = e.target.closest ? e.target.closest("[data-add]") : null;
      if (!b) return;
      S.add(b.getAttribute("data-add"), 1);
      // The cart slides in (js/tips.js), except on the cart page itself
      if (tips.drawer && window.Tips && page !== "cart") window.Tips.open(b.getAttribute("data-add"));
      else C2.toast(T("toast.added"));
    });
    document.addEventListener("goofy:cart", updateCount);
    navGlide(nav);
  }

  // Menu highlight that glides to whichever item the visitor points at, and rests on the current page
  function navGlide(nav) {
    if (!nav) return;
    var glide = document.createElement("span");
    glide.className = "nav-glide";
    glide.setAttribute("aria-hidden", "true");
    nav.appendChild(glide);
    var items = nav.querySelectorAll(":scope > .has-sub > .pill, :scope > .has-brands > .plain, :scope > .plain");
    var home = nav.querySelector('[aria-current="page"]');
    // On the shop page, rest on Dogs or Cats when one is chosen
    var pet = new URLSearchParams(location.search).get("pet");
    if (!home && page === "shop" && (pet === "dogs" || pet === "cats")) home = nav.querySelector('.pill[href="shop.html?pet=' + pet + '"]');
    function moveTo(el) {
      if (!el || window.innerWidth <= 960) { glide.classList.remove("on"); return; }
      var n = nav.getBoundingClientRect(), r = el.getBoundingClientRect();
      glide.style.width = r.width + "px";
      glide.style.height = r.height + "px";
      glide.style.transform = "translate(" + (r.left - n.left) + "px," + (r.top - n.top) + "px)";
      glide.classList.add("on");
    }
    Array.prototype.forEach.call(items, function (el) {
      el.addEventListener("mouseenter", function () { moveTo(el); });
      el.addEventListener("focus", function () { moveTo(el); });
    });
    nav.addEventListener("mouseleave", function () { moveTo(home); });
    nav.addEventListener("focusout", function (e) { if (!nav.contains(e.relatedTarget)) moveTo(home); });
    window.addEventListener("resize", function () { moveTo(home); });
    // Wait for the fonts so the first position is measured on the final text width
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      glide.style.transition = "none"; moveTo(home);
      requestAnimationFrame(function () { glide.style.transition = ""; });
    });
  }

  // On the real site /shop.html is sent on to /shop, one more trip to the server on every press (slow on a phone).
  // So a link loses its ".html" as soon as a finger, the mouse or the keyboard is on it. Opened from a folder or a test server, links stay as written.
  if (/(^|\.)goofypetshop\.com$/.test(location.hostname)) {
    var tidy = function (e) {
      var a = e.target.closest ? e.target.closest("a[href]") : null, h = a && a.getAttribute("href");
      if (h && /^[a-z]+\.html(?=[?#]|$)/.test(h)) a.setAttribute("href", h.replace(/^index\.html/, "./").replace(/^([a-z]+)\.html/, "$1"));
    };
    ["pointerover", "focusin", "click"].forEach(function (ev) { document.addEventListener(ev, tidy, true); });
    document.addEventListener("submit", function (e) {
      if (e.target.getAttribute("action") === "shop.html") e.target.setAttribute("action", "shop");
    }, true);
  }

  // Chrome and Edge: fetch a page as soon as a finger or the mouse is on its link, so it opens faster. Other browsers ignore this.
  if (!document.querySelector('script[type="speculationrules"]') && window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports("speculationrules")) {
    var ahead = document.createElement("script");
    ahead.type = "speculationrules";
    ahead.textContent = JSON.stringify({ prefetch: [{ where: { href_matches: "/*" }, eagerness: "moderate" }] });
    document.head.appendChild(ahead);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
});
