# Critique 1 (v4, after two fix loops)

Shot at 390x844, 820x1180, 1180x820, 1440x900 in English, Vietnamese, Hindi, Japanese, Korean
(.unslop/shots/1 and 2). No horizontal overflow, no console errors. Lint: 3 findings, all false
positives (h1 has text-wrap: balance from the global h1-h3 rule; .price and .c-total strong use
tabular-nums).

Fixed in the loops
- P1 bullets broke mid-phrase and were cut with "…" (inline list + line clamp): now a wrapping
  flex list, each bullet whole, nothing clamped.
- P1 Vietnamese bullets squeezed beside Add: bullets span the card; Add shares the time's line.
- P2 stretched cards spread bullet lines apart: pinned to the top.
- P2 iPad detail photo upscaled to 640px: sheet capped at 28rem, photo at 38dvh.
- P2 blank strip above the sheet photo (sticky close bar's padding); Remove buttons wrapping on phones.
- P3 hover lift removed: the scroll-in animation owns `translate`, so it never showed.

Scores (0-4): hierarchy 3, typography 3, colour 3, layout and spacing 3, density and scannability 4,
consistency 3, states 3, accessibility 3, responsiveness 4, motion 3, copy 3, distinctiveness 3.
Total 37/48.

Open (P2/P3)
- Photos are small salon originals; at sheet size they are soft. New photos would help most.
- Cards in a two-column row stretch to the taller card, leaving a gap above the time on short ones.
- Translations of the new bullets have not been read by native speakers.
- Phone rows with five bullets are still about 170px tall; the alternative (clamping) hid content.
