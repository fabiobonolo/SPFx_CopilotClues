# Permissions / Berechtigungen

## Microsoft Graph (requested by the package)

| Scope | Type | Why | Required? |
|---|---|---|---|
| `User.Read.All` | Delegated | Read the directory (id, name, UPN, enabled, user type, assigned plans) for the player registry and to decide who belongs in the player group (Copilot licence). | Recommended |
| `GroupMember.Read.All` | Delegated | Find the admin/player group by name, list members, check whether the signed-in person is in the admin group (`/me/checkMemberGroups`). | Recommended |
| `GroupMember.ReadWrite.All` | Delegated | Add/remove members when an admin clicks "Update group". | Optional – reject it if you don't want the app to change group membership. |

All scopes are **delegated**: the app can never do more than the signed-in person is allowed to do. Writing group membership additionally requires the person to be an **owner of the group** or to hold a role such as Groups Administrator.

**Important for security reviews:** SharePoint Framework permissions are granted to the shared service principal *SharePoint Online Client Extensibility Web Application Principal*. Once approved, every SPFx solution in the tenant can request a token with these scopes. Approve only what you need and review other SPFx solutions in your app catalog.

## SharePoint

The app uses the SharePoint permissions of the signed-in person (no app-only access, no `Sites.*` Graph scopes):

| List | Players | Admins (site owners) |
|---|---|---|
| `CopilotClues-Spielerdaten`, `CopilotClues-Runden` | Create; read/edit **own items only** | Everything |
| `CopilotClues-Spielerregistry`, `CopilotClues-Rangliste` | Read all; edit **own items only** | Everything |
| `CopilotClues-Einstellungen`, `CopilotClues-Admins`, `CopilotClues-Fragenpruefung` | Read only (unique permissions) | Everything |

The setup wizard needs **Manage lists** and **Manage permissions** on the data site – i.e. site owner.

## Who is an admin in the app?

A person sees the admin area if **any** of these is true:

1. Owner of the data site (Full Control)
2. Member of the configured admin group in Entra ID (default `CopilotClues_Admins`)
3. Listed in `CopilotClues-Admins` (admins added in the app are also added to the site owners)

## Content Security Policy

The web part loads the game from the package's own files in the app catalog (`ClientSideAssets`), which SharePoint trusts by default. No inline script, no external CDN – nothing to add under *Trusted script sources*.

---

## Deutsch – Kurzfassung

- **Graph:** `User.Read.All` und `GroupMember.Read.All` empfohlen, `GroupMember.ReadWrite.All` nur für den Gruppenabgleich (darf abgelehnt werden). Alle Berechtigungen sind *delegiert* – die App kann nie mehr als die angemeldete Person.
- **Achtung:** Genehmigte SPFx-Berechtigungen gelten tenantweit für alle SPFx-Lösungen (gemeinsamer Dienstprinzipal).
- **SharePoint:** Spielende sehen nur eigene Spielstände; Admin-Listen sind für Spielende schreibgeschützt; die Einrichtung braucht Besitzerrechte auf der Daten-Website.
- **Admin in der App ist:** Website-Besitzer, Mitglied der Admin-Gruppe oder Eintrag in der Admin-Liste.
- **CSP:** keine Inline-Skripte, keine externen Quellen – keine Einträge unter «Vertrauenswürdige Skriptquellen» nötig.
