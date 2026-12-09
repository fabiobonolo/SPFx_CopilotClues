# Fragekatalog: wie er wächst

Copilot Clues hat zwei Quellen für Fragen:

| Quelle | Wo | Wer pflegt sie | Kommt zu den Spielenden … |
|---|---|---|---|
| **Grundkatalog** | im Paket (`app/src/data/questions.ts`, `questions-extra.ts`, `community-questions.json`) | Projekt (dieses Repo) | mit jeder neuen Version |
| **Erweiterung** | SharePoint-Liste `CopilotClues-Fragenkatalog` im eigenen Tenant | optionale monatliche Automatisierung oder Admins | sofort nach der Freigabe in der App |

Die Liste `CopilotClues-Fragenpruefung` enthält **keine Fragetexte**. Sie ist das Prüfprotokoll: pro Frage
Status (freigegeben, zur Prüfung, zurückgezogen), Prüfgrund, Ergebnis des monatlichen Quellen-Abgleichs und
eine Kopie von Produkt, richtiger Antwort, Quelle und Kernaussage – damit die Automatisierung weiss, was sie
prüfen soll.

## Ablauf in einem Tenant mit Automatisierung

```
Automatisierung (Cowork, monatlich)          App (Verwaltung → Fragekatalog)          Spiel
──────────────────────────────────           ───────────────────────────────          ─────
neue Frage → Zeile, Status "draft"   ──►     erscheint als «Neu» / Entwurf
Abweichung → Neufassung mit «Ersetzt» ──►    erscheint als «Neufassung»
                                             Admin prüft Qualitätsregeln,
                                             gibt frei (ggf. mit Übersteuerung)  ──►  spielbar
                                             freigegebene Neufassung             ──►  alte Frage zurückgezogen
```

Regeln:

- **Nichts geht ohne Freigabe live.** Aus der Liste zählen nur die Status `draft` und `retired`. Freigegeben
  wird ausschliesslich in der App; die Entscheidung steht danach in `CopilotClues-Fragenpruefung`.
- **Neufassungen bekommen eine neue ID.** Das Feld `Ersetzt` nennt die alte Frage. Bis die Neufassung
  freigegeben ist, bleibt die alte Fassung spielbar.
- **IDs aus dem Grundkatalog werden in der Liste ignoriert** (die App meldet sie als fehlerhaft).
- **Fehlerhafte Zeilen** (ungültiges JSON, fehlende Felder) zeigt die App unter *Verwaltung → Fragekatalog →
  Erweiterung des Fragekatalogs* mit dem Grund an. Sie stören das Spiel nicht.

## Ablauf ohne Automatisierung

Nichts zu tun. Der Tenant spielt mit dem Grundkatalog. Neue Fragen kommen mit neuen Versionen des Pakets.
Admins können trotzdem einzelne Fragen von Hand in die Liste schreiben (Format siehe
[monthly-check-prompt.de.md](monthly-check-prompt.de.md), Teil C).

## Fragen aus einem Tenant in den Grundkatalog übernehmen (für Maintainer)

1. In der App unter *Verwaltung → Fragekatalog* **«Freigegebene exportieren»** (oder «Kopieren»). Die Datei
   enthält alle freigegebenen Fragen aus der Liste im Austauschformat, mit allen Übersetzungen.
2. Die Einträge in [`app/src/data/community-questions.json`](../app/src/data/community-questions.json)
   ans Ende des Arrays einfügen. Doppelte IDs werden beim Laden übersprungen (der erste Eintrag gewinnt).
3. Version in `spfx/config/package-solution.json` erhöhen, `CHANGELOG.md` ergänzen, pushen. Der Build prüft
   jeden Eintrag; fehlerhafte Einträge brechen den Build nicht ab, erscheinen aber in der App als fehlerhaft.
4. Nach dem Update gelten die Fragen in allen Tenants als freigegeben. In Tenants, in denen dieselbe ID schon
   in der Liste steht, gewinnt ab dann der Grundkatalog.

Ein Eintrag mit `"replaces": "<alte-id>"` nimmt die alte Frage auch im Grundkatalog aus dem Spiel.

## Austauschformat

Siehe Teil C in [monthly-check-prompt.de.md](monthly-check-prompt.de.md). Pflicht sind `audience`, `mode`,
`category`, `skill`, `difficulty`, `sourceUrl`, `correct` und `texts.de` (mit `product`, `question`,
`clues`, `answers`, `explanation`, genau drei `why`). Übersetzungen (`en`, `fr`, `it`) sind optional; fehlt
eine oder passt die Anzahl der Einträge nicht, zeigt die App den deutschen Text.
