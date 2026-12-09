# Copilot Clues: Who am AI? – SharePoint- und Teams-Ausgabe

[English](README.md) · **Deutsch**

Ein rollenbasiertes Lern- und Entscheidungsspiel für die Einführung von **Microsoft 365 Copilot**. Spielende lernen nicht nur Produkte kennen, sondern vor allem, **welches Copilot-Erlebnis für welche Aufgabe passt** – und wann bewusst nicht Copilot.

Diese Ausgabe ist ein **SharePoint-Framework-Paket (SPFx, `.sppkg`)**. Es wird einmal in den App-Katalog des eigenen Tenants geladen und läuft danach in **Microsoft Teams** (als App oder Registerkarte) und auf **SharePoint-Seiten**. Kein eigener Server, kein Azure, keine zusätzlichen Lizenzen oder Credits.

## Funktionen

- **3 Rollen** mit eigenen Lernzielen: Endanwender, Maker, Administrator – plus **gemischtes Team** für Workshops
- **3 Spielmodi:** «Wer bin ich?», «Welcher Anwendungsfall bin ich?», «Werkzeug oder Aufgabe?» und eine gemischte Mission
- **250 Fragen** in Deutsch, Englisch, Französisch und Italienisch, mit Quellen aus Microsoft Learn, Support und Adoption
- **Kompetenzprofil** (Skill-Radar), Ränge und Punkte
- **Rangliste mit Zustimmung:** Nur wer ausdrücklich zustimmt, erscheint – mit Namen oder Spielernamen. Admins können die Rangliste ganz ausschalten.
- **Einrichtungs-Assistent:** legt beim ersten Öffnen Listen, Berechtigungen und Gruppenzuordnung an
- **Wachsender Fragekatalog:** neue Fragen und Neufassungen pro Tenant über die Liste «CopilotClues-Fragenkatalog» – optional jeden Monat automatisch vorgeschlagen, immer mit Freigabe
- **Verwaltung:** Fragekatalog freigeben (mit begründeter Übersteuerung der Qualitätsregeln), monatlicher Quellen-Abgleich, Spieler-Registry, Admins, Abgleich der Entra-Gruppen, Einstellungen
- **Hell- und Dunkelmodus** im Design «Brand 2026» (Deep Ink, Signature Lime, Signal Cyan)

## Schnellstart

1. **Paket herunterladen:** [`copilot-clues.sppkg` aus dem neuesten Release](../../releases/latest)
2. **Hochladen:** SharePoint Admin Center → *Weitere Features* → *Apps* → *Öffnen* → *Hochladen* → «Diese App allen Websites zur Verfügung stellen» wählen
3. **API-Zugriff genehmigen:** SharePoint Admin Center → *Erweitert* → *API-Zugriff* (siehe [Berechtigungen](docs/PERMISSIONS.md))
4. **In Teams bereitstellen:** im App-Katalog die App markieren → *Zu Teams hinzufügen*
5. **Einrichten:** Eine Person mit Besitzerrechten auf der Daten-Website öffnet die App einmal und startet die Einrichtung.

Die ausführliche Anleitung mit allen Rollen und Varianten: **[docs/INSTALLATION.de.md](docs/INSTALLATION.de.md)**.

## Wer braucht welche Rechte?

| Schritt | Rolle | Lizenz nötig? |
|---|---|---|
| Paket hochladen | SharePoint-Administrator | Nein |
| Graph-Berechtigungen genehmigen | Globaler Administrator oder eine Rolle mit Admin-Zustimmung | Nein |
| Daten-Website anlegen | SharePoint-Administrator | Nein |
| Einrichtungs-Assistent ausführen | Besitzer der Daten-Website | Ja (SharePoint/Teams) |
| Spielen | Mitglied der Spieler-Gruppe bzw. der Website | Ja (SharePoint/Teams) |

Damit lässt sich die übliche Trennung umsetzen: **Admin-Konto ohne Lizenz** für die Tenant-Schritte, **persönliches Konto mit Lizenz** für die Einrichtung in der App.

## Daten und Datenschutz

- Alle Daten liegen in **SharePoint-Listen im eigenen Tenant** (Daten-Website). Nichts verlässt den Tenant.
- **Spielstände sieht jede Person nur für sich selbst** (Elementberechtigungen der Listen). Admins mit Besitzerrechten auf der Daten-Website sehen alles.
- In der **Rangliste** erscheint nur, wer zustimmt. Die Zustimmung lässt sich jederzeit zurückziehen; der Eintrag wird dann gelöscht.
- Details: [docs/PRIVACY.md](docs/PRIVACY.md) · Datenmodell: [docs/DATA-MODEL.md](docs/DATA-MODEL.md)

## Aufbau

```
app/      Spiel-App (React, TypeScript, Vite, Tailwind CSS, shadcn/ui)
spfx/     SharePoint-Framework-Webpart (SPFx 1.24, Heft) – lädt die App in ein iFrame
scripts/  build.mjs – baut App und .sppkg in einem Schritt
docs/     Anleitungen, Berechtigungen, Datenmodell, Datenschutz, Fehlerbehebung
setup/    optionales PowerShell-Skript für Daten-Website und Tenant-Standard
```

Mehr dazu: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Selbst bauen und weiterentwickeln: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)

## Paket selbst bauen

Jeder Push auf `main` baut das Paket automatisch (GitHub Actions) und hängt es an das Release der aktuellen Version. Lokal:

```bash
node scripts/build.mjs        # Node.js 22 LTS oder 24 LTS
# Ergebnis: dist/copilot-clues.sppkg
```

## Fragekatalog aktuell halten und erweitern

Microsoft benennt Produkte um und bringt laufend neue Funktionen. Optional prüft eine monatliche Automatisierung in Copilot Cowork jede Frage gegen Microsoft Learn, Support und Adoption, schlägt Neufassungen vor und legt jeden Monat neue Fragen als Entwurf an – ohne neue Version des Pakets. Freigegeben wird immer in der App. Prompt: [docs/monthly-check-prompt.de.md](docs/monthly-check-prompt.de.md) · Ablauf: [docs/QUESTION-CATALOG.de.md](docs/QUESTION-CATALOG.de.md).

## Lizenz

[MIT](LICENSE) © 2026 Copilot Clues contributors. Microsoft, Microsoft 365, Copilot, Teams und SharePoint sind Marken der Microsoft-Unternehmensgruppe. Dieses Projekt ist kein offizielles Microsoft-Produkt.
