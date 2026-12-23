# Inconsistency register — Emirates Group Careers replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — Proprietary Emirates brand faces self-hosted pending licence confirmation

- **Evidence:** stardust/current/_brand-extraction.json § type — `Emirates-Bold` / `Emirates-Light` served from c.ekstatic.net/shared/fonts/emirates/ (files captured under stardust/current/assets/fonts/); used on 7 headings across 2 of 5 pages.
- **Finding:** the brand faces are proprietary (Emirates Group typeface); their web licence for a new host is not evidenced in the capture.
- **Minimal change:** none to the rendering — the captured files are self-hosted as-is with the brand family first in the stack; deploy's licensing alert (fonts/LICENSING.md) names them for the owner to confirm or remove.
- **Status:** deferred
- **Where:** all page types, headings set in Emirates-Bold/Light.

## R-02 — Mis-decoded close glyph on the mobile role sheet

- **Evidence:** stardust/replica/gates/airline-airport-operations-360 (live role-sheet close button text "ï¿½", a mis-decoded ×); captured in stardust/current/pages/airline-airport-operations.html.
- **Finding:** the close control renders mojibake instead of the × glyph — a source encoding defect.
- **Minimal change:** replace the close button text with "×" (U+00D7); no other change.
- **Status:** deferred (replicated verbatim in this run; handover item)
- **Where:** program (airline-airport-operations) — mobile "Explore opportunities" role sheet.
