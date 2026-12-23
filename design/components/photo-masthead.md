---
id: photo-masthead
version: 0.1.0
lifecycle: interim
---

# Photo masthead

## 1. Requirements

## 2. Rules and reasons

centred page title, intro line and call to action above a
three-column photo grid (source masthead_em "Working with us"). Schema:
stardust/eds-schema/working-with-us.json (section 1, `.wwu-mast`).
Decode tier: template-slotted.

Authoring (classified by content):
  - text row: the <h1>, text paragraph(s), and a paragraph that is only a link
    (the call to action; bold = primary button)
  - photo row (only images): one column per cell, left first; a cell holding two
    images stacks them. Below 992px only the first column shows.
