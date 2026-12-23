
## 2026-12-22 — emiratesgroupcareers replica rollout
- Folder-index source URLs (`/x/`) must be delivered as DA `/x/index`; delivering `/x` + a slash→bare redirect fails done-check `pages_not_live`. Decide at the first deploy, not at the end.
- A hidden modal that keeps `aria-modal="true"` reads as open to the dialog replay; set it only while open.
- aem.live caches block JS up to 2 h per encoding variant; admin code/cache purges did not clear the browser's variant — verify JS fixes on aem.page.
- Final gate-all tables must pass `--eds-host <live host>`; the default host is the preview.
