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

  // WhatsApp number in international format, digits only, no + or spaces.
  // Example: "201001234567". Orders are sent to this number.
  whatsapp: "201551914463",
  // Best sellers: product ids, in the order they should appear in the home page strip.
  // These products also get the orange "Best seller" badge on every page, and
  // show up when someone searches for "best seller".
  // Replace these with your real top sellers (ids are in js/products.js).
  bestSellers: ["royal-canin-cat-hairball", "virbac-effitix-10-20", "zoetis-simparica-trio-22-44lb", "bravecto-1000", "virbac-dog-adult-large-medium", "royal-canin-cat-digestive", "zoetis-revolution-cat", "forvet-deverm", "vetplus-synoquin-medium"],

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
  // Set price to a number when you decide it, e.g. price: 300.
  // While price is null the site shows "Price on request".
  services: [
    { id: "checkup", name: "General check-up at home", nameAr: "كشف عام في المنزل", price: null },
    { id: "vaccination", name: "Vaccination", nameAr: "التطعيم", price: null },
    { id: "deworming", name: "Deworming", nameAr: "جرعة الديدان", price: null },
    { id: "grooming", name: "Grooming", nameAr: "العناية والاستحمام", price: null }
  ],

  // Time choices on the Book a Visit form (kept inside your 2 PM to 10 PM hours).
  visitSlots: [
    { en: "2 PM to 5 PM", ar: "من 2 إلى 5 مساءً" },
    { en: "5 PM to 8 PM", ar: "من 5 إلى 8 مساءً" },
    { en: "8 PM to 10 PM", ar: "من 8 إلى 10 مساءً" }
  ],

  // Delivery and payment text shown in the cart. Edit to match reality.
  // (English text, then the same text in Arabic ending in "Ar".)
  deliveryNote: "All Cairo. Delivery fees and time are estimated and confirmed with your order.",
  deliveryNoteAr: "كل القاهرة. رسوم التوصيل ومدته تقديرية ونؤكدها معك مع الطلب.",
  paymentNote: "Cash on delivery or mobile wallet.",
  paymentNoteAr: "الدفع عند الاستلام أو بالمحفظة الإلكترونية."
};
