/* Sales tips: free delivery bar, buy more pay less, promises, suggestions, sliding cart.
   Every one is switched on or off in js/config.js (tips). Loaded on every page that shows products. */
I18N.part(function () {
  var G = window.GOOFY, S = window.Store, T = window.I18N.t, e = S.esc, tips = G.tips || {};

  function svg(path, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }
  var VAN = '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>';
  var PAY = '<rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>';
  var BACK = '<path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4"/>';
  var PLUS = '<path d="M12 5v14M5 12h14"/>';

  var added = ""; // the cart line that was added last, marked "Just added"
  function saving(p, qty) { return p.price == null ? 0 : S.lineBefore(p, qty) - S.linePrice(p, qty); }

  var Tips = {
    // 1. Free delivery progress
    freeBar: function () {
      var left = S.freeLeft();
      if (!tips.freeDeliveryBar || left == null) return "";
      var pct = Math.round((1 - left / G.freeDeliveryOver) * 100);
      return '<div class="free-bar' + (left ? "" : " done") + '" role="status"><p>' + svg(VAN, 20) + '<span>' + e(left ? T("tip.free.left", { p: S.price(left) }) : T("tip.free.done")) + '</span></p>' +
        '<div class="free-track"><i style="width:' + pct + '%"></i></div></div>';
    },
    // 3. Delivery, payment, returns
    promises: function () {
      if (!tips.promises) return "";
      function row(icon, a, b) { return '<li>' + svg(icon, 22) + '<span><b>' + e(a) + '</b>' + (b ? '<small>' + e(b) + '</small>' : '') + '</span></li>'; }
      return '<ul class="promises">' + row(VAN, T("tip.p.delivery"), G.freeDeliveryOver ? T("tip.p.free", { p: S.price(G.freeDeliveryOver) }) : "") +
        row(PAY, T("tip.p.pay")) + row(BACK, T("tip.p.return"), T("tip.p.return2")) + '</ul>';
    },
    // 4. Buy more, pay less
    multi: function (p) {
      if (!S.multiPct(p, 3)) return "";
      return '<section class="multi" role="group" aria-labelledby="multi-h"><b id="multi-h">' + e(T("tip.multi.h")) + '</b>' + [1, 2, 3].map(function (n) {
        var now = S.linePrice(p, n), before = p.price * n;
        return '<button type="button" class="multi-opt" data-multi="' + n + '" aria-pressed="' + (n === 1) + '"><i aria-hidden="true"></i><span class="multi-name">' + e(T("tip.multi." + n)) +
          (now < before ? '<em>' + e(T("tip.multi.save", { p: S.price(before - now) })) + '</em>' : '') + (n === 3 ? '<small>' + e(T("tip.multi.best")) + '</small>' : '') + '</span>' +
          '<span class="multi-price">' + e(S.price(now)) + (now < before ? '<s>' + e(S.price(before)) + '</s>' : '') + '</span></button>';
      }).join("") + '</section>';
    },
    // 6. Suggestions: for the pets in the cart, other categories first
    suggest: function () {
      var cart = S.cart().map(function (i) { return S.product(i.id); });
      var ids = cart.map(function (p) { return p.id; }), cats = cart.map(function (p) { return p.cat; });
      var pets = cart.map(function (p) { return p.pet; });
      var list = (tips.suggest || []).map(S.product).filter(function (p) {
        if (!p || !p.stock || p.price == null || ids.indexOf(p.id) !== -1) return false;
        return p.pet === "both" || pets.indexOf(p.pet) !== -1;
      });
      list = list.filter(function (p) { return cats.indexOf(p.cat) === -1; }).concat(list.filter(function (p) { return cats.indexOf(p.cat) !== -1; })).slice(0, 6);
      if (!cart.length || !list.length) return "";
      return '<section class="suggest"><h2>' + e(T("tip.suggest")) + '</h2><div class="suggest-row">' + list.map(function (p) {
        var link = "product.html?id=" + encodeURIComponent(p.id), label = e(T("card.add") + ": " + S.loc(p, "name"));
        return '<article class="suggest-card"><div class="suggest-img"><a href="' + link + '" tabindex="-1">' + S.photo(p) + '</a>' +
          (S.hasScents(p) ? '<a class="suggest-add" href="' + link + '" aria-label="' + label + '">' + svg(PLUS, 20) + '</a>'
            : '<button type="button" class="suggest-add" data-add="' + e(p.id) + '" aria-label="' + label + '">' + svg(PLUS, 20) + '</button>') + '</div>' +
          '<a class="suggest-name" href="' + link + '">' + e(S.loc(p, "name")) + '</a><b>' + e(S.price(p.price)) + '</b></article>';
      }).join("") + '</div></section>';
    },
    // 7. Old price and saving on one cart line, and for the whole cart
    was: function (p, qty) {
      var s = saving(p, qty);
      return s > 0 ? '<span class="line-was"><s>' + e(S.price(S.lineBefore(p, qty))) + '</s><em>' + e(T("tip.save", { p: S.price(s) })) + '</em></span>' : "";
    },
    saved: function () {
      var s = S.cart().reduce(function (n, i) { return n + saving(S.product(i.id), i.qty); }, 0);
      return s > 0 ? '<div class="sum-saved">' + e(T("tip.save", { p: S.price(s) })) + '</div>' : "";
    },
    // 5. Sliding cart
    open: function (id, scentId) {
      added = scentId ? id + "|" + scentId : id;
      if (!box) build();
      var wasOpen = box.open && !closing;
      draw();
      if (!wasOpen) slideIn();
      else box.querySelector(".drawer-body").scrollTo({ top: 0, behavior: "smooth" }); // added from the suggestions: show it
    }
  };

  var box, panel, closing = 0;

  function build() {
    box = document.createElement("dialog");
    box.id = "drawer";
    box.className = "drawer";
    box.setAttribute("aria-labelledby", "drawer-h");
    box.tabIndex = -1;
    box.innerHTML = '<div class="drawer-dim"></div><div class="drawer-in" tabindex="-1"></div>';
    panel = box.lastChild;
    document.body.appendChild(box);
    box.addEventListener("click", function (ev) {
      var t = ev.target, b = t.closest("[data-dqty]");
      if (t === box || t.closest(".drawer-dim, [data-close]")) { slideOut(); return; }
      if (b) S.setQty(b.getAttribute("data-dqty"), Math.min(20, +b.getAttribute("data-n")));
    });
    box.addEventListener("cancel", function (ev) { ev.preventDefault(); slideOut(); }); // Esc, or back on Android
    document.addEventListener("goofy:cart", function () { if (box.open) { if (S.count()) draw(); else slideOut(); } });
    swipe();
  }

  function slideIn() {
    clearTimeout(closing); closing = 0;
    if (!box.open) {
      // Nothing inside may take the focus while it is still off screen: phone browsers scroll to the focused
      // element, and the cart then seems to come from both sides. The dialog itself, always in place, takes it.
      panel.style.visibility = "hidden";
      box.showModal();
      box.focus({ preventScroll: true });
      panel.style.visibility = "";
    }
    // Let the browser draw the cart off screen first, then slide, so the first frames do not stutter
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (box.open && !closing) box.classList.add("show"); }); });
  }
  function slideOut() {
    if (closing || !box.open) return;
    panel.style.transform = "";
    box.classList.remove("show");
    closing = setTimeout(function () { closing = 0; box.close(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 340);
  }

  // Phones: drag the cart back to its side to close it
  function swipe() {
    var x, y, dx, drag, side;
    box.addEventListener("touchstart", function (ev) {
      drag = null; dx = 0;
      if (ev.touches.length > 1 || ev.target.closest(".suggest-row")) { drag = false; return; }
      x = ev.touches[0].clientX; y = ev.touches[0].clientY;
      side = document.documentElement.dir === "rtl" ? -1 : 1;
    }, { passive: true });
    box.addEventListener("touchmove", function (ev) {
      if (drag === false) {
        // Up and down scrolls the list, never the page behind it
        var list = ev.target.closest(".drawer-body");
        if (ev.cancelable && !(list && (list.scrollHeight > list.clientHeight || ev.target.closest(".suggest-row")))) ev.preventDefault();
        return;
      }
      var mx = (ev.touches[0].clientX - x) * side, my = Math.abs(ev.touches[0].clientY - y);
      if (drag === null) {
        if (Math.abs(mx) < 8 && my < 8) { if (ev.cancelable && !ev.target.closest(".drawer-body")) ev.preventDefault(); return; }
        drag = mx > my; // up and down is normal scrolling
        if (!drag) { if (ev.cancelable && !ev.target.closest(".drawer-body")) ev.preventDefault(); return; }
        box.classList.add("dragging");
      }
      ev.preventDefault();
      dx = Math.max(0, mx);
      panel.style.transform = "translateX(" + dx * side + "px)";
    }, { passive: false });
    function end() {
      if (!drag) return;
      drag = false;
      box.classList.remove("dragging");
      if (dx > 70) slideOut(); else panel.style.transform = "";
    }
    box.addEventListener("touchend", end);
    box.addEventListener("touchcancel", end);
  }

  function draw() {
    var body = panel.querySelector(".drawer-body"), top = body ? body.scrollTop : 0, row = panel.querySelector(".suggest-row"), left = row ? row.scrollLeft : 0;
    var bar = panel.querySelector(".free-track i"), width = bar && box.open ? bar.style.width : "";
    // Remember the + or - that was pressed, so it stays usable from the keyboard after the redraw
    var act = document.activeElement, key = act && panel.contains(act) && act.getAttribute("data-dqty"), more = key && act.hasAttribute("data-more");
    var t = S.total(), items = S.cart().slice().sort(function (a, b) { return (b.key === added) - (a.key === added); });
    panel.innerHTML = ('<header><h2 id="drawer-h">' + e(T("cart.h")) + ' <span class="count">' + S.count() + '</span></h2><button type="button" class="drawer-x" data-close aria-label="' + e(T("tip.close")) + '">' + svg('<path d="M6 6l12 12M18 6L6 18"/>', 24) + '</button></header>' +
      '<div class="drawer-body">' + Tips.freeBar() + items.map(function (i) {
        var p = S.product(i.id), sc = S.scent(p, i.scent), k = e(i.key), name = S.loc(p, "name");
        return '<div class="drawer-row"><div class="thumb">' + S.photo(sc ? { image: sc.image, name: name } : p) + '</div><div class="drawer-info"><b>' + e(name) + '</b>' +
          '<small>' + e([S.loc(p, "size"), sc && S.loc(sc, "name")].filter(Boolean).join(" · ")) + '</small>' + (i.key === added ? '<span class="just">' + svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14) + e(T("tip.added")) + '</span>' : '') +
          '<div class="drawer-foot"><div class="qty"><button type="button" data-dqty="' + k + '" data-n="' + (i.qty - 1) + '" aria-label="' + e(T("cart.dec", { n: name })) + '">&minus;</button><span>' + i.qty + '</span><button type="button" data-more data-dqty="' + k + '" data-n="' + (i.qty + 1) + '" aria-label="' + e(T("cart.inc", { n: name })) + '">+</button></div>' +
          '<b class="drawer-price">' + e(S.price(S.linePrice(p, i.qty))) + Tips.was(p, i.qty) + '</b></div></div></div>';
      }).join("") + Tips.suggest() + '</div>' +
      '<footer><div class="sum-line"><span>' + e(T("cart.total")) + '</span><span>' + e(S.price(t.sum)) + '</span></div>' + Tips.saved() +
      '<a class="btn green" href="cart.html">' + e(T("cart.next")) + '</a><button type="button" class="drawer-more" data-close>' + e(T("tip.more")) + '</button></footer>')
      .replace(/ loading="lazy" decoding="async"/g, ""); // photos must not blink when the quantity changes
    panel.querySelector(".drawer-body").scrollTop = top;
    if ((row = panel.querySelector(".suggest-row"))) row.scrollLeft = left;
    // The free delivery bar grows from where it was
    bar = panel.querySelector(".free-track i");
    if (bar && width) { var now = bar.style.width; bar.style.width = width; void bar.offsetWidth; bar.style.width = now; }
    if (key) {
      var again = Array.prototype.filter.call(panel.querySelectorAll("[data-dqty]"), function (b) { return b.getAttribute("data-dqty") === key && b.hasAttribute("data-more") === more; })[0];
      (again || panel).focus({ preventScroll: true });
    }
  }
  window.Tips = Tips;
});
