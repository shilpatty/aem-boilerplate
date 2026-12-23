---
id: benefit-tabs
version: 0.1.0
lifecycle: interim
---

# Benefit tabs

## 1. Requirements

## 2. Rules and reasons

section heading and intro above a scrolling strip of tabs with a
sliding highlight pill, and one panel per tab (image beside a title and text)
(source tabs_list__vifd / tc__vifd "Employee benefits"; working-with-us).
Below 992px the tabs stack as a list and a tab opens its panel as a full-screen
sheet with a close button. Schema: stardust/eds-schema/working-with-us.json
(section 4, `.wwu-benefits`). Decode tier: reconstructive (one row per tab).

Authoring rows (classified by content):
  - head (no image, no `#…` link): the <h2> and the intro paragraph(s)
  - tab: a paragraph holding only a `#…` link = the tab label (the link is the
    tab, as on the live page), the image, the <h3> and the text paragraph(s);
    any cell layout; the first tab is active. Without a label link the tab shows a
    stripped copy of the <h3>.

Behaviour (live, rebuilt native): click switches the panel (fade .4 s) and slides
the pill under the active tab (.75 s); the strip's arrows scroll it and hide at
its ends.

@ew-exempt tab label fallback — stripped copy of the panel title, only when no
  label link is authored
@ew-exempt sheet title (below 992px) — stripped copy of the section heading
