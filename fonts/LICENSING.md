# Font licensing — confirm before going live (register R-01)

| File | Family | Foundry / licence | Status |
|---|---|---|---|
| opensans-regular.woff, opensans-semibold.woff, opensans-light.woff2 | Open Sans | Google / SIL OFL 1.1 | OK to self-host |
| emirates-light.woff2, emirates-bold.woff2 | Emirates-Light / Emirates-Bold | Proprietary (The Emirates Group) | LICENCE REQUIRED |
| iconography.woff2 | iconography (icon font) | Proprietary (source site) | LICENCE REQUIRED |

Self-hosted as captured from www.emiratesgroupcareers.com for fidelity. Do not publish to
aem.live until the webfont/embedding licence is confirmed.

Remove path: delete the proprietary `.woff2` files and their `@font-face` rules in
`styles/fonts.css`; stacks fall back to Open Sans / the metric-matched Arial fallback, and
`i.icon` glyphs disappear (replace with inline SVG icons).
