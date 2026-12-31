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
    m.content = mode === "dark" ? "#245A53" : "#4B978D";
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
