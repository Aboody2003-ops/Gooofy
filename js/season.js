/* New Year look on the home page: party hats on the hero pets and on the drawn dog and cat, and the offer sticker.
   On / off and the end date: newYear in js/config.js. The colours and the lights are at the end of css/style.css. */
I18N.part(function () {
  if (!window.GOOFY.isNewYear) return;

  // One party hat. The middle of its base is at 0,0; it is 100 wide and about 130 tall.
  // "above": the outline of the head, for a pet whose hat sits behind it; the part below that line is hidden.
  function hat(id, a, b, x, y, size, turn, above) {
    return (above ? '<clipPath id="' + id + 'k"><path d="' + above + '"/></clipPath><g clip-path="url(#' + id + 'k)">' : "") +
      '<defs><clipPath id="' + id + 'c"><path d="M-50 0L-3 -116Q0 -121 3 -116L50 0Q0 24 -50 0Z"/></clipPath>' +
      '<linearGradient id="' + id + 'g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient>' +
      '<radialGradient id="' + id + 'p" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#FFFDF6"/><stop offset=".6" stop-color="#F3E3C0"/><stop offset="1" stop-color="#C9AE78"/></radialGradient>' +
      '<radialGradient id="' + id + 's"><stop offset="0" stop-color="#2A1608" stop-opacity=".5"/><stop offset="1" stop-color="#2A1608" stop-opacity="0"/></radialGradient></defs>' +
      '<g transform="translate(' + x + " " + y + ") rotate(" + turn + ") scale(" + size + ')">' +
      '<ellipse cx="2" cy="9" rx="62" ry="17" fill="url(#' + id + 's)"/>' +
      '<g clip-path="url(#' + id + 'c)"><rect x="-60" y="-130" width="120" height="160" fill="' + a + '"/>' +
      '<g fill="none" stroke="' + b + '" stroke-width="13"><path d="M-60 -2L60 -38M-60 -38L60 -74M-60 -74L60 -110M-60 34L60 -2"/></g>' +
      '<rect x="-50" y="-122" width="100" height="146" fill="url(#' + id + 'g)"/></g>' +
      '<path d="M-50 0Q0 24 50 0" fill="none" stroke="url(#' + id + 'p)" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 9"/>' +
      '<path d="M-50 0Q0 24 50 0" fill="none" stroke="#F3E3C0" stroke-width="8" stroke-linecap="round"/>' +
      '<circle cx="0" cy="-118" r="15" fill="url(#' + id + 'p)"/><circle cx="0" cy="-118" r="14.5" fill="none" stroke="#F3E3C0" stroke-width="6" stroke-dasharray="2 4"/></g>' + (above ? "</g>" : "");
  }

  // Still confetti around the pet: x, y pairs, drawn in the hero's own picture so it stays in place on every screen
  var PAPER = ["#F7C25C", "#FFF6E8", "#D9432F", "#8FD0C5"];
  function bits(list, size) {
    return list.map(function (p, i) {
      var c = PAPER[i % 4], at = 'transform="translate(' + p[0] + " " + p[1] + ") rotate(" + (i * 47) % 180 + ") scale(" + size + ')"';
      return i % 3 === 0 ? '<circle ' + at + ' r="8" fill="' + c + '"/>' :
        i % 3 === 1 ? '<rect ' + at + ' x="-5" y="-12" width="10" height="24" rx="2" fill="' + c + '"/>' :
        '<path ' + at + ' d="M-16 0Q-8 -12 0 0T16 0" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>';
    }).join("");
  }
  var TALL = [[60, 330], [150, 385], [50, 470], [800, 320], [725, 400], [815, 480], [640, 340], [235, 330]];
  // Only along the top of the wide picture: lower down they would touch the title and look like Arabic dots
  var WIDE = [[760, 90], [905, 95], [1040, 60], [1180, 120], [1290, 180], [1340, 60], [1860, 130], [1790, 50], [1985, 80], [2110, 120], [2260, 70], [2400, 130]];

  // For each hero: two hat colours, then x, y, size, turn on the phone picture (868 x 1363) and on the wide one (3200 x 860)
  var HEROES = {
    "hc-visit": ["#CC2F1E", "#F7C25C", [408, 396, 1.06, -15], [1579, 150, 1.05, -15]],
    "hc-dogs": ["#1F6A60", "#FFF0D2", [434, 372, 0.86, -4], [1597, 118, 0.86, -4]],
    "hc-cats": ["#E3A840", "#CC2F1E", [414, 418, 0.95, -22], [1580, 182, 0.84, -22]],
    "hc-skin": ["#E3A840", "#FFF0D2", [298, 446, 0.92, 5, "M0 0H868V451H370Q360 444 347 440Q334 434 320 434Q306 438 294 437Q280 433 267 434Q250 434 233 441Q220 444 210 452H0Z"],
      [1499, 237, 0.82, 5, "M0 0H3200V242H1562Q1554 236 1541 233Q1531 228 1520 228Q1508 231 1496 230Q1486 227 1475 228Q1460 228 1445 234Q1437 236 1430 242H0Z"]],
    "hc-delivery": ["#2F7D72", "#F7C25C", [403, 524, 1.15, -9], [1575, 294, 1, -9]]
  };
  var big = window.matchMedia("(min-width: 1200px)"); // same width as the wide photos in index.html
  Object.keys(HEROES).forEach(function (name) {
    var pic = document.querySelector("#hc-row ." + name + " picture"), h = HEROES[name];
    if (!pic) return;
    h.layer = function (wide) { return wide ? layer("ny-wide", "3200 860", h[3], WIDE, 0.8) : layer("ny-tall", "868 1363", h[2], TALL, 1.1); };
    function layer(cls, box, at, paper, size) {
      return '<svg class="ny-hero ' + cls + '" viewBox="0 0 ' + box + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + bits(paper, size) + hat(name + cls, h[0], h[1], at[0], at[1], at[2], at[3], at[4]) + "</svg>";
    }
    pic.insertAdjacentHTML("beforeend", h.layer(big.matches));
  });
  // Only the drawing for this screen is in the page (both, times the copies of the cards, made the home page slow to open).
  // When the window passes from one size to the other, it is changed in every card.
  function swap() {
    Object.keys(HEROES).forEach(function (name) {
      Array.prototype.forEach.call(document.querySelectorAll("#hc-row ." + name + " .ny-hero"), function (svg) { svg.outerHTML = HEROES[name].layer(big.matches); });
    });
  }
  if (big.addEventListener) big.addEventListener("change", swap);

  // "New Year Offer" sticker on the visit card (only while the 25% offer is on). Its text: "ny.sticker" in js/i18n.js
  var visit = document.querySelector("#hc-row .hc-visit");
  if (visit && window.GOOFY.visitOffer) visit.insertAdjacentHTML("beforeend", '<span class="ny-sticker" data-i18n="ny.sticker">' + window.I18N.t("ny.sticker") + "</span>");

  // The drawn dog and cat over "A vet visit at home"
  window.addEventListener("DOMContentLoaded", function () {
    [[".band .art-dog", "nyd", "#CC2F1E", "#F7C25C", 124, 42, 0.62, -6], [".band .art-cat", "nyc", "#E3A840", "#FFF0D2", 126, 62, 0.56, 6]].forEach(function (p) {
      var svg = document.querySelector(p[0]);
      if (svg) svg.insertAdjacentHTML("beforeend", '<g stroke="none">' + hat.apply(null, p.slice(1)) + "</g>");
    });
  });
});
