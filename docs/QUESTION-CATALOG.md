# Question catalog: how it grows

Copilot Clues has two sources of questions:

| Source | Where | Maintained by | Reaches players … |
|---|---|---|---|
| **Base catalog** | in the package (`app/src/data/questions.ts`, `questions-extra.ts`, `community-questions.json`) | the project (this repo) | with every new version |
| **Extension** | SharePoint list `CopilotClues-Fragenkatalog` in your own tenant | the optional monthly automation or admins | right after approval in the app |

The list `CopilotClues-Fragenpruefung` holds **no question texts**. It is the review log: per question the
status (approved, review, retired), the review reason, the result of the monthly source check and a copy of
product, correct answer, source and key statement – so the automation knows what to check.

## Flow in a tenant with the automation

```
Automation (Cowork, monthly)                 App (Admin → Question catalog)            Game
────────────────────────────                 ──────────────────────────────            ────
new question → row, status "draft"   ──►     shown as "New" / draft
deviation → revision with "Ersetzt"  ──►     shown as "Revision"
                                             admin checks the quality rules,
                                             approves (with override if needed)  ──►  playable
                                             approved revision                   ──►  old question retired
```

Rules:

- **Nothing goes live without approval.** Only the statuses `draft` and `retired` count from the list.
  Approval happens only in the app; the decision is then stored in `CopilotClues-Fragenpruefung`.
- **Revisions get a new id.** The field `Ersetzt` names the old question. Until the revision is approved,
  the old version stays playable.
- **Ids from the base catalog are ignored in the list** (the app reports them as invalid).
- **Invalid rows** (broken JSON, missing fields) are shown with the reason under *Admin → Question catalog →
  Question catalog extension*. They do not affect the game.

## Flow without the automation

Nothing to do. The tenant plays with the base catalog and gets new questions with new package versions.
Admins can still add single questions to the list by hand (format: part C of
[monthly-check-prompt.en.md](monthly-check-prompt.en.md)).

## Taking questions from a tenant into the base catalog (maintainers)

1. In the app, *Admin → Question catalog* → **"Export approved"** (or "Copy"). The file contains all approved
   questions from the list in the exchange format, with all translations.
2. Append the entries to the array in
   [`app/src/data/community-questions.json`](../app/src/data/community-questions.json). Duplicate ids are
   skipped when loading (first entry wins).
3. Bump the version in `spfx/config/package-solution.json`, update `CHANGELOG.md`, push. Invalid entries do
   not break the build but show up as invalid in the app.
4. After the update the questions count as approved in every tenant. Where the same id is already in a
   tenant's list, the base catalog wins from then on.

An entry with `"replaces": "<old-id>"` also retires the old question in the base catalog.

## Exchange format

See part C in [monthly-check-prompt.en.md](monthly-check-prompt.en.md). Required: `audience`, `mode`,
`category`, `skill`, `difficulty`, `sourceUrl`, `correct` and `texts.de` (with `product`, `question`,
`clues`, `answers`, `explanation`, exactly three `why`). Translations (`en`, `fr`, `it`) are optional; if one
is missing or its entry counts do not match, the app shows the German text.
