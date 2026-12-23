---
id: role-explorer
version: 0.1.0
lifecycle: interim
---

# Role explorer

## 1. Requirements

## 2. Rules and reasons

"Explore opportunities": role chips (desktop slider) / role
cards (mobile scroller) opening a role panel (desktop: in place of the chips;
mobile: bottom sheet) with the role's description and its open jobs.
Source: discover-roles / container-role-exploration. Schema:
stardust/eds-schema/airline-airport-operations.json (section "ao-roles").
Decode tier: reconstructive (one row per role).

Authoring rows:
  1. head: section heading (<h2>) + intro paragraph | background image(s)
     (first = desktop, optional second = mobile below 992px)
  2..N. one row per role: role name | card image | panel image | description
     (classified by content: the first text is the name, the first image the
     card image, the second the panel image, the remaining text the description)
  last. a paragraph holding the "See all vacancies" link (shown in the panel)

Open jobs: fetched from the source-host job API (`data-jobs-api` on the block
section, default the source host) — CORS-blocked off-origin, the panel then
shows its "See all vacancies" link only (stardust/dynamic-features.md #3/#4).

@ew-exempt derived — the card labels, the panel pill and the mobile panel name
  repeat the role name (presentational copies, stripped of editor indices)
