---
id: link-tiles
version: 0.1.0
lifecycle: interim
---

# Link tiles

## 1. Requirements

## 2. Rules and reasons

heading + a grid of white link tiles with a chevron, three per
column; below 992px the columns become swipeable pages with a segmented
progress bar (source category_comp_sh "Explore available roles").
Schema: stardust/eds-schema/index.json (section "roles").
Decode tier: template-slotted (the authored list is the grid).

Authoring (classified by content, any row/cell layout):
  - heading (<h2>) and optional intro paragraphs
  - one bulleted list of links — one tile per item, filled column by column

Behaviour (source slick below 992px, rebuilt native): swipe moves one page;
the progress segment follows. Tiles open in a new tab like the source.
