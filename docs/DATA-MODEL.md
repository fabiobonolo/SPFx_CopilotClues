# Data model / Datenmodell

All lists are created by the setup wizard on the **data site** (generic lists, template 100). Column names are internal names; the app reads and writes only these columns. Source of truth in code: [`app/src/data-access/lists.ts`](../app/src/data-access/lists.ts).

Alle Listen legt der Einrichtungs-Assistent auf der **Daten-Website** an. Massgebend ist [`app/src/data-access/lists.ts`](../app/src/data-access/lists.ts).

| List | Item security | Content |
|---|---|---|
| `CopilotClues-Spielerdaten` | own items only | one row per answered challenge |
| `CopilotClues-Runden` | own items only | one row per finished round |
| `CopilotClues-Spielerregistry` | read all, edit own | known players (self-registration, manual, Entra) |
| `CopilotClues-Rangliste` | read all, edit own | one row per person who **agreed** to appear on the leaderboard |
| `CopilotClues-Fragenpruefung` | players read only | review status and monthly source check of the question catalog |
| `CopilotClues-Fragenkatalog` | players read only | extension of the question catalog: new questions and revisions (since 1.2, optional) |
| `CopilotClues-Admins` | players read only | additional admins |
| `CopilotClues-Einstellungen` | players read only | settings of this installation (key/value) |

## Columns

**CopilotClues-Spielerdaten** – `Title` (question id), `SpielerId` (Entra object id, indexed), `SpielerName`, `Geloest` (yes/no), `Punkte`, `WarumKorrekt` (`ja`/`nein`/empty), `PromptChecks`, `Skill`, `Kategorie`, `Modus`, `Zielgruppe` (comma-separated roles), `Zeitpunkt` (Unix ms)

**CopilotClues-Runden** – `Title` (round id), `SpielerId` (indexed), `SpielerName`, `Rolle`, `Modus`, `Familie`, `Punkte`, `Richtig`, `Anzahl`, `Zeitpunkt`

**CopilotClues-Spielerregistry** – `Title` (display name), `SpielerId` (indexed), `Email`, `Typ` (choice `intern`/`gast`), `Aktiv` (yes/no), `Quelle` (choice `entra`/`manuell`/`selbst`), `HinzugefuegtVon`

**CopilotClues-Rangliste** – `Title` (name shown on the leaderboard, chosen by the person), `SpielerId` (indexed), `Daten` (compact JSON of the person's own rounds and challenges, max. ~60,000 characters, oldest challenges dropped first), `Aktualisiert` (Unix ms)

**CopilotClues-Fragenpruefung** – `Title` (question id), `Status` (`approved`/`review`/`draft`/`retired`), `Pruefgrund`, `LearnErgebnis` (`ok`/`abweichung`/`quelle-fehlt`/`offen`), `LearnNotiz`, `LearnGeprueftAm` (YYYY-MM-DD), `Produkt`, `KorrekteAntwort`, `QuelleUrl`, `Kernaussage`, `GeaendertAm` (Unix ms), `GeaendertVon`, since 1.2: `Zielgruppe` (comma-separated roles), `Modus`, `Familie`

  Manual quality override: when an admin approves a question although an automatic quality rule failed, `Pruefgrund` starts with `[override:<rule keys>]` followed by the reason, e.g. `[override:contrast,valid] Contrast is in clue 3; source re-checked`. Rule keys: `unique`, `contrast`, `source`, `nodev`, `meta`, `valid`. The override only applies while `Status` is `approved`; sending the question back to review removes it.

**CopilotClues-Fragenkatalog** (since 1.2) – `Title` (question id, `a-z0-9-`), `Status` (`draft`/`retired`; approval only in the app), `FrageJson` (complete question in the exchange format, all languages), `Ersetzt` (id of the question this revision replaces), `Herkunft` (e.g. `automatisierung-neu`, `automatisierung-neufassung`, `manuell`), `Notiz`, `Produkt`, `Zielgruppe`, `Modus`, `QuelleUrl`, `GueltigBis` (YYYY-MM-DD). The last five columns are for reading in SharePoint only; the app uses `FrageJson`. See [QUESTION-CATALOG.md](QUESTION-CATALOG.md).

**CopilotClues-Admins** – `Title` (name), `BenutzerId` (Entra object id, indexed), `HinzugefuegtVon`

**CopilotClues-Einstellungen** – `Title` (key), `Wert` (value). Keys: `RanglisteAktiv`, `AdminGruppe`, `AdminGruppeId`, `SpielerGruppe`, `SpielerGruppeId`, `Spielberechtigung` (`group`/`all`/`manual`), `EingerichtetAm`, `EingerichtetVon`, `Version`

## Tenant property

`CopilotClues.DataSiteUrl` (tenant storage entity in the app catalog) – optional tenant-wide default for the data site. See [INSTALLATION.md](INSTALLATION.md#7-optional).

## Question catalog

The 250 base questions ship with the app (`app/src/data`, translations in `app/src/i18n/questions`, community additions in `app/src/data/community-questions.json`). The list `CopilotClues-Fragenpruefung` only stores the review status and the result of the monthly source check. New questions and revisions per tenant live in `CopilotClues-Fragenkatalog` – see [QUESTION-CATALOG.md](QUESTION-CATALOG.md).
