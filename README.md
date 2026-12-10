# Glamorous Nails & Beauty: services and prices

A simple, large-print service and price list for customers in the salon (on an iPad) and online.
It opens straight on "Services and prices", with a search box: type a word such as "gel" or
"brows" and only the matching services stay on the page. Below that is every service and price,
grouped by type. There is no booking, calling or salon information on the page. Customers can
add services to "My choices" and show the list to the team at the counter.

## For the salon iPad
Open the site with `?store` at the end of the address, for example
`https://<your-github-name>.github.io/<repo-name>/?store`.
In store mode the page (search, choices and text size) resets itself for the next customer after 3 minutes without a touch.
Tip: add it to the iPad home screen (Share, then Add to Home Screen) and turn on Guided
Access so customers stay on this page.

## Changing a price, description or photo
Everything is in `services.js`. Find the service, change the number after `price:` or the
text after `desc:`, save, and push to GitHub. To change a photo, put the new picture in
`img/` and change the file name after `photo:`.

## Hosting
GitHub Pages: Settings, Pages, Deploy from a branch, `main`, folder `/ (root)`.
