# Glamorous Nails & Beauty: services and prices

A simple, large-print service browser for customers in the salon (on an iPad) and online.
It opens straight on one question, "What would you like done today?". After one or two taps
the customer sees the service that suits them, why, the price, and add-ons that go with it.
Below that is every service and price. There is no booking, calling or salon information on
the page. Customers can add services to "My choices" and show the list to the team at the counter.

## Languages
The globe button at the top switches the whole page between English, Vietnamese, Chinese
(simplified), Hindi, Japanese, Korean, Portuguese and Spanish. On a first visit the page uses
the phone's own language if it is one of these. The choice is remembered on that device.
In "My choices", each service also shows its English name so the team can read it.

## For the salon iPad
Open the site with `?store` at the end of the address, for example
`https://<your-github-name>.github.io/<repo-name>/?store`.
In store mode the page always starts in English, and resets itself (back to English, choices
cleared) for the next customer after 3 minutes without a touch.
Tip: add it to the iPad home screen (Share, then Add to Home Screen) and turn on Guided
Access so customers stay on this page.

## Changing a price, description or photo
Everything is in `services.js`. Find the service, change the number after `price:` or the
text after `desc:`, save, and push to GitHub. To change a photo, put the new picture in
`img/` and change the file name after `photo:`.

## Translations
Each language has its own file in `lang/` (`vi.js`, `zh.js`, `hi.js`, `ja.js`, `ko.js`,
`pt.js`, `es.js`). English is the text in `services.js` and `index.html`.
- Changing a price or photo needs nothing in `lang/`: prices and photos come from `services.js`.
- Changing a name or description in `services.js`: also change it in each `lang/` file, found
  by the service id (for example `"gel-manicure": ["name", "description"]`).
- Adding a new service: it shows in English in every language until you add a line for its id
  in `svc:` in each `lang/` file. Nothing breaks if you leave it.
- The answers in the chooser are found as `"question id:service id"`, for example
  `"hands:gel-manicure"`, using the first service named in `best:` or `list:`.
The translations were written for this page and have not yet been checked by native speakers.
Ask a fluent speaker to read each language before relying on it.

## Changing the questions and suggestions
The questions at the top are `CHOOSER` in `services.js`. Each answer can ask one more
question, and each option names the service that suits best (`best:`), a reason (`why:`),
other services worth a look (`also:`) and add-ons (`extras:`), using the service ids.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, folder `/ (root)`.
