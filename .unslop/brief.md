# Brief (v2, redesign)

Scene: a client in the salon waiting area with the iPad, or at home on her phone. She knows
roughly what she wants ("something on my nails that lasts", "my feet done") but not what it is
called here or what it costs.

Job: answer one or two plain questions and see the service that suits her, why it suits her,
the price, and the add-ons people choose with it. Or skip the questions and read the full price
list. Add choices to show the team. Nothing else: no hero, no booking, no calling, no salons,
hours or reviews.

Voice: warm, plain, unhurried; the receptionist asking "what are you after today?".
Words I can picture: "counter-side", "consultation", "printed price list".

Reference: the receptionist's two questions at the counter, then the salon's printed price card.

Content inventory: 9 categories, 62 services, all prices and descriptions in services.js
(unchanged). Category "what is it / good for / how long it lasts" (already written, marked as
general guidance). Photos in img/. New: the chooser tree (CHOOSER in services.js), written only
from facts already in the menu data. Package savings are computed from menu prices.

IA: slim header (logo, text size) / chooser: question, answer tiles, follow-up question,
suggestion (best match, also worth a look, good to add on) / every service and price (sticky
category jump, one list per category) / one line of small print. "My choices" bar when used.

States: nothing chosen yet; first answer chosen (follow-up shown, answer summarised with
Change); suggestion shown; list-type answers (waxing areas, removals) with no single best;
choices bar empty/filled; choices dialog empty/filled; text size 3 steps; store-mode reset;
no-JS message.

Success: from the first screen, a first-time visitor reaches a priced suggestion in two taps,
and can find "SNS Overlay" and its price in the full list in under 30 seconds.
Text 18px+ base, targets 44px+, AA contrast, no horizontal overflow at any size.
