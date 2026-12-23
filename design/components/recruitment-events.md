---
id: recruitment-events
version: 0.1.0
lifecycle: interim
---

# Recruitment events

## 1. Requirements

## 2. Rules and reasons

upcoming recruitment events listing (source
bLorh__recruitment_section + upcoming_rec-container): intro with a "Recruitment
Day process" dialog, banner, location filter, and event groups (Open day /
Invite only) each with a message, an Apply CTA and its event cards.
Schema: stardust/eds-schema/cabin-crew.json (section 4, "cc-events" + "cc-modal").
Decode tier: reconstructive (one row per event). Use with Section Metadata
`style | flush, full-bleed`.

Authoring rows (classified by content and cell count, any order):
  - intro (1 cell): <h2>, text paragraphs, a paragraph with a `#…` link that
    opens the dialog
  - dialog (1 cell, the next row holding a heading): heading + body
  - banner (1 cell): image(s) — desktop first, optional mobile (below 768px)
  - filter (1 cell): label paragraph, a nested list of regions > countries
    (first item without a sub-list = "all"), the empty-state paragraph
  - group (3 cells): label | message | CTA — opens a group; "open" in the label
    paints it green, otherwise blue
  - event (4 cells): location ("City, Country") | date | time | details

Behaviour (rebuild-native of the live select2 filter + modal): the filter shows
the events of the chosen region or country, hides empty groups and shows the
empty state; the dialog opens from the intro link and closes on backdrop,
close button and Escape; in-page links to this section scroll under the bar.

@ew-exempt derived — each card's type tag repeats its group label and the
  below-992px Apply under each list repeats the group CTA (stripped clones); the
  select's options and shown value are derived from the location list, which
  stays in the DOM as their source and is not displayed
