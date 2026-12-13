# Glamorous Nails & Beauty: services and prices

A simple, large-print service and price list for customers in the salon (on an iPad) and online.
It opens on a short greeting: the Glamorous logo draws itself in, then "Welcome", in the
logo's own serif (Noto Serif Display Light), writes itself in and changes gently through all eight languages (Xin chào, 欢迎光临, 어서 오세요, ...), starting with the
customer's own, with a
"See services and prices" button (a tap anywhere also works) and a "Help me choose" button beside it. The greeting shows once per visit,
in the customer's language, and comes back after 2 minutes without a touch (search and choices are kept), then lifts away to "Services and prices", with a search box: type a word such as "gel" or
"brows" and only the matching services stay on the page. Below that is every service and price,
grouped by type, each with short bullet points of what you get. Tap a service to see it in full:
a bigger photo, the price, the time and every bullet point, with a button to add it. There is no booking, calling or salon information on the page. Customers can
add services to "My choices" and show the list to the team at the counter.

## Help me choose
Many customers do not know the difference between BIAB, SNS, soft gel / Gel-X and acrylic.
"Help me choose" (on the greeting, beside the search box, and under each of those four types in
the list) shows the four side by side: what each one is, how it feels, the length, how long it
lasts, the price of a new set and what you pay next time (a refill, or a removal and a new set).
One question, "What matters most to you?", lights up the one that suits best. A last line points
people who only want colour on their own nails to the gel manicure. The words are in `GUIDE` in
`services.js` (translations in `guide:` in each `lang/` file); every price is worked out from the
menu, so a price change in `services.js` shows here too.

## Languages
The globe button at the top switches the whole page between English, Vietnamese, Chinese
(simplified), Hindi, Japanese, Korean, Portuguese and Spanish. On a first visit the page uses
the phone's own language if it is one of these. The choice is remembered on that device.
In "My choices", each service also shows its English name so the team can read it.

## For the salon iPad
Open the site with `?store` at the end of the address, for example
`https://<your-github-name>.github.io/<repo-name>/?store`.
In store mode the page always starts in English, and resets itself (search and choices cleared,
back to English, greeting shown again) for the next customer after 2 minutes without a touch.
Tip: add it to the iPad home screen (Share, then Add to Home Screen): it then opens full screen,
without Safari's address bar, under the name "Glamorous". Turn on Guided Access so customers
stay on this page. The page is laid out for the iPad standing sideways (how the salon uses it): every type of
service shows at once at the top, never cut off. It also works upright. Sideways, a
service opens with its photo on the left and everything else on the right.
Checked for the salon's iPad Air (4th generation) standing sideways, both from the home screen
and in Safari: every service, even Manicure with its three versions and two extras, fits on the
screen without scrolling. It works best on iPadOS 16 or newer (Settings, General, Software Update).
For the counter: set Settings, Display & Brightness, Auto-Lock to Never while Guided Access is on,
so the screen stays on between customers.

## Changing a price, bullet point or photo
Everything is in `services.js`. Find the service, change the number after `price:`, or the
bullet points after `gets:` (what the customer gets, one short line each, for example
`gets: ["Nail shaping", "Cuticle care", "Gel colour of your choice"]`), save, and push to GitHub.
Each type of service has two to four bullet points of its own after `points:`.

Services that come in versions (Manicure, Spa Pedicure, Pedicure & Manicure, the nail and toe
tidy-ups, acrylic full set and refill, chrome, and the removals) are one entry with `options:`,
one line per version, each with its own `label:` (for example "No polish"), `price:` and `time:`.
The customer taps the service and picks one. The `name:` of each version is what shows in
"My choices" for the team. Extra Deluxe and Glove / Sock are listed after `extras:` in Manicure,
Spa Pedicure and Pedicure & Manicure, and offered as tick boxes there; they have `extra: true`,
so they do not show in the list on their own. To change a photo, put the new picture in
`img/` and change the file name after `photo:`.

## Translations
Each language has its own file in `lang/` (`vi.js`, `zh.js`, `hi.js`, `ja.js`, `ko.js`,
`pt.js`, `es.js`). English is the text in `services.js` and `index.html`.
- Changing a price or photo needs nothing in `lang/`: prices and photos come from `services.js`.
- Changing a name in `services.js`: also change it in each `lang/` file, found by the service id
  (for example `"gel-manicure": ["Manicura en gel"]`).
- Bullet points (`gets:` and `points:`) are translated in `bul:` in each `lang/` file, by their
  exact English words, the same way as times. A new or changed bullet shows in English until
  you add it there. Bullets shared by several services (such as "Cuticle care") are written once.
  The version labels (`label:` in `options:`) are translated there too.
- Appointment times are translated by their exact English wording, in `time:` at the top of
  each `lang/` file. A new or changed time shows in English until you add it there.
- The search finds words in the chosen language and in English, so "gel" works everywhere.
- Adding a new service: it shows in English in every language until you add a line for its id
  in `svc:` in each `lang/` file. Nothing breaks if you leave it.
- The chooser questions are not on the page at the moment; their translations are kept in
  `chooser:` in case they come back.
The translations were written for this page and have not yet been checked by native speakers.
Ask a fluent speaker to read each language before relying on it.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, folder `/ (root)`.
