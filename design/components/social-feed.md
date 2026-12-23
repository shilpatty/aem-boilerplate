---
id: social-feed
version: 0.1.0
lifecycle: interim
---

# Social feed

## 1. Requirements

## 2. Rules and reasons

heading + a horizontal strip of social posts (profile line, image,
clamped caption, whole card links to the post) with arrows and a segmented
progress bar (source h_insta "Life at Emirates" Instagram strip, kept as a
static snapshot — stardust/dynamic-features.md #6).
Schema: stardust/eds-schema/index.json (section "insta").
Decode tier: reconstructive (one row per post).

Authoring rows (classified by content):
  - head (no image): <h2> (bold marks the emphasised part) + intro paragraph(s)
  - profile (image, no link): avatar image | name paragraph, followers paragraph
  - post (image + link): image | caption paragraph(s), then a paragraph holding the
    post link (a /reel/ link adds the play glyph)

Behaviour (live, observed): one post per arrow click (track translate .5 s), the
progress segment follows, arrows disabled at the ends; swipe below 992px.

@ew-exempt post link — its text (the post URL) is config; the link is the card's
  invisible overlay. Profile line on posts 2…n — presentational copies of the
  authored profile row (instrumentation stripped).
