/* =====================================================================
   GLAMOROUS NAILS & BEAUTY: service menu data
   ---------------------------------------------------------------------
   This is the only file you need to edit to change a price, a
   description or a photo. Keep the commas and quote marks as they are.

   price:      the number in dollars (used for "from" prices on tiles)
   priceType:  "fixed"  shows  $40
               "from"   shows  From $10   (starting price)
               "add"    shows  +$15       (added on top of another service)
               "each"   shows  +$10 each
   photo:      a file in the img/ folder. To use a new photo, put it in
               img/ and change the file name here.
   area:       waxing only: which body area the diagram highlights.
   time:       optional: how long it takes, shown with a clock, for example
               time: "About 45 min, 55 min with shellac"
   ===================================================================== */

/* Salons and opening hours: not shown on the page at the moment. */
window.SALONS = [
  {
    id: "sanctuary-lakes",
    name: "Sanctuary Lakes",
    suburb: "Point Cook",
    address: "Shop 42, Sanctuary Lakes Shopping Centre, 300 Point Cook Road, Point Cook VIC 3030",
    phone: "+61 466 359 991",
    phoneLocal: "0466 359 991",
    book: "https://glamorous.zenoti.com/webstoreNew/services/cfb00872-94c5-428c-ba67-96d5c8fa34d9",
    map: "https://www.google.com/maps/search/?api=1&query=Glamorous+Nails+%26+Beauty+Sanctuary+Lakes+Shopping+Centre+Point+Cook"
  },
  {
    id: "tarneit",
    name: "Tarneit Central",
    suburb: "Tarneit",
    address: "Shop 30, Tarneit Central, 540 Derrimut Road, Tarneit VIC 3029",
    phone: "+61 403 489 343",
    phoneLocal: "0403 489 343",
    book: "https://glamorous.zenoti.com/webstoreNew/services/68834bb0-f99f-4522-8252-520c3a8fe9b5",
    map: "https://www.google.com/maps/search/?api=1&query=Glamorous+Nails+%26+Beauty+Tarneit+Central+540+Derrimut+Road"
  },
  {
    id: "altona-meadows",
    name: "Altona Meadows",
    suburb: "Altona Meadows",
    address: "Shop 33, 1–24 Central Avenue, Altona Meadows VIC 3028",
    phone: "+61 411 061 155",
    phoneLocal: "0411 061 155",
    book: "https://glamorous.zenoti.com/webstoreNew/services/e7af1b13-c42c-41a2-944f-740e9474df39",
    map: "https://www.google.com/maps/search/?api=1&query=Glamorous+Nails+%26+Beauty+1-24+Central+Ave+Altona+Meadows"
  }
];

/* Opening hours, the same at all three salons. 0 = Sunday. Times are 24-hour. */
window.HOURS = [
  { day: 0, label: "Sunday",    open: "10:00", close: "17:00" },
  { day: 1, label: "Monday",    open: "09:00", close: "17:30" },
  { day: 2, label: "Tuesday",   open: "09:00", close: "17:30" },
  { day: 3, label: "Wednesday", open: "09:00", close: "17:30" },
  { day: 4, label: "Thursday",  open: "09:00", close: "21:00" },
  { day: 5, label: "Friday",    open: "09:00", close: "21:00" },
  { day: 6, label: "Saturday",  open: "09:00", close: "17:30" }
];

window.CATEGORIES = [
  {
    id: "hand-foot",
    from: 25,          /* the "from $" price shown on the menu tile */
    name: "Hand & foot treatments",
    short: "Manicures and pedicures",
    photo: "img/hand-scrub.webp",
    alt: "A hand with natural pink nails during a sugar scrub",
    what: "A manicure is care for your hands and fingernails. A pedicure is the same for your feet and toenails. Both include cuticle care and a massage, and you can finish with no polish, normal polish or gel colour.",
    lasts: "Normal polish usually lasts a few days. Gel colour usually lasts 2 to 3 weeks without chipping.",
    note: "Normal polish takes 15 to 20 minutes to dry before you go. Add-on treatments can add some time.",
    goodFor: "Neat, cared-for hands and feet, and a relaxing break for yourself.",
    services: [
      { id: "gel-manicure", name: "Gel Manicure", price: 40, priceType: "fixed", time: "About 35 to 50 min", photo: "img/nails-mocha-gel.webp",
        desc: "Beautifully shaped nails, cuticle care and a relaxing hand massage, finished in your choice of gel colour." },
      { id: "gel-spa-pedicure", name: "Gel Spa Pedicure", price: 60, priceType: "fixed", time: "About 50 to 60 min", photo: "img/gold-water.webp",
        desc: "Cuticle care, a foot scrub, massage and a warm towel wrap, finished in your choice of gel colour." },
      { id: "manicure-no-polish", name: "Manicure – No Polish", price: 25, priceType: "fixed", time: "About 15 to 20 min", photo: "img/nails-care-tools.webp",
        desc: "Beautifully shaped nails, cuticle care and a relaxing hand massage. A clean, natural look with no polish." },
      { id: "manicure-normal-polish", name: "Manicure + Normal Polish", price: 28, priceType: "fixed", time: "About 25 to 35 min, plus 15 to 20 min to dry", photo: "img/hand-scrub.webp",
        desc: "Beautifully shaped nails, cuticle care and a relaxing hand massage, finished in your choice of classic polish." },
      { id: "pedicure-no-polish", name: "Pedicure – No Polish", price: 40, priceType: "fixed", time: "About 30 min", photo: "img/gold-water.webp",
        desc: "Cuticle care, a foot scrub, massage and a warm towel wrap. No polish." },
      { id: "spa-pedicure-normal-polish", name: "Spa Pedicure + Normal Polish", price: 45, priceType: "fixed", time: "About 40 to 45 min, plus 15 to 20 min to dry", photo: "img/gold-water.webp",
        desc: "Cuticle care, a foot scrub, massage and a warm towel wrap, finished in your choice of normal polish." },
      { id: "extra-deluxe", name: "Extra Deluxe Treatment", price: 20, priceType: "fixed", photo: "img/hand-scrub.webp",
        desc: "An indulgent upgrade with an organic detox soak, sugar scrub and collagen mask. Add it to any manicure or pedicure." },
      { id: "glove-sock", name: "Extra Glove / Sock Treatment", price: 14, priceType: "fixed", photo: "img/nails-care-tools.webp",
        desc: "Extra care for dry skin: your hands or feet rest in treatment gloves or socks to soften and moisturise. Add it to any manicure or pedicure." },
      { id: "shellac-removal", name: "Shellac Removal Only", price: 15, priceType: "fixed", photo: "img/nails-filing.webp",
        desc: "Gentle removal of your existing shellac (gel polish), with no new colour applied." }
    ]
  },
  {
    id: "packages",
    from: 60,          /* the "from $" price shown on the menu tile */
    name: "Packages",
    short: "Hands and feet together",
    photo: "img/nails-nude-sparkle.webp",
    alt: "Two hands resting on satin with soft nude nails",
    what: "A package is a manicure and a pedicure booked together, at a lower price than booking them one by one.",
    lasts: "Normal polish usually lasts a few days. Gel colour usually lasts 2 to 3 weeks.",
    note: "Normal polish takes 15 to 20 minutes to dry before you go.",
    goodFor: "A full pamper, a special occasion, or before a holiday.",
    services: [
      { id: "gel-pedi-gel-mani", name: "Gel Pedicure & Gel Manicure", price: 99, priceType: "fixed", time: "About 1 hr to 1 hr 20 min", photo: "img/nails-nude-sparkle.webp",
        desc: "The perfect pairing for beautifully polished hands and feet, finished in your choice of gel colour." },
      { id: "pedi-mani-no-polish", name: "Pedicure & Manicure – No Polish", price: 60, priceType: "fixed", time: "About 1 hr to 1 hr 20 min", photo: "img/hand-scrub.webp",
        desc: "Complete hand and foot care with a natural look and no polish." },
      { id: "pedi-mani-normal-polish", name: "Pedicure & Manicure + Normal Polish", price: 65, priceType: "fixed", time: "About 1 hr to 1 hr 20 min, plus 15 to 20 min to dry", photo: "img/nails-care-tools.webp",
        desc: "Complete hand and foot care, finished in your choice of normal polish." }
    ]
  },
  {
    id: "toes-natural",
    from: 15,          /* the "from $" price shown on the menu tile */
    name: "Toes & natural nail care",
    short: "Quick tidy-ups and toe gel",
    photo: "img/nails-filing.webp",
    alt: "A nail being shaped with a nail file",
    what: "Quick, simple services for your own nails: a cut, buff and shape, with or without polish. Also gel colour and gel extensions for toenails.",
    lasts: "A tidy-up keeps nails neat until they grow. Gel colour on toes usually lasts 2 to 3 weeks.",
    goodFor: "Keeping nails short and neat, or a quick refresh between full treatments.",
    note: "Normal polish takes 15 to 20 minutes to dry before you go. Kids service is for ages 13 and under. Ages 14 and over are charged standard adult prices.",
    services: [
      { id: "gel-toe-nails", name: "Gel Toe Nails", price: 40, priceType: "fixed", photo: "img/nails-gel-kit.webp",
        desc: "Toenails beautifully shaped and finished in your choice of gel colour." },
      { id: "toe-gel-full-set", name: "Toe Nail Gel Full Set", price: 75, priceType: "fixed", photo: "img/nails-gel-kit.webp",
        desc: "Gel extensions on your toenails for added length, beautifully shaped and finished in your choice of gel colour." },
      { id: "nail-cbs-no-polish", name: "Nail Cut, Buff & Shape – No Polish", price: 15, priceType: "fixed", photo: "img/nails-filing.webp",
        desc: "A simple tidy-up for neat, beautifully shaped natural fingernails." },
      { id: "nail-cbs-polish", name: "Nail Cut, Buff & Shape + Normal Polish", price: 20, priceType: "fixed", photo: "img/nails-care-tools.webp",
        desc: "A simple tidy-up for neat, beautifully shaped natural fingernails, finished with normal polish." },
      { id: "toe-cbs-no-polish", name: "Toe Nail Cut, Buff & Shape – No Polish", price: 20, priceType: "fixed", photo: "img/nails-filing.webp",
        desc: "A simple tidy-up for neat, beautifully shaped natural toenails." },
      { id: "toe-cbs-polish", name: "Toe Nail Cut, Buff & Shape + Normal Polish", price: 25, priceType: "fixed", photo: "img/gold-water.webp",
        desc: "A simple tidy-up for neat, beautifully shaped natural toenails, finished with normal polish." },
      { id: "kids-cbs", name: "Kids Cut, Buff, Shape & Polish", price: 15, priceType: "fixed", photo: "img/nails-nude-sparkle.webp",
        desc: "A gentle nail tidy for children, finished with their choice of classic polish. For ages 13 and under." }
    ]
  },
  {
    id: "biab",
    from: 70,          /* the "from $" price shown on the menu tile */
    name: "BIAB gel",
    short: "Stronger natural nails",
    photo: "img/nails-natural-builder.webp",
    alt: "A hand with short, natural-looking nude nails",
    what: "BIAB means “Builder In A Bottle”. It is a thicker gel brushed over your own nails to make them stronger, so they can grow without breaking. It can also add a little length.",
    lasts: "Usually 3 to 4 weeks. Most people come back for a refill as their nails grow.",
    goodFor: "Thin, soft or breaking nails, and growing your own nails longer.",
    services: [
      { id: "biab-manicure", name: "BIAB Gel Manicure", price: 70, priceType: "fixed", time: "About 45 min, 55 min with shellac", photo: "img/nails-natural-builder.webp",
        desc: "Cuticle care and strengthening builder gel on your own nails, shaped and finished in your choice of gel colour." },
      { id: "biab-extension", name: "BIAB Gel Extension", price: 80, priceType: "fixed", time: "About 50 min, 60 min with shellac", photo: "img/nails-long-almond.webp",
        desc: "Tips for extra length, cuticle care and builder gel, shaped and finished in your choice of gel colour." },
      { id: "biab-refill", name: "BIAB Gel Refill", price: 70, priceType: "fixed", time: "About 40 min, 50 min with shellac", photo: "img/nails-nude-sparkle.webp",
        desc: "Your old colour removed, cuticle care and a fresh layer of builder gel, shaped and finished in your choice of gel colour." },
      { id: "biab-removal-redone", name: "BIAB Gel Removal & Redone", price: 10, priceType: "add", photo: "img/nails-filing.webp",
        desc: "Removal of your existing BIAB before a fresh BIAB service. This is added to the price of your new BIAB service." },
      { id: "biab-removal", name: "BIAB Gel Removal Only", price: 15, priceType: "fixed", photo: "img/nails-care-tools.webp",
        desc: "Gentle removal of your existing BIAB, with nothing new applied." }
    ]
  },
  {
    id: "sns",
    from: 50,          /* the "from $" price shown on the menu tile */
    name: "SNS",
    short: "Dip powder nails",
    photo: "img/nails-mocha-gel.webp",
    alt: "A hand with glossy mocha-brown nails",
    what: "SNS is a “dip powder” system. Coloured powder is layered onto your nails and sealed, with no UV lamp needed. It is hard-wearing and feels light.",
    lasts: "Usually 3 to 4 weeks.",
    goodFor: "Long-lasting colour that stands up to housework and busy hands.",
    services: [
      { id: "sns-overlay", name: "SNS Overlay", price: 50, priceType: "fixed", photo: "img/nails-mocha-gel.webp",
        desc: "Durable SNS over your natural nails, beautifully shaped and finished in your choice of SNS colour." },
      { id: "sns-extensions", name: "SNS Extensions", price: 60, priceType: "fixed", photo: "img/nails-long-almond.webp",
        desc: "Added length with SNS extensions, beautifully shaped and finished in your choice of SNS colour." },
      { id: "sns-removal-new", name: "SNS Removal + New SNS", price: 55, priceType: "fixed", photo: "img/nails-gel-kit.webp",
        desc: "Removal of your existing SNS, then a fresh set of SNS in your choice of colour." },
      { id: "sns-removal", name: "SNS Removal Only", price: 15, priceType: "fixed", photo: "img/nails-filing.webp",
        desc: "Gentle removal of your existing SNS, with nothing new applied." }
    ]
  },
  {
    id: "gel-x",
    from: 65,          /* the "from $" price shown on the menu tile */
    name: "Soft gel / Gel-X",
    short: "Light, natural-feeling extensions",
    photo: "img/nails-long-almond.webp",
    alt: "Long, glossy peach almond-shaped nails",
    what: "Soft gel (often called Gel-X) uses ready-shaped soft gel tips glued on with gel to make your nails longer. They feel lighter and more flexible than acrylic.",
    lasts: "Usually 3 to 4 weeks.",
    goodFor: "Instant length that feels light and natural.",
    services: [
      { id: "gelx-full-set", name: "Soft Gel / Gel-X Full Set", price: 65, priceType: "fixed", photo: "img/nails-long-almond.webp",
        desc: "Lightweight soft gel extensions, beautifully shaped and finished in your choice of gel colour." },
      { id: "gelx-removal-redone", name: "Soft Gel / Gel-X Removal & Redone", price: 15, priceType: "add", photo: "img/nails-filing.webp",
        desc: "Removal of your existing Soft Gel / Gel-X before a fresh set. This is added to the price of your new set." },
      { id: "gelx-removal", name: "Soft Gel / Gel-X Removal Only", price: 20, priceType: "fixed", photo: "img/nails-care-tools.webp",
        desc: "Gentle removal of your existing Soft Gel / Gel-X, with nothing new applied." }
    ]
  },
  {
    id: "acrylic",
    from: 55,          /* the "from $" price shown on the menu tile */
    name: "Acrylic",
    short: "Strong, long nails",
    photo: "img/nails-ombre.webp",
    alt: "Almond nails with a soft pink-to-white ombre",
    what: "Acrylic is a liquid and powder mixed into a strong paste, shaped on your nails or on an extension to add length. It is the strongest option and lets you choose any shape.",
    lasts: "Usually 2 to 3 weeks before a refill.",
    goodFor: "Long nails, strong shapes, and nail art that needs a solid base.",
    services: [
      { id: "acrylic-full-set", name: "Full Set Acrylic with Extension", price: 65, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-long-almond.webp",
        desc: "Tips for length, built up with acrylic, shaped and finished in your choice of gel colour." },
      { id: "acrylic-ombre-full", name: "Full Set Ombre on Acrylic", price: 75, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-ombre.webp",
        desc: "Tips for length, built up with acrylic, shaped and finished with a soft ombre blend." },
      { id: "acrylic-overlay", name: "Overlay Acrylic", price: 60, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-natural-builder.webp",
        desc: "Strength and structure over your natural nails with a smooth acrylic overlay, with no added length." },
      { id: "acrylic-refill", name: "Acrylic Refill + Gel Colour", price: 55, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-mocha-gel.webp",
        desc: "Your old colour removed and your set built back up, shaped and finished in your choice of gel colour." },
      { id: "acrylic-ombre-refill", name: "Refill Ombre on Acrylic", price: 60, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-ombre.webp",
        desc: "Your old colour removed and your set built back up, shaped and finished with a soft ombre blend." },
      { id: "acrylic-removal-redone", name: "Acrylic Removal & Redone", price: 15, priceType: "add", photo: "img/nails-filing.webp",
        desc: "Removal of your existing acrylic before a fresh acrylic service. This is added to the price of your new set." },
      { id: "acrylic-removal", name: "Acrylic Removal Only", price: 20, priceType: "fixed", photo: "img/nails-care-tools.webp",
        desc: "Gentle removal of your existing acrylic, with nothing new applied." }
    ]
  },
  {
    id: "nail-art",
    from: 5,          /* the "from $" price shown on the menu tile */
    name: "Nail art & add-ons",
    short: "Finishing touches",
    photo: "img/nails-art-flowers.webp",
    alt: "A woman showing nails painted with small flowers",
    what: "Extras you add on top of a nail service: a French tip, a mirror shine, a shimmer, or a hand-painted design. Prices with a + are added to the price of your main service.",
    lasts: "As long as the nail service underneath.",
    note: "Each add-on adds some time to your appointment. How much depends on the design, so ask us.",
    goodFor: "Birthdays, weddings, holidays, or just because.",
    services: [
      { id: "french-tips", name: "French Tips", price: 10, priceType: "from", photo: "img/nails-ombre.webp",
        desc: "The timeless French finish: a clean white tip along the end of each nail. Coloured tips are also available." },
      { id: "chrome", name: "Chrome", price: 25, priceType: "add", photo: "img/nails-nude-sparkle.webp",
        desc: "A mirror-like metallic shine buffed over your gel colour." },
      { id: "coloured-chrome", name: "Coloured Chrome", price: 30, priceType: "add", photo: "img/nails-mocha-gel.webp",
        desc: "The same mirror-like shine, in a coloured tint of your choice." },
      { id: "cat-eye", name: "Cat Eye", price: 25, priceType: "add", photo: "img/nails-long-almond.webp",
        desc: "A magnetic gel polish with a shimmering band of light that moves as your hand moves, like a cat’s eye." },
      { id: "ombre", name: "Ombre", price: 20, priceType: "add", photo: "img/nails-ombre.webp",
        desc: "Two colours blended softly from one into the other, often pink fading to white." },
      { id: "3d-flower", name: "3D Flower", price: 10, priceType: "each", photo: "img/nails-art-flowers.webp",
        desc: "Small raised flowers sculpted onto the nail. Priced per flower." },
      { id: "nail-art", name: "Nail Art", price: 5, priceType: "from", photo: "img/nails-art-flowers.webp",
        desc: "Custom details to make your set uniquely yours. The price depends on the design; show us a picture and we will tell you." },
      { id: "nail-repair", name: "Nail Repair", price: 5, priceType: "fixed", photo: "img/nails-filing.webp",
        desc: "A broken or chipped nail fixed for a flawless finish." },
      { id: "extra-long", name: "Extra Long", price: 10, priceType: "from", photo: "img/nails-long-almond.webp",
        desc: "For those who love a little extra length. The price depends on how long you would like them." }
    ]
  },
  {
    id: "waxing",
    from: 7,          /* the "from $" price shown on the menu tile */
    name: "Waxing",
    short: "Smooth skin, face and body",
    photo: "img/salon-reception.webp",
    alt: "The Glamorous reception desk with a lit sign",
    what: "Warm wax is spread on the skin and lifted away, removing hair from the root. Each picture shows the area that is waxed.",
    lasts: "Usually 3 to 6 weeks, depending on how fast your hair grows.",
    goodFor: "Smooth skin that lasts longer than shaving.",
    services: [
      { id: "wax-eyebrow", name: "Eyebrow", price: 15, priceType: "fixed", area: "brows",
        desc: "Eyebrows shaped and tidied with wax." },
      { id: "wax-upper-lip", name: "Upper Lip", price: 7, priceType: "fixed", area: "lip",
        desc: "Fine hair above the top lip removed." },
      { id: "wax-chin", name: "Chin", price: 10, priceType: "fixed", area: "chin",
        desc: "Hair on and under the chin removed." },
      { id: "wax-cheek-side", name: "Cheek and Side", price: 10, priceType: "fixed", area: "cheeks",
        desc: "Fine hair on the cheeks and the sides of the face removed." },
      { id: "wax-full-face", name: "Full Face", price: 38, priceType: "fixed", area: "face",
        desc: "The whole face: eyebrows, upper lip, chin, cheeks and sides." },
      { id: "wax-under-arms", name: "Under Arms", price: 20, priceType: "fixed", area: "underarms",
        desc: "Both underarms waxed smooth." },
      { id: "wax-half-arms", name: "Half Arms", price: 25, priceType: "fixed", area: "halfarms",
        desc: "Both arms from the elbow down to the wrist." },
      { id: "wax-full-arms", name: "Full Arms", price: 35, priceType: "fixed", area: "fullarms",
        desc: "Both arms from the shoulder down to the wrist." },
      { id: "wax-stomach", name: "Stomach", price: 30, priceType: "fixed", area: "stomach",
        desc: "The stomach area waxed smooth." },
      { id: "wax-back", name: "Back", price: 35, priceType: "fixed", area: "back",
        desc: "The whole back waxed smooth." },
      { id: "wax-bikini", name: "Bikini Line", price: 20, priceType: "fixed", area: "bikini",
        desc: "Hair outside a regular swimsuit line removed." },
      { id: "wax-g-string", name: "G-String", price: 30, priceType: "fixed", area: "gstring",
        desc: "More than a bikini line: hair removed down to a narrow g-string line." },
      { id: "wax-brazilian", name: "Brazilian", price: 40, priceType: "fixed", area: "brazilian",
        desc: "Hair removed from the whole bikini area, front to back. A small strip can be left if you prefer." },
      { id: "wax-xxx", name: "XXX", price: 50, priceType: "fixed", area: "brazilian",
        desc: "Our most complete intimate wax. Please ask our team and they will explain it privately." },
      { id: "wax-half-legs", name: "Half Legs", price: 30, priceType: "fixed", area: "halflegs",
        desc: "Both legs from the knee down to the ankle." },
      { id: "wax-34-legs", name: "3/4 Legs", price: 40, priceType: "fixed", area: "threequarterlegs",
        desc: "Both legs from the ankle up to the middle of the thigh." },
      { id: "wax-full-legs", name: "Full Legs", price: 45, priceType: "fixed", area: "fulllegs",
        desc: "Both legs from the top of the thigh down to the ankle." }
    ]
  }
];

/* =====================================================================
   THE CHOOSER: not shown on the page at the moment (the owner asked for a
   plain price list with a search box). Kept so it can come back.
   Each answer can ask one more question (ask + options). Each option shows:
     best:   the service id that suits best, with "why" in plain words
     vs:     (packages) the single services it replaces; the saving is worked out
     also:   other services worth a look, each with a short reason
     list:   instead of one best match, show all of these (waxing areas, removals)
     extras: add-ons people often choose with it
     note:   one extra line of help
   Service ids are the id: values in CATEGORIES above.
   ===================================================================== */
window.CHOOSER = [
  { id: "hands", label: "My hands", hint: "Manicure", photo: "img/nails-mocha-gel.webp",
    ask: "How would you like your nails finished?",
    options: [
      { label: "Clean and natural", hint: "No polish", best: "manicure-no-polish",
        why: "Shaping, cuticle care and a relaxing hand massage, with no polish. A clean, natural look.",
        also: [{ id: "nail-cbs-no-polish", why: "Only need a quick cut and shape?" }],
        extras: ["glove-sock", "extra-deluxe"] },
      { label: "Normal polish", hint: "Usually lasts a few days", best: "manicure-normal-polish",
        why: "Shaping, cuticle care and a hand massage, finished in your choice of classic polish. Normal polish usually lasts a few days.",
        also: [{ id: "nail-cbs-polish", why: "Only need a quick tidy and polish?" }],
        extras: ["glove-sock", "extra-deluxe", "french-tips"] },
      { label: "Gel colour", hint: "Usually lasts 2 to 3 weeks", best: "gel-manicure",
        why: "Colour that stays glossy without chipping, with shaping, cuticle care and a relaxing hand massage.",
        also: [{ id: "biab-manicure", why: "Nails soft or breaking? BIAB adds strength under the colour." }],
        extras: ["french-tips", "chrome", "cat-eye", "nail-art"] }
    ] },
  { id: "feet", label: "My feet", hint: "Pedicure", photo: "img/gold-water.webp",
    ask: "How would you like your toenails finished?",
    options: [
      { label: "Clean and natural", hint: "No polish", best: "pedicure-no-polish",
        why: "Cuticle care, a foot scrub, massage and a warm towel wrap, with no polish.",
        also: [{ id: "toe-cbs-no-polish", why: "Only need your toenails cut and shaped?" }],
        extras: ["extra-deluxe", "glove-sock"] },
      { label: "Normal polish", hint: "Usually lasts a few days", best: "spa-pedicure-normal-polish",
        why: "Cuticle care, a foot scrub, massage and a warm towel wrap, finished in normal polish. Normal polish usually lasts a few days.",
        also: [{ id: "toe-cbs-polish", why: "Only need a quick tidy and polish?" }],
        extras: ["extra-deluxe", "glove-sock"] },
      { label: "Gel colour", hint: "Usually lasts 2 to 3 weeks", best: "gel-spa-pedicure",
        why: "Cuticle care, a foot scrub, massage and a warm towel wrap, finished in gel colour.",
        also: [{ id: "gel-toe-nails", why: "Only want gel colour on your toenails?" },
               { id: "toe-gel-full-set", why: "Would you like longer toenails?" }],
        extras: ["extra-deluxe", "glove-sock"] }
    ] },
  { id: "both", label: "Hands and feet", hint: "Package price", photo: "img/nails-nude-sparkle.webp",
    ask: "How would you like them finished?",
    options: [
      { label: "Clean and natural", hint: "No polish", best: "pedi-mani-no-polish",
        vs: ["manicure-no-polish", "pedicure-no-polish"],
        why: "A manicure and a pedicure together, with no polish.",
        extras: ["extra-deluxe", "glove-sock"] },
      { label: "Normal polish", hint: "Usually lasts a few days", best: "pedi-mani-normal-polish",
        vs: ["manicure-normal-polish", "spa-pedicure-normal-polish"],
        why: "A manicure and a spa pedicure together, finished in normal polish.",
        extras: ["extra-deluxe", "glove-sock"] },
      { label: "Gel colour", hint: "Usually lasts 2 to 3 weeks", best: "gel-pedi-gel-mani",
        vs: ["gel-manicure", "gel-spa-pedicure"],
        why: "A gel manicure and a gel spa pedicure together.",
        extras: ["extra-deluxe", "glove-sock", "french-tips"] }
    ] },
  { id: "stronger", label: "Stronger nails", hint: "My own nails break or split", photo: "img/nails-natural-builder.webp",
    ask: "What matters most to you?",
    options: [
      { label: "A natural look and feel", hint: "BIAB builder gel", best: "biab-manicure",
        why: "It keeps the look of your own nails while making them stronger, so they can grow without breaking.",
        also: [{ id: "sns-overlay", why: "Rather not use a UV lamp? SNS is hard-wearing too." }],
        extras: ["biab-removal-redone", "french-tips", "chrome", "nail-art"] },
      { label: "Hard-wearing, no UV lamp", hint: "SNS dip powder", best: "sns-overlay",
        why: "Hard-wearing colour that feels light, and no UV lamp is used. It stands up well to housework and busy hands.",
        also: [{ id: "sns-removal-new", why: "Wearing SNS now? Removal and a fresh set together." }],
        extras: ["french-tips", "nail-art"] },
      { label: "As strong as possible", hint: "Acrylic overlay", best: "acrylic-overlay",
        why: "The strongest option: a smooth acrylic layer over your own nails, with no added length.",
        also: [{ id: "biab-manicure", why: "Would you like something lighter and more natural?" }],
        extras: ["acrylic-removal-redone", "french-tips", "nail-art"] },
      { label: "A refill of my set", hint: "I already have BIAB or acrylic",
        list: ["biab-refill", "acrylic-refill", "acrylic-ombre-refill"],
        note: "Choose the refill that matches the set you have now." }
    ] },
  { id: "longer", label: "Longer nails", hint: "Extensions, any shape", photo: "img/nails-long-almond.webp",
    ask: "How would you like them to feel?",
    options: [
      { label: "Light and natural", hint: "Soft gel / Gel-X", best: "gelx-full-set",
        why: "Instant length that feels lighter and more flexible than acrylic.",
        also: [{ id: "biab-extension", why: "Want extra strength as well? BIAB extensions." }],
        extras: ["extra-long", "french-tips", "chrome", "cat-eye", "nail-art", "gelx-removal-redone"] },
      { label: "As strong as possible", hint: "Acrylic, any shape", best: "acrylic-full-set",
        why: "The strongest option for long nails, and you can choose any shape.",
        also: [{ id: "acrylic-ombre-full", why: "Love the soft pink-to-white look? Ombre full set." }],
        extras: ["extra-long", "french-tips", "chrome", "3d-flower", "nail-art", "acrylic-removal-redone"] },
      { label: "Hard-wearing, no UV lamp", hint: "SNS extensions", best: "sns-extensions",
        why: "Added length that is hard-wearing and light, with no UV lamp needed.",
        also: [{ id: "biab-extension", why: "Prefer gel? BIAB extensions add length and strength." }],
        extras: ["extra-long", "french-tips", "nail-art"] },
      { label: "A refill of my set", hint: "I already have acrylic or BIAB",
        list: ["acrylic-refill", "acrylic-ombre-refill", "biab-refill"],
        note: "Choose the refill that matches the set you have now." }
    ] },
  { id: "extras", label: "Nail art and extras", hint: "French tips, chrome, designs", photo: "img/nails-art-flowers.webp",
    list: ["french-tips", "chrome", "coloured-chrome", "cat-eye", "ombre", "3d-flower", "nail-art", "extra-long", "nail-repair"],
    note: "These are added to a nail service, so choose your main service as well." },
  { id: "removal", label: "Take off or fix", hint: "Removal, a broken nail", photo: "img/nails-filing.webp",
    ask: "What do you have on your nails now?",
    options: [
      { label: "Gel polish", hint: "Also called shellac", list: ["shellac-removal"] },
      { label: "BIAB", hint: "Builder gel", list: ["biab-removal", "biab-removal-redone"],
        note: "Getting a new set straight after? Removal & Redone is added to the price of the new set." },
      { label: "SNS", hint: "Dip powder", list: ["sns-removal", "sns-removal-new"] },
      { label: "Soft gel / Gel-X", hint: "Soft gel tips", list: ["gelx-removal", "gelx-removal-redone"],
        note: "Getting a new set straight after? Removal & Redone is added to the price of the new set." },
      { label: "Acrylic", hint: "Hard extensions or overlay", list: ["acrylic-removal", "acrylic-removal-redone"],
        note: "Getting a new set straight after? Removal & Redone is added to the price of the new set." },
      { label: "A broken nail", hint: "Chipped or snapped", list: ["nail-repair"] }
    ] },
  { id: "waxing", label: "Waxing", hint: "Face, body and legs", area: "brows",
    ask: "Which area would you like waxed?",
    options: [
      { label: "Face", hint: "Brows, lip, chin, cheeks", list: ["wax-eyebrow", "wax-upper-lip", "wax-chin", "wax-cheek-side", "wax-full-face"],
        note: "Doing several areas? Full Face covers eyebrows, upper lip, chin, cheeks and sides." },
      { label: "Arms and underarms", hint: "Half or full arms", list: ["wax-under-arms", "wax-half-arms", "wax-full-arms"] },
      { label: "Legs", hint: "Half, 3/4 or full legs", list: ["wax-half-legs", "wax-34-legs", "wax-full-legs"] },
      { label: "Stomach and back", hint: "Body", list: ["wax-stomach", "wax-back"] },
      { label: "Bikini area", hint: "Bikini line to Brazilian", list: ["wax-bikini", "wax-g-string", "wax-brazilian", "wax-xxx"] }
    ] },
  { id: "kids", label: "For a child", hint: "Ages 13 and under", photo: "img/hand-scrub.webp",
    list: ["kids-cbs"],
    note: "Kids service is for ages 13 and under. Ages 14 and over are charged standard adult prices." }
];

/* Not shown on the page at the moment (kept here in case you want them back). */
/* Google reviews already published on the salon's own website. */
window.REVIEWS = [
  { name: "Ben P.", service: "Spa pedicure",
    text: "One of the best spa pedicures I’ve had! The foot and leg massage was fantastic – very relaxing and done with great technique. The staff were friendly and professional, and the salon was exceptionally clean and hygienic." },
  { name: "Madison W.", service: "Shellac manicure",
    text: "From the moment I walked in, I felt welcomed. The lady who did my nails was incredibly friendly, took the time to chat with me about my day, and made the whole appointment feel relaxed and enjoyable." },
  { name: "Tracey P.", service: "Acrylic refill",
    text: "Chloe did an amazing job of my acrylic refill. Not many people will make my nails as square and sharp as I like them but Chloe did a perfect job. I’ve just moved to Altona and will definitely be coming here from now on." }
];
