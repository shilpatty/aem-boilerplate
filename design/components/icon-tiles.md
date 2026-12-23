---
id: icon-tiles
version: 0.1.0
lifecycle: interim
---

# Icon tiles

## 1. Requirements

## 2. Rules and reasons

centred section head above a grid of icon tiles (icon, title,
short text): three columns at >= 992px, a two-up swipe slider with a progress bar
below (source hm_tiles "Our key employee focus areas"; working-with-us).
Schema: stardust/eds-schema/working-with-us.json (section 3, `.wwu-focus`).
Decode tier: reconstructive (one row per tile).

Authoring rows (classified by content):
  - head (no image): the <h2> (bold part = the emphasised words) and the intro
    paragraph(s)
  - tile: the icon image, the <h3> and the text paragraph(s); any cell layout
