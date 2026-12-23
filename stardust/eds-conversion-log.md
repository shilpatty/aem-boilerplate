# EDS conversion log — Emirates Group Careers

## Publish decision (2026-12-22)
Decision: **publish**. Made by the site owner for this run (recorded by the runner, hands-off). Every delivered page,
the redirects sheet and the chrome documents (nav, footer and their locale variants) go live on the aem.live origin
(deploy-batch.mjs without --no-publish, or POST https://admin.hlx.page/live/…).

## C0 foundation (2026-12-22)
- header, footer: template-slotted from /nav and /footer (authored nodes moved; nav trigger label's text nodes moved into the trigger anchor; social/logo labels moved into visually-hidden spans).
- Fonts: Open Sans (OFL) + Emirates-Light/Bold + iconography self-hosted as captured — LICENSING ALERT (R-01), see fonts/LICENSING.md.
- Section styles: grey, flush, full-bleed. Module cap 750/970/1130 on `main > .section > div`.
- Lint: clean (eslint, stylelint, breakpoint-lint, design-tokens check). styles/tokens.css is generated and excluded from stylelint (camelCase component token names).

## C-archetype airline-airport-operations (2026-12-22)
Page `/airline-airport-operations` (program) — schema `stardust/eds-schema/airline-airport-operations.json`. Names (locked, plan.json edsBlockName where one exists):
| proto section | EDS | decode tier | notes |
|---|---|---|---|
| `.subnav` | block `secondary-nav` | template-slotted | sticky = its section (`.secondary-nav-container`); targets via Section Metadata `anchor` (→ `data-anchor`, id set at runtime); scroll-spy/is-stuck/scrollup lifted from career.js; drops the header shadow (`body:has(.secondary-nav)`) |
| `.career-head` | block `career-header` | template-slotted | 2 images = desktop + mobile art direction; section style `grey` |
| `.ao-roles` | block `role-explorer` | reconstructive (one row per role) | chips/cards/panel; role names are `<p>` (proto role = body); card labels + pill = stripped presentational copies (@ew-exempt derived); jobs API source-host interim (CORS) via Section Metadata `job-category`; anchor `our_vacancies_comp` |
| `.ao-video` | block `video-feature` | template-slotted | style `flush, full-bleed`; video link moved as its `<p>` and painted as the play glyph (@ew-exempt video source link) |
| `.ao-people` | block `video-split` | template-slotted | source `full-faq` ivc row — the plan's `faq-accordion` module tag on this page is this row: no Q&A exists here, so `faq-accordion` is built by cabin-crew (first page with an accordion) |
| `.joinus` | block `joinus-cta-band` | template-slotted | shared closing band for every page |
- Media: 20 editorial images → `media/airline-airport-operations/` (da-media-upload). Play glyph = decorative, `blocks/video-*/play-circle.svg`.
- Harness artifacts (not defects): block-roundtrip `secondary-nav` ROLE SWAP "Our People" = the proto's scroll-spy toggle copy (harness drops section-metadata, so EDS targets don't resolve there) — run with `--map secondary-nav=.subnav__actions`, 0 🔴, EW 32/32; qa-gate header/footer h=0 (no /nav, /footer docs on the static harness server).
- davids-model-lint: 0 🔴, 3 🟡 (secondary-nav / joinus-cta-band single-column prose: bespoke components reused on 2/5 pages; role-explorer differing cell counts: head / role / CTA rows by design).
- Lint clean (eslint, stylelint, breakpoint-lint mobile-first, tokens). units.json `aao-roles.build` += `.role-explorer-chip, .role-explorer-card`.
- Published gate (preview origin): 1440 aligned 0.23 % Δh 0; 360 1.98 % Δh 0; MISSING/HIDDEN 0, clipped 0. Round 1 fix: CTA `<p>` margin-bottom (10 px) in career-header / joinus-cta-band. Crop header 0.00 % / footer 0.42 % (1440), 0.00 % / 0.03 % (360). Chrome parity 1440: 0 deltas (live navigation).

## C-archetype cabin-crew (2026-12-22)
Page `/cabin-crew` (recruitment) — schema `stardust/eds-schema/cabin-crew.json`.
| proto section | EDS | decode tier | notes |
|---|---|---|---|
| `.subnav` | block `secondary-nav` | template-slotted | reused; style `flush` |
| `.cc-head` | block `career-header` | template-slotted | reused; style `grey` |
| `.cc-look` | block `criteria-split` (new) | template-slotted | desktop + mobile images (art direction at 992); anchor `best_job_comp` |
| `.cc-events` + `.cc-modal` | block `recruitment-events` (new) | reconstructive | style `flush, full-bleed`; 109 events authored as a static snapshot (rows location / date / time / details under group rows label / message / CTA); location filter = native select built from the authored region>country list; "more about" link opens an authored dialog row; mobile Apply + tag pill = stripped copies (@ew-exempt); map pin = decorative inline SVG |
| `.cc-info` | block `video-split` variant `contained` | template-slotted | additive variant (shared block, airline re-gated: pass) |
| `.cc-dress` | block `dress-code` (new) | reconstructive | tabs authored as `#tab_*` links + image per tab row |
| `.cc-train` | block `card-carousel` (new) | reconstructive | style `grey`; arrows + progress, swipe |
| `.cc-pay` | block `faq-accordion` variant `benefits` | reconstructive | style `grey`; `:pay-*:` icons in `/icons`; label / bold value pairs; mobile pay images not authored (hidden below 992 on source) |
| `.cc-grow` | block `card-carousel` variant `portrait` | reconstructive | |
| `.cc-video` | block `video-feature` | template-slotted | reused; style `flush, full-bleed` |
| `.cc-faq` | block `faq-accordion` (new) | reconstructive | tab rows + title / answer rows |
| `.cc-join` | block `joinus-cta-band` | template-slotted | reused |
- Content: Rome maps href made fully-qualified (source is document-relative `google.com/maps?…`, davids-model D4). Media: 41 uploads → `media/cabin-crew/`.
- Harness artifacts (not defects): block-roundtrip run with `--map criteria-split=.cc-look__text` and icons pre-converted on a harness copy; dress-code tabs authored as links (ROLE SWAP resolved); 0 🔴, EW 516/516. qa-gate header/footer h=0 (no chrome docs on the harness) and cc-events unit count (counts optgroups).
- davids-model-lint: 0 🔴, 8 🟡 (D1 secondary-nav / joinus-cta-band single-column; D3 differing cell counts in recruitment-events, dress-code, card-carousel ×2, faq-accordion ×2 — head / tab / item rows by design).
- Lint clean. units.json build selectors added for events, training, grow, pay, faq. Units waiver (`overrides.json` all-1440 / all-360): training-card bodies the source wraps in an inline `<span>` — same text, same line count.
- Published gate (preview origin): 1440 aligned 0.13 % Δh −4; 360 0.12 % Δh +2; MISSING/HIDDEN 0, clipped 0. Crop header 0.00 % / footer 0.06 % (1440), 0.00 % / 0.05 % (360). Chrome parity 1440: 0 deltas. gate-evidence exit 0. Airline re-gate after video-split change: 1440 0.23 % Δh 0, 360 1.98 % Δh 0 (pass).

## C-archetype index (2026-12-22)
Page `/` (landing, DA document `/index`) — schema `stardust/eds-schema/index.json` (+ `image-band` entry: the prototype's `div.image-band` is not a `<section>`, added so the EDS section order lines up for qa-gate).
| proto section | EDS | decode tier | notes |
|---|---|---|---|
| `.home-top` | block `intro-hero` (new) | template-slotted | style `grey`; eyebrow = first paragraph after the h1; search box built from an authored link with an empty query parameter (`/search-and-apply/?title=`, source host — dynamic-features #3 interim): link URL → form action, anchor unwrapped (EW6), its `<p>` is the visually-hidden label, placeholder = derived copy (@ew-exempt); desktop + mobile banner (art direction at 768) |
| `.events` | block `card-carousel` variant `events` | reconstructive | additive: link-only card paragraphs now go to `.card-carousel-actions` (no such paragraphs on cabin-crew); CTA = bottom bar; italic part of the h2 = muted; controls below 992 only. Cabin-crew re-gated: pass |
| `#uae-nationals` | block `video-split` variant `link-more` | template-slotted | additive variant (chevron text link, 550px image kept in the module at every width); airline + cabin-crew re-gated: pass |
| `#numbers` | block `stats-counter` (new) | reconstructive | lead row (italic = muted) + one row per figure (number / label + description); odometer = aria-hidden derived copy, authored number visually hidden (@ew-exempt); label/text paragraphs inline (unit boxes match the source's inline runs) |
| `.image-band` | block `image-band` (new) | template-slotted | style `flush, full-bleed`; desktop + mobile images (art direction at 992) |
| `.roles` | block `link-tiles` (new) | template-slotted | style `grey`; ONE authored list = the grid (column-major, 3 rows); swipe pages + progress below 992; tiles open in a new tab like the source |
| `.countries` | block `marquee-strip` (new) | reconstructive | style `full-bleed`; image / title link + count per row; title anchor stretched over the card; second strip = aria-hidden stripped copy (@ew-exempt); 60 s loop starts in view, hover pause |
| `.insta` | block `social-feed` (new) | reconstructive | style `full-bleed`; static snapshot (dynamic-features #6); head row, profile row (copied onto posts 2…n, stripped), 15 post rows image / caption / post link (overlay, URL text @ew-exempt); `/reel/` adds the play glyph; arrows + 15 progress segments |
| `#join_us_home` | block `joinus-cta-band` | template-slotted | reused |
- Media: 37 uploads → `media/index/` (da-media-upload). Play glyph = decorative, `blocks/social-feed/play-circle.svg`.
- Harness artifacts (not defects): block-roundtrip run on a harness copy of the prototype (`stardust/.work/rollout/index/harness/`) where the invalid `<h2><p>Life at …</p></h2>` nesting is flattened and the countries' hidden overlay anchor + title span are expressed as one title link (the authored model); 0 🔴 at 1440 and 360, EW 92/92. qa-gate header/footer h=0 (no chrome docs on the harness).
- davids-model-lint: 0 🔴, 8 🟡 (D1 intro-hero / image-band / link-tiles / joinus-cta-band single-column — bespoke fixed compositions; D3 differing cell counts in card-carousel, stats-counter, marquee-strip, social-feed — head / item rows by design).
- Lint clean. units.json build selectors added for event-cards, role-links, insta-posts, number-labels, number-texts, footer-links (`.site-footer .footer-links li`).
- Published gate (preview origin): round 1 1440 0.90 % Δh 20 units FAIL (margin collapse through the module heads, play glyph not a button, label/text runs) → fixed (flow-root heads, source-like button, inline runs); final 1440 aligned 0.56 % Δh 0; 360 0.64 % Δh 1; MISSING/HIDDEN 0, clipped 0, units within. Crop vs a fresh live stitch: header 0.54 % / footer 0.40 % (1440), 1.57 % / 1.53 % (360) — the frozen baseline's header band is blank (fixed header masked), so the header crop uses the live stitch. Chrome parity 1440: within tolerance. Motion verified on preview: odometer counted 3/3, marquee moving, Instagram arrow step 371 px. gate-evidence exit 0.

## C-archetype living-in-dubai (2026-12-22)
Page `/living-in-dubai` (destination) — schema `stardust/eds-schema/living-in-dubai.json`.
| proto section | EDS | decode tier | notes |
|---|---|---|---|
| `.ld-top` | block `intro-hero` variant `collage` | template-slotted | style `grey`; additive variant (index re-gated: pass, same numbers). Text row = h1 / eyebrow / paragraph + the YouTube link (play control, @ew-exempt URL text; click swaps in the player) + poster image; media-only row = collage, one column per cell. restoreAtDelivery implemented: GSAP-equivalent pin + clip-path reveal at >= 992px (pin one viewport, side columns ±342.7 %, clip inset(100px 34.27 % 21 %) → 0, play fades in, intro fades + title scaleX 1.25; scrub 1 s expo catch-up); the pin re-measures once the section is laid out. The plan's `video-feature` reuse on this page is this band (a fixed part of the collage, not a standalone band) |
| `.ld-tabs-sec` | block `story-tabs` (new) | reconstructive | one row per tab: label (`#tab-…` link, as dress-code — EW7, the link is the tab) / image / h3 + text; panel id = the label hash (deep-linkable); h2 bold part = regular |
| `.ld-exp` | block `card-carousel` variant `spotlight` | reconstructive | style `grey`; additive (one position per card, current card lit; card-as-link EW6: the card's link paragraph → overlay anchor, unwrapped into the text; "See all" head link moved below the controls under 992px by flex order, no copy; chevron = decorative `i.icon`). Cabin-crew + index re-gated: pass, same numbers |
| `.ld-gc` | block `gallery-carousel` (new) | reconstructive | head row h2 + subline; slide rows image / h3 + text + link; arrows (>= 992px) step one slide .3 s, swipe; description = inline run (unit box = the source's inline span) |
| `.ld-plat` | block `card-carousel` variant `compact` | reconstructive | style `grey`; additive (185px cover image, plain 18px title, inherited text) |
| `.joinus` | block `joinus-cta-band` | template-slotted | reused |
- Media: 32 uploads → `media/living-in-dubai/` (da-media-upload). Play glyph = decorative, `blocks/intro-hero/play-circle.svg`.
- Harness artifacts (not defects): block-roundtrip run on a harness copy (`stardust/.work/rollout/living-in-dubai/harness/`) where the invalid `<h2><p>…</p></h2>` nesting is flattened, the tab buttons are the authored `#tab-…` links, the bottom "See all" responsive duplicate is dropped and the third gallery text's spans are one run; maps `intro-hero=.ld-top story-tabs=.ld-tabs-sec card-carousel=.ld-exp, .ld-plat gallery-carousel=.ld-gc joinus-cta-band=.joinus`; 0 🔴 at 1440 and 360, EW 65/65. qa-gate header/footer h=0 (no chrome docs on the harness).
- davids-model-lint: 0 🔴, 6 🟡 (D3 differing cell counts in intro-hero, story-tabs, card-carousel ×2, gallery-carousel — head / item rows by design; D1 joinus-cta-band single-column). The video link is authored in the text cell (a cell holding only image + URL is a D1 🔴).
- Lint clean. units.json build selectors added for ld-tabs, ld-exp-items, ld-gallery-items, ld-platinum-cards.
- Published gate (preview origin): round 1 1440 aligned 4.81 % Δh 20 units FAIL (margin collapse through the intro text and the tabs head: −10 px each; gallery text block box vs the source's inline span) → fixed (flow-root heads, inline run); final 1440 aligned 0.38 % Δh 0; 360 0.10 % Δh 0; MISSING/HIDDEN 0, clipped 0, units within (no waiver). Crop header 0.54 % / footer 0.46 % (1440), 1.57 % / 0.03 % (360) — header vs a fresh live stitch (the frozen baseline's header band is blank), footer vs the frozen baseline. Chrome parity 1440: 0 deltas (header 5/5 texts, footer 22/22). Motion verified on preview: pin fixed → absolute after one viewport, clip inset → 0, play opacity 1, columns −342.7 %; tabs switch; spotlight / gallery / platinum arrows step (platinum 6 positions). Re-gates after the shared-block changes: index 1440 0.56 % Δh 0 / 360 0.64 % Δh 1, cabin-crew 1440 0.13 % Δh −4 / 360 0.12 % Δh 2 (documented units override) — unchanged. gate-evidence exit 0.

## C-archetype working-with-us (2026-12-22)
Page `/working-with-us` (static) — schema `stardust/eds-schema/working-with-us.json`.
| proto section | EDS | decode tier | notes |
|---|---|---|---|
| `.wwu-mast` | block `photo-masthead` (new) | template-slotted | text row h1 / intro / bold CTA link (red button, out-of-scope target kept absolute on the source host); photo row = one column per cell (2.15fr/1fr/.85fr, the middle cell's two images stacked); below 992px only the lead column (72.8 % aspect) |
| `.wwu-chair` | block `quote-split` (new) | template-slotted | h2 + quote (first paragraph) + attribution; portrait image left of the text from 992px (row-reverse), desktop + mobile art direction at 768 |
| `.wwu-focus` | block `icon-tiles` (new) | reconstructive | head row (h2, strong = 400 weight; intro) + one row per tile (svg icon / h3 / text); 3-column grid from 992px, two-up swipe row + progress below; tile text = inline run; icon line = the live baseline box (48+2 / 38+7 px) |
| `.wwu-benefits` | block `benefit-tabs` (new) | reconstructive | head row (h2, intro) + one row per tab: label (`#…` link = the tab, EW7) / image / h3 + text; panel id = label hash; pill slides .75 s, strip arrows hide at the ends; below 992px a tab opens its panel as a full-screen sheet (heading copy @ew-exempt, close button) |
| `.wwu-video` | block `video-feature` variant `ring` | template-slotted | style `flush, full-bleed`; additive (hollow 45px ring before the quote, band inset 15px r8 below 768px). Airline re-gated: pass, same numbers |
| `.wwu-gallery` | block `gallery-carousel` variant `even` | reconstructive | additive: paragraphs before a slide's h3 = the spaced uppercase kicker (`.gallery-carousel-pre`); `even` = 50/50 split from 992px (identical to the default at >= 1200). Living-in-dubai re-gated: pass, same numbers |
| `.wwu-init` | block `card-carousel` variant `duo` | reconstructive | style `grey`; additive (two cards side by side, image 185×280 left, from 992px with no carousel; 300px swipe cards + progress below; card text = inline run; "Find out more" chevron = CSS glyph) |
| `.wwu-brands` | block `card-carousel` variant `brands` | reconstructive | additive: the first row is the head even with its image (banner full-bleed 397px + shade, h2 over it from 992px; 189px 768–991px; heading only below 768px); logo cards, the h3 link = card-as-link overlay (EW6, unwrapped into the title); 4-up, arrows + progress. Cabin-crew + index + living-in-dubai re-gated: pass, same numbers |
| `.wwu-joinus` | block `joinus-cta-band` | template-slotted | reused; button-only band (bold link) — the button sits 32px below the band top (additive `:has` rule) |
- Media: 39 uploads → `media/working-with-us/` (da-media-upload; the six icons are pure-vector SVG < 3 KB). Play glyph = decorative (video-feature's), ring = CSS.
- Harness artifacts (not defects): block-roundtrip run on a harness copy (`stardust/.work/rollout/working-with-us/harness/`) where the brands section's responsive duplicate (`.wwu-brands__mob`: a second banner + h2) is dropped; maps `photo-masthead=.wwu-mast quote-split=.wwu-chair icon-tiles=.wwu-focus benefit-tabs=.wwu-benefits video-feature=.wwu-video gallery-carousel=.wwu-gallery card-carousel=.wwu-init, .wwu-brands joinus-cta-band=.wwu-joinus`; 0 🔴 at 1440 and 360, EW 88/88 (🟡 art-direction image counts, 🟠 the YouTube URL = @ew-exempt). qa-gate header/footer h=0 (no chrome docs on the harness).
- davids-model-lint: 0 🔴, 7 🟡 (D3 differing cell counts in photo-masthead, icon-tiles, benefit-tabs, gallery-carousel, card-carousel — head / item rows by design; D1 joinus-cta-band single-column; D4 six SVG icons — verified pure vector).
- Lint clean. units.json build selectors added for wwu-focus-tiles, wwu-benefit-tabs, wwu-gallery-slides, wwu-initiative-cards, wwu-brand-cards.
- Published gate (preview origin): round 1 1440 aligned 0.12 % Δh 5 units FAIL (selectors; then tile text block box vs the source's inline span, tile icon line 2px short, initiative text box), 360 aligned 0.29 % Δh 17 (focus head margin collapse −10 px, icon line −7 px per tile row) → fixed (flow-root head, icon line box, inline runs); final 1440 0.06 % Δh 1; 360 0.02 % Δh 0; MISSING/HIDDEN 0, clipped 0, units within (no waiver). Crop vs a fresh live stitch: header 0.00 % / 0.00 %, footer 0.64 % / 0.03 % (1440 / 360). Chrome parity: 1440 0 deltas (header 5/5, footer 22/22); 360 1 delta (burger aria-label Menu — the foundation's justified one). Motion verified on preview: tab click → panel 3 shown, pill 13 → 302 px; 360 tab opens the sheet, close shuts it; gallery arrow −482 px, brands arrow −275 px, 5 brand positions (8 at 360), tiles 5 positions at 360. Re-gates after the shared-block changes: index 1440 0.56 % Δh 0 / 360 0.64 % Δh 1, cabin-crew 1440 0.13 % Δh −4 / 360 0.12 % Δh 2 (documented units override), living-in-dubai 0.38 % Δh 0 / 0.10 % Δh 0, airline-airport-operations 0.23 % Δh 0 / 1.98 % Δh 0 — unchanged. gate-evidence exit 0.

## C-final — foundation request queue (2026-12-22)
- One queued request (shared carousel controls / `.h2-module` scoped copies in role-explorer, video-split and reused carousels) deferred as code debt: duplication only, 0 visual delta. Foundation unchanged (`foundation-freeze.mjs check`: 21 files). Final gate-all tables re-run against the live host `main--e64d9d43--aemcoder.aem.live`.

## D-site — site assembly (2026-12-22)
- Redirects sheet `/redirects.json` (DA, previewed + published): the source's trailing-slash URLs `/working-with-us/`, `/living-in-dubai/`, `/airline-airport-operations/`, `/cabin-crew/` → their delivered extensionless paths (301 verified on aem.live). seed-redirects found no other changed URL.
- Served sitemap 5 = assembled 5; `/nav`, `/footer` carry `robots: noindex`; `/` 200.

## E2-link-audit — link targets closed (2026-12-22)
- Audited the served `.plain.html` of `/`, `/working-with-us`, `/living-in-dubai`, `/airline-airport-operations`, `/cabin-crew`, `/nav`, `/footer`: 223 hrefs, 194 unique, each GET on aem.live / its host (`stardust/rollout/e2-link-audit.txt`). Served hrefs match content/*.html exactly.
- In scope: all 5 plan pages linked root-relative and extensionless from nav, footer and `/` → 200; anchors resolve after decoration (`#tab_*`, `#more_about_upcom_rec`, header `#` triggers handled by JS).
- Scope extension (direction.md named decision): 54 links / 13 source paths outside the 5-page plan kept absolute on `www.emiratesgroupcareers.com` (all 200). Externals kept; 1 bot-blocked 403 (tripadvisor), not a 404.
- `localize-links.mjs --check` exit 0; no content edits, no redeploy, no gate re-runs.

## F-optimize — delivery-quality sweep (2026-12-22)
- `optimize.mjs --base https://main--e64d9d43--aemcoder.aem.live --all`: run-1 5 open P2 `ai-search/jsonld` (no JSON-LD on any page; the source capture has it on all 5), 0 P1, 0 source parity. No block/foundation code touched.
- content/*.html: each page's metadata block gained a `json-ld` row carrying the source's structured data (EDS renders it as `<script type="application/ld+json">` in head; verified on aem.live). cabin-crew omits the source's recruitment-events `Event` @graph (dynamic feed, 56 KB). Deployed via `deploy-batch.mjs` (preview + live, 5/5 OK).
- run-2: health 100/100, 0 open findings, 5 P2 fixed. Gate re-run 1440/360 (`--only` all 5): 5/5 delivered (4 PASS + cabin-crew documented units override). `autofix-aem.mjs --dry-run`: 0 candidates.
- Pre-existing, out of F scope: `done-check` reports pages_not_live for the trailing-slash paths in coverage (`/working-with-us/` etc. answer the intended 301 from the D-site redirects sheet), plus header_parity/library/site_index gaps.

## Folder-index URLs — source URL fidelity (2026-12-22)
- Why: the source serves the 4 inner pages as folder URLs with a trailing slash, and migrate's folder-index rule (`stardust/migrated/<slug>/index.html` → `publicUrl`/`servedPath` keeps the `/`) makes `/<slug>/` the delivered URL. Deploy had put the documents at `/<slug>` with D-site redirects `/<slug>/` → `/<slug>`, so done-check reported `pages_not_live:4`.
- Moved `content/<slug>.html` → `content/<slug>/index.html` (DA `/<slug>/index`, served at `/<slug>/`) for working-with-us, living-in-dubai, airline-airport-operations, cabin-crew; deployed live with `deploy-batch.mjs` (plus `/index`, `/nav`, `/footer`: 7/7 OK).
- Old documents removed (`stardust/.work/rollout/probes/remove-docs.mjs`): live + preview unpublished and DA source deleted for `/<slug>` (all 204). Redirects sheet reversed: `/<slug>` → `/<slug>/` (301 verified on aem.live; `/<slug>/` 200).
- Links: `localize-links.mjs` normalized 10 root-relative hrefs to `/<slug>/` (nav 4, footer 4, index 1 `/cabin-crew/#upcoming_events_comp`, cabin-crew 1); `--check` exit 0. Media are DA media (`./media_*` relative to `/<slug>/`): 126 checked, 0 broken, 0 about:error.
- Bookkeeping: coverage rows keep `path` `/<slug>` (the key; `publicUrl` adds the `/` from the folder-index migratedHtml), `deployedUrl` → `/<slug>/` via update-coverage; deploy ledger's 4 stale `/<slug>` rows dropped (targeted edit — no script removes ledger rows); units `.paths` → `/<slug>/index`. Query index / sitemap re-indexed: served 5 = assembled 5.
- Re-gate (live host, fresh captures): 1440 and 360 both 4 PASS + cabin-crew documented units override = 5/5 delivered; numbers unchanged. verify --all 5 verified; done-check no longer reports pages_not_live.
