# Changelog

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
