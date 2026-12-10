# Build notes

- Stack: one static index.html + services.js (all menu data) + img/ + fonts/. No build step,
  so it runs on GitHub Pages as is.
- Starting point: templates/website-library/10-marlo-salon (tokens, pill buttons with arrow
  chip, dot labels, sticky header pattern, mobile menu). Rebuilt for a service catalogue.
- Library components used: none from components/ (no effects needed; contract says calm).
- Logo: the site's logo.svg used live text in Noto Serif Display, which is not installed on
  most devices. Rebuilt with outlined glyphs (img/logo.svg) and a wide lockup (img/logo-wide.svg).
- Photos: all from the salon's own website and Zenoti booking page. Gallery photos are 174px
  originals, upscaled 2x with Lanczos.
- Waxing has no photos, so each card shows a body-area diagram that highlights what is waxed.

## Data sources and conflicts
Prices follow the printed menu image. The website's data feed differs on:
- Gel Manicure: menu $40, website $48
- Nail Repair: menu $5, website $8
- SNS Removal + New SNS: menu $55, website "SNS Removal & Redone" +$5
- Website lists "Acrylic Soak Off $20" and "Gel / SNS Soak Off $15" in add-ons; the menu
  has these as removals in each category, so they are shown there.

Written by us (not on the salon's site): the "Extra Glove / Sock Treatment" description, all
waxing descriptions, the add-on explanations (chrome, cat eye, ombre, 3D flower), and every
category "What is it / Good for / How long it lasts". "How long it lasts" is general
industry guidance. Salon staff should check these.

## In-store use
- "Add to my choices" on every service; a bar shows the count and an estimated total;
  "See my choices" opens a large summary to show staff at the counter.
- Store mode: open the page with ?store (for example .../?store) on the salon iPad. After
  3 minutes without a touch it closes dialogs, clears choices and search, resets text size
  and scrolls to the top.

## Effort split (rough)
Structure and content 35%, components and states 35%, theme 15%, checks and fixes 15%.
No single effect over 5%.
