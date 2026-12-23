# Site guide — www.emiratesgroupcareers.com → main--e64d9d43--aemcoder.aem.live

> Generated 2026-12-22 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-22. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 5 pages in `content/` (5 verified), plus 2 other documents (/footer, /nav).
- **Blocks:** 30 in `blocks/`. **Redirects:** 5 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `joinus-cta-band` block, and what do I re-check if I change it?"
- "Build a new `destination` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.emiratesgroupcareers.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/airline-airport-operations/` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Confirm the font licences for the new host (`fonts/LICENSING.md`).
- Switch on analytics, tags and consent (`stardust/martech-handoff.md`).
- R-01 — Proprietary Emirates brand faces self-hosted pending licence confirmation (deferred; `stardust/replica/inconsistency-register.md`).
- R-02 — Mis-decoded close glyph on the mobile role sheet (deferred (replicated verbatim in this run; handover item); `stardust/replica/inconsistency-register.md`).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| hero job search "Find your next move" — typeahead from `/api/v1/jobs?title=`, submit → `/… | interim | ASSUMPTION: the job-search app (`/search-and-apply/`, `/api/v1/jobs*`) stays on the source host; the box submits there (absolute URL); typeahead off until the owner exposes the API to the new host (C… |
| jobs API (typeahead data) | interim | merged into #3 |
| GTM-NWV7B4T (injects OneTrust CMP d630075f-…, GA/Ads, LinkedIn, Meta, Snap, Reddit, TikTo… | scaffolded-awaiting-owner | ASSUMPTION: carried over in `stardust/martech-contract.json`, every part disabled; owner enables (`stardust/martech-handoff.md`) |
| OneTrust banner + preference centre | scaffolded-awaiting-owner | injected by GTM's OneTrust CMP template → `consent.cmp` stays disabled; ships with GTM when the owner enables it |
| header "Login" (candidate account on the ATS) | interim | ASSUMPTION: link kept to the source host's login URL (not decided-out) |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary Emirates brand faces self-hosted pending licence confirmation — deferred (`stardust/replica/inconsistency-register.md`)
- **R-02** Mis-decoded close glyph on the mobile role sheet — deferred (replicated verbatim in this run; handover item) (`stardust/replica/inconsistency-register.md`)
- **Decision:** Decision: E2 link targets — scope extension repointed to the source site (2026-12-22) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| benefit-tabs | section heading and intro above a scrolling strip of tabs with a sliding highlight pill, and one panel per tab | 1 | — |
| card-carousel | section head + a horizontally sliding row of cards with arrows and a segmented progress bar | 4 | portrait, events, spotlight, compact, duo, brands |
| career-header | image + eyebrow / headline / CTA head of a career page | 2 | — |
| criteria-split | heading + criteria lists beside a tall image | 1 | — |
| dress-code | section heading + one wide image on desktop | 1 | — |
| faq-accordion | section head + accordion items, optionally grouped under tabs | 1 | benefits |
| gallery-carousel | section head beside a one-slide-per-step carousel of square images with a title, a text and a link | 2 | even |
| icon-tiles | centred section head above a grid of icon tiles | 1 | — |
| image-band | full-width image strip of fixed height between sections | 1 | — |
| intro-hero | centred page intro | 2 | collage |
| joinus-cta-band | centred closing call to action shared by every page | 5 | — |
| link-tiles | heading + a grid of white link tiles with a chevron, three per column | 1 | — |
| marquee-strip | heading + an endlessly scrolling strip of linked image cards with a title and a count pill | 1 | — |
| photo-masthead | centred page title, intro line and call to action above a three-column photo grid | 1 | — |
| quote-split | a section heading with a quotation and its attribution beside a tall portrait image | 1 | — |
| recruitment-events | upcoming recruitment events listing | 1 | — |
| role-explorer | "Explore opportunities" | 1 | — |
| secondary-nav | sticky in-page navigation bar of the career pages | 2 | — |
| social-feed | heading + a horizontal strip of social posts with arrows and a segmented progress bar | 1 | — |
| stats-counter | lead line + a row of key figures whose leading digits roll up like an odometer when the row enters the viewport | 1 | — |
| story-tabs | centred section heading, a row of tabs and one panel per tab — source tabbed-stories-comp "What to expect in Dubai" | 1 | — |
| video-feature | full-bleed image band with a quote, a name line and a play button opening the video | 3 | ring |
| video-split | two-column row | 3 | contained, link-more |

In `blocks/` but used by no content document: cards, columns, hero, widget.

No contract in `design/components/`: cards, columns, hero, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| destination | — | — |
| landing | — | — |
| program | — | — |
| recruitment | — | — |
| static | — | — |

## Where to look

| Question | Read |
|---|---|
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
