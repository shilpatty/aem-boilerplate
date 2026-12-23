# Dynamic features — Emirates Group Careers (5-page replica)

Curated from `stardust/dynamics/dynamic-features.generated-plan.md` (41 draft rows, 2026-12-22). Hands-off: every
owner decision below is a named assumption; the interim tier ships; nothing is set decided-out by assumption.

## Listings contract

none — the five pages carry no index-fed listing blocks. The home "Work with us around the world" country strip
(14 flag cards) is editorial content, authored as rows (static, no index).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | chrome-menu | header "Careers" menu (hover/click panel, 9 links) + mobile menu | M | 5/5 | rebuild-native | runtime | self | planned | chrome-interaction | none — header contract is the spec | stardust/chrome/header-contract.json |
| 2 | m-modal-trigger-js-trigger-modal-rmh | recruitment-event "Find out more" modal (home events carousel; cabin-crew events) | M | 2/5 | rebuild-native | runtime | self | planned | modal-loader | none | `.js_trigger_modal_rmh` → `div.content` modal, home + cabin-crew |
| 3 | home-job-search | hero job search "Find your next move" — typeahead from `/api/v1/jobs?title=`, submit → `/search-and-apply/?title=<kw>` | S/A | 1/5 | rebuild-native (box) + data-fed (typeahead) | widget | needs-business-decision | interim | off-origin-data | ASSUMPTION: the job-search app (`/search-and-apply/`, `/api/v1/jobs*`) stays on the source host; the box submits there (absolute URL); typeahead off until the owner exposes the API to the new host (CORS) | home-search.js: `location.href = "/search-and-apply/?title=" + kw`; `fetch(v+"/api/v1/jobs-unique-props")` |
| 4 | a-first-party-api-get-api-v1-jobs(-unique-props) | jobs API (typeahead data) | A | 1/5 | data-fed | widget | needs-business-decision | interim | off-origin-data | merged into #3 | GET /api/v1/jobs-unique-props → 200 |
| 5 | v-video-youtube | YouTube players behind the video bands | V | 4/5 | embed-passthrough | content | self | planned | media-as-url | none (public ids) | `section.video_comp__dlts` |
| 6 | home-instagram-feed | "Life at Emirates" Instagram post strip (images from scontent-*.cdninstagram.com / fbcdn) | V/T | 1/5 | static-snapshot | content | self | planned | static-snapshot | reason: server-rendered feed; images rehosted (CDN URLs expire); unfreeze: owner wires a feed widget | `section.h_insta`; hosts scontent-lhr11-1.cdninstagram.com etc. |
| 7 | countries-marquee | "Work with us around the world" scrolling country strip | L | 1/5 | client-only | content | self | planned | carousel | none — authored rows + scroll motion as observed | `.countries_marquee_hm` 14 cards |
| 8 | martech-stack | GTM-NWV7B4T (injects OneTrust CMP d630075f-…, GA/Ads, LinkedIn, Meta, Snap, Reddit, TikTok, X, Tapad pixels, session replay) + Dynatrace RUM | T | 5/5 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | ASSUMPTION: carried over in `stardust/martech-contract.json`, every part disabled; owner enables (`stardust/martech-handoff.md`) | stardust/martech/ ; rows 14–37 of the draft merged here |
| 9 | onetrust-consent | OneTrust banner + preference centre | T | 5/5 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | injected by GTM's OneTrust CMP template → `consent.cmp` stays disabled; ships with GTM when the owner enables it | GTM library "OT.CMP >" |
| 10 | x-sign-in-account-links | header "Login" (candidate account on the ATS) | X | 5/5 | static-snapshot | content | needs-backend | interim | link-out | ASSUMPTION: link kept to the source host's login URL (not decided-out) | header link "Login" |
| 11 | a-cms-app-settings-object-datalayer | `window.dataLayer` | A | 5/5 | embed-passthrough | embed | self | planned | read-settings | created by GTM boot in martech.js | inline dataLayer |
| 12 | i18n-locale-variants-en-x-default | hreflang en / x-default | I18N | 5/5 | static-snapshot | content | self | planned | locale-tree | single locale (en) — no tree; hreflang not emitted for 5 pages | `<link rel=alternate hreflang>` |
| 13 | v-iframe-without-src-runtime-injected-embed | `onetrust-text-resize` 0×0 iframe | V | 5/5 | embed-passthrough | embed | self | planned | embed-passthrough | part of OneTrust (#9) — no own work | "onetrust-text-resize, 0×0" |
| 14 | inspect-hosts | www.google.com, t.co, pixel-config.reddit.com, px.ads.linkedin.com, alb.reddit.com, tr.snapchat.com | A | 5/5 | embed-passthrough | embed | self | planned | consent-gated-tags | classified: ad/retargeting beacons fired by GTM tags — part of #8 | draft rows 1–5, 9 |
| 15 | c-ekstatic-net / ajax.googleapis.com | Emirates shared CDN (fonts, icon font) / jQuery CDN | T | 5/5 | static-snapshot | content | self | planned | — | fonts self-hosted (register R-01); jQuery not needed by the rebuild | draft rows 14, 16 |

## Decision batch

One message to the owner (hands-off: recorded, interim tier shipped):

1. **Tags & consent** (#8, #9, #11): enable GTM-NWV7B4T on the new host (`martech-handoff.md`); OneTrust rides in GTM.
   Add the new host to the OneTrust domain d630075f-… and the GTM container's host conditions.
2. **Job search** (#3, #4): keep `/search-and-apply/` and `/api/v1/jobs*` on the current host (assumed), or expose the
   API to the new host for typeahead.
3. **Login** (#10): keep the link to the current candidate login (assumed).
4. **Instagram strip** (#6): keep as a snapshot (assumed) or connect a live feed.
5. **Fonts** (register R-01): confirm the web licence for Emirates-Bold/Light on the new host.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none: no row is decided-out (hands-off assumptions never set it) | — |
