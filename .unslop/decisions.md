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
