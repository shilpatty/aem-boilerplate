---
id: dress-code
version: 0.1.0
lifecycle: interim
---

# Dress code

## 1. Requirements

## 2. Rules and reasons

section heading + one wide image on desktop; below 992px a
segmented tab bar switches between per-tab images (source dress-code +
nav__tabs, "Recruitment event dress code").
Schema: stardust/eds-schema/cabin-crew.json (section 6, "cc-dress").
Decode tier: reconstructive (one row per tab).

Authoring rows (classified by content):
  - heading (<h2>)
  - desktop image: a row holding only an image
  - tabs (2 cells): label (a `#…` link, as on the live page) | image — one row per
    tab, first tab active

Behaviour (live js_tabs_nav, rebuilt native): click (or Enter on the tab link)
slides the white marker (.4 s) and cross-fades the panels (.5 s).
