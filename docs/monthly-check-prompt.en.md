# Monthly automation – prompt for Copilot Cowork

The automation is **optional**. Without it, your tenant plays with the question catalog that ships in the
package and gets new questions with every new version. With it, the catalog in your tenant is checked
every month and keeps growing – without a new version.

| Part | What happens | Result |
|---|---|---|
| A – Source check | Every question is checked against its official Microsoft source | Result in “CopilotClues-Fragenpruefung”; deviations go to review automatically |
| B – Revisions | For questions with a deviation, an updated version is proposed | Draft in “CopilotClues-Fragenkatalog” with `Ersetzt` = old question |
| C – New questions | 5–10 new questions, focused on new features and gaps in the catalog | Drafts in “CopilotClues-Fragenkatalog” |
| D – Player registry | Add new internal accounts from Entra ID | New rows in “CopilotClues-Spielerregistry” |

**Nothing goes live without approval.** The automation only writes drafts. A question becomes playable
only after an admin approves it in the app under *Admin → Question catalog*. An approved revision
automatically retires the old question.

## Setup

1. The app setup must be version 1.2 or later (the list “CopilotClues-Fragenkatalog” must exist).
   Otherwise run *Admin → Settings → Run setup again* in the app.
2. In the app, run *Admin → Source check → Transfer catalog* once.
3. Open Copilot Cowork in Microsoft 365 Copilot and write:
   > Set up a scheduled task that runs every month on the 1st at 06:00 with the following instructions:
4. Paste the text below. Replace `{{SITE_URL}}` with the data site URL first
   (e.g. `https://contoso.sharepoint.com/sites/copilot-clues`). Leave out parts you do not want
   (e.g. only A and D).

Requirements: a Microsoft 365 Copilot licence with Copilot Cowork. The task runs with the permissions of
the person who sets it up – that person must be an **owner of the data site** (Copilot Clues admin),
because the admin lists are read-only for everyone else.

> The app stores list values in German (`ok`, `abweichung`, `quelle-fehlt`, `draft`, column names).
> Keep these values exactly as written below; free-text notes may be in English.

---

```text
You maintain the question catalog of the learning app "Copilot Clues: Who am AI?". The app teaches employees
which Microsoft Copilot experience fits which task (Copilot Chat, Copilot in the Microsoft 365 apps,
Copilot Cowork, Agent Builder, Copilot Studio, existing agents, or deliberately not Copilot).
Data: SharePoint site {{SITE_URL}}. Work thoroughly and factually. Always read all pages of a list.

Allowed sources: learn.microsoft.com, support.microsoft.com, adoption.microsoft.com,
techcommunity.microsoft.com and microsoft.com. No developer content (SDKs, APIs, code samples), no rumours,
no announcements without official documentation.

PART A – Source check (list "CopilotClues-Fragenpruefung")
Each row is a question: Title = question id, Produkt, KorrekteAntwort, Kernaussage (why this answer fits
best), QuelleUrl, Zielgruppe, Modus, Familie.
1. Group the rows by QuelleUrl and open each source page only once. If a page is gone or redirects to a
   different topic, search the allowed platforms for the product and the key statement.
2. For each row, judge whether the documentation still supports KorrekteAntwort and Kernaussage
   (product name, scope, contrast with the alternative, licence or preview status, renames).
3. Write exactly three fields into the same row, nothing else:
   - LearnErgebnis: "ok", "abweichung" or "quelle-fehlt"
   - LearnNotiz: at most 300 characters; for "abweichung" state exactly what changed, with a link to the
     new source; for "ok" a short confirmation naming the platform
   - LearnGeprueftAm: today's date (YYYY-MM-DD)
   Never change Status, Pruefgrund or any other field; never create or delete rows.
If the list is empty, skip parts A and B and report that the catalog must first be transferred in the
app under Admin → Source check → "Transfer catalog".

PART B – Revisions for deviations (list "CopilotClues-Fragenkatalog")
For every question you marked "abweichung" in part A whose topic is still relevant, create a revision:
a complete, newly written question on the same product and learning goal that matches the current
documentation. Same format as part C, plus Ersetzt = question id of the old question and
Herkunft = "automatisierung-neufassung". At most 10 revisions per run; if the topic no longer exists
(e.g. feature retired), do not create a revision and say so in the summary.

PART C – New questions (list "CopilotClues-Fragenkatalog")
Goal: the catalog grows by 5 to 10 new, verified questions every month. Quality over quantity.
1. Avoid duplicates: read all rows of "CopilotClues-Fragenpruefung" and "CopilotClues-Fragenkatalog".
   Do not propose anything whose answer and key statement already exist.
2. Topics, roughly 60/40:
   - about 60 % new or changed features of the last two months ("What's new in Microsoft 365 Copilot"
     and release notes on learn.microsoft.com, Microsoft 365 Roadmap, Copilot blogs on
     techcommunity.microsoft.com, Microsoft 365 Blog);
   - about 40 % gaps: count the questions per audience (enduser, maker, admin), per mode (who-am-i,
     use-case, tool-or-task) and per family, and add where there are fewest.
   If there are no suitable new features, only fill gaps. If there is no good source for that either,
   create no question.
3. Quality rules for every question:
   - exactly one best answer and 3 plausible alternatives from the Copilot world;
     for tool-or-task, "Not with Copilot" may be an answer;
   - the explanation explicitly contrasts the solution with at least one alternative
     (name it, e.g. "Unlike Copilot Chat …");
   - one direct, reachable source page on an allowed platform;
   - a realistic work situation rather than product trivia; no developer content;
   - who-am-i: exactly 4 clues, from general to unambiguous; the answer must not appear in the clues;
     use-case and tool-or-task: 1 to 3 sentences describing the situation as clues.
4. Create one row per question:
   - Title: question id, lowercase letters, digits and hyphens only, pattern gen-YYYYMM-NN
     (e.g. gen-202701-03); for revisions gen-YYYYMM-NN-v2. The id must not exist yet.
   - Status: "draft" (never anything else – approval happens in the app)
   - Herkunft: "automatisierung-neu" (part B: "automatisierung-neufassung")
   - Ersetzt: empty (part B: id of the old question)
   - Notiz: one sentence on why the question is new (e.g. "New feature since 11/2026: …")
   - Produkt, Zielgruppe (comma-separated), Modus, QuelleUrl, GueltigBis: as in the JSON below
   - FrageJson: exactly one JSON object in this format (valid JSON, no comments):
     {
       "formatVersion": 1,
       "audience": ["enduser"],                 // enduser, maker, admin (at least one)
       "mode": "use-case",                      // who-am-i, use-case or tool-or-task
       "category": "plan-execute",              // ask-find, create-edit, plan-execute, build-extend, govern-measure, prompt-trust
       "skill": "tool-selection",               // tool-selection, use-case-design, prompting, data-grounding, agent-knowledge, governance, adoption
       "difficulty": 2,                         // 1 easy, 2 medium, 3 hard
       "preview": false,                        // true if the feature is still in preview
       "sourceUrl": "https://learn.microsoft.com/…",
       "sourceLastChecked": "YYYY-MM-DD",       // today
       "validUntil": "YYYY-MM-DD",              // today + 3 months, preview + 1 month
       "correct": 2,                            // position of the correct answer in answers, 0-based
       "texts": {
         "de": { "product": "…", "question": "…", "clues": ["…"], "answers": ["…","…","…","…"],
                 "explanation": "…", "why": ["correct reason", "wrong reason", "wrong reason"] },
         "en": { … same fields, same order … },
         "fr": { … },
         "it": { … }
       }
     }
     For who-am-i, "question" is "Wer bin ich?" / "Who am I?" etc.; otherwise a short question such as
     "Which Copilot experience fits best?". "why" holds exactly 3 sentences: first the correct reason,
     then two plausible but wrong ones. All four languages have the same number and order of clues,
     answers and why. German is required; use Swiss spelling (ss instead of ß).
   Never change or delete existing rows in either list.

PART D – Player registry (list "CopilotClues-Spielerregistry")
Columns: Title = display name, SpielerId = Entra object id in lowercase, Email, Typ, Aktiv, Quelle,
HinzugefuegtVon.
1. Read all enabled internal user accounts from Entra ID (user type Member, account enabled; no guests).
2. Only for people whose object id is in no row, create a row: Title = display name, SpielerId = object id
   in lowercase, Email = mail address or user principal name, Typ = "intern", Aktiv = yes,
   Quelle = "entra", HinzugefuegtVon = "Entra ID".
3. Never change or delete existing rows, never add guests automatically.

SUMMARY (short):
- Part A: number checked (by Learn, Support, Adoption), ok, deviations, missing sources; list of question
  ids with a deviation or missing source and the note.
- Part B: revisions created (new id → replaces old id) and deviations without a revision, with reason.
- Part C: number of new questions (new features / gaps) with id, audience, mode, product and source;
  distribution of the catalog by audience and mode after the run.
- Part D: newly added people by name (or "none").
- Note: "New questions and revisions are drafts. Please review and approve them in the app under
  Admin → Question catalog."
```
