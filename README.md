# Glamorous Nails & Beauty: services and prices

A simple, large-print service browser for customers in the salon (on an iPad) and online.
It opens straight on one question, "What would you like done today?". After one or two taps
the customer sees the service that suits them, why, the price, and add-ons that go with it.
Below that is every service and price. There is no booking, calling or salon information on
the page. Customers can add services to "My choices" and show the list to the team at the counter.

## For the salon iPad
Open the site with `?store` at the end of the address, for example
`https://<your-github-name>.github.io/<repo-name>/?store`.
In store mode the page resets itself for the next customer after 3 minutes without a touch.
Tip: add it to the iPad home screen (Share, then Add to Home Screen) and turn on Guided
Access so customers stay on this page.

## Changing a price, description or photo
Everything is in `services.js`. Find the service, change the number after `price:` or the
text after `desc:`, save, and push to GitHub. To change a photo, put the new picture in
`img/` and change the file name after `photo:`.

## Changing the questions and suggestions
The questions at the top are `CHOOSER` in `services.js`. Each answer can ask one more
question, and each option names the service that suits best (`best:`), a reason (`why:`),
other services worth a look (`also:`) and add-ons (`extras:`), using the service ids.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, folder `/ (root)`.
