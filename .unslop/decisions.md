# Decisions

- Mode: new build (a service-menu web app; the existing site at glamorousnailbeauty.com stays as is).
- Size: M (one page app). Team run solo by the creative director, role files read in turn
  (no subagents spawned: the user did not ask for them).
- Driver: frontend-web-design -> unslop, installed at .claude/skills/unslop from
  kylev202/uiux-skills @ b169df4 (without evals/).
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
