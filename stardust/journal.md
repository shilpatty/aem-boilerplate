# Journal — Emirates Group Careers replica

## Phase 1 — extract (2026-12-22)
- Flow: replica — the design is kept (hands-off; switch to redesign not requested).
- Inventory: 5 pages crawled (the fixed site plan), Provenance: 5/5 live.
- Page types: landing (index) · static (working-with-us) · destination (living-in-dubai) · program (airline-airport-operations) · recruitment (cabin-crew) — five archetypes, one page each.
- Module candidates: 8 (joinus-cta-band ×5, video-feature ×4, faq-accordion ×4, card-carousel ×4, gallery-carousel ×2, career-header ×2, secondary-nav ×2, intro-hero ×2) → stardust/migration.json.
- Sizing: contentMaxWidth 1130px (module caps), shell fluid, probe 2560, consistent.
- Consent: OneTrust banner not dismissed by crawl auto-dismiss; `#onetrust-accept-btn-handler` click verified — gates pass --consent.
- Header contract: 1440 — 1 menu control, 2 states, 9 links; 390 — no controls.
- Fonts: Open Sans (site-hosted woff) + Emirates Bold/Light (c.ekstatic.net, proprietary) + iconography icon font.

## Phase 2 — preserve-direction (2026-12-22)
- Promoted stardust/current/design/ → design/ verbatim (root DESIGN.md / PRODUCT.md links; .hlxignore covers them); design-validate exit 0.
- direction.md written (preserve mode). Register: 1 entry, R-01 proprietary Emirates faces (deferred, licensing handover) — rendering is a pure replica.
- Dynamics: 41 draft rows → 15 curated rows, all with a disposition; 5 owner decisions recorded as assumptions (tags/consent, job search, login, Instagram, fonts).
- Martech: GTM-NWV7B4T injects OneTrust (domain d630075f-…) via the OT CMP template → consent.cmp disabled, GTM route disabled; tagNotes cite the library.
- Publish decision recorded in stardust/eds-conversion-log.md.

## Phase 3/4 — index
- source-spec compare: 1440 0 section Δh (marquee x + odometer strips only); 360 0 section Δh, 6px sub-pixel offset.
- Gate rounds: 4 per width (iter3 extend, iter4 accept-residual: chrome-parity vs post-settle live snapshot only).
- 1440: pixel 0.49% aligned, Δh 0, content 0🔴/0🟡 (115 advisory), visual 0 flags, clipped 0, overflow ok, units 30/30 PASS, header crop 0.00%, footer crop 0.39%, header contract PASS.
- 360: pixel 0.56% aligned (1.63% unaligned), Δh −1, content 0🔴/0🟡 (118 advisory), visual 0, clipped 0, overflow ok, units 25/25 PASS, header crop 0.00%, footer crop 1.55%.
- cap-probe @2560: PASS (0/10 rows failed). At-rest chrome-parity: 1440 quiet; 360 1 delta (aria-label Menu).
- Motion: 9 parity, observed set fully implemented; 4 dead on live.

## source-fidelity-gate — index archetype passed (2026-12-22)
- 1440: pixel 0.49%, |Δh| 0; 360: pixel 0.56%, |Δh| 1; content-diff 0/0; clipped 0; no overflow; units PASS; cap-probe PASS; 4 rounds per width (extend ×1, accept-residual: header chrome-parity measured on a scrolled-away live header).
- Canon established: stardust/prototypes/canon.css + canon.js (tokens, fonts, header/drawer, footer, shared modules). Approved hands-off.

## Phase 3/4 — living-in-dubai
- Archetype `destination` → stardust/prototypes/living-in-dubai-proposed.html (+ living-in-dubai.css/.js on canon.css/.js unchanged).
- source-spec compare: 1440 0 section Δh, offset 0 px; 360 0 section Δh, offset 0 px.
- 1440: pixel aligned 0.11 % (unaligned 0.12 %, post-motion 0.13 %), |Δh| 0, offsets 2 px, content 0 🔴 / 0 🟡, Clipped 0, overflow ok, units PASS, chrome at rest 0 deltas, cap-probe PASS @2560 (0/7). 3 rounds, accept-residual (snapshot-asymmetry chrome row only).
- 360: pixel 0.02 % (post-motion 0.02 %), |Δh| 0, content 0 🔴 / 0 🟡, Clipped 0, overflow ok, units PASS, chrome at rest 1 delta (aria-label Menu, justified). 3 rounds, accept-residual.
- Motion: 9 parity, 11 missing (library class names only), 1 extra; hero GSAP pin/clip reveal re-implemented (scrub 1 s expo.out).

## source-fidelity-gate — living-in-dubai archetype passed (2026-12-22)
- 1440 0.13%, 360 0.02%, |Δh| 0/0; content 0/0; cap-probe PASS; 3 rounds/width, accept-residual (header snapshot asymmetry). Scroll-pinned hero collage rebuilt from the live settings.

## Phase 3/4 — working-with-us
- Archetype `static` → stardust/prototypes/working-with-us-proposed.html (+ working-with-us.css/.js on canon.css/.js unchanged; build: stardust/.work/working-with-us/build.mjs).
- source-spec compare: 1440 0 section Δh, offset 0 px, 0 nodes off; 360 0 section Δh, offset 0 px, 0 nodes off.
- 1440: pixel aligned 0.03 % (unaligned 0.04 %), |Δh| 0, offsets 2 px, content 0 🔴 / 0 🟡, visual flags 0, Clipped 0, overflow ok, units PASS (22), header crop 0.00 %, footer crop 0.39 %, chrome at rest 0 deltas, cap-probe PASS @2560 (0/10). 2 rounds (iter2 = post-motion confirmation).
- 360: pixel 0.02 %, |Δh| 0, content 0 🔴 / 0 🟡, visual flags 0, Clipped 0, overflow ok, units PASS (16), header/footer crop 0.00 %, chrome at rest 1 delta (aria-label Menu, justified). 2 rounds.
- Motion: 11 parity, 12 missing (vendor slick/swiper/lazyload classes, outline-width), 0 extra after keyframe rename; 5 dead on live.

## source-fidelity-gate — working-with-us archetype passed (2026-12-22)
- 1440 0.03%, 360 0.02%, |Δh| 0/0; content 0/0; cap-probe PASS; 2 rounds/width, under the cap.

## Phase 3/4 — airline-airport-operations
- Archetype `program` → stardust/prototypes/airline-airport-operations-proposed.html on canon.css/.js unchanged + new shared career layer (career.css/.js: secondary nav, career header) + airline-airport-operations.css/.js.
- source-spec compare: 1440 and 360 — 0 section Δh, offset 0 px, 0 nodes off, 0 missing, 0 extra.
- 1440: pixel aligned 0.20 % (unaligned 0.21 %), |Δh| 0, offsets 2 px, content 0 🔴 / 0 🟡, visual flags advisory only, Clipped 0, overflow ok, units PASS, header crop 0.00 %, footer crop 0.39 %, chrome at rest 0 deltas, cap-probe PASS @2560 (0/7). 3 rounds, accept-residual (header snapshot asymmetry).
- 360: pixel 0.45 %, |Δh| 0, content 0 🔴 / 0 🟡, Clipped 0, overflow ok, units PASS, header/footer crop 0.00 %, chrome at rest 1 delta (aria-label Menu, justified). 3 rounds, accept-residual.
- Motion: 13 parity, 0 out of tolerance; missing = slick/lazyload class names + renamed equivalents; 3 dead on live.

## source-fidelity-gate — airline-airport-operations archetype passed (2026-12-22)
- 1440 0.20%, 360 0.45%, |Δh| 0/0; content 0/0; cap-probe PASS; 3 rounds/width accept-residual (header snapshot). Shared career.css/js layer created. Register R-02 (mojibake close glyph) deferred.

## Phase 3/4 — cabin-crew
- Archetype `recruitment` → stardust/prototypes/cabin-crew-proposed.html on canon.css/.js unchanged + career.css/.js reused unchanged + cabin-crew.css/.js. units.json: cc-events/cc-training/cc-grow/cc-pay/cc-faq families added (pages ["cabin-crew"] only).
- Portations: 109 recruitment events as a static snapshot (2026-12-22) with a native region/country filter in place of select2; "Find out more" modal rebuilt native (dynamic-features #2); pay icons lifted verbatim (pay-icons.svg); slick carousels, accordions and tabs rebuilt native.
- source-spec compare: 1440 and 360 — 0 section Δh, 0 nodes off, 0 missing, 0 extra.
- 1440: pixel aligned 0.02 % (unaligned 0.02 %), |Δh| 0, offsets 2 px, content 0 🔴 / 0 🟡 (49 advisory), visual flags 0, Clipped 0, overflow ok, units PASS (26), header crop 0.00 %, footer crop 0.39 %, chrome at rest 0 deltas, cap-probe PASS @2560 (0/13). 3 rounds, accept-residual (header snapshot asymmetry).
- 360: pixel 0.01 %, |Δh| 0, content 0 🔴 / 0 🟡 (48 advisory), 1 visual advisory (flush-left h2 mirrors live), Clipped 0, overflow ok, units PASS (21), header/footer crop 0.00 %, chrome at rest 1 delta (aria-label Menu, justified). 3 rounds, accept-residual.
- Motion: 15 parity, 0 extra, 2 tolerance (position sampling artifact, differing max scroll); missing = focus outline-width, slick/lazyload class names, _active→is-stuck, hidden; dead on live: subnav Apply hover, grow item hover.

## source-fidelity-gate — cabin-crew archetype passed (2026-12-22)
- 1440 0.02%, 360 0.01%, |Δh| 0/0; content 0/0; cap-probe PASS; 3 rounds/width accept-residual (header snapshot). Canon and career layers unchanged; last of the 5 archetypes.

## recreate — all five archetypes gated (2026-12-22)
- index, working-with-us, living-in-dubai, airline-airport-operations, cabin-crew approved hands-off; prototype gate-all table 5 PASS / 0 FAIL at 1440 and 360.
- Next: Phase 5 handoff (migrate → deploy → rollout, publish decided).

## plan — migrate plan: 5 archetypes, Path A (2026-12-22)
- All five pages are gated archetypes (one per type); no siblings. Page map 5 entries, 0 collisions. dynamic-features.md present.

## render — 5 archetypes rendered to stardust/migrated (2026-12-22)
- rendered 5, refused 0. modules[] set from migration.json instances; content-fidelity declared from the archetype gates; gate-evidence filled 5 sidecars (gates=5 each). Broken links = out-of-scope targets, handled at E2.

## assets — sitewide assets bundled (2026-12-22)
- logo.svg, favicon.png, robots.txt, sitemap.xml (5 urls). Portability greps clean. pagemap/file:// audits flag only hrefs to pages outside the 5-page plan (repointed to the source at E2) and a woff2 that Chromium refuses over file:// although present.

## state-and-report — 5 pages migrated (2026-12-22)
- 5/5 advanced to migrated (Path A, tier archetype, gates 5 each); 188 assets bundled, 0 missing. Broken internal links are out-of-scope targets → E2.

## A-inventory — 5 pages, 5 templates (2026-12-22)
- coverage/pages.json 5 pending; site.da aemcoder/e64d9d43@main, liveHost main--e64d9d43--aemcoder.aem.live.

## B-block — 8 distinct module blocks, representative-first plan (2026-12-22)
- 25 instances → 8 conversions; order airline-airport-operations → cabin-crew → index → living-in-dubai → working-with-us (each later page reuses earlier blocks, so archetype units run in sequence).

## B2-dynamic — dynamic surface re-verified, martech scaffolded off (2026-12-22)
- dynamics-plan re-run with --migrated/--target-origin/--martech: 40 draft rows (6 already delivered, 2/2 host-bound = jobs API) — consistent with the 15 curated rows in dynamic-features.md; no new feature.
- martech contract rebuilt (OneTrust via GTM-NWV7B4T, owner-decision consent model, every part disabled); martech-scaffold wrote scripts/martech.js + hooks (no CMP, 0 routes enabled) before the foundation freezes.

## C-deliver — all five pages live and gated on the live host (2026-12-22)
- Units: foundation, 5 archetypes (working-with-us added this pass: 4 new blocks, 4 reused with variants, 1440 0.06% / 360 0.02%), 5 empty clusters, gate-all 1440/360 on aem.live 5/5 delivered (cabin-crew via its documented units override), wide 2560 report 0/5 over.
- Foundation unchanged; the single foundation request (shared carousel-controls scoped copies) deferred as code debt. Coverage updated from both gate tables.

## D-site — sitemap, redirects and root verified (2026-12-22)
- Redirects sheet wired with 4 trailing-slash rows (301 on aem.live); served sitemap 5 = assembled 5; chrome noindex; `/` 200.

## D2-dynamic — parity replay on the live host (2026-12-22)
- `stardust/dynamics/parity.json` written: 9 features with replayable checks (header menu, event modal, job-search box interim, YouTube links, Instagram snapshot, countries marquee, martech gate all-off, no page errors). 19/20 checks PASS on aem.live; the event modal failed "Escape closes" only because the hidden modal kept `aria-modal="true"`. The block now sets it only while open and passes on aem.page. The live CDN still serves the old script until its cache expires, so the replay is re-run before the report.

## E-full-site — 5/5 verified on aem.live (2026-12-22)
- verify.mjs: 5 checked, 5 verified, 0 failed (200, no about:error, internal hrefs resolve, gate pass). Render check on aem.live: countries marquee animates once in view (translateX advancing), cabin-crew scroll-spy marks the current section, 0 page errors; motion parity per archetype already recorded in replica progress.json. Coverage carries both gate tables (1440/360 5/5).

## E2-link-audit — 223 hrefs audited on aem.live, no change needed (2026-12-22)
- 7 served docs (5 pages + /nav + /footer) carry 223 hrefs (194 unique). All GET-checked against the live tree: in-scope internal targets (/, the 4 page paths, /cabin-crew#upcoming_events_comp) 200, root-relative and extensionless; 23 in-page anchors resolve or are JS-handled (tabs, the event-modal trigger, the header menu triggers).
- 54 source-host links to 13 out-of-plan paths (/search-and-apply ×33, /pilots, /uae-nationals, …) stay absolute on the source host = SCOPE EXTENSION, recorded in direction.md; every one returns 200. 121/122 externals 200; tripadvisor.com/TravelersChoice 403 = bot protection, not broken (same link on the source).
- localize-links --check exit 0, served hrefs = content/*.html hrefs, foundation-freeze check exit 0; no content change → no redeploy, no gate re-run.

## F-optimize — 0 P1; 5 P2 JSON-LD gaps fixed by restoring the source structured data (2026-12-22)
- optimize.mjs against aem.live run-1: health 50, P1 0 · P2 5 (ai-search/jsonld, all 5 pages: source ships JSON-LD, the replica shipped none → real parity regression, not source parity) · P3 0. a11y/seo/cross-page detectors raised nothing (null dimensions = no findings).
- Fix: the source's JSON-LD copied verbatim into a `json-ld` metadata row per page (index Organization+WebSite; Breadcrumb on the 3 inner pages; cabin-crew Breadcrumb+FAQPage merged into one @graph, the 56 KB dynamic recruitment Event graph left out as time-sensitive feed data). Redeployed 5 pages with deploy-batch (published); run-2: health 100, P1 0 · P2 0 · P3 0, 5 P2 fixed.
- Re-gated all 5 at 1440 and 360 on the live host: 4 PASS + cabin-crew via its documented units override at both widths (pixel max 0.56% / 1.98%, clip 0, content 0 missing); coverage updated. Lint clean, foundation-freeze check exit 0, autofix-aem dry-run 0 candidates.

## G-aem — no autofix candidates (2026-12-22)
- autofix-aem dry-run: 0 candidates, 0 manual; nothing to apply, verify/optimize results stand.

## H-report — rollout report written (2026-12-22)
- stardust/rollout/report.md: 5/5 live and verified, gates 5/5 both widths, optimize 0 open, dynamics 19/20 live (modal fix pending CDN expiry), learnings appended.

## I-dashboard — rollout dashboard rendered (2026-12-22)
- `dashboard.mjs` → `stardust/rollout/dashboard/index.html` + `data.json`.
- Pages 5: identified 5 · prototyped 5 · deployed 5 · optimised 5.

## Handoff — 5/5 pages delivered and live; done-check complete (2026-12-22)
- migrate → deploy → rollout A–I finished; all 5 archetype pages published on aem.live.
- Published-origin gate 1440 5/5, 360 5/5; optimize 0 open findings; martech carried all-off.
- Runner done-check: `{"complete":true,"gaps":[]}`; `done-check.mjs` exit 0.
