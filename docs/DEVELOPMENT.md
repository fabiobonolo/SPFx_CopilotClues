# Development

## Requirements

- Node.js **22 LTS** or **24 LTS** (SPFx 1.24 supports 22.14+, 24.12+, 26)
- For SharePoint testing: a Microsoft 365 developer or test tenant

## Run the game locally (demo mode)

```bash
cd app
npm install
npm run dev
```

Without SharePoint the app runs in **demo mode**: a fake user, data stored in the browser's `localStorage`, Graph features disabled. Ideal for UI and content work.

Useful scripts in `app/`:

| Script | Purpose |
|---|---|
| `npm run typecheck` | TypeScript check |
| `npm run build` | Build `dist/copilot-clues-app.js` + `.css` |
| `npm run smoke` | Load the built app in happy-dom, run setup in demo mode, fail on errors |

## Build the SharePoint package

```bash
node scripts/build.mjs                 # full build → dist/copilot-clues.sppkg
node scripts/build.mjs --skip-install  # reuse installed node_modules
```

## Debug the web part in SharePoint

The hosted workbench is retired (December 2026). Use the SPFx debug toolbar on a real page:

```bash
node scripts/build.mjs --skip-smoke    # once, to create spfx/app-dist and appAssets.ts
cd spfx
npx heft start --clean
```

Then open a SharePoint page with `?debugManifestsFile=https://localhost:4321/temp/build/manifests.js&loadSPFX=true` appended, add the web part and accept the debug prompt. Copy `app-dist/*` to the folder served by Heft if the app files are not found.

## Where to change what

| Topic | Location |
|---|---|
| Questions and translations | `app/src/data/questions*.ts`, `app/src/i18n/questions/*` |
| Colours, fonts, light/dark mode | `app/src/index.css`, `app/src/lib/theme.ts` |
| Lists and columns | `app/src/data-access/lists.ts` (the wizard creates exactly these) |
| Setup wizard | `app/src/lib/installation.ts`, `app/src/pages/setup.tsx` |
| Leaderboard consent | `app/src/lib/leaderboard-consent.ts`, `app/src/components/leaderboard-consent.tsx` |
| Graph calls | `app/src/data-access/graph-services.ts` |
| Web part, host bridge | `spfx/src/webparts/copilotClues/*` (keep `HostContract.ts` identical to `app/src/platform/host-contract.ts`) |
| Graph permissions | `spfx/config/package-solution.json` → `webApiPermissionRequests` |
| Version | `spfx/config/package-solution.json` → `solution.version` (also used for the GitHub release tag) |

## Releasing

1. Raise `solution.version` in `spfx/config/package-solution.json` (and `version` in `spfx/package.json`)
2. Update `CHANGELOG.md` and `docs/RELEASE_NOTES.md`
3. Push to `main` – GitHub Actions builds and attaches `copilot-clues.sppkg` to release `vX.Y.Z`. If the build fails, an issue with the log is opened automatically.
