# Dynamic features plan — Emirates Group Careers

| phase | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|
| D1 chrome | header menu (hover/click panel) + mobile menu, rebuilt per `stardust/chrome/header-contract.json` | nav document (DA `/nav`) | chrome-compare --profile replica on the published origin, 1440 + 390 | none | S |
| D2 modals | recruitment-event "Find out more" modal (home + cabin-crew) | modal body authored inside the event card rows | click-open crop vs source, 1440 + 360 | none | S |
| D3 media | YouTube video bands (player URL authored as link), country strip motion, Instagram snapshot (images rehosted) | link / rows | motion-observe vs source; parity row `media-play` | Instagram live feed (assumed snapshot) | S |
| D4 job search | hero search widget → absolute `https://www.emiratesgroupcareers.com/search-and-apply/?title=<kw>`; no typeahead (interim) | widget, no authored rows | parity row: submit navigates to the source results URL with `title` | API exposure for typeahead | S |
| D5 martech | `scripts/martech.js` from `stardust/martech-contract.json`, every part disabled | contract (owner flips `enabled`) | dynamics-check `martech` feature | enable GTM + OneTrust domain on the new host | S |

Static first: every page renders fully without D2–D5; D1 ships with the foundation.
