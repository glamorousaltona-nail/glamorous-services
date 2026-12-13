# Glamorous services browser

Static site for GitHub Pages: index.html, services.js (all prices, bullet points (gets: per
service, points: per type), times and photos), lang/ (one translation file per language, loaded
when chosen, English falls back for anything missing; bullets and times are keyed by their English
text), img/, fonts/. Edit services.js to change the menu, and the matching text in lang/*.js when
a name, bullet point, version label or time changes. Services that differ only by finish or
version are one entry with options: (picked in the sheet); Deluxe and Glove / Sock are extras:.
The page is only a greeting screen (animated logo, "Welcome" changing through the 8 languages, "See services and prices"
and "Help me choose" buttons; once a visit, again after 2 minutes idle), a price list with a search box, a language picker and a
tap-for-details sheet, and the Help me choose sheet (BIAB, SNS, soft gel and acrylic side by side, one question, GUIDE in
services.js, guide: in lang/*.js; prices worked out from the menu): no other chooser questions, hero, booking, calling,
salons or reviews. The header uses the owner's full logo (img/logo.svg, the G behind the name).

Design process: unslop, installed at .claude/skills/unslop, copied from
kylev202/uiux-skills @ 84cde06 (core-design/unslop, without evals/). Studio files in .unslop/.
