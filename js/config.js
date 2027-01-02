/* ============================================================
   GOOFY PET SHOP - SETTINGS
   Change the values below. You do not need to touch any other file
   for these.
   ============================================================ */
window.GOOFY = {
  name: "Goofy Pet Shop",

  // Language the site opens in for a first-time visitor:
  //   "auto" = Arabic if their phone/browser is set to Arabic, otherwise English
  //   "ar"   = always start in Arabic      "en" = always start in English
  // Visitors can switch at any time with the button at the top of every page.
  defaultLang: "auto",

  // Colours the site opens in for a first-time visitor:
  //   "auto" = dark if their phone/computer is set to dark mode, otherwise light
  //   "light" = always start light      "dark" = always start dark
  // Visitors can switch at any time with the moon / sun button at the top of every page.
  defaultTheme: "light",

  // WhatsApp number in international format, digits only, no + or spaces.
  // Example: "201001234567". Orders are sent to this number.
  whatsapp: "201551914463",
  // Best sellers: product ids, in the order they should appear in the home page strip.
  // These products also get the orange "Best seller" badge on every page, and
  // show up when someone searches for "best seller".
  // Chosen by Abdallah on 22 Dec 2026 (ids are in js/products.js).
  bestSellers: ["royal-canin-urinary-care-400g", "bravecto-1000", "royal-canin-urinary-so-2kg", "future-quinorin-spot-on-cat-1", "kiki-cat-lavender-5l", "zoetis-simparica-trio-22-44lb", "bestpet-adult-chicken-400g", "forvet-mento-fresh", "alpha-kittens-1kg", "mi-gato-jasmine-5l", "royal-canin-urinary-care-2kg", "kiki-cat-lavender-10l", "kiki-cat-baby-powder-5l", "kiki-cat-baby-powder-10l"],

  // Home page "Flea and tick protection" strip: every flea and tick product, for dogs and cats.
  // Out-of-stock products stay hidden here until they are back in stock.
  fleaTick: ["bravecto-1000", "future-quinorin-spot-on-cat-1", "zoetis-simparica-trio-22-44lb", "zoetis-revolution-cat-1dose", "zoetis-simparica-20-40kg", "zoetis-simparica-10-20kg", "virbac-effitix-10-20", "omniguard-flea-tick-spray", "future-quinorin-plus-1", "future-quinorin-spot-on-medium-dogs-1", "future-quinorin-spray-both-1", "bravecto-500", "zoetis-revolution-cat", "omniguard-antiparasitic-wipes", "zoetis-simparica-trio-2-5-5kg", "virbac-effitix-4-10", "future-quinorin-shampoo-1", "zoetis-revolution-dog-20-40lb-1dose", "bravecto-250", "future-quinorin-spot-on-small-dogs-1", "omniguard-shampoo", "zoetis-simparica-trio-20-40kg", "virbac-effitix-20-40", "future-quinorin-spray-dogs-1", "zoetis-revolution-dog-40-85lb-1dose", "future-quinorin-spot-on-large-dogs-1", "omniguard-flea-tick-spray-250ml", "bravecto-1400", "virbac-effitix-40-60", "zoetis-revolution-dog-20-40lb", "future-quinorin-shampoo-2", "zoetis-revolution-dog-40-85lb", "ixir-dropers-cat", "ixir-dropers-dog", "doodzy-foam-anti-ticks-fleas"],

  // Home page "Dry and wet food" strip: everyday food for dogs and cats, in this order.
  // Out-of-stock products stay hidden. Therapeutic diets are left out on purpose: a vet recommends those.
  homeFood: ["virbac-dog-adult-small-toy-1-5kg", "royal-canin-sterilised-37-2kg", "bestpet-adult-chicken-400g", "alpha-kittens-1kg", "virbac-dog-adult-large-medium", "purina-felix-chicken-jelly", "legends-kitten-1kg", "virbac-cat-adult-sterilised-1-5kg", "wanpy-creamy-tuna-shrimp-14g", "virbac-dog-baby-large-medium", "royal-canin-mother-baby-400g", "purina-friskies-chicken", "doodzy-cat-junior-1kg", "bestpet-kitten-chicken", "virbac-dog-adult-small-toy", "royal-canin-persian-pouch-85g"],

  // More home page strips (Abdallah, 2 Jan 2027): product ids in the order shown. Out-of-stock products stay hidden,
  // and an empty strip hides itself. Medicines a vet should recommend (ear drops for infection, antibacterial shampoo) are left out on purpose.
  homeLitter: ["kiki-cat-lavender-5l", "mi-gato-jasmine-5l", "candy-cat-lemon-5l", "kiki-cat-baby-powder-5l", "mi-gato-lavender-5l", "kiki-cat-cleany-5l", "mi-gato-baby-powder-5l"],
  homeShampoo: ["future-bublo-shampoo-scents-1", "cova-shampoo", "virbac-allermyl", "doodzy-marbella-dry-shampoo", "cova-foam-lavender", "vetalix-shampoo", "virbac-sebolytic", "omniguard-shampoo", "doodzy-foam-anti-ticks-fleas"],
  homeVitamins: ["primigo-az-canine", "primigo-az-feline", "vetexpert-vetaminex", "caninua-multivitamin-liquid", "forvet-vetoplex", "primigo-boost-feline", "primigo-boost-canine", "pti-immunomax-cat", "calciron-p", "livisto-promovit-pet", "calciron-t", "calfos-pet", "vetplus-complivit"],
  homeDaily: ["forvet-mento-fresh", "virbac-epiotic", "omniguard-eye-wipes", "virbac-vet-aquadent", "omniguard-ear-mite-drops", "vetexpert-caryodent", "vetexpert-eye-cleanser"],
  homeYoung: ["legends-kitten-1kg", "royal-canin-mother-baby-400g", "virbac-dog-baby-large-medium", "bestpet-kitten-chicken", "doodzy-cat-junior-1kg", "virbac-cat-kitten-pre-neutered", "alpha-kittens-1kg"],

  // Brand logos on the home page, in this order (names as in js/products.js). "See all brands" opens the rest.
  homeBrands: ["Royal Canin", "Virbac", "Legends", "Wanpy", "Purina", "Bestpet", "Kiki Cat", "Alpha"],

  // Offers section on the home page.
  // Launch offer card (25% off the first 10 home visits). Set to false once the 10 visits are booked.
  visitOffer: true,
  // New Year look: lights under the header, party hats, confetti, and the 25% visit offer named "New Year offer".
  // It ends by itself after the "until" date (year-month-day). To stop it earlier, set on to false.
  newYear: { on: true, until: "2027-01-15" },
  // Product offers: one line per product, with its id and the new lower price in EGP. Example:
  //   { id: "forvet-mento-fresh", price: 150 },
  // The site then shows the old price crossed out and uses the new price everywhere, including the
  // cart and the WhatsApp order. Delete the line to end the offer.
  offers: [
  ],

  // Sales tips (Abdallah, 31 Dec 2026). true = on, false = off. The free delivery ones use freeDeliveryOver in this file.
  tips: {
    freeDeliveryBar: true,    // progress bar in the cart ("add X more for free delivery")
    freeDeliveryNews: true,   // free delivery message in the strip at the top of every page
    promises: true,           // delivery, payment and returns lines under "Add to cart"
    drawer: true,             // the cart slides in after "Add to cart" and the + on product cards
    savings: true,            // old price and "you save" in the cart; shows only for products listed in offers
    // Suggestions inside the cart: product ids, best ones first. Everyday items only, no medicines. [] = off
    suggest: ["wanpy-creamy-tuna-shrimp-70g", "omniguard-grooming-wipes", "kiki-cat-lavender-5l", "omniguard-eye-wipes", "bestpet-adult-chicken-400g", "mi-gato-jasmine-5l", "omniguard-deodorizing-spray"],
    // Buy more, pay less: % off for 2 pieces and for 3 or more, on the product ids listed. Off until the discount is decided.
    multi: { two: 0, three: 0, ids: [] }
  },

  // Social pages shown as icons in the footer. Paste the full link, e.g. "https://facebook.com/yourpage".
  // Leave "" to hide that icon.
  facebook: "https://www.facebook.com/profile.php?id=61561441154354",
  instagram: "https://www.instagram.com/goofypetcare/",

  // Shown next to every price. (Assumption: change if you sell in another currency.)
  currency: "EGP",

  // Opening hours shown in the footer.
  hours: "Open every day",
  hoursAr: "نعمل كل يوم",

  // Home-visit services shown on the Book a Visit page and the home page.
  // The site does not show visit prices anywhere for now; price is kept for later.
  services: [
    { id: "checkup", name: "General check-up", nameAr: "كشف عام", price: null },
    { id: "vaccination", name: "Vaccination", nameAr: "التطعيم", price: null },
    { id: "deworming", name: "Deworming", nameAr: "جرعة الديدان", price: null },
    { id: "grooming", name: "Grooming", nameAr: "العناية والاستحمام", price: null }
  ],

  // Free delivery for shop orders above this total, in EGP. The home page slide, the cart, the WhatsApp
  // order, the FAQ and the policies all use this number. Set to 0 to end the offer everywhere.
  freeDeliveryOver: 2500,

  // Delivery and payment text shown in the cart. Edit to match reality.
  // (English text, then the same text in Arabic ending in "Ar".)
  deliveryNote: "All Cairo. Delivery fees and time are estimated and confirmed with your order.",
  deliveryNoteAr: "كل القاهرة. رسوم التوصيل ومدته تقديرية ونؤكدها معك مع الطلب.",
  paymentNote: "Cash on delivery or mobile wallet.",
  paymentNoteAr: "الدفع عند الاستلام أو بالمحفظة الإلكترونية."
};
