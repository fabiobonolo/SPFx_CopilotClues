# Changelog

## 1.2.0 – 2026-12-09

- Growing question catalog: new SharePoint list `CopilotClues-Fragenkatalog` for new questions and revisions per tenant. Rows are drafts; admins approve them in the app (with the same quality rules and override as built-in questions). An approved revision (`Ersetzt`) retires the old question.
- Admin → Question catalog: new card "Question catalog extension" (counts, invalid rows with reason, reload, export approved questions as JSON for the base catalog)
- Base catalog can be extended in the repo via `app/src/data/community-questions.json` (same exchange format)
- `CopilotClues-Fragenpruefung` gets the columns `Zielgruppe`, `Modus`, `Familie` for the monthly gap analysis
- New monthly automation prompt (DE/EN): source check, revisions, 5–10 new questions per month (focus on new features and catalog gaps), player registry
- Setup: new lists are optional for running installations – the game keeps running, admins see "Update available" under Settings
- Docs: `docs/QUESTION-CATALOG(.de).md`

## 1.1.0 – 2026-12-09

- New app mark: AI sparkle symbol without a background shape (Signature Lime in dark mode, Deep Ink in light mode); also used as web part icon and Teams app icon
- Question review: admins can confirm a failed quality rule manually after review and approve the question with an override. A short reason is required; the decision is stored in the `Pruefgrund` field of the review list as `[override:<rules>] <reason>` together with `GeaendertVon` and `GeaendertAm`

## 1.0.0 – 2026-12-08

- SharePoint Framework package (SPFx 1.24, Heft) for Microsoft Teams and SharePoint
- Game app unchanged in content and design (Brand 2026, light/dark mode), now hosted in an iframe inside the web part
- Data in SharePoint lists of the own tenant; each person only sees their own scores
- Setup wizard (lists, permissions, groups, first admin), re-runnable for updates
- Opt-in leaderboard, switchable by admins
- Admins via Entra group, site ownership or admin list; no built-in owner id
- Entra group sync via Microsoft Graph (delegated permissions)
- Automatic build of the `.sppkg` and GitHub release on every push to `main`
