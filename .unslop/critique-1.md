# Critique 1 (render-and-critique loop, rounds 1 to 3)

Rendered at 390, 820, 1180 (iPad landscape) and 1440, at all three text sizes. Shots in
.unslop/shots/1 to 5. Lint: 3 notes, all justified (see below). Contrast: every text pair AA
or better (lowest 5.69:1); gold #A07A56 (3.4:1) is used only for dots, stars and lines.

## Scores (0 to 4)
| Dimension | Score | Evidence |
|---|---|---|
| D1 Brief fit and distinctiveness | 3 | Printed menu made touchable; real salon photo leads; in-store choices list fits the counter use |
| D2 Visual hierarchy | 3 | Price is the second thing read on every card; one dark primary action per view |
| D3 Typography | 3 | One family, 18px base, three text sizes, tabular prices |
| D4 Colour and contrast | 4 | Brand gold kept for state and lines; all text AA |
| D5 Layout, spacing, alignment | 3 | Even grids, concentric radii; last-row orphans where a category has an odd count |
| D6 Content and copy | 3 | Every service has a photo or diagram, price and plain description; jargon explained per category |
| D7 Interaction and states | 3 | Search with ranking and empty state, help-me-choose, dialogs, choices list, open/closed status |
| D8 Accessibility | 3 | Native dialogs, labelled controls, 44px+ targets, focus rings, spoken prices, reduced motion |
| D9 Craft details | 3 | Layered shadows, outlined images, header fixed-size so text scaling never crowds it |
| D10 Motion purpose | 3 | Only hover lifts, chip turn, dialog and bar entrances; all off under reduced motion |
| D11 Responsiveness | 3 | No overflow at any width or text size (checked by script) |
| D12 AI-slop absence | 3 | No filler badges, invented stats or reviews; real photos; diagrams carry information |
| Total | 37 / 48 | Passes the stop criteria (>= 36, every dimension >= 3) |

## Findings fixed in the loop
- P1 Logo text unreadable (live text in a missing font): rebuilt as outlined paths, new wide lockup.
- P1 Horizontal overflow at the largest text size (prices, salon buttons, footer link, header).
- P1 Invented claims removed: walk-ins welcome, "we always tell you before we start".
- P2 Desktop pill nav wrapped to two lines; "Help me choose" marked current at the top.
- P2 Category "from" prices used add-ons; now explicit per category.
- P2 Search returned 23 loose matches for "shellac"; now ranked, best matches only.
- P2 iPad portrait showed one card column; now two.

## Lint notes justified
- rule 16: .hero h1 inherits text-wrap: balance from the global h1 rule.
- rule 18: .price has font-variant-numeric: tabular-nums.
- rule 12: the stars are text glyphs with role="img" and a spoken label, not emoji.

## Open (P2/P3)
- Pedicure and waxing services have no real photo: pedicures use the gold water image,
  waxing uses body-area diagrams. Real pedicure photos would lift those cards.
- Gallery nail photos are only 174px originals, so they look soft on retina screens.
