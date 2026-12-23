---
id: video-split
version: 0.1.0
lifecycle: interim
---

# Video split

## 1. Requirements

## 2. Rules and reasons

two-column row: heading + text on one side, an image with a
play button opening a video on the other (source full-faq ivc row, "Our people").
Schema: stardust/eds-schema/airline-airport-operations.json (section "ao-people").
Decode tier: template-slotted.

Authoring (classified by content, any row/cell layout):
  - heading (<h2>) and text paragraphs
  - image(s): the first is the desktop image; an optional second one is the
    mobile (below 768px) art direction
  - video: a paragraph holding the video link (YouTube, Vimeo or .mp4)
  - CTA: any other paragraph holding a link

@ew-exempt video source link — the play button's link text (the URL) is config,
  visually replaced by the play glyph
