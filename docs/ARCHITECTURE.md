# Architecture

```
┌──────────────── Microsoft Teams / SharePoint page ─────────────────┐
│ SPFx web part  (spfx/src/webparts/copilotClues/CopilotCluesWebPart)│
│  • resolves the data site (property → tenant default → current)    │
│  • creates a same-origin <iframe> and builds its document via DOM  │
│  • exposes a host bridge on iframe[__copilotCluesHost]:            │
│      user, dataSiteUrl, sp(method,url,…), graph(method,path,…)     │
│                                                                    │
│   ┌──────────── iframe (about:blank, same origin) ─────────────┐   │
│   │ Game app  (app/, React + Tailwind, one JS + one CSS file)  │   │
│   │  platform/host.ts       reads the host bridge              │   │
│   │  data-access/*          SharePoint lists via host.sp()     │   │
│   │                         Microsoft Graph via host.graph()   │   │
│   │  lib/installation.ts    status check + setup wizard        │   │
│   └────────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────────┘
            │ SPHttpClient (user context)        │ AAD token (SPFx principal)
            ▼                                    ▼
   SharePoint lists on the data site      Microsoft Graph v1.0
```

## Why an iframe?

- **Design stays exactly as designed.** The app uses Tailwind CSS v4 with global CSS variables (`:root`), `@property` rules and portals for dialogs. Inside its own document none of this collides with SharePoint or Teams styles – and SharePoint is not affected by the app's CSS reset.
- **CSP compliant.** The iframe document is created from the web part with DOM APIs; the script is loaded from the package's `ClientSideAssets` (trusted by SharePoint's Content Security Policy). There is no inline script and no external CDN.
- **Same origin.** The iframe inherits the SharePoint origin, so the host bridge can be passed as a plain object; authentication, request digests and tokens stay in the web part.

## Build

`scripts/build.mjs` builds `app/` with Vite into `copilot-clues-app.js` and `.css` (images and fonts inlined), renames them with a content hash, writes the names to `spfx/src/webparts/copilotClues/appAssets.ts`, builds the SPFx project with Heft, copies the two files into `spfx/release/assets` and packages `copilot-clues.sppkg`. The script verifies that both files are inside the package.

## Data access

The original Managed App used generated connector services. This edition keeps the same call shape (`getAll`, `create`, `update`, `delete`, `IOperationResult`) in `app/src/data-access/services.ts`, so the game logic in `app/src/lib/*` is unchanged. Underneath, `store.ts` talks to SharePoint REST (`_api/web/lists/getbytitle(…)/items`). Without a host (local `npm run dev`) a demo store in `localStorage` is used.

## Admin model

`useIsAdmin()` = site owner of the data site **or** member of the admin group (checked with `/me/checkMemberGroups`) **or** entry in `CopilotClues-Admins`.
