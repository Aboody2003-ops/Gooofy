/* ============================================================
   LANGUAGES (English and Arabic)
   Every sentence the site shows is in the list below as
     "key": ["English text", "Arabic text"],
   To change a sentence, edit it here. Placeholders like {n} are filled in by the site.
   Product, category and service names live in products.js and config.js.
   ============================================================ */
(function () {
  var G = window.GOOFY || {};
  var KEY = "goofy_lang";

  // New Year look (newYear in js/config.js). While it is on, a text whose key ends in "@ny" replaces the usual one.
  var d = new Date(), ny = G.newYear || {};
  G.isNewYear = !!ny.on && d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2) <= ny.until;
  if (G.isNewYear) document.documentElement.classList.add("ny");

  var D = {
    /* ---- New Year texts (see newYear in config.js) ---- */
    "news.1@ny": ["🎉 Happy New Year from Goofy Pet Shop!", "🎉 سنة جديدة سعيدة من Goofy Pet Shop!"],
    "news.2@ny": ["New Year offer: 25% off your first home visit, for the first 10 bookings only", "عرض السنة الجديدة: خصم 25% على أول زيارة منزلية، لأول 10 حجوزات فقط"],
    "news.2s@ny": ["New Year offer: 25% off a home visit (first 10)", "عرض السنة الجديدة: خصم 25% على الزيارة (لأول 10)"],
    "ny.sticker": ["New Year\nOffer", "عرض\nالسنة\nالجديدة"],
    "hc.visit.p@ny": ["25% off first 10 visits", "خصم 25% لأول 10 زيارات"],
    "offer.visit.h@ny": ["New Year offer", "عرض السنة الجديدة"],

    /* ---- shared: header, footer, buttons ---- */
    "top.open": ["Open every day", "نعمل كل يوم"],
    "top.deliver": ["We deliver to all Cairo", "نوصّل لكل القاهرة"],
    "top.wa": ["WhatsApp: {n}", "واتساب: {n}"],
    "top.nonum": ["WhatsApp number coming soon", "رقم واتساب قريبًا"],
    "lang.other": ["العربية", "English"],
    "lang.aria": ["Switch to Arabic", "Switch to English"],
    "theme.dark": ["Dark mode", "الوضع الداكن"],
    "theme.light": ["Light mode", "الوضع الفاتح"],
    "brand.sub": ["PET SHOP", "PET SHOP"],
    "menu": ["Menu", "القائمة"],
    "nav.dogs": ["Dogs", "الكلاب"],
    "nav.cats": ["Cats", "القطط"],
    "nav.brands": ["Brands", "الماركات"],
    "nav.book": ["Book a Visit", "احجز زيارة"],
    "nav.contact": ["Contact", "تواصل معنا"],
    "search.label": ["Search products", "ابحث عن منتجات"],
    "search.ph": ["Search food, litter, shampoo...", "ابحث عن أكل، رمل، شامبو..."],
    "bar.label": ["Quick links", "روابط سريعة"],
    "bar.home": ["Home", "الرئيسية"],
    "bar.search": ["Search", "بحث"],
    "bar.cart": ["Cart", "السلة"],
    "bar.wa": ["WhatsApp", "واتساب"],
    "shop.more": ["Show more ({n} left)", "عرض المزيد (باقي {n})"],
    "shop.filter": ["Filter and sort", "فلتر وترتيب"],
    "shop.filter.done": ["Show products", "عرض المنتجات"],
    "cart.next": ["Continue to checkout", "إتمام الطلب"],
    "cart.sendshort": ["Send on WhatsApp", "أرسل على واتساب"],
    "cart.aria": ["Cart", "السلة"],
    "foot.shop": ["Shop", "المتجر"],
    "foot.visits": ["Home visits", "الزيارات المنزلية"],
    "foot.help": ["Help", "مساعدة"],
    "foot.contact": ["Contact", "تواصل معنا"],
    "foot.cart": ["Cart", "السلة"],
    "foot.faq": ["FAQ", "الأسئلة الشائعة"],
    "foot.shipping": ["Shipping", "الشحن"],
    "foot.returns": ["Returns", "الاسترجاع"],
    "foot.privacy": ["Privacy", "الخصوصية"],
    "foot.hours": ["{h}", "{h}"],
    "foot.tag": ["A pet shop run by vets, delivering across Cairo.", "متجر للحيوانات الأليفة يديره أطباء بيطريون، ونوصّل لكل القاهرة."],
    "foot.rights": ["All rights reserved.", "جميع الحقوق محفوظة."],
    "foot.terms": ["Terms of use", "شروط الاستخدام"],
    "foot.policies": ["All policies", "كل السياسات"],
    "foot.pay": ["We accept", "طرق الدفع"],
    "foot.cod": ["Cash on delivery", "الدفع عند الاستلام"],
    "foot.wallet": ["Mobile wallet", "المحفظة الإلكترونية"],
    "foot.area": ["Cairo, Egypt", "القاهرة، مصر"],
    "foot.follow": ["Follow us", "تابعنا"],
    "book.buddy": ["Excited to meet you!", "متحمسين نقابلكم!"],
    "news.label": ["Shop news", "أخبار المتجر"],
    "news.1": ["🎉 We're live! Goofy Pet Shop is now open", "🎉 افتتحنا! Goofy Pet Shop بقى أونلاين"],
    "news.2": ["25% off your first home visit, for the first 10 bookings only", "خصم 25% على أول زيارة منزلية لأول 10 حجوزات بس"],
    "news.2s": ["25% off your first home visit (first 10 only)", "خصم 25% على أول زيارة (لأول 10 بس)"],
    "news.3": ["We deliver to all Cairo, every day", "بنوصّل لكل القاهرة، كل يوم"],
    "cart.buddy": ["Are you sure you don't need anything else?", "متأكد إنك مش محتاج حاجة تانية؟"],
    "foot.note": ["Product information is general and does not replace a vet visit.", "معلومات المنتجات عامة ولا تغني عن زيارة الطبيب البيطري."],
    "wa.aria": ["Chat with us on WhatsApp", "تواصل معنا على واتساب"],
    "wa.label": ["WhatsApp", "واتساب"],
    "wa.hello": ["Hello Goofy Pet Shop, I have a question.", "مرحبًا Goofy Pet Shop، عندي استفسار."],
    "home": ["Home", "الرئيسية"],
    "dog.shop": ["Shop for Dogs", "تسوق للكلاب"],
    "cat.shop": ["Shop for Cats", "تسوق للقطط"],
    "pet.dogs": ["Dogs", "الكلاب"],
    "pet.cats": ["Cats", "القطط"],
    "pet.both": ["Dogs & Cats", "الكلاب والقطط"],

    /* ---- product cards and prices ---- */
    "card.add": ["Add to cart", "أضف إلى السلة"],
    "card.fav.add": ["Add to favorites", "أضف إلى المفضلة"],
    "card.fav.remove": ["Remove from favorites", "أزل من المفضلة"],
    "card.rating.none": ["No ratings yet", "لا توجد تقييمات بعد"],
    "card.oos": ["Out of stock", "غير متوفر"],
    "news.free": ["Free delivery on orders over {p}", "توصيل مجاني للطلبات فوق {p}"],
    "tip.free.left": ["Add over {p} more for free delivery", "ضيف بأكتر من {p} والتوصيل يبقى مجاني"],
    "tip.free.done": ["Free delivery is yours", "التوصيل بقى مجاني على طلبك"],
    "tip.save": ["You save {p}", "وفّرت {p}"],
    "tip.multi.h": ["Buy more, pay less", "خد أكتر وادفع أقل"],
    "tip.multi.1": ["1 piece", "قطعة واحدة"],
    "tip.multi.2": ["2 pieces", "قطعتين"],
    "tip.multi.3": ["3 pieces", "3 قطع"],
    "tip.multi.best": ["Best value", "الأوفر"],
    "tip.multi.save": ["Save {p}", "وفّر {p}"],
    "tip.suggest": ["You may also need", "ممكن تحتاج كمان"],
    "tip.p.delivery": ["We deliver to all Cairo", "بنوصّل لكل القاهرة"],
    "tip.p.free": ["Free over {p}", "مجاني للطلبات فوق {p}"],
    "tip.p.pay": ["Pay on delivery or by mobile wallet", "ادفع عند الاستلام أو بالمحفظة"],
    "tip.p.return": ["Returns within 3 days", "استرجاع خلال 3 أيام"],
    "tip.p.return2": ["For unopened, unused products", "للمنتجات المقفولة اللي ما استُعملتش"],
    "tip.added": ["Just added", "اتضاف دلوقتي"],
    "tip.close": ["Close", "إغلاق"],
    "tip.more": ["Keep shopping", "متابعة التسوق"],
    "toast.added": ["Added to cart", "تمت الإضافة إلى السلة"],
    "toast.fav.added": ["Added to favorites", "تمت الإضافة إلى المفضلة"],
    "toast.fav.removed": ["Removed from favorites", "تمت الإزالة من المفضلة"],
    "price.request": ["Price on request", "السعر عند الطلب"],
    "price.from": ["from {p}", "ابتداءً من {p}"],
    "price.cur": ["{n} EGP", "{n} ج.م"],
    "photo": ["Product photo", "صورة المنتج"],
    "photo.aria": ["Product photo placeholder", "مكان صورة المنتج"],
    "count.one": ["{n} product", "منتج واحد"],
    "count.many": ["{n} products", "{n} منتجات"],
    "count.two": ["{n} products", "منتجان"],
    "count.big": ["{n} products", "{n} منتجًا"],

    /* ---- page titles (browser tab) ---- */
    "t.home": ["Goofy Pet Shop | Food, treats, toys and more for dogs and cats", "Goofy Pet Shop | طعام ومكافآت وألعاب وأكثر للكلاب والقطط"],
    "t.shop": ["Shop for dogs and cats | Goofy Pet Shop", "تسوق للكلاب والقطط | Goofy Pet Shop"],
    "t.product": ["Product | Goofy Pet Shop", "منتج | Goofy Pet Shop"],
    "t.cart": ["Your cart | Goofy Pet Shop", "سلتك | Goofy Pet Shop"],
    "t.book": ["Book a visit | Goofy Pet Shop", "احجز زيارة | Goofy Pet Shop"],
    "t.brands": ["Brands | Goofy Pet Shop", "الماركات | Goofy Pet Shop"],
    "t.about": ["About the vets | Goofy Pet Shop", "عن الأطباء | Goofy Pet Shop"],
    "t.faq": ["FAQ | Goofy Pet Shop", "الأسئلة الشائعة | Goofy Pet Shop"],
    "t.policies": ["Shipping, returns and privacy | Goofy Pet Shop", "الشحن والاسترجاع والخصوصية | Goofy Pet Shop"],
    "d.home": ["Online pet shop for dog and cat food, treats, supplements, grooming, healthcare products, toys, accessories and cat litter, delivered to your home.", "متجر أونلاين لطعام ومكافآت ومنتجات عناية وألعاب وإكسسوارات وأسرّة ورمل للكلاب والقطط، يصلك إلى باب منزلك."],
    "d.shop": ["Dog and cat food, treats, supplements, grooming, healthcare products, toys, accessories and cat litter from Goofy Pet Shop.", "طعام ومكافآت ومنتجات عناية وألعاب وإكسسوارات وأسرّة ورمل للكلاب والقطط من Goofy Pet Shop."],
    "d.book": ["Book a veterinarian to visit your home for a check-up, vaccination, deworming or grooming. Request a time on WhatsApp.", "احجز طبيبًا بيطريًا ليزور منزلك للكشف أو التطعيم أو جرعة الديدان أو الاستحمام. اطلب الموعد عبر واتساب."],
    "d.brands": ["Browse pet food, treats, toys, accessories and more by brand at Goofy Pet Shop.", "تصفح طعام ومكافآت وألعاب وإكسسوارات وأكثر حسب الماركة في Goofy Pet Shop."],

    /* ---- home page ---- */
    "home.eyebrow": ["ONLINE PET SHOP", "متجر الحيوانات الأليفة أونلاين"],
    "home.h1": ["Who are we shopping for today?", "لمن نتسوق اليوم؟"],
    "home.lead": ["Pick your pet, pick a category, done. Food, treats, toys and care products, delivered to your home.", "اختر حيوانك الأليف ثم القسم، وانتهى الأمر. طعام ومكافآت وألعاب ومنتجات عناية تصلك إلى باب منزلك."],
    "home.logo": ["Goofy Pet Shop logo: a cartoon dog in a vet coat holding a stethoscope", "شعار Goofy Pet Shop: كلب كرتوني يرتدي معطف طبيب بيطري ويحمل سماعة"],
    "home.bypet": ["Shop by pet", "تسوق حسب الحيوان"],
    "home.seeall.dogs": ["See all dog products", "عرض كل منتجات الكلاب"],
    "home.seeall.cats": ["See all cat products", "عرض كل منتجات القطط"],
    "home.bybrand": ["Brands", "الماركات"],
    "home.allbrands": ["See all brands", "عرض كل الماركات"],
    "home.visit.h": ["A vet visit at home", "زيارة طبيب بيطري إلى منزلك"],
    "home.visit.cta": ["Book a Visit", "احجز زيارة"],
    "home.visit.p": ["Our veterinarians come to you. Choose a service and a time that suits you.", "أطباؤنا البيطريون يأتون إليك. اختر الخدمة والموعد المناسب لك."],
    "home.visit.btn": ["Book a visit", "احجز زيارة"],
    "home.popular": ["Popular right now", "الأكثر طلبًا الآن"],
    "hs.aria": ["Highlights", "أبرز العروض"],
    "hs.prev": ["Previous", "السابق"],
    "hs.next": ["Next", "التالي"],
    "hs2.eyebrow": ["PROTECT THEM", "احمِ حيوانك"],
    "hs2.h": ["Fleas and ticks? We have you covered.", "براغيث وقراد؟ عندنا الحل."],
    "hs2.p": ["Trusted brands for dogs and cats. Ask us on WhatsApp which one suits your pet.", "ماركات موثوقة للكلاب والقطط. اسألنا على واتساب عن المناسب لحيوانك."],
    "hs2.btn": ["Shop protection", "تسوق منتجات الحماية"],
    "hs3.eyebrow": ["HOME VISITS", "زيارات منزلية"],
    "hs3.h": ["A vet visit at your door.", "زيارة طبيب بيطري لباب بيتك."],
    "hs3.p": ["Vaccination, deworming, grooming and check-ups, done at home by our veterinarians.", "التطعيمات، وطرد الديدان، والعناية، والكشف العام في منزلك على يد أطبائنا البيطريين."],
    // Launch slides. The discount (25% / first 10 visits) is in hs5.* - change the text here if the offer changes.
    "hs4.script": ["Goofy Pet Shop", "Goofy Pet Shop"],
    "hs4.h": ["We're live!", "انطلقنا رسميًا!"],
    "hs4.p": ["Everything your pet needs, at your door.", "كل ما يحتاجه حيوانك الأليف، لباب بيتك."],
    "hs4.card": ["Where would you like to start?", "من أين تحب أن تبدأ؟"],
    "hs5.script": ["Launch offer", "عرض الإطلاق"],
    "hs5.h": ["Home visits", "زيارات منزلية"],
    "hs5.p": ["Vaccination, deworming, grooming and check-ups, done at home by our vets.", "التطعيمات وطرد الديدان والعناية والكشف العام في منزلك على يد أطبائنا."],
    "hs5.eyebrow": ["ENJOY", "استمتع بـ"],
    "hs5.pct": ["25%", "25%"],
    "hs5.off": ["OFF", "خصم"],
    "hs5.sub": ["on our first 10 home visits", "على أول 10 زيارات منزلية"],
    "hs5.pill": ["Limited slots available!", "الأماكن محدودة!"],
    "hs5.btn": ["Book yours now", "احجز الآن"],
    "hs6.script": ["Trusted brands", "ماركات موثوقة"],
    "hs6.h": ["Picked by vets", "اختيار الأطباء"],
    "hs6.p": ["Food, healthcare and grooming products chosen by our veterinarians.", "أغذية ومنتجات رعاية وعناية اختارها أطباؤنا البيطريون."],
    "hs6.btn": ["Shop all brands", "تسوق كل الماركات"],
    // Free delivery slide. {free} is the order total set in freeDeliveryOver, js/config.js.
    "hs7.script": ["On us", "على حسابنا"],
    "hs7.h": ["Free delivery", "توصيل مجاني"],
    "hs7.p": ["Everything your pet needs, brought to your door anywhere in Cairo.", "اطلب كل ما يحتاجه حيوانك الأليف، ونوصّله لباب بيتك في أي مكان في القاهرة."],
    "hs7.eyebrow": ["On orders over", "للطلبات فوق"],
    "hs7.big": ["{free} EGP", "{free} جنيه"],
    "hs7.btn": ["Start shopping", "ابدأ التسوق"],
    "free.rule": ["Delivery is free on shop orders over {free} EGP.", "التوصيل مجاني لطلبات المتجر فوق {free} جنيه."],
    "free.yes": ["Free! Your order is over {free} EGP. We confirm the delivery time with your order.", "مجاني! طلبك فوق {free} جنيه. نؤكد معك موعد التوصيل مع الطلب."],
    "free.time": ["All Cairo. We confirm the delivery time with your order.", "كل القاهرة. نؤكد معك موعد التوصيل مع الطلب."],
    "msg.free": ["Delivery: free (order over {free} EGP)", "التوصيل: مجاني (الطلب فوق {free} جنيه)"],
    "card.best": ["Best seller", "الأكثر مبيعًا"],
    "hc.visit": ["Vet visits at home", "زيارة منزلية لأليفك"],
    "hc.visit.p": ["Get 25% off: first 10 visits", "الحق خصم 25% لأول 10 زيارات"],
    "hc.visit.cta": ["Book your visit", "احجز زيارتك"],
    "hc.dogs.cta": ["Shop for your dog", "تسوق لكلبك"],
    "hc.cats.cta": ["Shop for your cat", "تسوق لقطتك"],
    "hc.visit.p2": ["Book a time that suits you", "احجز الموعد المناسب ليك"],
    "hc.dogs": ["All for your dog", "كل حاجة لكلبك"],
    "hc.dogs.p": ["Food, care and more", "أكل وعناية ومستلزمات"],
    "hc.cats": ["All for your cat", "كل حاجة لقطتك"],
    "hc.cats.p": ["Food, litter and care", "أكل ورمل وعناية"],
    "hc.free.p": ["On orders over {free} EGP", "للطلبات فوق {free} جنيه"],
    "hc.pick": ["What do you need today?", "محتاج إيه النهارده؟"],
    "hc.cat.dry-food": ["Dry food", "دراي فود"],
    "hc.cat.wet-food": ["Wet food", "ويت فود"],
    "hc.cat.care": ["Healthcare & Grooming", "الصحة والعناية"],
    "hc.cat.litter": ["Litter", "الرمل"],
    "hc.skin": ["Scratching a lot?", "بيهرش كتير؟"],
    "hc.skin.sub": ["Skin and coat shampoos", "شامبوهات للجلد والفرو"],
    "hc.skin.p": ["Shampoos and care for skin and coat. If the scratching goes on, let a vet take a look.", "شامبوهات وعناية للجلد والفرو. ولو الهرش مستمر، خلّي دكتور يكشف عليه."],
    "hc.skin.pick": ["Start with a shampoo", "ابدأ بالشامبو"],
    "hc.skin.cta": ["Shop shampoos", "تسوق الشامبوهات"],
    "ht.wet": ["Wet food", "ويت فود"],
    "ht.shampoo": ["Shampoos", "شامبوهات"],
    "ht.flea-tick": ["Flea & tick", "براغيث وقراد"],
    "ht.ears": ["Ear care", "العناية بالأذن"],
    "ht.dental": ["Dental care", "العناية بالأسنان"],
    "ht.vitamins": ["Vitamins", "فيتامينات"],
    "ht.fresh": ["Perfumes & wipes", "برفانات ومناديل"],
    "ht.aria": ["Shop by section", "تسوق حسب القسم"],
    "ht.dry": ["Dry food", "دراي فود"],
    "ht.litter": ["Cat litter", "رمل القطط"],
    "home.best": ["Best sellers", "الأكثر مبيعًا"],
    "home.offers": ["Offers", "العروض"],
    "offer.visit.h": ["Home vet visits", "زيارات بيطرية منزلية"],
    "offer.visit.p": ["25% off our first 10 home visits. Limited slots available.", "خصم 25% على أول 10 زيارات منزلية. الأماكن محدودة."],
    "offer.free.big": ["Free", "مجاني"],
    "offer.free.p": ["On shop orders over {free} EGP, anywhere in Cairo.", "لطلبات المتجر فوق {free} جنيه، في كل القاهرة."],
    "price.was": ["Before", "قبل الخصم"],
    "home.food": ["Dry and wet food", "دراي فود وويت فود"],
    "home.tick": ["Flea and tick protection", "الحماية من البراغيث والقراد"],
    "home.litter": ["Cat litter", "رمل القطط"],
    "home.shampoo": ["Shampoos", "شامبوهات"],
    "home.vitamins": ["Vitamins", "فيتامينات"],
    "home.daily": ["Teeth, ear and eye care", "العناية بالأسنان والأذن والعيون"],
    "home.young": ["For kittens and puppies", "للقطط والكلاب الصغيرة"],
    "how.h": ["How ordering works", "كيف تطلب"],
    "how.1h": ["Fill your cart", "املأ سلتك"],
    "how.1p": ["Pick food, care and grooming products for your pet.", "اختر الطعام ومنتجات الرعاية والعناية لحيوانك الأليف."],
    "how.2h": ["Send it on WhatsApp", "أرسل طلبك على واتساب"],
    "how.2p": ["Your order goes to us in one message. We confirm it with you.", "يصلنا طلبك في رسالة واحدة، ونؤكده معك."],
    "how.3h": ["Pay when it arrives", "ادفع عند الاستلام"],
    "how.3p": ["We deliver anywhere in Cairo. Pay cash or by mobile wallet.", "نوصّل إلى أي مكان في القاهرة. ادفع نقدًا أو بالمحفظة الإلكترونية."],
    "mq.pause": ["Pause scrolling", "إيقاف الحركة"],
    "mq.play": ["Resume scrolling", "تشغيل الحركة"],
    "mq.left": ["Scroll products left", "تحريك المنتجات لليسار"],
    "mq.right": ["Scroll products right", "تحريك المنتجات لليمين"],

    /* ---- shop page ---- */
    "shop.title": ["Shop", "المتجر"],
    "shop.h.both": ["{pet}: {cat}", "{pet}: {cat}"],
    "shop.h.all.dogs": ["All products for dogs", "جميع منتجات الكلاب"],
    "shop.h.all.cats": ["All products for cats", "جميع منتجات القطط"],
    "shop.h.q": ["Results for \"{q}\"", "نتائج البحث عن \"{q}\""],
    "shop.t.dogs": ["Shop for dogs | Goofy Pet Shop", "تسوق للكلاب | Goofy Pet Shop"],
    "shop.t.cats": ["Shop for cats | Goofy Pet Shop", "تسوق للقطط | Goofy Pet Shop"],
    "shop.brandcrumb": ["Brands", "الماركات"],
    "shop.all.dogs": ["All products", "جميع المنتجات"],
    "shop.all.cats": ["All products", "جميع المنتجات"],
    "shop.list.all": ["All products", "كل المنتجات"],
    "shop.list.dogs": ["All dog products", "كل منتجات الكلاب"],
    "shop.list.cats": ["All cat products", "كل منتجات القطط"],
    "shop.soon": ["Coming soon", "قريبًا"],
    "shop.help.dogs": ["Not sure what your dog needs?", "لست متأكدًا مما يحتاجه كلبك؟"],
    "shop.help.cats": ["Not sure what your cat needs?", "لست متأكدًا مما تحتاجه قطتك؟"],
    "shop.help.p": ["Ask one of our vets on WhatsApp.", "اسأل أحد أطبائنا على واتساب."],
    "shop.help.btn": ["Chat with us", "تحدث معنا"],
    "shop.help.msg": ["Hello Goofy Pet Shop, I need help choosing a product.", "مرحبًا Goofy Pet Shop، أحتاج مساعدة في اختيار منتج."],
    "shop.search.label": ["Search in this list", "ابحث في هذه القائمة"],
    "shop.search.ph": ["Search products", "ابحث عن منتجات"],
    "shop.brand.label": ["Brand", "الماركة"],
    "shop.brand.all": ["All brands", "كل الماركات"],
    "shop.group.all": ["All", "الكل"],
    "care.pick": ["What are you looking for?", "ما الذي تبحث عنه؟"],
    "shop.group.label": ["Filter by type", "التصفية حسب النوع"],
    "shop.sort.label": ["Sort", "الترتيب"],
    "shop.sort.default": ["Sort: Default", "الترتيب: الافتراضي"],
    "shop.sort.low": ["Price: low to high", "السعر: من الأقل إلى الأعلى"],
    "shop.sort.high": ["Price: high to low", "السعر: من الأعلى إلى الأقل"],
    "shop.sort.name": ["Name A to Z", "الاسم أبجديًا"],
    "shop.empty.h": ["Nothing here yet", "لا يوجد شيء هنا بعد"],
    "shop.empty.p": ["We are adding products. Ask us on WhatsApp and we will check what we can get for you.", "نضيف منتجات جديدة. اسألنا على واتساب وسنتحقق مما يمكننا توفيره لك."],
    "shop.empty.btn": ["Ask on WhatsApp", "اسأل على واتساب"],
    "shop.empty.msg": ["Hello Goofy Pet Shop, I am looking for a product.", "مرحبًا Goofy Pet Shop، أبحث عن منتج."],

    /* ---- product page ---- */
    "prod.description": ["Description", "الوصف"],
    "prod.related": ["You may also like", "قد يعجبك أيضًا"],
    "prod.for": ["For", "مناسب لـ"],
    "prod.category": ["Category", "الفئة"],
    "prod.brand": ["Brand", "الماركة"],
    "prod.scents": ["Choose a scent", "اختر الرائحة"],
    "prod.scent.need": ["Please choose a scent first", "اختر الرائحة أولًا"],
    "prod.scent.out": ["{s} is out of stock right now. Please choose another scent.", "رائحة {s} غير متوفرة حاليًا. اختر رائحة أخرى."],
    "scent.out.aria": ["{s}, out of stock", "{s}، غير متوفر"],
    "scent.out.badge": ["Out of stock", "غير متوفر"],
    "cart.scent.out": ["This scent is out of stock. Remove this item to continue.", "هذه الرائحة غير متوفرة. احذف المنتج للمتابعة."],
    "card.scent": ["Choose a scent", "اختر الرائحة"],
    "scents.count": ["{n} scents", "{n} روائح"],
    "scent.label": ["Scent: {s}", "الرائحة: {s}"],
    "cart.scent.pick": ["Scent not chosen. Remove this item and add it again with a scent.", "لم يتم اختيار الرائحة. احذف المنتج وأضفه مرة أخرى مع اختيار الرائحة."],
    "cart.err.scent": ["Please choose a scent for every item that has scents.", "اختر الرائحة لكل منتج له أكثر من رائحة."],
    "prod.size": ["Pack size", "حجم العبوة"],
    "prod.label.note": ["Check the package for complete product information and usage instructions.", "راجع العبوة للاطلاع على معلومات المنتج كاملة وتعليمات الاستخدام."],
    "prod.missing": ["We could not find that product", "لم نجد هذا المنتج"],
    "prod.removed": ["It may have been removed.", "ربما تمت إزالته."],
    "prod.back": ["Back to the shop", "العودة إلى المتجر"],
    "prod.vet": ["For health questions about your pet, talk to a veterinarian first. This product does not replace a vet visit.", "لأي استفسار صحي عن حيوانك الأليف، استشر طبيبًا بيطريًا أولًا. هذا المنتج لا يغني عن زيارة الطبيب البيطري."],
    "prod.dec": ["Decrease quantity", "تقليل الكمية"],
    "prod.inc": ["Increase quantity", "زيادة الكمية"],
    "prod.oos": ["Out of stock. Ask us on WhatsApp when it will be back.", "غير متوفر حاليًا. اسألنا على واتساب عن موعد توفره."],
    "prod.more": ["More in {cat}", "المزيد من {cat}"],

    /* ---- cart ---- */
    "cart.h": ["Your cart", "سلتك"],
    "cart.crumb": ["Cart", "السلة"],
    "cart.empty": ["Your cart is empty", "سلتك فارغة"],
    "cart.empty.p": ["Pick your pet to start shopping.", "اختر حيوانك الأليف لتبدأ التسوق."],
    "cart.remove": ["Remove", "إزالة"],
    "cart.clear": ["Clear cart", "إفراغ السلة"],
    "cart.clear.confirm": ["Clear all items from your cart?", "هل تريد حذف كل المنتجات من السلة؟"],
    "cart.stock": ["Out of stock. Remove this item to continue.", "المنتج غير متوفر. احذفه للمتابعة."],
    "cart.err.stock": ["Your cart contains an out-of-stock item. Remove it before sending your order.", "تحتوي السلة على منتج غير متوفر. احذفه قبل إرسال الطلب."],
    "cart.dec": ["Decrease quantity of {n}", "تقليل كمية {n}"],
    "cart.inc": ["Increase quantity of {n}", "زيادة كمية {n}"],
    "cart.keep": ["Keep shopping", "متابعة التسوق"],
    "cart.send.h": ["Send your order", "أرسل طلبك"],
    "cart.total": ["Total", "الإجمالي"],
    "cart.delivery": ["Delivery:", "التوصيل:"],
    "cart.payment": ["Payment:", "الدفع:"],
    "f.name": ["Your name", "اسمك"],
    "f.phone": ["Phone number", "رقم الهاتف"],
    "f.addr": ["Delivery address", "عنوان التوصيل"],
    "f.note": ["Notes (optional)", "ملاحظات (اختياري)"],
    "cart.btn": ["Send order on WhatsApp", "أرسل الطلب عبر واتساب"],
    "cart.fine": ["Your order opens in WhatsApp for you to review and send. It is confirmed once we reply. We only use your details to deliver your order.", "يفتح طلبك في واتساب لتراجعه وترسله. يتم تأكيده بعد ردنا عليك. نستخدم بياناتك فقط لتوصيل طلبك."],
    "cart.err.fill": ["Please fill in your name, phone number and address.", "من فضلك اكتب اسمك ورقم هاتفك وعنوانك."],
    "err.nowa": ["The shop WhatsApp number is not set yet (see js/config.js).", "رقم واتساب المتجر لم يُضبط بعد (راجع js/config.js)."],
    "msg.order": ["New order - Goofy Pet Shop", "طلب جديد - Goofy Pet Shop"],
    "msg.total": ["Total: ", "الإجمالي: "],
    "msg.plus": [" (+ items on request)", " (+ منتجات بسعر عند الطلب)"],
    "msg.name": ["Name: ", "الاسم: "],
    "msg.phone": ["Phone: ", "الهاتف: "],
    "msg.addr": ["Address: ", "العنوان: "],
    "msg.notes": ["Notes: ", "ملاحظات: "],
    "msg.onreq": ["price on request", "السعر عند الطلب"],

    /* ---- book a visit ---- */
    "book.crumb": ["Book a visit", "احجز زيارة"],
    "book.h": ["Book a visit", "احجز زيارة"],
    "book.services": ["Services", "الخدمات"],
    "book.pet": ["Pet type", "نوع الحيوان"],
    "book.dog": ["Dog", "كلب"],
    "book.cat": ["Cat", "قطة"],
    "book.other": ["Other", "آخر"],
    "book.otherph": ["Type your pet, e.g. rabbit or bird", "اكتب نوع حيوانك، مثل أرنب أو طائر"],
    "book.area": ["Your address", "عنوانك"],
    "book.note": ["Anything we should know? (optional)", "هل هناك شيء تود إخبارنا به؟ (اختياري)"],
    "book.btn": ["Request visit on WhatsApp", "اطلب الزيارة عبر واتساب"],
    "book.fine": ["Our veterinarians come to your home. Your request opens in WhatsApp for you to review and send, and the visit is booked once we reply to confirm the day and time. For an emergency, contact an emergency vet clinic near you straight away.", "أطباؤنا البيطريون يأتون إلى منزلك. يفتح طلبك في واتساب لتراجعه وترسله، ويتم تأكيد الزيارة بعد ردنا عليك باليوم والموعد. في الحالات الطارئة، تواصل فورًا مع أقرب عيادة بيطرية للطوارئ."],
    "msg.visit": ["Visit request - Goofy Pet Shop", "طلب زيارة - Goofy Pet Shop"],
    "msg.services": ["Services: ", "الخدمات: "],
    "msg.pet": ["Pet: ", "الحيوان: "],

    /* ---- brands page ---- */
    "brands.crumb": ["Brands", "الماركات"],
    "brands.h": ["Brands", "الماركات"],
    "brands.p": ["Pick a brand to see all its products for dogs and cats.", "اختر ماركة لترى كل منتجاتها للكلاب والقطط."],
    "brands.search": ["Search by brand", "ابحث باسم الماركة"],
    "brands.none": ["No brand matches \"{q}\". Try another spelling.", "لا توجد ماركة باسم \"{q}\". جرّب كتابة الاسم بطريقة أخرى."],
    "brands.soon": ["Brands are coming soon", "الماركات قريبًا"],
    "brands.soon.p": ["Browse by pet in the meantime.", "تصفح حسب الحيوان في هذه الأثناء."],
    "brands.dogs": ["{n} for dogs", "{n} للكلاب"],
    "brands.cats": ["{n} for cats", "{n} للقطط"],

    /* ---- about page (short parts; the long text is written in about.html) ---- */
    "about.shopdogs": ["Shop for Dogs", "تسوق للكلاب"]
  };

  /* ---------- language choice ---------- */
  function pick() {
    var forced = null;
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "ar" || q === "en") forced = q;
    } catch (e) {}
    if (forced) { try { localStorage.setItem(KEY, forced); } catch (e) {} return forced; }
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) {}
    var d = G.defaultLang || "auto";
    if (d === "ar" || d === "en") return d;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("ar") === 0 ? "ar" : "en";
  }

  var lang, isAr, root = document.documentElement;
  function use(l) {
    lang = l;
    isAr = l === "ar";
    root.lang = l;
    root.dir = isAr ? "rtl" : "ltr";
    if (window.I18N) { I18N.lang = l; I18N.isAr = isAr; }
  }
  use(pick());

  /* Changing the language without opening the page again. Everything that fills a page is written as I18N.part(function () { ... }).
     A part runs when the page opens, and once more when the language changes: the page goes back to how it was written in the
     .html file, and the same parts fill it again in the other language. Nothing is asked from the server.
     Listeners on window, document and screen sizes, and timers that repeat, are taken off before the parts run again. */
  var parts = [], plain = null, bodyClass = "", undo = [], late = null, busy = false;
  var work = 0; // how long this phone needs to fill the page, in milliseconds
  var state = {}; // what a page wants to remember over the change, for example the quantity on a product page
  function tracked(fn) {
    var proto = EventTarget.prototype, listen = proto.addEventListener, every = window.setInterval;
    proto.addEventListener = function (type, f, o) {
      var on = this || window;
      if (on instanceof Node && on !== document) return listen.call(on, type, f, o);
      if (type === "DOMContentLoaded") {
        if (late) { late.push(f); return; }
        return listen.call(on, type, function () { tracked(f); }, o);
      }
      undo.push(function () { on.removeEventListener(type, f, o); });
      return listen.call(on, type, f, o);
    };
    window.setInterval = function (f, ms) { var id = every.call(window, f, ms); undo.push(function () { clearInterval(id); }); return id; };
    var start = performance.now();
    try { fn(); } finally { proto.addEventListener = listen; window.setInterval = every; work += performance.now() - start; }
  }
  function part(fn) {
    if (plain === null) {
      bodyClass = document.body.className;
      plain = Array.prototype.filter.call(document.body.children, function (el) { return el.tagName !== "SCRIPT"; }).map(function (el) { return el.outerHTML; }).join("\n");
    }
    parts.push(fn);
    tracked(fn);
  }

  // What the visitor typed or ticked stays
  function fields() { return Array.prototype.slice.call(document.querySelectorAll("#main input, #main textarea, #hq")); }
  function place(el) { return el.id || el.name + fields().filter(function (x) { return x.name === el.name; }).indexOf(el); }
  // The part of the page in front of the visitor stays in front, even when the words above it are longer or shorter
  function blocks() { return document.querySelectorAll("#main section, #main .card, #main .cart-row, #main .brand-tile"); }

  function rebuild(next) {
    var typed = {}, y = window.scrollY, spot = -1, off = 0, focus = document.activeElement && document.activeElement.id === "lang-btn";
    fields().forEach(function (el) { typed[place(el)] = /checkbox|radio/.test(el.type) ? el.checked : el.value; });
    if (y > 0) Array.prototype.some.call(blocks(), function (b, i) {
      var r = b.getBoundingClientRect();
      if (r.height && r.bottom > 140) { spot = i; off = r.top; return true; }
    });
    undo.splice(0).forEach(function (f) { f(); });
    use(next);
    document.body.className = bodyClass;
    document.body.innerHTML = plain;
    late = [];
    Object.defineProperty(document, "readyState", { value: "loading", configurable: true }); // the same order as when a page opens
    try {
      parts.forEach(tracked);
      apply(true);
      for (var i = 0; i < late.length; i++) tracked(late[i]);
    } finally { delete document.readyState; late = null; }
    fields().forEach(function (el) {
      var v = typed[place(el)];
      if (v === undefined) return;
      if (typeof v === "boolean") el.checked = v; else el.value = v;
    });
    document.dispatchEvent(new CustomEvent("goofy:lang"));
    var b = spot < 0 ? null : blocks()[spot];
    window.scrollTo({ top: b ? window.scrollY + b.getBoundingClientRect().top - off : y, behavior: "instant" });
    // Photos in view are already on the phone: draw them together with the words, so they do not blink
    Array.prototype.forEach.call(document.images, function (img) {
      var r = img.getBoundingClientRect();
      if (r.width && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth) { img.decoding = "sync"; }
    });
    var btn = focus && document.getElementById("lang-btn");
    if (btn) btn.focus({ preventScroll: true });
  }

  // The fonts of a language. Those of the other one are fetched quietly a little after the page opens, so the change has nothing to wait for.
  function fonts(ar) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all((ar ? ["700 16px Alexandria", "400 16px Cairo"] : ["600 16px Fredoka", "400 16px Figtree"]).map(function (f) { return document.fonts.load(f, ar ? "a\u0623" : "a"); })).catch(function () {});
  }
  window.addEventListener("load", function () {
    if (!(navigator.connection && navigator.connection.saveData)) setTimeout(function () { fonts(!isAr); }, 1500);
  });
  function pause(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  function change(next, wait) {
    if (busy || next === lang) return;
    busy = true;
    // The page is filled while the flag is still sliding, so both end together (the browser moves the flag by itself meanwhile).
    wait = Math.max(Math.min(wait, 70), wait - work);
    // Fonts that are still on their way get a little more time, not more.
    Promise.all([pause(wait), Promise.race([fonts(next === "ar"), pause(wait + 200)])]).then(function () {
      busy = false;
      var start = performance.now();
      try { rebuild(next); work = performance.now() - start; } catch (e) { location.reload(); } // never leave a half-made page
    });
  }
  // Back button: a page kept by the browser from before the language was changed
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (_) {}
    if (saved === "ar" || saved === "en") change(saved, 0);
  });

  // Ask for this language's two main fonts early, so the words do not change shape after the page shows.
  (isAr ? ["alexandria-arabic", "cairo-arabic"] : ["fredoka-latin", "figtree-latin"]).forEach(function (n) {
    var f = document.createElement("link");
    f.rel = "preload"; f.as = "font"; f.type = "font/woff2"; f.crossOrigin = "anonymous";
    f.href = "assets/fonts/" + n + ".woff2";
    document.head.appendChild(f);
  });

  function t(key, vars) {
    var e = (G.isNewYear && D[key + "@ny"]) || D[key];
    var s = e ? e[isAr ? 1 : 0] : key;
    s = s.split("{free}").join((G.freeDeliveryOver || 0).toLocaleString("en-US"));
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    }
    return s;
  }

  // Picks the Arabic field (name + "Ar") when the site is in Arabic and it exists.
  function loc(obj, field) {
    if (!obj) return "";
    if (isAr && obj[field + "Ar"]) return obj[field + "Ar"];
    return obj[field] == null ? "" : obj[field];
  }

  function products(n) {
    if (!isAr) return t(n === 1 ? "count.one" : "count.many", { n: n });
    if (n === 1) return t("count.one");
    if (n === 2) return t("count.two");
    return n <= 10 ? t("count.many", { n: n }) : t("count.big", { n: n });
  }

  function setLang(next, wait) { // wait: how long the button takes to slide, in milliseconds
    try { localStorage.setItem(KEY, next); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (u.searchParams.has("lang")) {
        u.searchParams.delete("lang");
        history.replaceState(null, "", u.pathname + u.search + u.hash);
      }
    } catch (e) {}
    change(next, wait || 0);
  }

  function apply(again) {
    var all = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };
    if (!G.freeDeliveryOver) all("[data-free]", function (el) { el.remove(); });
    all("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    all("[data-i18n-ph]", function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    all("[data-i18n-aria]", function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    all("[data-i18n-alt]", function (el) { el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"))); });
    // Long text written twice in the page: <div class="l-en"> and <div class="l-ar">.
    // Only the visible language keeps its anchor ids (so #shipping links work).
    all(".l-" + lang + " [data-id]", function (el) { el.id = el.getAttribute("data-id"); });
    var body = document.body;
    var tk = body && body.getAttribute("data-title");
    if (tk) document.title = t(tk);
    var dk = body && body.getAttribute("data-desc");
    if (dk) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", t(dk));
    }
    if (location.hash && again !== true) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { apply(); });
  else apply();

  window.I18N = { lang: lang, isAr: isAr, t: t, loc: loc, products: products, setLang: setLang, apply: apply, part: part, state: state };
})();
