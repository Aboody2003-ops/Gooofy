# Goofy Pet Shop website (draft v4)

A simple pet shop website with no server and no monthly platform fee. Customers pick Dogs or Cats (or a brand), then a category, add products to a cart, and send their order on WhatsApp. They can also request a home visit from a vet, which is also sent on WhatsApp.

## What is in the folder

| File | What it is |
|---|---|
| `index.html` | Home page |
| `shop.html` | Dogs / Cats shop, categories, search, sorting |
| `product.html` | One product page |
| `brands.html` | Brands (built automatically from your product list) |
| `cart.html` | Cart and "Send order on WhatsApp" |
| `book.html` | Book a Visit (home visit request sent on WhatsApp) |
| `faq.html`, `policies.html` | Info pages |
| `js/config.js` | **Your settings** (WhatsApp number, currency, opening hours, visit services and time slots, delivery and payment text) |
| `js/i18n.js` | **All the website sentences in English and Arabic** (edit the Arabic wording here) |
| `js/products.js` | **Your product list** (the only place you add products) |
| `css/style.css` | Colors and look (taken from the logo) |
| `assets/` | Logo files (goofy-logo.png is the header logo, favicon.png the tab icon). Put product photos in `assets/products/` and brand logos in `assets/brands/` |

## English and Arabic

Every page has a language button at the top ("العربية" / "English"). Arabic switches the whole site to right-to-left. The choice is remembered on the visitor's phone. You can also send a link that opens in Arabic by adding `?lang=ar`, for example `https://goofypetshop.com/?lang=ar`.

- Which language a first-time visitor sees: `defaultLang` in `js/config.js` (`"auto"` follows their phone, `"ar"` or `"en"` forces one).
- Light or dark colours for a first-time visitor: `defaultTheme` in `js/config.js` (`"auto"` follows their phone, `"light"` or `"dark"` forces one). The dark colours are at the end of `css/style.css`.
- Product names, descriptions and sizes: add `nameAr`, `descAr`, `sizeAr` next to the English ones in `js/products.js`. If you skip them, the English text shows on the Arabic site.
- Opening hours, delivery and payment text, service names and visit times also have Arabic versions in `js/config.js` (the lines ending in `Ar`).
- Menu, buttons and messages: `js/i18n.js`. The FAQ, policies and About pages have the English and Arabic text side by side in each HTML file.
- WhatsApp orders and visit requests are written in the language the customer is using.
- The shop name "Goofy Pet Shop" always stays in English, in both languages. The Arabic is simple standard Arabic written by Claude. Please have an Arabic speaker on the team read it, and tell us if you prefer Egyptian dialect for any part.

## Before launch: things to do

1. Open `js/config.js` and set `whatsapp` (digits only, for example `201001234567`), the currency, and the delivery and payment notes. Opening hours are set to "Every day, 2 PM to 10 PM". Also set the visit services and prices in `services` (prices show as "Price on request" until you enter a number), and check the three visit time slots.
2. Open `js/products.js` and add your real products by copying a product block.
3. Add product photos to `assets/products/` and write the file name in each product's `image` field.
4. Check the delivery, returns and payment wording in `faq.html`, `policies.html` and `js/config.js`.
5. Fill in the `[AREAS WE COVER]` answer in `faq.html`. Have a vet review every product with `vetReview: true` (medicines, supplements, anything with a health claim), and confirm local rules about selling veterinary products and advertising. Have a professional check the policy pages.

## How to add a product

Copy this block into `js/products.js`, add a comma after the previous block, and edit it:

```js
{ id: "dog-dry-001", pet: "dogs", cat: "dry-food", name: "Product name", brand: "Brand",
  price: 450, size: "2 kg", desc: "One or two sentences.", image: "dog-dry-001.jpg",
  stock: true, vetReview: false, sample: false },
```

**Brands:** type the brand the same way for every product of that brand (for example `"Royal Canin"`). The Brands page, the home page brand list and the brand filter on the shop page are built from this automatically. To show a logo instead of a letter, put the file in `assets/brands/` and add a line to `GOOFY_BRAND_LOGOS` in `js/products.js`.

Categories you can use for `cat`: `dry-food`, `wet-food`, `treats`, `supplements` (shown as "Healthcare"), `grooming`, `toys`, `accessories`, and `litter` (cats only). Set `stock: false` to show "Out of stock".

## How to publish (free, about 5 minutes)

**Easiest: Netlify Drop.** Go to app.netlify.com/drop, drag the whole `goofy-site` folder onto the page, and you get a live link. Later you can connect your own domain name. To update the site, drag the folder again.

**Alternative: GitHub Pages or Cloudflare Pages**, both free.

## Test it on your computer

Open `index.html` by double-clicking it. Everything works offline except the Google fonts (the site falls back to a standard font).

## Good to know (limits of this version)

- The cart is saved in each customer's own browser. There is no online payment and no stock counter; you confirm orders and payment on WhatsApp. When order volume grows, the same design can move to Shopify or WooCommerce.
- The product list is in a file, so only someone comfortable editing text should change it. If you prefer a dashboard for adding products, Shopify is the better choice.
- Visit requests are not confirmed until you reply. The form has no calendar of free slots, so you check your own schedule before confirming.
- Product photos come in two sizes so the site stays fast: the full photo in `assets/products/` (product page) and a small copy with the same name in `assets/products/card/` (shop cards). After adding a photo, or replacing one, run `python3 tools/photos.py your-photo.jpg` and write `your-photo.webp` as the image in `js/products.js`. If you skip this, the full photo is used on the cards, which works but loads slower. If you replace a photo, give it a new file name so visitors don't see the old one.
- Visitors' phones keep the css, js and photos (`_headers`), so pages open fast. After any change in `css/` or `js/`, raise the `?v=` number in all pages and in `css/style.css`, or returning visitors will not see the change.
- All `[BRACKETS]` are placeholders, not real information.

## Design update v5 (20 Dec 2026)

- New look: friendly and playful, still clearly vets. All new styles are at the end of `css/style.css` (delete that block to go back to the old look).
- Fonts: Fredoka for headings, big titles, buttons and prices; Figtree for reading text; Cairo for Arabic; Pacifico (Goofy signature) only for the Goofy name.
- Goofy dog and cat drawings live in `js/art.js` (drawn for this site, free to use anywhere, including social posts).
- Home: Dogs / Cats tiles moved up under the slider, new "How ordering works" strip, Flea and tick row no longer repeats Best sellers.
- Stars only show once a product has real reviews: add `rating: 4.8, reviews: 12` to that product in `js/products.js`.
- Dogs / Cats tiles use real photos in `assets/pets/` (free Unsplash License, commercial use allowed, no credit required): corgi by an Unsplash contributor (unsplash.com/photos/q4ISUQSjU9o), orange and white cat (unsplash.com/photos/m3aUz6JXrNk). Swap in your own pet photos any time with the same file names.
- Buttons have a pressed-down 3D effect, and the desktop menu has a highlight that glides between items.
