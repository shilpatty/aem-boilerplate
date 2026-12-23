<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-22T14:25:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/index.json
    - stardust/current/pages/working-with-us.json
    - stardust/current/pages/living-in-dubai.json
    - stardust/current/pages/airline-airport-operations.json
    - stardust/current/pages/cabin-crew.json
  synthesizedInputs: []
  stardustVersion:  1.1.3
  mode:             descriptive (current state)
-->
# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

_provenance: inferred. Basis: the site's own audience copy, navigation and page requirements._

The main audience is job seekers around the world who are weighing a career with the Emirates Group, including Emirates airline, dnata and the other group brands. They browse by job family (Airline & Airport Operations, Cabin Crew, Commercial, Corporate, Customer Services, Engineering, Information Technology, Pilots), and many are relocating to Dubai. The cabin-crew audience gets its own recruitment-event listings, role requirements (age, height, English fluency, hospitality experience), training stages, pay and FAQs. UAE Nationals are named as a separate audience with their own development and graduate programmes.

## Product Purpose

Emirates Group Careers is the group's recruitment marketing site. Its job is to attract and inform candidates, describe what working with the group and living in Dubai are like, promote recruitment events, and send visitors to job search ("View all vacancies", `/search-and-apply/`) and to the application system ("Login", an external Avature careers marketplace). Success means more qualified applications and more people registering for events.

## Positioning

The claims are about scale and diversity that the group can state as fact: "The world's largest international airline", 120,000+ employees, 45+ group brands, 170+ nationalities. The site adds an invitation to relocate to Dubai ("Welcome to your new home"). The home page tagline is "Discover a world of opportunities", with the eyebrow "Build your future with us".

## Capabilities and Constraints

- Static marketing pages that link out for transactions. Job search lives at `/search-and-apply/`, and sign-in and applications are on `emiratesjobs.avature.net`.
- Recruitment-event listings (city, venue, date, status label, register link) on the cabin-crew page; the home page also links to a pilots events listing (not captured).
- A home job-search field ("Find your next move"), carousels, tabs, an FAQ accordion, and a sticky in-page sub-navigation with an "Apply" button on job-family pages.
- A OneTrust cookie consent banner on every page. It is consent chrome, not content.
- Terminology: "job families" in the Careers menu, "Open Days", "Recruitment events", "Online Information Session", "Grade II (Economy Class)".

## Brand Commitments

- **Register:** `brand`. The pages work as a marketing and landing surface with aspirational heroes, statistics, photography and calls to action, and without tool-like UI.
- **Name and assets:** "Emirates Group Careers". The logo is the Emirates + dnata dual lock-up (red #d71920 and blue #0090cb squares), saved at `stardust/current/assets/logo.svg`. The site uses Emirates red (#d71921) for actions.
- **Observed personality:** aspirational, welcoming, multicultural, calm and corporate. Copy speaks in the second person and invites ("Take part in…", "Join our talent community", "Come and grow with us").
- **Observed anti-references:** the site uses no gradients, no dark mode or dark sections, no heavy shadows, no illustration and no all-caps headlines.

## Evidence on Hand

- Page captures: `stardust/current/pages/{index,working-with-us,living-in-dubai,airline-airport-operations,cabin-crew}.json` and rendered `.html`.
- Screenshots: `stardust/current/assets/screenshots/<slug>.png` and `<slug>-thumb.png`.
- Brand surface: `stardust/current/_brand-extraction.json`; computed-style census: `stardust/current/_computed-styles.json`.
- Assets: `stardust/current/assets/logo.svg`, `favicon.png`, `media/hero-home.jpg`, and `fonts/` (Open Sans 300/400/600, Emirates-Bold, Emirates-Light, the `iconography` icon font).
- Real content includes the chairman's quote (Working with us), group statistics, cabin-crew requirements, training stages and salary components, and event venues.
- Absent: testimonials with names, video, and any job-listing data. Job search was not captured, and none of these should be invented.

## Product Principles

_provenance: inferred. Basis: the patterns repeated across all five captured pages._

1. Lead with people: staff photography and real numbers carry the employer brand.
2. Every page ends in one next step, either job search or event registration.
3. Explain the whole journey (requirements, events, training, pay, progression) before asking for an application.
4. Present Dubai as part of the offer, not only the location.

## Accessibility & Inclusion

_provenance: inferred. Basis: captured markup only, no audit run._

Images mostly have alt text (3 of 118 empty). The logo link has a visually hidden accessible name. Body text is #444444 on #ffffff (about 9.7:1). Body copy is set in a light weight (300) at 14–16px, which should be checked for legibility. The site targets an international, multilingual audience but is published in English only.
