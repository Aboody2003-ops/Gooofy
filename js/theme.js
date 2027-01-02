/* Light / dark mode. Loaded in <head>, so the page opens in the right colours without a flash.
   The visitor's own choice (the moon / sun button) is remembered. Until they choose,
   defaultTheme in js/config.js decides. */
(function () {
  var KEY = "goofy_theme", root = document.documentElement;
  var device = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var start = (window.GOOFY || {}).defaultTheme;

  function saved() {
    try { var v = localStorage.getItem(KEY); return v === "dark" || v === "light" ? v : ""; } catch (e) { return ""; }
  }
  function current() {
    return saved() || (start === "auto" ? (device && device.matches ? "dark" : "light") : start === "dark" ? "dark" : "light");
  }
  function show(mode) {
    root.setAttribute("data-theme", mode);
    // Colour of the browser's own bar on phones
    var m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement("meta"); m.name = "theme-color"; document.head.appendChild(m); }
    m.content = mode === "dark" ? "#1F4F48" : "#4B978D";
    document.dispatchEvent(new CustomEvent("goofy:theme"));
  }
  window.Theme = {
    isDark: function () { return root.getAttribute("data-theme") === "dark"; },
    toggle: function () {
      var next = window.Theme.isDark() ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      show(next);
    }
  };
  show(current());
  // The phone switches by itself in the evening: follow it, unless the visitor chose
  if (device && device.addEventListener) device.addEventListener("change", function () { if (!saved()) show(current()); });
  // Another tab changed it, or the visitor came back with the back button
  window.addEventListener("storage", function (e) { if (e.key === KEY) show(current()); });
  window.addEventListener("pageshow", function (e) { if (e.persisted) show(current()); });
})();

/* One clean opening. The menu, the words in the visitor's language and the products are put in by the scripts after the page
   itself arrives. Without this, a refresh showed the page half-made for a moment: English words, no menu, another photo first.
   So nothing is drawn until the page is complete, and the browser keeps showing the page before it:
   "expect" does this in Chrome and Edge, the class "wait" (css/style.css) in the others. Whatever happens, it is shown after 2.5 seconds. */
(function () {
  var root = document.documentElement, hold = document.createElement("link"), done = false;
  hold.rel = "expect"; hold.setAttribute("blocking", "render"); hold.href = "#page-end"; // no such place in the page: it waits for the whole page
  document.head.appendChild(hold);
  root.classList.add("wait");
  function show() { if (!done) { done = true; coverUnderBar(); hold.remove(); root.classList.remove("wait"); } }

  /* iPhone: the page goes on behind Safari's floating address bar. Safari paints our bottom bar's colour there, but only about
     0.1 second after the page is shown, so the products flashed under the bar on every opening (Abdallah's video, 2 Jan 2027).
     Fixed things are not drawn there, so a plain piece of the page itself covers that place for the first second. */
  function coverUnderBar() {
    if (!(window.CSS && CSS.supports && CSS.supports("-webkit-touch-callout", "none"))) return; // iPhone and iPad only
    var bar = Array.prototype.filter.call(document.querySelectorAll(".bottom-bar, .buy-bar"), function (b) { return b.offsetHeight; })[0];
    if (!bar) return;
    var cover = document.createElement("div");
    cover.className = "bar-cover";
    function place() {
      cover.style.height = "0";
      var top = Math.round(bar.getBoundingClientRect().top + window.scrollY);
      cover.style.top = top + "px";
      cover.style.height = Math.max(0, Math.min(bar.offsetHeight + 200, root.scrollHeight - top)) + "px"; // never makes the page longer
    }
    function away() { cover.remove(); window.removeEventListener("scroll", place); window.removeEventListener("touchmove", away); }
    document.body.appendChild(cover);
    place();
    window.addEventListener("scroll", place, { passive: true }); // a refresh goes back to where the visitor was
    window.addEventListener("touchmove", away, { passive: true });
    setTimeout(away, 1000);
  }
  setTimeout(show, 2500);

  // The fonts of this language, asked for at once instead of after the page is laid out
  var fonts = window.I18N && window.I18N.isAr ? ["700 16px Alexandria", "400 16px Cairo", "16px Pacifico"] : ["600 16px Fredoka", "400 16px Figtree", "16px Pacifico"];
  var ready = document.fonts && document.fonts.load ? Promise.all(fonts.map(function (f) { return document.fonts.load(f, "a\u0623"); })) : Promise.resolve();

  // window, not document: this comes after the menu (js/components.js) and the words (js/i18n.js) are in
  window.addEventListener("DOMContentLoaded", function () {
    ready.then(show, show);
    setTimeout(show, 400); // slow connection: do not wait longer for the fonts
  });
})();
