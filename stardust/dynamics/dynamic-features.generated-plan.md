<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-22T16:35:06.980Z · input stardust/current/_dynamics.json (5 pages, 40 findings) · target probe https://main--e64d9d43--aemcoder.aem.page · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-unknown-third-party-host-www-google-com | A | unknown third-party host www.google.com | 5/5 | static-snapshot | — | needs-human-capture | delivered-by-capture | inspect | inspect the XHR, add a vendor row | output already carries "www.google.com" |
| 2 | a-unknown-third-party-host-t-co | A | unknown third-party host t.co | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 3 | a-unknown-third-party-host-pixel-config-reddit-com | A | unknown third-party host pixel-config.reddit.com | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 4 | a-unknown-third-party-host-px-ads-linkedin-com | A | unknown third-party host px.ads.linkedin.com | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 5 | a-unknown-third-party-host-alb-reddit-com | A | unknown third-party host alb.reddit.com | 5/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 6 | a-cms-app-settings-object-datalayer | A | CMS / app settings object dataLayer | 5/5 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 7 | a-first-party-api-get-api-v1-jobs-unique-props | A | first-party API GET /api/v1/jobs-unique-props | 1/5 (reach 1/5) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 8 | a-first-party-api-get-api-v1-jobs | A | first-party API GET /api/v1/jobs | 1/5 (reach 1/5) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? | **dead on target (404)** |
| 9 | a-unknown-third-party-host-tr-snapchat-com | A | unknown third-party host tr.snapchat.com | 1/5 | static-snapshot | — | needs-human-capture | pending | inspect | inspect the XHR, add a vendor row |  |
| 10 | i18n-locale-variants-en-x-default | I18N | locale variants en,x-default | 5/5 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://www.dnata.com/en/about/corporate" |
| 11 | l-listing-candidate-countries-marquee-inner-whitespace-nowra | L | listing candidate countries_marquee_inner whitespace-nowrap (14 cards) | 1/5 | index-backed | block | needs-business-decision | pending | listing-index-backed | index-driven or editorially curated? |  |
| 12 | m-modal-trigger-aria-haspopup-chrome-only-button-content | M | modal trigger aria-haspopup (chrome only) → button:content | 5/5 (reach 10/5) | rebuild-native | runtime | self | pending | chrome-interaction | none (the header contract is the spec) |  |
| 13 | m-modal-trigger-js-trigger-modal-rmh-div-content | M | modal trigger js_trigger_modal_rmh → div:content | 1/5 (reach 1/5) | rebuild-native | runtime | self | pending | modal-loader | none |  |
| 14 | t-unknown-third-party-host-ajax-googleapis-com | T | unknown third-party host ajax.googleapis.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 15 | t-rum-dynatrace | T | RUM: Dynatrace | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 16 | t-unknown-third-party-host-c-ekstatic-net | T | unknown third-party host c.ekstatic.net | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-tag-manager-google-tag-manager | T | tag manager: Google Tag Manager | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | t-consent-onetrust | T | consent: OneTrust | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | CMP domain script reuse on the new host |  |
| 19 | t-analytics-google-analytics-ads | T | analytics: Google Analytics / Ads | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 20 | t-marketing-ad-retargeting-pixel | T | marketing: ad / retargeting pixel | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 21 | t-unknown-third-party-host-static-ads-twitter-com | T | unknown third-party host static.ads-twitter.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 22 | t-unknown-third-party-host-www-redditstatic-com | T | unknown third-party host www.redditstatic.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 23 | t-unknown-third-party-host-sc-static-net | T | unknown third-party host sc-static.net | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 24 | t-analytics-session-replay | T | analytics: session replay | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 25 | t-unknown-third-party-host-analytics-twitter-com | T | unknown third-party host analytics.twitter.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 26 | t-unknown-third-party-host-pixel-tapad-com | T | unknown third-party host pixel.tapad.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 27 | t-unknown-third-party-host-adservice-google-com | T | unknown third-party host adservice.google.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 28 | t-unknown-third-party-host-www-linkedin-com | T | unknown third-party host www.linkedin.com | 5/5 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.linkedin.com" |
| 29 | t-unknown-third-party-host-www-facebook-com | T | unknown third-party host www.facebook.com | 5/5 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "www.facebook.com" |
| 30 | t-unknown-third-party-host-tr6-snapchat-com | T | unknown third-party host tr6.snapchat.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 31 | t-unknown-third-party-host-px4-ads-linkedin-com | T | unknown third-party host px4.ads.linkedin.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 32 | t-unknown-third-party-host-analytics-ipv6-tiktokw-us | T | unknown third-party host analytics-ipv6.tiktokw.us | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 33 | t-unknown-third-party-host-capi-automation-s3-us-east-2-amaz | T | unknown third-party host capi-automation.s3.us-east-2.amazonaws.com | 5/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 34 | t-unknown-third-party-host-tr-snapchat-com | T | unknown third-party host tr.snapchat.com | 4/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 35 | t-unknown-third-party-host-scontent-lhr11-1-xx-fbcdn-net | T | unknown third-party host scontent-lhr11-1.xx.fbcdn.net | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 36 | t-unknown-third-party-host-scontent-lhr11-1-cdninstagram-com | T | unknown third-party host scontent-lhr11-1.cdninstagram.com | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 37 | t-unknown-third-party-host-scontent-lhr6-2-cdninstagram-com | T | unknown third-party host scontent-lhr6-2.cdninstagram.com | 1/5 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 38 | v-iframe-without-src-runtime-injected-embed | V | iframe without src (runtime-injected embed) | 5/5 | embed-passthrough | embed | needs-human-capture | pending | embed-passthrough | resolve the runtime src from a rendered capture |  |
| 39 | v-video-youtube | V | video: YouTube | 4/5 | embed-passthrough | content | self | delivered-by-capture | media-as-url | none (player ids are public) | output already carries "www.youtube.com" |
| 40 | x-sign-in-account-links | X | sign-in / account links | 5/5 | decided-out | — | needs-backend | delivered-by-capture | decided-out | auth / commerce on the new host? | output already carries "https://emiratesjobs.avature.net/careers" |

## Triage

- **Ships autonomously (reproducibility `self`):** 3 row(s) — read-settings, chrome-interaction, modal-loader.
- **One owner decision batch:** 31 row(s) — inspect the XHR, add a vendor row · which tier for the target host; consumer on the migrated pages? · index-driven or editorially curated? · which tags run on the new host; property ids · CMP domain script reuse on the new host · resolve the runtime src from a rendered capture.
- **Already delivered by the capture pipeline:** 6 row(s) — no work.
- **Host-bound on the target:** 2 of 2 probed API paths — the off-origin data work.
- **Martech:** OneTrust · 0/1 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **tags** — 24
- **detect** — 7
- **off-origin data** — 2
- **interactive** — 2
- **locale wave** — 1
- **listings** — 1
- **embeds** — 1
- **media** — 1
- **register** — 1
