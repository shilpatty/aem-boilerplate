---
id: stats-counter
version: 0.1.0
lifecycle: interim
---

# Stats counter

## 1. Requirements

## 2. Rules and reasons

lead line + a row of key figures whose leading digits roll up
like an odometer when the row enters the viewport (source ek-num "The Emirates
Group in numbers"). Schema: stardust/eds-schema/index.json (section "numbers").
Decode tier: reconstructive (one row per figure).

Authoring rows (classified by content):
  - lead (no figure): paragraph(s); italic marks the muted part
  - figure: a paragraph holding only the number ("120,000+"), then the label
    paragraph ("TOTAL EMPLOYEES"), then the description paragraph(s)

Behaviour (live, observed): each figure's first two digits roll (5 s ease-in-out)
the first time the figure scrolls into view.

@ew-exempt odometer digits — aria-hidden presentational copy of the authored
  number, which stays in the DOM (visually hidden) as the accessible value
