---
name: "Emirates Group Careers"
colors:
  primary-222: "#222222"
  primary-333: "#333333"
  primary-444: "#444444"
  primary-666: "#666666"
  primary-blue: "#375aed"
  primary-red: "#d71921"
  secondary-red: "#c60c30"
  text-888: "#888888"
  gray-f9f9f9: "#f9f9f9"
  gray-ebebeb: "#ebebeb"
  gray-footer: "#f2f2f2"
  background-color: "#ffffff"
  text: "#444444"
  background: "#ffffff"
  primary: "#d71921"
  on-primary: "#ffffff"
  link: "#444444"
typography:
  display:
    fontFamily: "\"Open Sans\", open-sans-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.5px"
  headline:
    fontFamily: "\"Open Sans\", open-sans-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "39px"
    letterSpacing: "0.5px"
  title:
    fontFamily: "\"Open Sans\", open-sans-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "0.5px"
  subtitle:
    fontFamily: "\"Open Sans\", open-sans-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.5px"
  body:
    fontFamily: "\"Open Sans Light\", \"Open Sans\", open-sans-light-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: 1.88
    letterSpacing: "0.5px"
  label:
    fontFamily: "\"Open Sans\", open-sans-fallback, arial, \"Liberation Sans\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
rounded:
  radius: "8px"
  primary: "8px"
spacing:
  "2xs": "4px"
  xs: "8px"
  s: "10px"
  m: "15px"
  l: "16px"
  xl: "20px"
  "2xl": "21px"
  "3xl": "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.radius}"
    padding: "0px 30px"
---

<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-22T14:20:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/_computed-styles.json
    - stardust/current/pages/
    - stardust/current/assets/screenshots/
  synthesizedInputs: []
  stardustVersion:  1.1.3
  mode:             descriptive (current state, not a target)
-->

# Design System: Emirates Group Careers

## Overview
**Creative North Star: "The Departures Hall"**

The current Emirates Group Careers site reads like a bright, quiet airport concourse: a pale grey-and-white ground, generous 70px section spacing, light-weight Open Sans set in charcoal, and people photography doing the emotional work. Colour is withheld almost everywhere so that one signal can carry meaning: the Emirates red (#d71921) marks the action — the primary button, the hover state on the Login button and links — and nothing else. The tone is aspirational and welcoming ("Discover a world of opportunities", "Take the first step toward an exciting and rewarding career with us"), never loud.

The system is a legacy CMS theme rather than a tokenised design system. It ships 43 CSS custom properties (colours, spacing, font sizes, shadows), but the type scale is ad hoc (40, 32, 28, 24, 22, 20, 18, 16, 14px with no constant ratio), h1 weight changes from page to page (400 on the home and Living in Dubai pages, 600 on job-family pages), and a third face, Emirates-Bold, appears on a handful of headings only. Carousels (slick), tabs, accordions and a sticky sub-navigation are the recurring interaction patterns.

The site rejects gradients, heavy shadows, dark sections and decorative illustration. Depth is limited to soft, low-alpha drop shadows on cards and carousel slides. Imagery is documentary photography of staff (crew in uniform, multicultural groups) placed in 8px-rounded frames.

**Key Characteristics:**
- Light ground (#ffffff body, #e7e7e7–#f2f2f2 grey bands and footer) with charcoal text (#444444).
- One brand red (#d71921) reserved for primary actions and hover feedback.
- Open Sans throughout; body copy in the 300 (Light) weight with 0.5px tracking.
- 8px radius on buttons, inputs, images and tiles; 100px pills for small tags.
- Spaced-out eyebrow above the home h1 ("BUILD YOUR FUTURE WITH US", 14px / 500 / 8px tracking).
- Two-tone h2s on the home page: a grey (#888888) lead-in followed by charcoal ("Take part in our upcoming recruitment events").
- Carousels with chevron controls from the shared Emirates `iconography` icon font.

## Colors
A restrained, near-monochrome palette of warm greys with a single saturated red; colour signals action, not decoration.

### Primary
- **Emirates Red** (#d71921, token `--primary-red`): primary button fill ("See all vacancies", "View recruitment events", "View all vacancies"), the hover colour for links and the Login ghost button, the `mask-icon` colour. The logo's red square is the same hue (#d71920).

### Secondary
- **Blush** (#f9ddde / #fbe6e7): fill of the compact "Apply" button in the sticky sub-navigation on job-family pages; turns white on hover. Not part of the seeded palette (it occurs very rarely).
- **Signal Blue** (#375aed, token `--primary-blue`): active tab and FAQ category underline and text, and one link hover on cabin-crew. Used sparingly.

### Tertiary
- **Status Green** (#15700e) and **Status Blue** (#043bac): text and 1px borders of event status labels, each on a 10%-alpha tint of itself. They appear only in the cabin-crew recruitment-events listing.

### Neutral
- **Charcoal** (#444444, `--primary-444`): default text, headings, nav links, button labels.
- **Graphite** (#333333, `--primary-333`): card titles, accordion and tab labels.
- **Slate** (#666666, `--primary-666`): secondary paragraph copy, card descriptions.
- **Ash** (#888888): the grey lead-in span of two-tone h2s (home).
- **Paper** (#ffffff): body background, cards, role tiles.
- **Concourse Grey** (#e7e7e7; cluster includes #ebebeb, #f2f2f2 footer, #f9f9f9 `--gray-f9f9f9`): section bands, the footer, the country-chip strip.

### Named Rules
**The One Red Rule.** Red appears almost only where the visitor can act: on button fills, on hover, and on a few accordion chevrons (`text-primary-red`). No red headings or red section backgrounds appear on the captured pages.

**The Status-Colour Rule.** Green and dark blue are reserved for event status labels; they are not brand accents.

## Typography
**Display Font:** Open Sans (`"Open Sans", Arial`), served from `/fonts/opensans-regular.woff` and `opensans-semibold.woff` at weights 400 and 600. A plain, open humanist sans that keeps headlines friendly and legible.
**Body Font:** Open Sans Light (`"Open Sans Light", "Open Sans", Arial`), `/fonts/opensans-light.woff2`, weight 300. The thin body weight with 0.5px tracking gives the site its airy, quiet texture.
**Accent Font:** Emirates-Bold (Emirates corporate face from `c.ekstatic.net`, weight 600). It appears on only seven headings (the six focus-area titles on Working with us and one 8px label on Living in Dubai) and is not loaded on the home or cabin-crew pages. Emirates-Light is declared but never rendered. Markup classes still say `helvetica-neue-*`, but the computed family is always Open Sans.

### Hierarchy
- **Display** (Open Sans 400–600, 40px, 48–56px line-height, 0.5px tracking): page h1, one per page ("Discover a world of opportunities", "Experience the world as part of your career"). The weight changes between pages: 400 on the home and Living in Dubai pages, 600 on job-family pages.
- **Section heading** (Open Sans 400, 24px, 39px line-height, 0.5px): the most common h2. Some h2s run larger: 28px ("Grow your career at Emirates"), 32px Light ("Life at Emirates") and 40px Light on photo bands ("Discover Emirates Group Brands", white).
- **Title** (Open Sans 400, 18px, about 1.1–1.22 line-height): card and carousel titles ("Cabin crew", "The Emirates Airline Foundation").
- **Subtitle** (Emirates-Bold or Open Sans 600, 16px, 1.1): focus-area and benefit headings.
- **Body** (Open Sans Light 300, 16px / 28px, 0.5px tracking): intro and section paragraphs; cards use 14px / 25px in Slate (#666666).
- **Eyebrow** (Open Sans 500, 14px / 28px, 8px tracking, uppercase source text): "BUILD YOUR FUTURE WITH US" under the home h1.
- **Label** (Open Sans 300–400, 14px, 1px tracking): tab and FAQ category buttons.

### Named Rules
**The Light Body Rule.** Running text is set in the 300 weight with 0.5px tracking; heavier weights are kept for headings and buttons.

**The No-Scale Rule (observed).** Heading sizes are chosen per component, not from a modular scale (40 → 32 → 28 → 24 → 22 → 20 → 18 → 16px).

## Layout
The content column is about 1100px wide at a 1440px viewport (x 170–1270, set by the `--container-pos: 170px` offset and a Bootstrap-style `.container`/`.row`/`.col-*` grid). Sections stack vertically with 70px top and bottom padding (13 of 20 measured `main > *` sections; others use 48, 56 or 110px). The theme defines a spacing ramp in tokens (`--space-xxxs` 0.25rem … `--space-xxl` 3rem). In practice the most common measured values are 16px, 8px, 24px, 4px, 32px, 50px and 70px. Pages alternate white and light-grey bands. Most sections are centred, with a centred heading over a 3-column tile or card grid, or a horizontal carousel that bleeds past the column edge. On interior job-family pages a sticky sub-navigation bar (translucent #fafafa at 80%) sits under the header, with anchor links and a compact "Apply" button. The header is transparent and positioned absolutely over the light-grey top band. The footer is a three-column link list on #f2f2f2 with 50px vertical padding.

## Elevation & Depth
The site is mostly flat. Shadows are soft, low-alpha and grey, and they separate floating cards and slides from the page without visible edges.

**Shadow Vocabulary**
- **Card lift** (`rgba(0,0,0,0.05) 0 2px 10px 0`): initiative and culture cards on Working with us.
- **Slide float** (`rgba(96,96,96,0.2) 0 4px 20px 0`): job-family carousel slides.
- **Sub-nav drop** (`rgba(200,200,200,0.2) 0 10px 10px 0`): the sticky sub-navigation bar.
- **Button hover** (`rgba(0,0,0,0.3) 0 4px 20px 2px`): added when the pointer is over a primary red button. Buttons have no shadow at rest.
- **Theme token** `--box-shadow-regular` (`0 4px 30px 0 rgba(96,96,96,0.1)`) is declared but was not observed in the measured set.

The site has one gradient: a fade mask (transparent to #f9f9f9) on the edge of the employee-benefits carousel.

## Shapes
Corners are gently rounded (8px). That radius is used on buttons, the home search field, the Login button, role tiles and most photographs (carousel images round only the top corners: 8px 8px 0 0). Small tag spans on the home "Life at Emirates" cards are full pills (100px). Living in Dubai feature images use 25px, and cabin-crew benefit images use 12px. The home country-chip strip is a 50px capsule whose first and last chips are half-rounded (50px 0 0 50px / 0 50px 50px 0). Carousel arrow buttons are circles (50%). Borders are hairlines: 1px in `rgba(96,96,96,0.25)` on ghost buttons and 1px charcoal on the Apply button.

## Components
**Buttons.** A red rectangle with an 8px radius and a white label.
- *Primary*: #d71921 fill, white Open Sans 400–500 at 16px, 0 30px horizontal padding, no border, no shadow; on hover it gains the 0 4px 20px 2px dark shadow.
- *Secondary (Apply)*: #f9ddde fill, 1px #444444 border, charcoal label, 0 10px padding; the fill turns white on hover.
- *Ghost (Login)*: transparent, 1px `rgba(96,96,96,0.25)` border, charcoal Light label; the label and border turn red on hover.
- *Text link*: charcoal text turning red on hover ("Find out more", "View events" with a top hairline divider).

**Role tiles.** White 8px-radius tiles (0 16px padding, 14px Open Sans) listing job families in a 3-column grid with a chevron; used in the home "Explore available roles" section.

**Cards.** White figure, image rounded 8px on top, 24px caption padding, 18px title in Graphite, 14px Slate description, optional soft lift shadow. Cards are usually laid out in a carousel.

**Inputs.** The home job search is a single 8px-radius text field labelled "Find your next move", with search and close icons. No other form inputs were captured.

**Navigation.** The site header holds the logo on the left (the Emirates + dnata dual lock-up, 91×46px) and text links on the right: Working with us, Living in Dubai, Careers (a dropdown of eight job families plus All open positions), UAE Nationals, and a Login ghost button. The footer repeats the job families and site links, and adds group links (Emirates.com, dnata.com, Media Centre) with external-link glyphs, legal links and social icons.

**Tabs and accordion.** Text tabs with an active Signal Blue (#375aed) label and underline; the FAQ accordion uses chevron-down glyphs from the `iconography` icon font.

**Signature: closing CTA band.** A centred heading, one supporting line and a single red button close most pages ("Join our talent community" → "View all vacancies"; "Ready to join our cabin crew?").

## Do's and Don'ts
### Do:
- **Do** keep red (#d71921) for actions: primary button fills and hover states.
- **Do** set body copy in Open Sans 300 at 16px/28px with 0.5px tracking, in #444444 (or #666666 for supporting copy).
- **Do** round buttons, inputs, tiles and photos at 8px; use 100px pills only for small tags.
- **Do** separate sections with 70px vertical padding and alternate white and light-grey (#e7e7e7–#f2f2f2) bands.
- **Do** lead with staff photography and plain-spoken, second-person invitations ("Discover…", "Take part in…", "Join…").
- **Do** end a page with a single centred call to action.

### Don't:
- **Don't** use red for headings, large section backgrounds or decoration; the site never does.
- **Don't** add heavy or coloured shadows; the strongest shadow (`rgba(0,0,0,0.3) 0 4px 20px 2px`) appears only on button hover.
- **Don't** use the status green (#15700e) or blue (#043bac) as brand accents; they only label event status.
- **Don't** set text in pure black; the darkest text colour is #333333.
- **Don't** set headings in capitals; headings are sentence case (1 of 75 captured headings is uppercase). Capitals are kept for the tracked eyebrow.
