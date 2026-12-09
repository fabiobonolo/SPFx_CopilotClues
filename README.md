# Copilot Clues: Who am AI? – SharePoint & Teams edition

**English** · [Deutsch](README.de.md)

A role-based learning and decision game for **Microsoft 365 Copilot adoption**. Players don't just learn product names – they learn **which Copilot experience fits which task**, and when not to use Copilot at all.

This edition is a **SharePoint Framework package (SPFx, `.sppkg`)**. Upload it once to your tenant app catalog and it runs in **Microsoft Teams** (as an app or tab) and on **SharePoint pages**. No server of your own, no Azure, no extra licences or credits.

## Features

- **3 roles** with their own learning goals: end user, maker, administrator – plus a **mixed team** mode for workshops
- **3 game modes:** "Who am I?", "Which use case am I?", "Tool or task?" and a mixed mission
- **250 questions** in German, English, French and Italian, with sources from Microsoft Learn, Support and Adoption
- **Skills profile** (radar), levels and points
- **Opt-in leaderboard:** only people who explicitly agree appear – with their name or a player name. Admins can switch the leaderboard off completely.
- **Setup wizard:** creates lists, permissions and group assignments the first time the app is opened
- **Growing question catalog:** new questions and revisions per tenant via the list “CopilotClues-Fragenkatalog” – optionally proposed automatically every month, always with approval
- **Admin area:** approve the question catalog (with a justified override of the quality rules), monthly source check, player registry, admins, Entra group sync, settings
- **Light and dark mode** in the "Brand 2026" design (Deep Ink, Signature Lime, Signal Cyan)

## Quick start

1. **Download the package:** [`copilot-clues.sppkg` from the latest release](../../releases/latest)
2. **Upload:** SharePoint admin center → *More features* → *Apps* → *Open* → *Upload* → choose "Make this app available to all sites"
3. **Approve API access:** SharePoint admin center → *Advanced* → *API access* (see [permissions](docs/PERMISSIONS.md))
4. **Make it available in Teams:** select the app in the app catalog → *Add to Teams*
5. **Set up:** a person with owner rights on the data site opens the app once and starts the setup.

Full guide with all roles and options: **[docs/INSTALLATION.md](docs/INSTALLATION.md)**.

## Who needs which rights?

| Step | Role | Licence needed? |
|---|---|---|
| Upload the package | SharePoint Administrator | No |
| Approve Graph permissions | Global Administrator or a role that can grant admin consent | No |
| Create the data site | SharePoint Administrator | No |
| Run the setup wizard | Owner of the data site | Yes (SharePoint/Teams) |
| Play | Member of the player group or the site | Yes (SharePoint/Teams) |

This supports the usual separation: an **unlicensed admin account** for tenant steps, a **licensed personal account** for setup inside the app.

## Data and privacy

- All data lives in **SharePoint lists in your own tenant** (the data site). Nothing leaves the tenant.
- **Each person only sees their own scores** (item-level permissions on the lists). Admins with owner rights on the data site see everything.
- Only people who agree appear on the **leaderboard**. Consent can be withdrawn at any time; the entry is then deleted.
- Details: [docs/PRIVACY.md](docs/PRIVACY.md) · Data model: [docs/DATA-MODEL.md](docs/DATA-MODEL.md)

## Structure

```
app/      Game app (React, TypeScript, Vite, Tailwind CSS, shadcn/ui)
spfx/     SharePoint Framework web part (SPFx 1.24, Heft) – loads the app into an iframe
scripts/  build.mjs – builds the app and the .sppkg in one go
docs/     Guides, permissions, data model, privacy, troubleshooting
setup/    optional PowerShell script for the data site and tenant default
```

More: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Build and extend it yourself: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)

## Build the package yourself

Every push to `main` builds the package automatically (GitHub Actions) and attaches it to the release of the current version. Locally:

```bash
node scripts/build.mjs        # Node.js 22 LTS or 24 LTS
# Output: dist/copilot-clues.sppkg
```

## Keeping the question catalog current and growing

Microsoft renames products and keeps shipping new features. Optionally, a monthly automation in Copilot Cowork checks every question against Microsoft Learn, Support and Adoption, proposes revisions and adds new questions as drafts every month – without a new package version. Approval always happens in the app. Prompt: [docs/monthly-check-prompt.en.md](docs/monthly-check-prompt.en.md) · Flow: [docs/QUESTION-CATALOG.md](docs/QUESTION-CATALOG.md).

## Licence

[MIT](LICENSE) © 2026 Copilot Clues contributors. Microsoft, Microsoft 365, Copilot, Teams and SharePoint are trademarks of the Microsoft group of companies. This project is not an official Microsoft product.
