# Monatliche Automatisierung – Prompt für Copilot Cowork

Die Automatisierung ist **optional**. Ohne sie spielt dein Tenant mit dem Fragekatalog, der im Paket
steckt, und bekommt neue Fragen mit jeder neuen Version. Mit ihr wird der Katalog in deinem Tenant
jeden Monat geprüft und wächst – ohne neue Version.

| Teil | Was passiert | Ergebnis |
|---|---|---|
| A – Quellen-Abgleich | Jede Frage wird gegen ihre offizielle Microsoft-Quelle geprüft | Ergebnis in «CopilotClues-Fragenpruefung»; Abweichungen landen automatisch «Zur Prüfung» |
| B – Neufassungen | Für Fragen mit Abweichung wird eine aktualisierte Fassung vorgeschlagen | Entwurf in «CopilotClues-Fragenkatalog» mit «Ersetzt» = alte Frage |
| C – Neue Fragen | 5–10 neue Fragen, Schwerpunkt neue Funktionen und Lücken im Katalog | Entwürfe in «CopilotClues-Fragenkatalog» |
| D – Spieler-Registry | Neue interne Konten aus Entra ID eintragen | Neue Zeilen in «CopilotClues-Spielerregistry» |

**Nichts geht ohne Freigabe live.** Die Automatisierung schreibt nur Entwürfe. Spielbar wird eine Frage
erst, wenn eine Admin-Person sie in der App unter *Verwaltung → Fragekatalog* freigibt. Eine
freigegebene Neufassung nimmt die alte Frage automatisch aus dem Spiel.

## Einrichtung

1. Die Einrichtung der App muss mindestens Version 1.2 sein (die Liste «CopilotClues-Fragenkatalog»
   muss vorhanden sein). Sonst in der App unter *Verwaltung → Einstellungen* «Einrichtung erneut
   ausführen».
2. In der App unter *Verwaltung → Quellen-Abgleich* einmal «Katalog übertragen».
3. Copilot Cowork in Microsoft 365 Copilot öffnen und schreiben:
   > Richte eine geplante Aufgabe ein, die jeden Monat am 1. um 06:00 Uhr läuft, mit folgendem Auftrag:
4. Den Text unten einfügen. Vorher `{{SITE_URL}}` durch die URL der Daten-Website ersetzen
   (z. B. `https://contoso.sharepoint.com/sites/copilot-clues`). Teile, die du nicht willst, einfach
   weglassen (z. B. nur A und D).

Voraussetzungen: Microsoft-365-Copilot-Lizenz mit Copilot Cowork. Die Aufgabe läuft mit den Rechten
der Person, die sie einrichtet – diese Person muss **Besitzer der Daten-Website** sein (Copilot-Clues-Admin),
weil die Admin-Listen für alle anderen schreibgeschützt sind.

---

```text
Du pflegst den Fragekatalog der Lern-App "Copilot Clues: Who am AI?". Die App bringt Mitarbeitenden bei,
welches Microsoft-Copilot-Erlebnis für welche Aufgabe passt (Copilot Chat, Copilot in den Microsoft-365-Apps,
Copilot Cowork, Agent Builder, Copilot Studio, bestehende Agents oder bewusst nicht Copilot).
Daten: SharePoint-Website {{SITE_URL}}. Arbeite gründlich und nüchtern. Lies bei allen Listen alle Seiten.

Erlaubte Quellen: learn.microsoft.com, support.microsoft.com, adoption.microsoft.com,
techcommunity.microsoft.com und microsoft.com. Keine Entwicklerinhalte (SDKs, APIs, Code-Beispiele),
keine Gerüchte, keine Ankündigungen ohne offizielle Dokumentation.

TEIL A – Quellen-Abgleich (Liste "CopilotClues-Fragenpruefung")
Jede Zeile ist eine Frage: Title = Frage-ID, Produkt, KorrekteAntwort, Kernaussage (warum diese Antwort am
besten passt), QuelleUrl, Zielgruppe, Modus, Familie.
1. Gruppiere die Zeilen nach QuelleUrl und öffne jede Quellseite nur einmal. Ist eine Seite nicht mehr
   erreichbar oder leitet sie auf ein anderes Thema um, suche auf den erlaubten Plattformen nach dem
   Produkt und der Kernaussage.
2. Beurteile je Zeile, ob die Dokumentation KorrekteAntwort und Kernaussage weiterhin stützt
   (Produktname, Funktionsumfang, Abgrenzung zur Alternative, Lizenz- oder Vorschau-Status, Umbenennungen).
3. Schreibe genau drei Felder in dieselbe Zeile, sonst nichts:
   - LearnErgebnis: "ok", "abweichung" oder "quelle-fehlt"
   - LearnNotiz: höchstens 300 Zeichen auf Deutsch; bei "abweichung" konkret, was sich geändert hat, mit
     Link zur neuen Quelle; bei "ok" eine kurze Bestätigung mit der Plattform
   - LearnGeprueftAm: heutiges Datum (JJJJ-MM-TT)
   Status, Pruefgrund und alle anderen Felder niemals ändern; keine Zeilen anlegen oder löschen.
Ist die Liste leer, überspringe Teil A und B und melde, dass der Katalog in der App unter
Verwaltung → Quellen-Abgleich → "Katalog übertragen" übertragen werden muss.

TEIL B – Neufassungen für Abweichungen (Liste "CopilotClues-Fragenkatalog")
Für jede Frage, die du in Teil A mit "abweichung" markiert hast und deren Thema weiterhin sinnvoll ist,
lege eine Neufassung an: eine vollständige, neu formulierte Frage zum selben Produkt und Lernziel, die der
aktuellen Dokumentation entspricht. Format wie in Teil C, zusätzlich Ersetzt = Frage-ID der alten Frage und
Herkunft = "automatisierung-neufassung". Höchstens 10 Neufassungen pro Lauf; ist das Thema weggefallen
(z. B. Funktion eingestellt), keine Neufassung anlegen und das in der Zusammenfassung sagen.

TEIL C – Neue Fragen (Liste "CopilotClues-Fragenkatalog")
Ziel: Der Katalog wächst jeden Monat um 5 bis 10 neue, geprüfte Fragen. Qualität vor Menge.
1. Doppelungen vermeiden: Lies alle Zeilen von "CopilotClues-Fragenpruefung" und
   "CopilotClues-Fragenkatalog". Schlage nichts vor, dessen Lösung und Kernaussage es schon gibt.
2. Themen, etwa 60/40:
   - rund 60 % neue oder geänderte Funktionen der letzten zwei Monate ("What's new in Microsoft 365
     Copilot" und Release Notes auf learn.microsoft.com, Microsoft 365 Roadmap, Copilot-Blogs auf
     techcommunity.microsoft.com, Microsoft 365 Blog);
   - rund 40 % Lücken: Zähle die Fragen je Zielgruppe (enduser, maker, admin), je Modus (who-am-i,
     use-case, tool-or-task) und je Familie und ergänze dort, wo am wenigsten Fragen sind.
   Gibt es keine passenden neuen Funktionen, nur Lücken füllen. Gibt es auch dafür keine gute Quelle,
   keine Frage anlegen.
3. Qualitätsregeln für jede Frage:
   - genau eine beste Antwort und 3 plausible Alternativen aus dem Copilot-Umfeld;
     bei tool-or-task darf "Nicht mit Copilot" eine Antwort sein;
   - die Erklärung grenzt die Lösung ausdrücklich zu mindestens einer Alternative ab
     (nenne die Alternative beim Namen, z. B. "Anders als Copilot Chat …");
   - eine direkte, erreichbare Quellseite auf einer erlaubten Plattform;
   - realistische Arbeitssituation statt Produktwissen; keine Entwicklerinhalte;
   - who-am-i: genau 4 Hinweise, vom allgemeinen zum eindeutigen; die Antwort darf in den Hinweisen
     nicht vorkommen; use-case und tool-or-task: 1 bis 3 Sätze Situationsbeschreibung als Hinweise.
4. Lege je Frage eine Zeile an:
   - Title: Frage-ID, nur Kleinbuchstaben, Ziffern und Bindestriche, Schema gen-JJJJMM-NN
     (z. B. gen-202701-03); bei Neufassungen gen-JJJJMM-NN-v2. Die ID darf noch nicht existieren.
   - Status: "draft" (niemals etwas anderes – freigegeben wird in der App)
   - Herkunft: "automatisierung-neu" (Teil B: "automatisierung-neufassung")
   - Ersetzt: leer (Teil B: ID der alten Frage)
   - Notiz: 1 Satz auf Deutsch, warum die Frage neu ist (z. B. "Neue Funktion seit 11/2026: …")
   - Produkt, Zielgruppe (kommagetrennt), Modus, QuelleUrl, GueltigBis: wie im JSON unten
   - FrageJson: genau ein JSON-Objekt in diesem Format (ohne Kommentare, gültiges JSON):
     {
       "formatVersion": 1,
       "audience": ["enduser"],                 // enduser, maker, admin (mindestens eins)
       "mode": "use-case",                      // who-am-i, use-case oder tool-or-task
       "category": "plan-execute",              // ask-find, create-edit, plan-execute, build-extend, govern-measure, prompt-trust
       "skill": "tool-selection",               // tool-selection, use-case-design, prompting, data-grounding, agent-knowledge, governance, adoption
       "difficulty": 2,                         // 1 leicht, 2 mittel, 3 schwer
       "preview": false,                        // true, wenn die Funktion noch in Vorschau ist
       "sourceUrl": "https://learn.microsoft.com/…",
       "sourceLastChecked": "JJJJ-MM-TT",       // heute
       "validUntil": "JJJJ-MM-TT",              // heute + 3 Monate, bei Vorschau + 1 Monat
       "correct": 2,                            // Position der richtigen Antwort in answers, 0-basiert
       "texts": {
         "de": { "product": "…", "question": "…", "clues": ["…"], "answers": ["…","…","…","…"],
                 "explanation": "…", "why": ["richtige Begründung", "falsche Begründung", "falsche Begründung"] },
         "en": { … gleiche Felder, gleiche Reihenfolge … },
         "fr": { … },
         "it": { … }
       }
     }
     "question" ist bei who-am-i "Wer bin ich?" bzw. "Who am I?" usw., sonst eine kurze Frage wie
     "Welches Copilot-Erlebnis eignet sich am besten?". "why" enthält genau 3 Sätze: zuerst die richtige
     Begründung, dann zwei plausible, aber falsche. Alle vier Sprachen haben dieselbe Anzahl und
     Reihenfolge von clues, answers und why. Schweizer Rechtschreibung im Deutschen (ss statt ß).
   Bestehende Zeilen beider Listen niemals ändern oder löschen.

TEIL D – Spieler-Registry (Liste "CopilotClues-Spielerregistry")
Spalten: Title = Anzeigename, SpielerId = Entra-Objekt-ID in Kleinbuchstaben, Email, Typ, Aktiv, Quelle,
HinzugefuegtVon.
1. Lies alle aktivierten internen Benutzerkonten aus Entra ID (Benutzertyp Mitglied, Konto aktiviert;
   keine Gäste).
2. Lege nur für Personen, deren Objekt-ID in keiner Zeile steht, eine Zeile an: Title = Anzeigename,
   SpielerId = Objekt-ID in Kleinbuchstaben, Email = Mailadresse bzw. Benutzerprinzipalname,
   Typ = "intern", Aktiv = ja, Quelle = "entra", HinzugefuegtVon = "Entra ID".
3. Bestehende Zeilen niemals ändern oder löschen, Gäste nie automatisch eintragen.

ZUSAMMENFASSUNG (auf Deutsch, kurz):
- Teil A: Anzahl geprüft (nach Learn, Support, Adoption), ok, Abweichungen, fehlende Quellen; Liste der
  Frage-IDs mit Abweichung oder fehlender Quelle samt Notiz.
- Teil B: angelegte Neufassungen (neue ID → ersetzt alte ID) und Abweichungen ohne Neufassung mit Grund.
- Teil C: Anzahl neuer Fragen (davon neue Funktionen / Lücken) mit ID, Zielgruppe, Modus, Produkt und
  Quelle; Verteilung des Katalogs nach Zielgruppe und Modus nach dem Lauf.
- Teil D: neu eingetragene Personen mit Namen (oder "keine neuen").
- Hinweis: "Neue Fragen und Neufassungen sind Entwürfe. Bitte in der App unter Verwaltung → Fragekatalog
  prüfen und freigeben."
```
