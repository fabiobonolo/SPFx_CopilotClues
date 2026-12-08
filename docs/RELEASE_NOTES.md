## Copilot Clues: Who am AI? – SharePoint & Teams edition

**Download:** `copilot-clues.sppkg` (below) → upload to your tenant app catalog.
Installation guide: [English](https://github.com/fabiobonolo/SPFx_CopilotClues/blob/main/docs/INSTALLATION.md) · [Deutsch](https://github.com/fabiobonolo/SPFx_CopilotClues/blob/main/docs/INSTALLATION.de.md)

### 1.0.0
- First SharePoint Framework edition (SPFx 1.24): runs in Microsoft Teams (personal app and tab) and on SharePoint pages
- Setup wizard: lists, item-level permissions, admin and player groups, first admin
- Opt-in leaderboard with chosen display name; admins can switch it off
- Admins via Entra group, site ownership or admin list
- 250 questions in DE/EN/FR/IT, Brand 2026 design with light and dark mode

Requested Microsoft Graph permissions (approve in SharePoint admin center → Advanced → API access): `User.Read.All`, `GroupMember.Read.All`, `GroupMember.ReadWrite.All` (optional).
