---
id: quote-split
version: 0.1.0
lifecycle: interim
---

# Quote split

## 1. Requirements

## 2. Rules and reasons

a section heading with a quotation and its attribution beside a
tall portrait image (source ivc row, "Message from our chairman"; working-with-us).
Schema: stardust/eds-schema/working-with-us.json (section 2, `.wwu-chair`).
Decode tier: template-slotted. At >= 992px the image sits left, the text right.

Authoring (classified by content, any row/cell layout):
  - heading (<h2>)
  - quote: the first text paragraph after the heading
  - attribution: any further text paragraph(s)
  - image(s): the first is the desktop image, an optional second one the mobile
    (below 768px) art direction
