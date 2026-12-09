# Installation – Copilot Clues for SharePoint and Teams

This guide walks through the one-time installation in a Microsoft 365 tenant. Allow 20–30 minutes.
It deliberately separates the steps for the **admin account** (no licence) from those for the **personal account** (licensed).

## Overview

| # | Step | Who | Where |
|---|---|---|---|
| 1 | Create Entra security groups | Groups Administrator | Entra admin center |
| 2 | Create the data site | SharePoint Administrator | SharePoint admin center |
| 3 | Upload the package to the app catalog | SharePoint Administrator | SharePoint admin center |
| 4 | Approve Graph permissions | Global Administrator (or a role that can grant admin consent) | SharePoint admin center |
| 5 | Make the app available in Teams | SharePoint and Teams Administrator | App catalog, Teams admin center |
| 6 | Run the setup wizard | Owner of the data site (licensed) | in the app |
| 7 | Optional: tenant default and monthly source check | App catalog admin / app admin | in the app / Copilot |

## Prerequisites

- Microsoft 365 tenant with SharePoint Online and Microsoft Teams
- A **tenant app catalog** (created automatically the first time you open *Apps* in the SharePoint admin center)
- The package `copilot-clues.sppkg` from the [latest release](../../../releases/latest)
- Players need a licence that includes SharePoint and Teams. A Copilot licence is **not** required to play (it is only evaluated for the optional "everyone with a Copilot licence" player group).

## 1. Create Entra security groups (recommended)

Entra admin center → **Groups** → **All groups** → **New group**:

| Group | Type | Purpose |
|---|---|---|
| `CopilotClues_Admins` | Security | App admins. Members become owners of the data site. |
| `CopilotClues_Players` | Security | Players. Members become members of the data site. |

The names are suggestions – you can enter others in the setup wizard. Instead of a player group the wizard can also grant access to **everyone internal**.

> The app can maintain the player group itself later (Admin → Entra groups → "Update group"): all internal, enabled accounts with an active Microsoft 365 Copilot licence. This requires `GroupMember.ReadWrite.All` (step 4) and ownership of the group.

## 2. Create the data site

SharePoint admin center → **Sites** → **Active sites** → **Create** → **Communication site** (recommended) or team site:

- Name e.g. `Copilot Clues`, address e.g. `/sites/copilot-clues`
- **Primary owner: the licensed person who will run the wizard** (e.g. the adoption lead). This keeps the admin account out of it.

Alternatively, the script [`setup/Set-CopilotCluesDataSite.ps1`](../setup/Set-CopilotCluesDataSite.ps1) creates the site and sets it as tenant default (step 7).

> **Teams team option:** if the app is added as a tab in a team, that team's SharePoint site can be the data site. No separate step 2 is needed – team owners run the wizard.

## 3. Upload the package

SharePoint admin center → **More features** → **Apps** → **Open** ("Manage apps" page):

1. **Upload** → choose `copilot-clues.sppkg`
2. In the dialog choose **"Enable this app and add it to all sites"** / "Make this app available to all sites"
3. The dialog points out the requested Microsoft Graph permissions → continue with step 4

## 4. Approve Graph permissions

SharePoint admin center → **Advanced** → **API access** → pending requests from `copilot-clues-client-side-solution`:

| Permission | Used for | If not approved |
|---|---|---|
| `User.Read.All` | Directory and licence status for the player registry and player group | Group sync and registry import not possible |
| `GroupMember.Read.All` | Find the admin group and check membership | Admins only via the admin list or site ownership |
| `GroupMember.ReadWrite.All` | One-click sync of the Entra groups | Sync not possible – **may be rejected** |

Each request can be approved or rejected individually. Note: approved permissions apply to all SharePoint Framework solutions in the tenant (service principal "SharePoint Online Client Extensibility Web Application Principal"). Details: [PERMISSIONS.md](PERMISSIONS.md).

## 5. Make it available in Teams

1. In "Manage apps" select the app → **Add to Teams**.
2. Teams admin center → **Teams apps** → **Manage apps** → find "Copilot Clues: Who am AI?" → status **Allowed**.
3. Optional: pin it for the player group via a **setup policy**, or restrict it to the group via a **permission policy**.

The app then appears in Teams (personal app and tab) and – depending on tenant settings – in Outlook and the Microsoft 365 app.

**SharePoint page:** edit a page on the data site → **+** → "Copilot Clues: Who am AI?" → ideally in a **full-width section** → Publish.

## 6. Run the setup wizard

The owner of the data site opens the app **once**. The wizard appears automatically:

1. Check the **data site** (which site is used and where that setting comes from)
2. Enter the **admin group** (default `CopilotClues_Admins`)
3. **Who can play?** – Entra group, everyone internal, or "manage permissions myself"
4. Switch the **leaderboard** on or off (participation always requires each person's consent)
5. **Start setup**

The wizard:

- creates 7 lists with all columns (see [DATA-MODEL.md](DATA-MODEL.md))
- sets **item-level permissions**: each person only sees their own scores
- protects admin lists (settings, admins, question review): players read only
- adds the admin group to the site **owners** and the player group to the site **members**
- adds you as the **first admin**

Each step shows ✓, ⚠ or ✗. Warnings (⚠) don't prevent playing – they name what to fix manually. The wizard is safe to re-run (Admin → Settings → "Run setup again").

Afterwards: **Admin → Source check → "Transfer catalog"** so the question catalog is in the list `CopilotClues-Fragenpruefung`.

## 7. Optional

### Data site as tenant default

In Teams as a **personal app** the web part runs in the context of the root site. To make everyone use the same data site, save it as tenant default (tenant property `CopilotClues.DataSiteUrl` in the app catalog). Order in which the app determines the data site:

1. Web part property "Data site" (edit page → web part settings)
2. Tenant default `CopilotClues.DataSiteUrl`
3. The site the app currently runs on

Set it in the app under **Admin → Settings → "Set as tenant-wide default"** (requires admin rights on the app catalog site) or via PowerShell:

```powershell
Connect-SPOService -Url https://contoso-admin.sharepoint.com
Set-SPOStorageEntity -Site https://contoso.sharepoint.com/sites/appcatalog -Key "CopilotClues.DataSiteUrl" -Value "https://contoso.sharepoint.com/sites/copilot-clues" -Description "Copilot Clues: site with the game data" -Comments "" -StoreType Tenant
```

### Monthly automation (source check and new questions)

Optional. See [monthly-check-prompt.en.md](monthly-check-prompt.en.md) – as a scheduled task in Copilot Cowork. Flow and approval: [QUESTION-CATALOG.md](QUESTION-CATALOG.md).

## Updating

1. Download the new `copilot-clues.sppkg`
2. Upload it again in "Manage apps" → **Replace**
3. If new lists or columns are added, admins see "Update available" under **Admin → Settings**. Click **"Run setup again"** there (as an owner of the data site). Scores are kept; until then the game keeps running.
   - **Update to 1.2:** creates the list `CopilotClues-Fragenkatalog` and the columns `Zielgruppe`, `Modus`, `Familie` in `CopilotClues-Fragenpruefung`. Afterwards run *Source check → Transfer catalog* once so the new columns are filled.

## Uninstalling

1. Remove the app in "Manage apps" (and block it in Teams)
2. Delete the data: the `CopilotClues-*` lists on the data site, or the whole site
3. Optional: remove the Graph permissions under "API access", delete the tenant property `CopilotClues.DataSiteUrl` (`Remove-SPOStorageEntity`)

Problems? → [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
