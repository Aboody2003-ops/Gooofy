/* Brief product highlights. Keep claims aligned with the product description and label.
   VetExpert reference pages: vetexpert.com/cat-products/nutraceuticals/bioprotect/
   vetexpert.com/dog-products/nutraceuticals/hepatiale-forte-liquid/
   vetexpert.com/cat-products/nutraceuticals/renalvet/ and vetexpert.com/cat-products/joints/arthrovet-complex/ */
(function () {
  var rules = [
    [/vetplus-synoquin/, ["Joint support|دعم المفاصل", "Tablet format|على هيئة أقراص", "Breed-specific formula|تركيبة حسب حجم السلالة"]],
    [/vetplus-coatex/, ["Skin support|دعم صحة الجلد", "Coat care|العناية بالفرو", "For cats & dogs|للقطط والكلاب"]],
    [/vetplus-samylin/, ["Liver support|دعم الكبد", "Nutritional supplement|مكمل غذائي", "Size-specific|حسب حجم الحيوان"]],
    [/vetplus-renate/, ["Kidney support|دعم وظائف الكلى", "For cats|للقطط", "Nutritional support|دعم غذائي"]],
    [/vetplus-cystaid/, ["Bladder support|دعم المثانة", "Urinary support|دعم المسالك البولية", "For cats|للقطط"]],
    [/vetplus-promax/, ["Digestive support|دعم الهضم", "Probiotic paste|معجون بروبيوتيك", "For dogs|للكلاب"]],
    [/vetexpert-vetaminex/, ["Multivitamins|فيتامينات متعددة", "Nutritional support|دعم غذائي", "For cats & dogs|للقطط والكلاب"]],
    [/virbac-cortavance/, ["Skin treatment|علاج للجلد", "Topical spray|بخاخ موضعي", "Dogs only|للكلاب فقط"]],
    [/calciron-p/, ["Vitamins & minerals|فيتامينات ومعادن", "With yeast|مع الخميرة", "Powder format|على هيئة بودرة"]],
    [/calciron-t/, ["Vitamins & minerals|فيتامينات ومعادن", "With yeast|مع الخميرة", "Tablet format|على هيئة أقراص"]],
    [/enjoynt/, ["Joint support|دعم المفاصل", "Tablet format|على هيئة أقراص", "Nutritional support|دعم غذائي"]],
    [/bravecto-/, ["Flea & tick control|مكافحة البراغيث والقراد", "Flea & tick prevention for 3 months|وقاية من البراغيث والقراد لمدة ٣ أشهر", "Chewable tablet|قرص قابل للمضغ"]],
    [/vetexpert-bioprotect/, ["Gut support|دعم الأمعاء", "Probiotic cultures|بكتيريا نافعة", "Prebiotic fibres|ألياف بريبايوتيك"]],
    [/vetexpert-hepatiale/, ["Liver support|دعم الكبد", "L-carnitine|إل كارنيتين", "Liquid format|على هيئة سائل"]],
    [/virbac-vet-aquadent/, ["Oral hygiene|نظافة الفم", "Fresh breath|نَفَس منعش", "Teeth & gums|الأسنان واللثة"]],
    [/vetexpert-renalvet/, ["Kidney support|دعم الكلى", "Phosphorus binding|ربط الفوسفور", "Twist-off capsules|كبسولات سهلة الفتح"]],
    [/vetexpert-arthrovet/, ["Joint support|دعم المفاصل", "Cartilage care|العناية بالغضاريف", "Glucosamine & chondroitin|جلوكوزامين وكوندرويتين"]],
    [/vetexpert-caryodent/, ["Oral care|العناية بالفم", "Enzymatic formula|تركيبة إنزيمية", "Toothpaste|معجون أسنان"]],
    [/vetexpert-eye-cleanser/, ["Eye cleansing|تنظيف العين", "For cats & dogs|للقطط والكلاب", "Eye care|العناية بالعين"]],
    [/vetexpert-hot-spot/, ["Hot spot care|العناية ببقع الجلد", "Topical spray|بخاخ موضعي", "Vet guidance|بإرشاد الطبيب البيطري"]],
    [/vetexpert-specialist-shampoo/, ["Skin care|العناية بالجلد", "Dermocosmetic shampoo|شامبو جلدي", "For cats & dogs|للقطط والكلاب"]],
    [/deverm/, ["Broad-spectrum deworming|طرد واسع النطاق للديدان", "Flavoured tablets|أقراص منكهة", "Dose based on weight|الجرعة حسب الوزن"]],
    [/virbac-effitix/, ["Flea & tick control|مكافحة البراغيث والقراد", "Protection for 4 weeks|حماية لمدة ٤ أسابيع", "Dogs only|للكلاب فقط"]],
    [/virbac-pyoderm/, ["Skin cleansing|تنظيف الجلد", "Chlorhexidine|كلورهيكسيدين", "Skin barrier care|دعم حاجز الجلد"]],
    [/virbac-sebolytic/, ["Greasy skin care|العناية بالجلد الدهني", "Skin cleansing|تنظيف الجلد", "Skin barrier care|دعم حاجز الجلد"]],
    [/virbac-allermyl/, ["Sensitive skin care|العناية بالجلد الحساس", "Soothing care|تهدئة الجلد", "Moisturising|ترطيب الجلد"]],
    [/virbac-easotic/, ["Ear treatment|علاج الأذن", "Ear drops|قطرات للأذن", "Dogs only|للكلاب فقط"]],
    [/virbac-epiotic/, ["Ear cleansing|تنظيف الأذن", "Deodorising care|تقليل الروائح", "Soothing care|تهدئة الأذن"]],
    [/zoetis-revolution-dog/, ["Flea & heartworm prevention|الوقاية من البراغيث وديدان القلب", "Protection for 1 month|حماية لمدة شهر", "For dogs|للكلاب"]],
    [/zoetis-revolution-cat/, ["Flea & heartworm prevention|الوقاية من البراغيث وديدان القلب", "Protection for 1 month|حماية لمدة شهر", "For cats|للقطط"]],
    [/zoetis-simparica-trio/, ["Flea & tick protection|حماية من البراغيث والقراد", "Heartworm & worm prevention|وقاية من ديدان القلب والديدان", "Protection for 1 month|حماية لمدة شهر"]],
    [/forvet-aura-cure/, ["Veterinary product|منتج بيطري", "Dropper format|عبوة قطّارة", "Vet guidance|بإرشاد الطبيب البيطري"]],
    [/forvet-diagen/, ["Digestive care|العناية بالهضم", "Diarrhea support|لدعم حالات الإسهال", "Vet guidance|بإرشاد الطبيب البيطري"]],
    [/ixir-dropers/, ["Flea & tick control|مكافحة البراغيث والقراد", "Lice control|مكافحة القمل", "Waterproof formula|تركيبة مقاومة للماء"]],
    [/forvet-healer/, ["Wound care|العناية بالجروح", "Topical spray|بخاخ موضعي", "For animals|للحيوانات"]],
    [/forvet-megamune/, ["Immune support|دعم المناعة", "Vitamins A, D, E, C|فيتامينات A وD وE وC", "With iron|مع الحديد"]],
    [/forvet-mento-fresh/, ["Dental care|العناية بالأسنان", "Fresh breath|نَفَس منعش", "Mouthwash|غسول للفم"]],
    [/forvet-omega-forte/, ["Coat care|العناية بالفرو", "Immune support|دعم المناعة", "Skeletal support|دعم الهيكل العظمي"]],
    [/forvet-prozyme/, ["Gut support|دعم الأمعاء", "Probiotics|بروبيوتيك", "Digestive enzymes|إنزيمات هاضمة"]],
    [/forvet-slider/, ["Hairball support|دعم التحكم بكرات الشعر", "With malt|مع المولت", "With taurine|مع التورين"]],
    [/forvet-vetadine/, ["Antiseptic care|عناية مطهّرة", "Iodine formula|تركيبة اليود", "Topical spray|بخاخ موضعي"]],
    [/forvet-vetoplex/, ["Vitamins & minerals|فيتامينات ومعادن", "Amino acids|أحماض أمينية", "Nutritional support|دعم غذائي"]],
    [/forvet-hydraven/, ["Labelled for allergies|مذكور للحساسية", "Tablet format|على هيئة أقراص", "Vet guidance|بإرشاد الطبيب البيطري"]],
    [/future-quinorin-plus/, ["Parasite control|مكافحة الطفيليات", "Topical solution|محلول موضعي", "Applied to skin|يوضع على الجلد"]],
    [/future-quinorin-spot-on/, ["Flea & tick control|مكافحة البراغيث والقراد", "Lice control|مكافحة القمل", "Spot-on format|نقط موضعية"]],
    [/future-quinorin-spray/, ["Flea & tick control|مكافحة البراغيث والقراد", "Lice control|مكافحة القمل", "Spray format|على هيئة بخاخ"]],
    [/future-verm-nill/, ["Intestinal parasite control|مكافحة الطفيليات المعوية", "Tablets for cats & dogs|أقراص للقطط والكلاب", "Vet-guided dosing|جرعة بإرشاد الطبيب"]],
    [/future-ultra-biotic/, ["Digestive support|دعم الهضم", "Gut health|دعم الأمعاء", "Synbiotic formula|تركيبة سينبيوتيك"]],
    [/future-alpha-derm-spray/, ["Wound care|العناية بالجروح", "Topical spray|بخاخ موضعي", "For cats & dogs|للقطط والكلاب"]],
    [/future-alpha-derm-plus/, ["Skin treatment|علاج للجلد", "Bacterial skin care|لعناية الالتهابات البكتيرية", "Topical formula|تركيبة موضعية"]],
    [/future-salmon-plus/, ["Skin support|دعم الجلد", "Heart support|دعم القلب", "Shiny coat|لمعان الفرو"]],
    [/future-multi-plus/, ["Vitamins & minerals|فيتامينات ومعادن", "Amino acids|أحماض أمينية", "Liver support|دعم الكبد"]],
    [/future-sipotal/, ["Blood parasite treatment|علاج طفيليات الدم", "Veterinary medicine|دواء بيطري", "For cats & dogs|للقطط والكلاب"]],
    [/future-sipocort/, ["Ear care|العناية بالأذن", "Wax removal|إزالة الشمع", "Itch relief|تخفيف الحكة"]],
    [/future-otodex/, ["Ear mite care|علاج عث الأذن", "Ear solution|محلول للأذن", "Dogs only|للكلاب فقط"]],
    [/future-ring-go/, ["Antifungal care|مضاد للفطريات", "Skin exfoliation|تقشير الجلد", "Inflammation care|العناية بالالتهاب"]],
    [/future-bublo-shampoo/, ["Gentle cleansing|تنظيف لطيف", "Coat nourishment|تغذية الفرو", "For cats & dogs|للقطط والكلاب"]],
    [/future-quinorin-shampoo/, ["Flea & tick control|مكافحة البراغيث والقراد", "Lice control|مكافحة القمل", "Shampoo format|على هيئة شامبو"]],
    [/future-bublo-perfume/, ["Light fragrance|رائحة خفيفة", "Pet freshening|إنعاش رائحة الحيوان", "External use|للاستخدام الخارجي"]],
    [/future-bublo-foam/, ["No-rinse cleansing|تنظيف دون شطف", "Foam formula|تركيبة رغوية", "For cats & dogs|للقطط والكلاب"]],
    [/future-dentello/, ["Oral care|العناية بالفم", "Hyaluronic acid|حمض الهيالورونيك", "Gel format|على هيئة جل"]],
    [/future-denta-pure/, ["Dental hygiene|نظافة الأسنان", "Daily oral care|عناية يومية بالفم", "Gel format|على هيئة جل"]],
    [/future-dento-plus/, ["Oral care|العناية بالفم", "Chlorhexidine|كلورهيكسيدين", "Gel format|على هيئة جل"]],
    [/omniguard-ear-mite/, ["Ear mite care|علاج عث الأذن", "Ear drops|قطرات للأذن", "Vet guidance|بإرشاد الطبيب البيطري"]],
    [/omniguard-eye-wipes/, ["Gentle eye cleaning|تنظيف لطيف للعين", "Wipe format|على هيئة مناديل", "For cats & dogs|للقطط والكلاب"]],
    [/omniguard-grooming-wipes/, ["Coat cleaning|تنظيف الفرو", "Between baths|بين مرات الاستحمام", "Wipe format|على هيئة مناديل"]],
    [/omniguard-shampoo/, ["Parasite control|مكافحة الطفيليات", "Shampoo format|على هيئة شامبو", "Coat cleansing|تنظيف الفرو"]],
    [/omniguard-flea-tick/, ["Flea & tick control|مكافحة البراغيث والقراد", "For cats & dogs|للقطط والكلاب", "Spray format|على هيئة بخاخ"]],
    [/omniguard-antiparasitic/, ["Parasite control|مكافحة الطفيليات", "Wipe format|على هيئة مناديل", "For cats & dogs|للقطط والكلاب"]],
    [/calfos-pet/, ["Calcium & phosphorus|كالسيوم وفوسفور", "With vitamins|مع الفيتامينات", "Chewable tablets|أقراص قابلة للمضغ"]],
    [/caninua-multivitamin/, ["Multivitamins|فيتامينات متعددة", "Mineral support|دعم بالمعادن", "Liquid format|على هيئة سائل"]],
    [/primigo-az/, ["Multivitamins|فيتامينات متعددة", "Chewable tablets|أقراص قابلة للمضغ", "Nutritional support|دعم غذائي"]],
    [/primigo-boost/, ["Supplement|مكمل غذائي", "Paste format|على هيئة معجون", "For pets|للحيوانات الأليفة"]],
    [/cova-foam/, ["No-rinse cleansing|تنظيف دون شطف", "Lavender scent|برائحة اللافندر", "Foam shampoo|شامبو رغوي"]],
    [/cova-shampoo/, ["Antifungal care|مضاد للفطريات", "Antibacterial care|مضاد للبكتيريا", "Shampoo format|على هيئة شامبو"]],
    [/otox-ear-drops/, ["Ear care|العناية بالأذن", "Ear drops|قطرات للأذن", "For cats & dogs|للقطط والكلاب"]],
    [/livisto-promovit/, ["Multivitamins|فيتامينات متعددة", "Minerals & amino acids|معادن وأحماض أمينية", "Daily supplement|مكمل يومي"]],
    [/pti-immunomax/, ["Supplement|مكمل غذائي", "For cats|للقطط", "Liquid format|على هيئة سائل"]],
    [/vitara-anti-diarrheal/, ["Digestive care|العناية بالهضم", "Diarrhea support|لدعم حالات الإسهال", "Liquid format|على هيئة سائل"]],
    [/royal-canin-kitten-gravy/, ["Kitten nutrition|تغذية للقطط الصغيرة", "In gravy|بالمرق", "Thin slices|شرائح رقيقة"]],
    [/royal-canin-kitten-jelly/, ["Kitten nutrition|تغذية للقطط الصغيرة", "In jelly|بالجيلي", "Thin slices|شرائح رقيقة"]],
    [/royal-canin-mother-baby/, ["Mother & kitten care|للأم والصغار", "Growth nutrition|تغذية للنمو", "Dry food|غذاء جاف"]],
    [/bestpet-adult-chicken-hairball/, ["Hairball care|العناية بكرات الشعر", "Chicken recipe|وصفة الدجاج", "In gravy|بالمرق"]],
    [/royal-canin-.*urinary-so/, ["Urinary tract support|دعم المسالك البولية", "Struvite dissolution|إذابة حصوات الستروفيت", "Reduced recurrence risk|تقليل خطر التكرار"]],
    [/royal-canin-.*urinary-care/, ["Urinary health|صحة المسالك البولية", "Mineral balance|توازن المعادن", "Daily nutrition|تغذية يومية"]],
    [/royal-canin-.*renal/, ["Kidney support|دعم وظائف الكلى", "Low phosphorus|فوسفور منخفض", "Appetite support|تشجيع الشهية"]],
    [/royal-canin-git-fibre/, ["Fibre-rich diet|غذاء غني بالألياف", "Bowel support|دعم حركة الأمعاء", "Vet diet|غذاء علاجي بيطري"]],
    [/royal-canin-.*gastrointestinal/, ["Digestive support|دعم الهضم", "Easy to digest|سهل الهضم", "Vet diet|غذاء علاجي بيطري"]],
    [/royal-canin-.*hepatic/, ["Liver support|دعم الكبد", "Tailored nutrition|تغذية مخصصة", "Antioxidants|مضادات أكسدة"]],
    [/royal-canin-ultra-light/, ["Weight care|العناية بالوزن", "In gravy|بالمرق", "Adult cats|للقطط البالغة"]],
    [/royal-canin-.*satiety/, ["Weight management|إدارة الوزن", "Satiety support|دعم الشبع", "Fibre-rich diet|غذاء غني بالألياف"]],
    [/royal-canin-.*hairball/, ["Hairball care|العناية بكرات الشعر", "Fibre support|دعم بالألياف", "Digestive passage|دعم المرور الهضمي"]],
    [/royal-canin-.*hair-skin/, ["Skin support|دعم الجلد", "Coat care|العناية بالفرو", "Daily nutrition|تغذية يومية"]],
    [/royal-canin-cat-dental/, ["Dental care|العناية بالأسنان", "Plaque control|تقليل البلاك", "Dry food|غذاء جاف"]],
    [/royal-canin-sensible/, ["Sensitive digestion|للهضم الحساس", "Daily nutrition|تغذية يومية", "Dry food|غذاء جاف"]],
    [/royal-canin-persian/, ["Persian cats|للقطط الشيرازية", "Adult nutrition|تغذية للبالغين", "Wet food|غذاء رطب"]],
    [/royal-canin-.*digestive/, ["Digestive care|العناية بالهضم", "Daily nutrition|تغذية يومية", "For cats|للقطط"]],
    [/royal-canin-.*sterilised/, ["Weight care|العناية بالوزن", "Controlled calories|سعرات مضبوطة", "Urinary support|دعم المسالك البولية"]],
    [/royal-canin-recovery/, ["Energy support|دعم الطاقة", "Easy to digest|سهل الهضم", "Soft mousse|موس ناعم"]],
    [/royal-canin-sensitivity/, ["Dietary sensitivity|دعم الحساسية الغذائية", "Chicken & rice|دجاج وأرز", "Wet diet|غذاء رطب"]],
    [/virbac-cat-kj/, ["Kidney support|دعم الكلى", "Joint support|دعم المفاصل", "Vet diet|غذاء علاجي بيطري"]],
    [/virbac-.*-g-digestive/, ["Digestive support|دعم الهضم", "Vet diet|غذاء علاجي بيطري", "Targeted nutrition|تغذية مخصصة"]],
    [/virbac-.*-w-weight/, ["Weight management|إدارة الوزن", "Diabetes support|دعم حالات السكري", "Vet diet|غذاء علاجي بيطري"]],
    [/virbac-.*-d-dermatology/, ["Skin support|دعم الجلد", "Coat care|العناية بالفرو", "Vet diet|غذاء علاجي بيطري"]],
    [/virbac-cat-u-dissolution/, ["Urinary crystals|دعم حالات بلورات البول", "Dissolution diet|غذاء للإذابة", "Prevention support|دعم الوقاية"]],
    [/virbac-cat-u-urinary/, ["Urinary support|دعم المسالك البولية", "Vet diet|غذاء علاجي بيطري", "For cats|للقطط"]],
    [/virbac-dog-k-kidney/, ["Kidney support|دعم الكلى", "Vet diet|غذاء علاجي بيطري", "For dogs|للكلاب"]],
    [/virbac-dog-a-hypoallergy/, ["Food intolerance care|دعم عدم تحمل الطعام", "Hydrolysed fish|بروتين سمك متحلل", "Vet diet|غذاء علاجي بيطري"]],
    [/virbac-cat-adult-sterilised/, ["Adult nutrition|تغذية للبالغين", "For neutered cats|للقطط المعقمة", "Dry food|غذاء جاف"]],
    [/virbac-cat-kitten-pre-neutered/, ["Kitten nutrition|تغذية للقطط الصغيرة", "Before neutering|قبل التعقيم", "Dry food|غذاء جاف"]],
    [/virbac-dog-adult-large-medium/, ["Adult nutrition|تغذية للكلاب البالغة", "Medium & large dogs|للكلاب المتوسطة والكبيرة", "Dry food|غذاء جاف"]],
    [/virbac-dog-adult-small-toy/, ["Adult nutrition|تغذية للكلاب البالغة", "Small & toy breeds|للسلالات الصغيرة", "Dry food|غذاء جاف"]],
    [/virbac-dog-baby-large-medium/, ["Puppy nutrition|تغذية للجراء", "Medium & large breeds|للسلالات المتوسطة والكبيرة", "Dry food|غذاء جاف"]]
  ];
  var flavours = [
    [/tuna.*shrimp/, "Tuna & shrimp|تونة وروبيان"], [/chicken.*crab/, "Chicken & crab|دجاج وسرطان البحر"],
    [/chicken.*shrimp/, "Chicken & shrimp|دجاج وروبيان"], [/cod.*shrimp/, "Cod & shrimp|قد وروبيان"],
    [/beef.*liver/, "Beef & liver|لحم بقري وكبد"], [/chicken.*liver/, "Chicken & liver|دجاج وكبد"],
    [/tuna.*anchovy/, "Tuna & anchovy|تونة وأنشوجة"], [/trout|greens/, "Trout & greens|تروت وخضار"],
    [/chicken/, "Chicken|دجاج"], [/salmon/, "Salmon|سلمون"], [/tuna/, "Tuna|تونة"],
    [/beef/, "Beef|لحم بقري"], [/lamb/, "Lamb|لحم ضأن"], [/turkey/, "Turkey|ديك رومي"],
    [/veal/, "Veal|لحم عجل"], [/duck/, "Duck|بط"]
  ];
  function icon(label, product, used) {
    var text = String(label || '').toLowerCase(), id = String(product && product.id || '').toLowerCase();
    used = used || {};
    var shapes = {
      insect: '<ellipse cx="12" cy="13" rx="3" ry="5"/><path d="M12 8V5m-3 5-3-2m9 2 3-2m-9 6-3 2m9-2 3 2M9 8 8 6m7 2 1-2M4 4l16 16"/>',
      shield: '<path d="M12 2 20 5v6c0 5-3.5 8-8 11-4.5-3-8-6-8-11V5zM8 12l3 3 5-6"/>',
      bone: '<path d="M7 8a2.7 2.7 0 1 0-3.8 3.8l9 9a2.7 2.7 0 1 0 3.8-3.8l-9-9zM7 8a2.7 2.7 0 1 1 3.8-3.8l9 9a2.7 2.7 0 1 1-3.8 3.8"/>',
      chicken: '<path d="M7 13c-2-2-1-5 2-6 2-1 4 0 5 2l2 2c2 0 4 2 4 4 0 2-2 4-4 4H9c-2 0-4-2-4-4 0-1 1-2 2-2zM5 11 3 9m3 0L5 7"/>',
      fish: '<path d="M3 12s4-6 11-6c3 0 5 2 7 6-2 4-4 6-7 6-7 0-11-6-11-6zM3 12l-2-3v6z"/><circle cx="15" cy="11" r=".8"/>',
      meat: '<path d="M5 7c2-3 7-4 11-2 4 2 5 6 3 10-2 4-7 6-11 4S2 13 5 7z"/><circle cx="14" cy="11" r="2"/><path d="M8 14c1-1 2-1 3 0"/>',
      dog: '<path d="M5 10 3 6l4 1 3-2h5l3 2 3-1-1 5-2 2v5h-3l-1-4h-4l-1 4H6v-5z"/><circle cx="9" cy="10" r=".6"/><circle cx="15" cy="10" r=".6"/>',
      cat: '<path d="M5 20v-8l-2-7 6 3h6l6-3-2 7v8z"/><circle cx="9" cy="13" r=".6"/><circle cx="15" cy="13" r=".6"/><path d="M10 16h4m-4 0-3-1m7 1 3-1"/>',
      bowl: '<path d="M3 12h18l-2 7H5zM5 9h14M8 6h8"/>',
      tray: '<path d="M3 8h18l-2 12H5zM7 8V5h10v3M8 13h8"/>',
      gravy: '<path d="M12 3C9 7 6 11 6 15a6 6 0 0 0 12 0c0-4-3-8-6-12z"/>',
      kibble: '<circle cx="8" cy="9" r="2"/><circle cx="15" cy="8" r="2"/><circle cx="12" cy="15" r="2"/><circle cx="18" cy="15" r="1.5"/><circle cx="6" cy="16" r="1.5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      pill: '<path d="M7 17a5 5 0 0 1 0-7l3-3a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7 0zM8 9l7 7"/>',
      leaf: '<path d="M20 4C9 4 4 9 5 16c2 5 10 4 13-2 2-4 2-7 2-10zM4 21l10-10"/>',
      gut: '<path d="M12 3v5c0 2-2 2-3 2-2 0-3 2-3 4a6 6 0 0 0 12 0c0-2-1-3-3-3h-1V3"/>',
      tooth: '<path d="M12 5c-3-3-7-1-7 3 0 4 2 5 3 10 1 3 3 3 4-1l1-3 1 3c1 4 3 4 4 1 1-5 3-6 3-10 0-4-4-6-9-3z"/>',
      sparkle: '<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/>',
      star: '<path d="m12 2.7 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.3l6.2-.9z"/>',
      paw: '<path d="M8 13c-2 0-4 2-4 4 0 2 2 3 4 2l2-1h4l2 1c2 1 4 0 4-2 0-2-2-4-4-4-2 0-2 1-4 1s-2-1-4-1z"/><circle cx="6" cy="9" r="1.5"/><circle cx="10" cy="6" r="1.5"/><circle cx="14" cy="6" r="1.5"/><circle cx="18" cy="9" r="1.5"/>'
    };
    var key = 'star';
    if (/prevention|protect|shield/.test(text)) key='shield';
    else if (/flea|tick|lice|mosquito|fly|flies|parasite|worm|mite/.test(text)) key='insect';
    else if (/chicken|poultry/.test(text)) key='chicken';
    else if (/salmon|tuna|fish|trout|cod|anchovy|shrimp|krill|omega/.test(text)) key='fish';
    else if (/beef|lamb|turkey|veal|duck|liver/.test(text)) key='meat';
    else if (/cat litter/.test(text)) key='tray';
    else if (/for cats|kitten|feline|cats only|sterilised cats/.test(text)) key='cat';
    else if (/for dogs|pupp(y|ies)|canine|dogs only/.test(text)) key='dog';
    else if (/chew|bone|joint|cartilage|glucosamine|chondroitin|calcium|phosphorus/.test(text)) key='bone';
    else if (/month|weekly|daily|duration|long.last/.test(text)) key='clock';
    else if (/tablet|capsule|pill/.test(text)) key='pill';
    else if (/spray|drop|liquid|spot.on|urinary|kidney|bladder|water/.test(text)) key='gravy';
    else if (/digest|gut|stomach|intestinal|fibre|fiber|probiotic/.test(text)) key='gut';
    else if (/skin|coat|shampoo|vitamin|herb|scent/.test(text)) key='leaf';
    else if (/oral|dental|teeth|tooth|gum|breath/.test(text)) key='tooth';
    else if (/dry food|kibble/.test(text)) key='kibble';
    else if (/gravy|jelly|broth|wet food/.test(text)) key='gravy';
    else if (/food|meal|diet|nutrition|feeding|protein/.test(text)) key='bowl';
    var alternatives=['star','sparkle','paw','bowl','shield','heart'];
    var parasiteProduct = /bravecto|deverm|effitix|revolution|simparica|quinorin|verm-nill|ixir-dropers|omniguard-flea-tick/.test(id);
    if (used[key] && !parasiteProduct) { for(var i=0;i<alternatives.length;i++) if(!used[alternatives[i]]) { key=alternatives[i]; break; } }
    used[key]=true;
    return shapes[key] || shapes.star;
  }
  function get(p, isAr) {
    var id = p.id.toLowerCase(), list;
    // Highlights written for each product (hl / hlAr in products.js) come first.
    if (Array.isArray(p.hl) && p.hl.length) return (isAr && Array.isArray(p.hlAr) && p.hlAr.length ? p.hlAr : p.hl).slice(0, 3);
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][0].test(id)) { list = rules[i][1]; break; }
    }
    if (!list && (p.cat === "wet-food" || p.cat === "dry-food")) {
      var flavour = "";
      for (var j = 0; j < flavours.length; j++) {
        if (flavours[j][0].test(id)) { flavour = flavours[j][1]; break; }
      }
      var text = (p.name + " " + (p.desc || "")).toLowerCase();
      var texture = p.cat === "dry-food" ? "Dry food|غذاء جاف" : /jelly/.test(text) ? "In jelly|بالجيلي" : /gravy/.test(text) ? "In gravy|بالمرق" : /broth/.test(text) ? "Meat broth|مرق اللحم" : "Wet food|غذاء رطب";
      var stage = /kitten|babycat/.test(text) ? "For kittens|للقطط الصغيرة" : /puppy|puppies/.test(text) ? "For puppies|للجراء" : /sterilis/.test(text) ? "For sterilised cats|للقطط المعقمة" : p.pet === "dogs" ? "For dogs|للكلاب" : "For cats|للقطط";
      list = [flavour || stage, texture, flavour ? stage : (/complete/.test(text) ? "Complete meal|وجبة كاملة" : "Daily feeding|للتغذية اليومية")];
      if (/complementary/.test(text)) list[2] = "Complementary food|غذاء تكميلي";
    }
    if (!list && p.cat === "litter") {
      var scent = /activated-charcoal/.test(id) ? "Activated charcoal|فحم نشط" : /lavender/.test(id) ? "Lavender scent|برائحة اللافندر" : /baby-powder/.test(id) ? "Baby powder scent|برائحة البودرة" : /mountain-fresh/.test(id) ? "Mountain Fresh scent|برائحة ماونتن فريش" : "Scented formula|تركيبة معطرة";
      list = ["Cat litter|رمل للقطط", scent, "Good clumping|تكتل جيد"];
    }
    if (!list) list = ["Pet care|عناية بالحيوان", p.pet === "both" ? "For cats & dogs|للقطط والكلاب" : p.pet === "cats" ? "For cats|للقطط" : "For dogs|للكلاب", "Everyday care|للعناية اليومية"];
    return list.map(function (item) { var parts = item.split("|"); return isAr ? (parts[1] || parts[0]) : parts[0]; });
  }
  window.GoofyHighlights = { get: get, icon: icon };
})();
