---
id: story-tabs
version: 0.1.0
lifecycle: interim
---

# Story tabs

## 1. Requirements

## 2. Rules and reasons

centred section heading, a row of tabs and one panel per tab
(image beside a title and text) — source tabbed-stories-comp "What to expect in
Dubai" (living-in-dubai). Schema: stardust/eds-schema/living-in-dubai.json
(section 2, `.ld-tabs-sec`). Decode tier: reconstructive (one row per tab).

Authoring rows (classified by content):
  - head (no image): the <h2>; bold part = regular weight, the rest light
  - tab: a paragraph holding only a `#…` link = the tab label (as on the live
    page, where the tab buttons carry their own copy), the image, the <h3> and the
    text paragraphs — any cell layout; first tab active. Without a label link the
    tab shows a stripped copy of the <h3>.

Behaviour (live tabs, rebuilt native): click (or Enter / arrow keys on the tab)
switches the panel (color/border .3 s, panel fade 1 s).

@ew-exempt tab label fallback — stripped copy of the panel title, only when no
  label link is authored
