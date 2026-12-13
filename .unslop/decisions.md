# Decisions

- Mode: new build (a service-menu web app; the existing site at glamorousnailbeauty.com stays as is).
- Size: M (one page app). Team run solo by the creative director, role files read in turn
  (no subagents spawned: the user did not ask for them).
- Driver: frontend-web-design -> unslop, installed at .claude/skills/unslop from
  kylev202/uiux-skills @ b169df4 (without evals/); updated to @ 84cde06 in v8.
- Starting point: templates/website-library/10-marlo-salon (system: tokens, pill buttons with
  arrow chip, dot labels, glass on photos, dark bands). Layout rebuilt for a service catalogue.
- Brand wins: Glamorous gold #A07A56, cream #F5F0EB, brown #59422D, the existing logo.
- Font: one family, Onest (OFL, from the template). The brand's site uses Jost + Cormorant;
  Onest chosen for legibility at large sizes for older readers. The serif lives on in the logo.
- Prices: from the printed service menu (the picture the owner supplied). Descriptions: from the
  salon's own website data feed, rewritten only where missing. Conflicts listed in build-notes.

## Final (after the owner's note that this is the in-store price list)
- Added "My choices" with an estimated total and a show-our-team summary; booking and
  calling became secondary actions.
- Added store mode (?store) that resets after 3 minutes idle for the next customer.
- Critique total 37/48 after three fix loops. See critique-1.md and build-notes.md.

## Redesign v2 (Dec 2026): straight-to-the-point chooser
- Mode: redesign. Size M, run solo (no subagents requested).
- Owner: "just a browsing service page, no hero, no booking, go straight to the point, help
  them choose which suits them; it does not need to follow the template".
- Removed: hero, search, open-now card, Book/Call everywhere, salons and hours band, reviews,
  "what the prices mean" section (now a one-line legend), big footer, phone action bar,
  service dialog (cards now carry everything).
- Kept: brand tokens, logo, Onest, text size, all data, waxing diagrams, My choices, ?store.
- New: a two-question chooser (CHOOSER in services.js, editable) and the menu as a price list.

## v3 (Dec 2026): price list first, with a search box
- Owner: remove "What would you like done today?"; show the services and prices heading first,
  then a search bar for services; the My choices box sat in the top corner.
- Removed the chooser (CHOOSER stays in services.js, unused). The page opens on
  "Services and prices", the legend, then a search box that filters services by name,
  description and type, hides empty types and their jump chips, and hides the type notes while
  searching so results come straight up.
- Fixed: the My choices dialog lost the browser's centring to the global margin reset
  (`* { margin: 0 }`); it now has `margin: auto`.

## Motion pass (Dec 2026)
- Owner: "enhance UI effect and motion and animation". Mode: polish (motion), size S, solo.
- Added purposeful motion only, inventoried in motion.md: opening entrance, scroll-driven rows,
  leaders and type rules, a sliding pill for the type chips, add-to-choices flight,
  rolling counts and totals, quiet dialog and bar exits, a language-switch cross-fade that
  keeps the reading place (merged onto main's language picker). All of it is off under reduced motion; nothing loops.

## v4 (Dec 2026): phone and iPad pass, bullets, tap for details
- Owner: "optimise for phone and iPad, everything is quite big; make long text bullet points and
  only show what the customer gets, for services and categories; allow clicking a service for a
  detailed look". Mode: redesign within the existing direction (evolve), size M, run solo.
- Baseline: critique-0-v4.md. Phone page 20,700px tall, category paragraphs a full screen deep.
- Content: every service `desc` sentence became `gets` bullets (what you get, nothing added that
  was not in the old text). Category What / Good for / How long / note paragraphs became 2 to 4
  `points` bullets. All 120 bullet phrases translated into the 7 languages in `bul:`, keyed by the
  English words (like `time:`). Old paragraphs are in git history.
- Scale: 16px base (17px from 1200px), smaller header, legend on one line, search label visually
  hidden (the placeholder fits now), 2.5rem chips and Add.
- Layout: phone one column; 700px+ (iPad portrait) services two per row; 1100px+ (iPad landscape,
  desktop) a narrow sticky type column beside two columns of services. Type chips are one
  sideways-scrolling line everywhere (the "Go to" select is gone); the current chip scrolls into view.
- Card: name, leader, price; bullets across the card, each bullet kept whole; time with Add beside
  it, or Add beside the bullets when there is no time.
- New: the whole card opens a service sheet (bottom sheet on phones, centred on iPad and desktop):
  photo or waxing diagram, type, name, price with its note, time, "What you get" ticks, and
  "Add to my choices". Add on the card still adds without opening it.
- Critique: critique-1-v4.md, 37/48 after two fix loops.

## v4.1 (Dec 2026): one card per service, versions picked in the sheet
- Owner: "manicure services are all the same with different colour type, no / normal / shellac:
  combine those 3; same for pedicure and with deluxe treatment"; then "combine packages and other
  services with the same thing"; extras (Deluxe, Glove / Sock) go inside the cards.
- Combined (64 cards to 46): Manicure, Spa Pedicure, Pedicure & Manicure (No polish / Normal polish /
  Gel colour (shellac)); Nail and Toe Nail Cut, Buff & Shape (Gel Toe Nails is the toe gel version);
  Full Set Acrylic and Acrylic Refill (Gel colour / Ombre); Chrome (Classic / Coloured); BIAB, SNS,
  Soft Gel / Gel-X and Acrylic removals (Removal only / Before a new set, or with a new SNS set).
- Each version keeps its old id, name, price and time, so "My choices" still names it exactly
  ("Gel Manicure") for the team. The card shows the versions as small price tags (dark when chosen)
  and a Choose button; the sheet asks "Choose one" (radio cards with time and price), then
  "Add an extra treatment" (tick boxes) and adds or updates in one press, then closes.
- Search finds a card by its versions and extras too ("deluxe" finds Manicure, Spa Pedicure, Package).

## v5 (Dec 2026): greeting screen
- Owner: "create a greeting screen for the app, showing Glamorous Nail and let customers know they can
  view services there, with animation", with the logo SVG. Mode: component, size S, solo.
- Contract change, by the owner: the first screen is now a greeting, not the list. It is not a hero:
  no photo, no marketing line, one plain sentence and one button. Shown once a visit
  (sessionStorage), always in store mode and again after its reset; skipped for links to a part of the page.
- Logo: the uploaded file sets its wordmark as live text in Noto Serif Display, which phones do not
  have, so the outlined img/logo.svg (same drawing) is inlined, coordinates rounded to 0.1 for size.
  Its three parts animate: wordmark, top half of the G, bottom half.
- A11y: role=dialog, aria-modal, page behind inert, button focused without a ring, Esc/Enter/tap
  anywhere close it; reduced motion shows it complete and closes it at once.
- Words: greetH, greetP, greetGo in index.html and all seven lang files.
- Checked at 390, 820, 1440; Vietnamese; reduced motion; no console errors. Shots: .unslop/shots/greet/.
- v5.1: owner asked for the greeting to come back after 2 minutes idle. One timer for everyone:
  open sheets close and the greeting returns, nothing else changes; in store mode the reset
  (English, search and choices cleared, top) moved from 3 to 2 minutes and runs with it.

## v6 (Dec 2026): iPad first
- Owner: "optimise on iPad the most, it is the only device we are using right now". Mode: polish, size S, solo.
- Shot at iPad mini 744, 10.9" 820, Pro 12.9" 1024, upright and sideways, as a touch device.
- Fixes: cards no longer stretch to the height of the sticky type column (empty gaps sideways);
  44px touch targets (Add, Choose, chips, Close, language); small text one step up on tablets
  (bullets 15px), bigger thumbnails; version tags never break in two (narrow cards give the tags
  the full width, Choose below: container query, also fixes two tags on phones).
- Service sheet: 576px wide upright; sideways two columns (photo left, details right, Add sticky),
  so it fits without scrolling on every iPad size checked.
- Greeting larger on tablets. Kiosk: no double-tap zoom (pinch kept), no tap flash, no long-press
  photo menu; home-screen web app tags and img/apple-touch-icon.png (rendered from img/icon.svg).
- v6.1: owner confirmed the iPad stands upright. Upright tablets (700 to 1099px, portrait) now show
  all type chips on two lines instead of one sideways-scrolling line (which hid four of nine);
  the sliding dark pill follows onto the second line; jumps leave 8.5rem for the taller bar.
  Checked in English, Vietnamese and Korean on the 10.9" iPad and iPad mini.
- v6.2: owner corrected it: the salon iPad stands sideways. Type chips wrap on every touch tablet
  (never cut off at the edge), slightly more compact sideways so the 10.9" and 11"/13" Pro fit all nine
  on one line (iPad mini and 10.2" wrap Waxing to a second line rather than shrink the text).
  The bar's height is measured (--bar-h) for the sticky type column and jumps. The first type
  is current from the start (short sideways screens had none highlighted until a scroll).
- v6.3: the salon's iPad is an iPad Air 4th gen (10.9", 1180 x 820 sideways). Tested at the three
  heights it really has sideways: home screen 796, Safari compact tabs 770, Safari separate tab bar 725.
  The longest service sheet (Manicure: 3 versions, 2 extras) hid its last extra behind the sticky Add
  (16 to 87px over); sideways sheet tightened (What you get on one line, smaller gaps, options 2.85rem,
  still 44px+): 650px tall, fits all three. WebKit not available here: features checked by hand against
  iPadOS (inert 15.5, dialog 15.4, container queries 16, individual transforms 14.5); best on 16+.

## v7 (Dec 2026): living greeting
- Owner: "make the greeting screen live by having the word Welcome animated and change language like
  Apple's first greeting screen". The mechanic only (a welcome word cycling through languages); not
  Apple's handwritten "hello" lettering or stroke animation. Our own: Onest (system fonts for CJK and
  Devanagari), blur-rise in, blur-lift out, letter spacing settling.
- Contract change, by the owner: one repeating animation is allowed, only on the greeting, only while it
  shows; it stops when the greeting closes. Reduced motion: no change of word.
- Words: Welcome, Xin chào, 欢迎光临, 어서 오세요, ようこそ, स्वागत है, Bienvenidos, Boas-vindas (Spanish
  shortened from "Te damos la bienvenida" for the big type). The heading's accessible text stays greetH in
  the page language; the changing word is aria-hidden. Words share one grid cell: heading and button never move.
- Checked: 1180x820 sideways iPad frames, mid-change frame, 360 phone (widest word 288px), reduced motion,
  close stops it, idle return restarts it in the page language.
- v7.1: owner: "a more aesthetic font and font animation". Font: Noto Serif Display Light, the logo's
  own typeface (the uploaded logo names NotoSerifDisplay), self-hosted latin + vietnamese; Noto Serif
  SC/JP/KR/Devanagari Light subset to their greeting's letters only (Google Fonts text= subsets, 1.8 to
  3.9 KB each, OFL, fonts/OFL-NotoSerif.txt). One family, "Greet Serif", split by unicode-range; all
  fetched when the greeting starts. Size up to 5.2rem.
- Animation: whole-word, so kerning and Devanagari conjuncts survive (no per-letter spans). In: a
  feathered mask sweeps left to right (written in) while blur, rise and tracking (0.14em to 0.005em,
  the wordmark's spacing) settle. Frame-stepped with paused animations: the first version overlapped old
  and new words for ~300ms (muddled); now the old word leaves first (420ms) and the new starts at 380ms.
  Each word's turn 3.4s so it rests ~1.3s readable. The first Welcome is written too (h2 no longer rises).

## v8 (Dec 2026): Help me choose, the owner's logo in the header, the Dec 12 skill update
- Owner: "lots of customers don't know BIAB, acrylic, soft gel and SNS and what is different: include the
  help choosing service option in the greeting screen next to view all services; change the logo in the
  service screen to the attached; the ui ux repo got updated yesterday, use that to optimise the UI/UX".
  Mode: component + polish, size M, solo (no subagents requested).
- Skill update synced (kylev202/uiux-skills 177156c, 84cde06): Instagram study, "Screens built around one
  question", SLOP-L08/L09/K06/K07/W09, PER-SELECTIVE, LAW-PARKINSON, screen-question test in the rubric.
- Contract change, by the owner: one helper is back, scoped to the four nail systems only (the old
  nine-way CHOOSER stays unused). Direction 2 ("comparison table") was rejected in v2 as the frame of the
  page; here it is the right tool for one question, so it lives in a sheet, not on the page.
- Help me choose (#dlg-guide). The screen's question: "Which nails suit me?" One question on the screen,
  "What matters most to you?", with its four answers as buttons (K07: no dropdowns); the answer is the card
  that lights up with "Suits you best" (on a phone it moves up under the question). Four cards with label |
  value rows (K06: no tile grid), lined up across the cards with subgrid on a sideways iPad, 2 x 2 upright,
  stacked on phones. Money in the unit people decide on (W09): "New set" is the lowest new-set price, not the
  category's refill "from"; "Next time" is the whole amount (refill, or removal + new set added up). All
  words come from the menu's own bullets and the old chooser; prices are worked out from services.js.
  A quiet last row for "only want colour" (the gel manicure; opens its sheet with Gel colour picked).
  Opened from the greeting (second button), beside the search box and under BIAB, SNS, Soft gel and Acrylic.
- Fit: whole sheet without scrolling on the iPad Air sideways at 820 and Safari 725 (English, Hindi,
  Korean; Vietnamese scrolls 14px of bottom padding in Safari). Photos shrink on short screens.
- Logo: the attached file is the same drawing as img/logo.svg, with its wordmark as live text in Noto
  Serif Display (not on devices), so the outlined img/logo.svg is used. It is tall (the G behind the name),
  so it is 104px high on tablets (92 desktop, 60-66 phones) to keep the name readable. img/logo-wide.svg removed.
- Screen-question test on every screen: greeting, list and service sheet pass. Two fixes from the checkout rule
  ("total on the button, pinned above it"): the service sheet's Add button shows the running total of the
  picked version and extras ("Add to my choices · $60"); the My choices total stays pinned in view while a long
  list scrolls. Kept: the language select (K07 keep-when: rarely changed, 8 options).
- Lint: 4 findings, all false positives (h1 balance comes from the shared h1-h3 rule; prices have tabular figures).
- v8.1: owner's new photos replace the blurry 348px ones (the old 174px originals upscaled): manicure-care
  (Manicure, Deluxe, Hand & foot type), pedicure-bowl (Spa Pedicure, Package, toe tidy), nails-buffing (tidy,
  removals, repair), nails-milky-biab (BIAB), nails-ombre-almond (Acrylic full set, Ombre), nails-cat-eye
  (Cat Eye). WebP, never enlarged, long side at most 1400px. The waxing picture was not used: waxing shows
  body-area diagrams, and its tubes carry made-up brand text. Still old and soft: SNS, Soft gel / Gel-X,
  French tips, chrome, nail art, 3D flower, extra long, toe gel full set, kids, glove / sock, BIAB extension.
