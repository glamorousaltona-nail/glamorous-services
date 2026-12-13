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
   gets:       what the customer gets, one short bullet point each, for example
               gets: ["Nail shaping", "Cuticle care", "Gel colour of your choice"]
               The list shows the first two lines; tapping the service shows them all.
   options:    for a service that comes in versions (No polish / Normal polish / Gel colour),
               one line per version, each with its own label, price and time. The customer
               taps the service and picks one. The name: of each version is what shows in
               "My choices".
   extras:     treatments that can be added inside a service (Extra Deluxe, Glove / Sock),
               by id. Those have extra: true, so they do not show in the list on their own.
   points:     (each type of service) two to four short bullet points under its name.
   Bullets are translated in lang/*.js under bul:, by their exact English words.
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
    photo: "img/manicure-care.webp",
    alt: "A hand on a linen towel during cuticle care, with a lemon soak and cuticle oil",
    points: ["Cuticle care and a massage in every manicure and pedicure", "Normal polish lasts a few days", "Gel colour lasts 2 to 3 weeks", "Normal polish needs 15 to 20 min to dry"],
    services: [
      { id: "manicure", name: "Manicure", photo: "img/manicure-care.webp",
        gets: ["Nail shaping", "Cuticle care", "Hand massage"],
        options: [
          { id: "manicure-no-polish", label: "No polish", name: "Manicure – No Polish", price: 25, priceType: "fixed", time: "About 15 to 20 min" },
          { id: "manicure-normal-polish", label: "Normal polish", name: "Manicure + Normal Polish", price: 28, priceType: "fixed", time: "About 25 to 35 min, plus 15 to 20 min to dry" },
          { id: "gel-manicure", label: "Gel colour (shellac)", name: "Gel Manicure", price: 40, priceType: "fixed", time: "About 35 to 50 min" }
        ],
        extras: ["extra-deluxe", "glove-sock"] },
      { id: "spa-pedicure", name: "Spa Pedicure", photo: "img/pedicure-bowl.webp",
        gets: ["Cuticle care", "Foot scrub", "Foot massage", "Warm towel wrap"],
        options: [
          { id: "pedicure-no-polish", label: "No polish", name: "Pedicure – No Polish", price: 40, priceType: "fixed", time: "About 30 min" },
          { id: "spa-pedicure-normal-polish", label: "Normal polish", name: "Spa Pedicure + Normal Polish", price: 45, priceType: "fixed", time: "About 40 to 45 min, plus 15 to 20 min to dry" },
          { id: "gel-spa-pedicure", label: "Gel colour (shellac)", name: "Gel Spa Pedicure", price: 60, priceType: "fixed", time: "About 50 to 60 min" }
        ],
        extras: ["extra-deluxe", "glove-sock"] },
      { id: "shellac-removal", name: "Shellac Removal Only", price: 15, priceType: "fixed", photo: "img/nails-buffing.webp",
        gets: ["Shellac (gel polish) gently removed", "No new colour"] },
      { id: "extra-deluxe", extra: true, name: "Extra Deluxe Treatment", price: 20, priceType: "fixed", photo: "img/manicure-care.webp",
        gets: ["Organic detox soak", "Sugar scrub", "Collagen mask"] },
      { id: "glove-sock", extra: true, name: "Extra Glove / Sock Treatment", price: 14, priceType: "fixed", photo: "img/nails-care-tools.webp",
        gets: ["Treatment gloves or socks", "Softens and moisturises dry skin"] }
    ]
  },
  {
    id: "packages",
    from: 60,          /* the "from $" price shown on the menu tile */
    name: "Packages",
    short: "Hands and feet together",
    photo: "img/pedicure-bowl.webp",
    alt: "Hands and feet in a warm pedicure bowl with rose petals",
    points: ["A manicure and a pedicure together", "Costs less than booking them one by one", "Normal polish needs 15 to 20 min to dry"],
    services: [
      { id: "pedi-mani", name: "Pedicure & Manicure", photo: "img/pedicure-bowl.webp",
        gets: ["Manicure", "Pedicure"],
        options: [
          { id: "pedi-mani-no-polish", label: "No polish", name: "Pedicure & Manicure – No Polish", price: 60, priceType: "fixed", time: "About 1 hr to 1 hr 20 min" },
          { id: "pedi-mani-normal-polish", label: "Normal polish", name: "Pedicure & Manicure + Normal Polish", price: 65, priceType: "fixed", time: "About 1 hr to 1 hr 20 min, plus 15 to 20 min to dry" },
          { id: "gel-pedi-gel-mani", label: "Gel colour (shellac)", name: "Gel Pedicure & Gel Manicure", price: 99, priceType: "fixed", time: "About 1 hr to 1 hr 20 min" }
        ],
        extras: ["extra-deluxe", "glove-sock"] }
    ]
  },
  {
    id: "toes-natural",
    from: 15,          /* the "from $" price shown on the menu tile */
    name: "Toes & natural nail care",
    short: "Quick tidy-ups and toe gel",
    photo: "img/nails-buffing.webp",
    alt: "Natural nails being buffed to a soft shine",
    points: ["Quick tidy-ups for your own nails", "Gel colour and gel extensions for toes", "Kids price is for ages 13 and under"],
    services: [
      { id: "nail-tidy", name: "Nail Cut, Buff & Shape", photo: "img/nails-buffing.webp",
        gets: ["Fingernails cut, buffed and shaped"],
        options: [
          { id: "nail-cbs-no-polish", label: "No polish", name: "Nail Cut, Buff & Shape – No Polish", price: 15, priceType: "fixed" },
          { id: "nail-cbs-polish", label: "Normal polish", name: "Nail Cut, Buff & Shape + Normal Polish", price: 20, priceType: "fixed" }
        ] },
      { id: "toe-tidy", name: "Toe Nail Cut, Buff & Shape", photo: "img/pedicure-bowl.webp",
        gets: ["Toenails cut, buffed and shaped"],
        options: [
          { id: "toe-cbs-no-polish", label: "No polish", name: "Toe Nail Cut, Buff & Shape – No Polish", price: 20, priceType: "fixed" },
          { id: "toe-cbs-polish", label: "Normal polish", name: "Toe Nail Cut, Buff & Shape + Normal Polish", price: 25, priceType: "fixed" },
          { id: "gel-toe-nails", label: "Gel colour (shellac)", name: "Gel Toe Nails", price: 40, priceType: "fixed" }
        ] },
      { id: "toe-gel-full-set", name: "Toe Nail Gel Full Set", price: 75, priceType: "fixed", photo: "img/nails-gel-kit.webp",
        gets: ["Gel extensions for longer toenails", "Toenail shaping", "Gel colour of your choice"] },
      { id: "kids-cbs", name: "Kids Cut, Buff, Shape & Polish", price: 15, priceType: "fixed", photo: "img/nails-nude-sparkle.webp",
        gets: ["Nails cut, buffed and shaped", "Normal polish of their choice", "For ages 13 and under"] }
    ]
  },
  {
    id: "biab",
    from: 70,          /* the "from $" price shown on the menu tile */
    name: "BIAB gel",
    short: "Stronger natural nails",
    photo: "img/nails-milky-biab.webp",
    alt: "Short oval nails in a glossy milky white builder gel",
    points: ["Builder gel that makes your own nails stronger", "Helps nails grow without breaking", "Lasts 3 to 4 weeks, then a refill"],
    services: [
      { id: "biab-manicure", name: "BIAB Gel Manicure", price: 70, priceType: "fixed", time: "About 45 min, 55 min with shellac", photo: "img/nails-milky-biab.webp",
        gets: ["Cuticle care", "Builder gel on your own nails", "Nail shaping", "Gel colour of your choice"] },
      { id: "biab-extension", name: "BIAB Gel Extension", price: 80, priceType: "fixed", time: "About 50 min, 60 min with shellac", photo: "img/nails-long-almond.webp",
        gets: ["Tips for extra length", "Cuticle care", "Builder gel", "Nail shaping", "Gel colour of your choice"] },
      { id: "biab-refill", name: "BIAB Gel Refill", price: 70, priceType: "fixed", time: "About 40 min, 50 min with shellac", photo: "img/nails-milky-biab.webp",
        gets: ["Old colour removed", "Cuticle care", "Fresh layer of builder gel", "Nail shaping", "Gel colour of your choice"] },
      { id: "biab-removals", name: "BIAB Gel Removal", photo: "img/nails-buffing.webp",
        gets: ["Your BIAB gently removed"],
        options: [
          { id: "biab-removal", label: "Removal only", name: "BIAB Gel Removal Only", price: 15, priceType: "fixed" },
          { id: "biab-removal-redone", label: "Before a new BIAB", name: "BIAB Gel Removal & Redone", price: 10, priceType: "add" }
        ] }
    ]
  },
  {
    id: "sns",
    from: 50,          /* the "from $" price shown on the menu tile */
    name: "SNS",
    short: "Dip powder nails",
    photo: "img/nails-mocha-gel.webp",
    alt: "A hand with glossy mocha-brown nails",
    points: ["Dip powder colour, no UV lamp", "Hard-wearing and light", "Lasts 3 to 4 weeks"],
    services: [
      { id: "sns-overlay", name: "SNS Overlay", price: 50, priceType: "fixed", photo: "img/nails-mocha-gel.webp",
        gets: ["SNS over your own nails", "Nail shaping", "SNS colour of your choice"] },
      { id: "sns-extensions", name: "SNS Extensions", price: 60, priceType: "fixed", photo: "img/nails-long-almond.webp",
        gets: ["SNS extensions for length", "Nail shaping", "SNS colour of your choice"] },
      { id: "sns-removals", name: "SNS Removal", photo: "img/nails-buffing.webp",
        gets: ["Your SNS gently removed"],
        options: [
          { id: "sns-removal", label: "Removal only", name: "SNS Removal Only", price: 15, priceType: "fixed" },
          { id: "sns-removal-new", label: "With a new set of SNS", name: "SNS Removal + New SNS", price: 55, priceType: "fixed" }
        ] }
    ]
  },
  {
    id: "gel-x",
    from: 65,          /* the "from $" price shown on the menu tile */
    name: "Soft gel / Gel-X",
    short: "Light, natural-feeling extensions",
    photo: "img/nails-long-almond.webp",
    alt: "Long, glossy peach almond-shaped nails",
    points: ["Ready-shaped soft gel tips for length", "Lighter and more flexible than acrylic", "Lasts 3 to 4 weeks"],
    services: [
      { id: "gelx-full-set", name: "Soft Gel / Gel-X Full Set", price: 65, priceType: "fixed", photo: "img/nails-long-almond.webp",
        gets: ["Soft gel extensions", "Nail shaping", "Gel colour of your choice"] },
      { id: "gelx-removals", name: "Soft Gel / Gel-X Removal", photo: "img/nails-buffing.webp",
        gets: ["Your Soft Gel / Gel-X gently removed"],
        options: [
          { id: "gelx-removal", label: "Removal only", name: "Soft Gel / Gel-X Removal Only", price: 20, priceType: "fixed" },
          { id: "gelx-removal-redone", label: "Before a new set", name: "Soft Gel / Gel-X Removal & Redone", price: 15, priceType: "add" }
        ] }
    ]
  },
  {
    id: "acrylic",
    from: 55,          /* the "from $" price shown on the menu tile */
    name: "Acrylic",
    short: "Strong, long nails",
    photo: "img/nails-ombre-almond.webp",
    alt: "Long almond nails, pink fading to white with a little sparkle",
    points: ["The strongest option, in any shape", "Length with an extension", "Lasts 2 to 3 weeks before a refill"],
    services: [
      { id: "acrylic-sets", name: "Full Set Acrylic with Extension", photo: "img/nails-ombre-almond.webp",
        gets: ["Tips for extra length", "Built up with acrylic", "Nail shaping"],
        options: [
          { id: "acrylic-full-set", label: "Gel colour", name: "Full Set Acrylic with Extension", price: 65, priceType: "fixed", time: "About 40 to 45 min" },
          { id: "acrylic-ombre-full", label: "Ombre", name: "Full Set Ombre on Acrylic", price: 75, priceType: "fixed", time: "About 40 to 45 min" }
        ] },
      { id: "acrylic-overlay", name: "Overlay Acrylic", price: 60, priceType: "fixed", time: "About 40 to 45 min", photo: "img/nails-natural-builder.webp",
        gets: ["Smooth acrylic over your own nails", "Extra strength", "No added length"] },
      { id: "acrylic-refills", name: "Acrylic Refill", photo: "img/nails-mocha-gel.webp",
        gets: ["Old colour removed", "Your set built back up", "Nail shaping"],
        options: [
          { id: "acrylic-refill", label: "Gel colour", name: "Acrylic Refill + Gel Colour", price: 55, priceType: "fixed", time: "About 40 to 45 min" },
          { id: "acrylic-ombre-refill", label: "Ombre", name: "Refill Ombre on Acrylic", price: 60, priceType: "fixed", time: "About 40 to 45 min" }
        ] },
      { id: "acrylic-removals", name: "Acrylic Removal", photo: "img/nails-buffing.webp",
        gets: ["Your acrylic gently removed"],
        options: [
          { id: "acrylic-removal", label: "Removal only", name: "Acrylic Removal Only", price: 20, priceType: "fixed" },
          { id: "acrylic-removal-redone", label: "Before a new set", name: "Acrylic Removal & Redone", price: 15, priceType: "add" }
        ] }
    ]
  },
  {
    id: "nail-art",
    from: 5,          /* the "from $" price shown on the menu tile */
    name: "Nail art & add-ons",
    short: "Finishing touches",
    photo: "img/nails-art-flowers.webp",
    alt: "A woman showing nails painted with small flowers",
    points: ["Extras on top of a nail service", "Prices with + are added to your main service", "Each extra adds some time"],
    services: [
      { id: "french-tips", name: "French Tips", price: 10, priceType: "from", photo: "img/nails-ombre.webp",
        gets: ["A white tip on each nail", "Coloured tips also available"] },
      { id: "chrome-shine", name: "Chrome", photo: "img/nails-nude-sparkle.webp",
        gets: ["Mirror-like metallic shine", "Over your gel colour"],
        options: [
          { id: "chrome", label: "Classic chrome", name: "Chrome", price: 25, priceType: "add" },
          { id: "coloured-chrome", label: "Coloured chrome", name: "Coloured Chrome", price: 30, priceType: "add" }
        ] },
      { id: "cat-eye", name: "Cat Eye", price: 25, priceType: "add", photo: "img/nails-cat-eye.webp",
        gets: ["Magnetic gel polish", "A band of light that moves with your hand"] },
      { id: "ombre", name: "Ombre", price: 20, priceType: "add", photo: "img/nails-ombre-almond.webp",
        gets: ["Two colours blended softly", "Often pink fading to white"] },
      { id: "3d-flower", name: "3D Flower", price: 10, priceType: "each", photo: "img/nails-art-flowers.webp",
        gets: ["Small raised flowers", "Priced per flower"] },
      { id: "nail-art", name: "Nail Art", price: 5, priceType: "from", photo: "img/nails-art-flowers.webp",
        gets: ["Your own custom design", "Price depends on the design: show us a picture"] },
      { id: "nail-repair", name: "Nail Repair", price: 5, priceType: "fixed", photo: "img/nails-buffing.webp",
        gets: ["A broken or chipped nail fixed"] },
      { id: "extra-long", name: "Extra Long", price: 10, priceType: "from", photo: "img/nails-long-almond.webp",
        gets: ["Extra length", "Price depends on the length"] }
    ]
  },
  {
    id: "waxing",
    from: 7,          /* the "from $" price shown on the menu tile */
    name: "Waxing",
    short: "Smooth skin, face and body",
    photo: "img/salon-reception.webp",
    alt: "The Glamorous reception desk with a lit sign",
    points: ["Warm wax removes hair from the root", "The picture shows the area waxed", "Lasts 3 to 6 weeks"],
    services: [
      { id: "wax-eyebrow", name: "Eyebrow", price: 15, priceType: "fixed", area: "brows",
        gets: ["Eyebrows shaped and tidied"] },
      { id: "wax-upper-lip", name: "Upper Lip", price: 7, priceType: "fixed", area: "lip",
        gets: ["Above the top lip"] },
      { id: "wax-chin", name: "Chin", price: 10, priceType: "fixed", area: "chin",
        gets: ["On and under the chin"] },
      { id: "wax-cheek-side", name: "Cheek and Side", price: 10, priceType: "fixed", area: "cheeks",
        gets: ["Cheeks and sides of the face"] },
      { id: "wax-full-face", name: "Full Face", price: 38, priceType: "fixed", area: "face",
        gets: ["Eyebrows", "Upper lip", "Chin", "Cheeks and sides of the face"] },
      { id: "wax-under-arms", name: "Under Arms", price: 20, priceType: "fixed", area: "underarms",
        gets: ["Both underarms"] },
      { id: "wax-half-arms", name: "Half Arms", price: 25, priceType: "fixed", area: "halfarms",
        gets: ["Both arms, elbow to wrist"] },
      { id: "wax-full-arms", name: "Full Arms", price: 35, priceType: "fixed", area: "fullarms",
        gets: ["Both arms, shoulder to wrist"] },
      { id: "wax-stomach", name: "Stomach", price: 30, priceType: "fixed", area: "stomach",
        gets: ["The stomach area"] },
      { id: "wax-back", name: "Back", price: 35, priceType: "fixed", area: "back",
        gets: ["The whole back"] },
      { id: "wax-bikini", name: "Bikini Line", price: 20, priceType: "fixed", area: "bikini",
        gets: ["Outside a regular swimsuit line"] },
      { id: "wax-g-string", name: "G-String", price: 30, priceType: "fixed", area: "gstring",
        gets: ["Down to a narrow g-string line"] },
      { id: "wax-brazilian", name: "Brazilian", price: 40, priceType: "fixed", area: "brazilian",
        gets: ["The whole bikini area, front to back", "A small strip can be left if you like"] },
      { id: "wax-xxx", name: "XXX", price: 50, priceType: "fixed", area: "brazilian",
        gets: ["Our most complete intimate wax", "Ask our team: they will explain privately"] },
      { id: "wax-half-legs", name: "Half Legs", price: 30, priceType: "fixed", area: "halflegs",
        gets: ["Both legs, knee to ankle"] },
      { id: "wax-34-legs", name: "3/4 Legs", price: 40, priceType: "fixed", area: "threequarterlegs",
        gets: ["Both legs, ankle to mid-thigh"] },
      { id: "wax-full-legs", name: "Full Legs", price: 45, priceType: "fixed", area: "fulllegs",
        gets: ["Both legs, top of thigh to ankle"] }
    ]
  }
];

/* =====================================================================
   HELP ME CHOOSE: BIAB, SNS, soft gel and acrylic side by side.
   Opened from the greeting ("Help me choose"), beside the search box and
   under each of these four types in the price list.
     cat:    the type of service (id: in CATEGORIES above)
     pick:   the answer button for "What matters most to you?"
     what / feel / length / lasts:  one short line each
     set:    the services for a new set; the page shows the lowest price
     next:   what you pay next time: a refill, or a removal with a new set
             (the prices of these services are added up)
   The prices are worked out from the menu above, so they are never out of date.
   Translations are in lang/*.js under guide:, by the cat id.
   ===================================================================== */
window.GUIDE = [
  { cat: "biab", pick: "Stronger nails, natural look",
    what: "Builder gel over your own nails", feel: "Natural, like your own nails",
    length: "Your own length, or tips for extra", lasts: "3 to 4 weeks, then a refill",
    set: ["biab-manicure", "biab-extension"], next: { kind: "refill", ids: ["biab-refill"] } },
  { cat: "sns", pick: "Hard-wearing, no UV lamp",
    what: "Dip powder colour, no UV lamp", feel: "Hard-wearing and light",
    length: "Your own length, or extensions", lasts: "3 to 4 weeks",
    set: ["sns-overlay", "sns-extensions"], next: { kind: "redo", ids: ["sns-removal-new"] } },
  { cat: "gel-x", pick: "Long nails that feel light",
    what: "Ready-shaped soft gel tips", feel: "Lighter and more flexible than acrylic",
    length: "Always adds length", lasts: "3 to 4 weeks",
    set: ["gelx-full-set"], next: { kind: "redo", ids: ["gelx-full-set", "gelx-removal-redone"] } },
  { cat: "acrylic", pick: "Long nails, as strong as possible",
    what: "Acrylic over tips or your own nails", feel: "The strongest option",
    length: "Any length and shape, or none", lasts: "2 to 3 weeks, then a refill",
    set: ["acrylic-overlay", "acrylic-full-set", "acrylic-ombre-full"], next: { kind: "refill", ids: ["acrylic-refill"] } }
];
/* the quiet line under the four: for people who only want colour on their own nails */
window.GUIDE_COLOUR = "gel-manicure";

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
