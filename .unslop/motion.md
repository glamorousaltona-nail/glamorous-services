# Motion (Dec 2026)

Owner asked for more effect, motion and animation. Stance: calm, warm, purposeful. Every
movement says something; nothing loops; with reduced motion the page is complete and still.
Tokens: --ease-out (entrances, travel), --ease-in (exits), --spring (small pops), 160/240/420ms.

| Trigger | What moves | What it tells you | Spec | Reduced motion |
|---|---|---|---|---|
| Page opens | Heading, price key, search rise 14px, 80ms apart; type bar fades in | Where to start reading | 640ms ease-out, once | Static |
| Scroll | Rows settle up 20px from 20% opacity as they enter (CSS scroll-driven, own row timeline) | The list continues | Ends by 80% entry, so a row at rest is never faded | Static |
| Scroll | Dotted leader runs from the name to its price | This price belongs to this name (the printed menu's leader) | Ends when the row is fully in view | Drawn |
| Scroll | Gold rule under each type name draws out | A new type of service starts | Ends when the heading is fully in view | Drawn |
| Scroll / chip tap | Dark pill slides between type chips (clip-path on a dark copy) | Which type you are looking at | 420ms ease-out, retargets mid-flight | Jumps |
| Language change | Page cross-fades from the old words to the new; the row you were reading stays in place | The words changed, you did not lose your place | View transition 300ms | Instant swap, place still kept |
| Search focus | Field ring turns gold, lens grows 10% and turns gold | The box is ready for typing | 240ms | Colour only |
| Typing | Rows that come back rise in (first 12, 30ms apart); "N services found" rolls in; Clear pops in | The list changed because of what you typed | 300ms / 280ms / 260ms spring | Instant |
| Add | Button sinks on press; tick draws itself; photo arcs down into "My choices"; bar bumps; count and total roll | It was added, and this is where it went | Press 160ms, tick 340ms, flight 620ms, bump 360ms | Swap only |
| Last item removed | Bar sinks away | Nothing chosen now | 200ms ease-in | Hidden at once |
| See my choices | Dialog rises with a slight scale; backdrop fades | A layer opened over the list | 320ms ease-out | Instant |
| Remove in dialog | Item slides 16px left and fades, then the total rolls | That item left the list | 180ms ease-in | Instant |
| Close / Esc | Dialog and backdrop fade quicker than they opened | Back to the list | 200ms ease-in | Instant |
| Hover (mouse only) | Plus icon turns 90 degrees | This button adds | 240ms spring | Static |

| Tap a service | Card sinks 1%; on phones the sheet rises from the bottom edge, elsewhere it rises and scales like the choices dialog | A layer with this service opened | 380ms ease-out / 320ms | Instant |
| Close the sheet | Drops back down on phones (240ms ease-in), fades elsewhere | Back to the list | 240 / 200ms | Instant |
| Scroll to a new type | The type bar scrolls sideways to keep the current chip in view | Where you are in the menu | Smooth scroll | Jumps |

| Page opens (once a visit), or 2 minutes without a touch | Greeting: the wordmark opens from its centre, then the two halves of the G open out of it, top and bottom; then "Welcome", the line and the button rise 90ms apart | This is Glamorous, and the way in is this button | Wipe 900ms, G 1000ms (from 550ms), words 640ms from 1150ms, once | Static, all shown |
| Greeting showing | "Welcome" changes language in the logo's serif: the old word softens and fades first; the new one is written in left to right behind a soft-edged sweep while it comes into focus and its letters draw together from wide tracking; starts with the customer's language, then all eight in turn | Every language is welcome here, and the page speaks yours | First word written at 1.15s; then a change every 3.4s; out 420ms ease-in, in from 380ms: sweep 1250ms, settle 1700ms; stops when the greeting closes | One word, the page language, no change |
| Tap the greeting, its button, Enter or Esc | Words fade up and out, then the cover lifts off the price list (gold edge visible while it moves); the list's own opening plays underneath | The price list was under here | 200ms ease-in, lift 620ms in-out | Gone at once |

Removed or refused: hover lift on rows (the scroll-in animation owns translate), image zoom, looping or
ambient motion, staggered entrances on every section, number tickers.

Merged with main's language picker (it replaced the text-size control, so the text-size pill
was dropped and the cross-fade moved to the language switch).

Checked: rest states (every fully visible row has opacity 1 and a full leader at three scroll
positions), chip pill strip, flight frames, dialog Esc and remove, bar exit, reduced motion,
390 and 1440 wide, no console errors, no horizontal overflow, Vietnamese with the type chips wrapping onto two lines.
