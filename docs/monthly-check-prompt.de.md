# Monatlicher Quellen-Abgleich – Prompt für Copilot Cowork

**Einrichtung:** Öffne Copilot Cowork in Microsoft 365 Copilot und schreibe:

> Richte eine geplante Aufgabe ein, die jeden Monat am 1. um 06:00 Uhr läuft, mit folgendem Auftrag:

Füge danach den Text unten ein. Ersetze vorher `{{SITE_URL}}` durch die URL deiner Website
(z. B. `https://contoso.sharepoint.com/sites/copilot-clues`).

Voraussetzung: Microsoft-365-Copilot-Lizenz mit Copilot Cowork. Die Aufgabe läuft mit den Rechten
der Person, die sie einrichtet – diese Person braucht Bearbeitungsrechte auf der Website.

---

Teil A – Quellen-Abgleich

Prüfe den Fragekatalog der App "Copilot Clues: Who am AI?" gegen die aktuelle offizielle Microsoft-Dokumentation: Microsoft Learn (learn.microsoft.com), Microsoft Support (support.microsoft.com) und Microsoft Adoption (adoption.microsoft.com).

Quelle: SharePoint-Website {{SITE_URL}}, Liste "CopilotClues-Fragenpruefung". Jede Zeile ist eine Frage: Title = Frage-ID, Produkt, KorrekteAntwort, Kernaussage (die Erklärung, warum diese Antwort am besten passt), QuelleUrl (offizielle Quelle).

Vorgehen (alle Seiten der Liste lesen; es sind rund 250 Zeilen):
1. Gruppiere die Zeilen nach QuelleUrl und öffne jede Quellseite nur einmal. Erlaubte Quellen: learn.microsoft.com, support.microsoft.com, adoption.microsoft.com, techcommunity.microsoft.com und microsoft.com. Ist eine Seite nicht mehr erreichbar oder leitet sie auf ein anderes Thema um, suche zuerst auf derselben Plattform (Learn, Support bzw. Adoption) und danach auf den beiden anderen nach dem Produkt und der Kernaussage.
2. Beurteile für jede Zeile nüchtern, ob die Dokumentation die KorrekteAntwort und die Kernaussage weiterhin stützt (Produktname, Funktionsumfang, Abgrenzung zur Alternative, Lizenz- oder Vorschau-Status, Umbenennungen, verschobene Einstellungen).
3. Schreibe genau drei Felder in dieselbe Zeile, sonst nichts:
   - LearnErgebnis: "ok" (weiterhin korrekt), "abweichung" (Dokumentation widerspricht oder Produkt wurde umbenannt/geändert) oder "quelle-fehlt" (keine passende offizielle Quelle mehr auffindbar)
   - LearnNotiz: höchstens 300 Zeichen auf Deutsch, bei "abweichung" konkret was sich geändert hat und mit Link zur neuen Quelle; bei "ok" eine kurze Bestätigung mit der Plattform (Learn, Support oder Adoption)
   - LearnGeprueftAm: heutiges Datum im Format JJJJ-MM-TT
Status, Pruefgrund und alle anderen Felder niemals ändern; keine Zeilen anlegen oder löschen. Keine Entwickler-Inhalte (SDKs, APIs, Code-Beispiele) als Quelle verwenden.

Ist die Liste leer, ändere nichts und melde, dass der Fragekatalog zuerst in der App unter Verwaltung → Quellen-Abgleich → "Katalog übertragen" übertragen werden muss. Sind weniger Zeilen in der Liste als erwartet, prüfe die vorhandenen und weise in der Zusammenfassung darauf hin, dass der Katalog in der App erneut übertragen werden sollte.

Teil B – Spieler-Registry mit Entra ID abgleichen

Liste "CopilotClues-Spielerregistry" auf derselben Website (Title = Anzeigename, SpielerId = Entra-Objekt-ID in Kleinbuchstaben, Email, Typ, Aktiv, Quelle, HinzugefuegtVon).
1. Lies alle aktivierten internen Benutzerkonten der Organisation aus Entra ID (Benutzertyp Mitglied, Konto aktiviert; Gäste ausschliessen).
2. Lies alle Zeilen der Registry. Lege nur für interne Benutzende, deren Objekt-ID noch in keiner Zeile steht, eine neue Zeile an: Title = Anzeigename, SpielerId = Objekt-ID in Kleinbuchstaben, Email = Mailadresse bzw. Benutzerprinzipalname, Typ = "intern", Aktiv = ja, Quelle = "entra", HinzugefuegtVon = "Entra ID".
3. Bestehende Zeilen niemals ändern oder löschen (auch nicht Aktiv), Gäste nie automatisch eintragen.

Zum Schluss eine kurze Zusammenfassung auf Deutsch: Teil A – Anzahl geprüft (aufgeteilt nach Learn, Support und Adoption), ok, Abweichungen, fehlende Quellen, und eine Liste der Frage-IDs mit Abweichung oder fehlender Quelle samt Notiz. Teil B – Anzahl neu eingetragener interner Benutzender mit Namen (oder "keine neuen").
