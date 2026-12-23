---
id: marquee-strip
version: 0.1.0
lifecycle: interim
---

# Marquee strip

## 1. Requirements

## 2. Rules and reasons

heading + an endlessly scrolling strip of linked image cards
with a title and a count pill (source countries_marquee_hm "Work with us around
the world"). Schema: stardust/eds-schema/index.json (section "countries").
Decode tier: reconstructive (one row per card).

Authoring rows (classified by content):
  - head (no image): <h2> (bold marks the emphasised part) + optional paragraphs
  - card: image | title paragraph holding the card's link, then the count paragraph

Behaviour (live, observed): the strip starts scrolling (60 s per loop, linear,
endless) when it enters the viewport; hover pauses it; the image zooms on hover.
The whole card is the link: the title's own anchor stretches over the card (::after).

@ew-exempt second strip — aria-hidden presentational copy of the cards that makes
  the loop seamless (instrumentation stripped, links out of the tab order)
