# Monthly source check – prompt for Copilot Cowork

**Setup:** Open Copilot Cowork in Microsoft 365 Copilot and write:

> Set up a scheduled task that runs every month on the 1st at 06:00 in Time Zone of Switzerland with the following instructions:

Then paste the text below. Replace `{{SITE_URL}}` with your site URL first
(e.g. `https://contoso.sharepoint.com/sites/copilot-clues`).

Requirement: a Microsoft 365 Copilot licence with Copilot Cowork. The task runs with the permissions
of the person who sets it up – that person needs edit rights on the site.

> Note: the app stores the check result values in German (`ok`, `abweichung`, `quelle-fehlt`).
> Keep these values exactly as written below; only the free-text note may be in English.

---

Part A – Source check

Check the question catalog of the app "Copilot Clues: Who am AI?" against the current official Microsoft documentation: Microsoft Learn (learn.microsoft.com), Microsoft Support (support.microsoft.com) and Microsoft Adoption (adoption.microsoft.com).

Source: SharePoint site {{SITE_URL}}, list "CopilotClues-Fragenpruefung". Each row is one question: Title = question ID, Produkt (product), KorrekteAntwort (correct answer), Kernaussage (why this answer fits best), QuelleUrl (official source).

Procedure (read all pages of the list; about 250 rows):
1. Group the rows by QuelleUrl and open each source page only once. Allowed sources: learn.microsoft.com, support.microsoft.com, adoption.microsoft.com, techcommunity.microsoft.com and microsoft.com. If a page is no longer available or redirects to a different topic, search the same platform (Learn, Support or Adoption) first, then the other two, for the product and the key statement.
2. For each row, judge soberly whether the documentation still supports KorrekteAntwort and Kernaussage (product name, feature scope, distinction from the alternative, licence or preview status, renames, moved settings).
3. Write exactly three fields in the same row, nothing else:
   - LearnErgebnis: "ok" (still correct), "abweichung" (documentation contradicts it or the product was renamed/changed) or "quelle-fehlt" (no suitable official source can be found any more)
   - LearnNotiz: at most 300 characters in English; for "abweichung" state exactly what changed with a link to the new source; for "ok" a short confirmation naming the platform (Learn, Support or Adoption)
   - LearnGeprueftAm: today's date as YYYY-MM-DD
Never change Status, Pruefgrund or any other field; never create or delete rows. Do not use developer content (SDKs, APIs, code samples) as a source.

If the list is empty, change nothing and report that the question catalog must first be transferred in the app under Admin → Source check → "Transfer catalog". If the list has fewer rows than expected, check the existing ones and point out in the summary that the catalog should be transferred again in the app.

Part B – Sync the player registry with Entra ID

List "CopilotClues-Spielerregistry" on the same site (Title = display name, SpielerId = Entra object ID in lower case, Email, Typ, Aktiv, Quelle, HinzugefuegtVon).
1. Read all enabled internal user accounts of the organization from Entra ID (user type Member, account enabled; exclude guests).
2. Read all rows of the registry. Create a new row only for internal users whose object ID is not yet in any row: Title = display name, SpielerId = object ID in lower case, Email = mail address or user principal name, Typ = "intern", Aktiv = yes, Quelle = "entra", HinzugefuegtVon = "Entra ID".
3. Never change or delete existing rows (not even Aktiv), never add guests automatically.

Finally, a short summary in English: Part A – number checked (split by Learn, Support and Adoption), ok, deviations, missing sources, and a list of question IDs with a deviation or missing source including the note. Part B – number of newly added internal users with names (or "none").
