# Installation – Copilot Clues für SharePoint und Teams

Diese Anleitung führt durch die einmalige Installation in einem Microsoft-365-Tenant. Rechne mit 20–30 Minuten.
Sie trennt bewusst die Schritte für das **Admin-Konto** (ohne Lizenz) von denen für das **persönliche Konto** (mit Lizenz).

## Übersicht

| # | Schritt | Wer | Wo |
|---|---|---|---|
| 1 | Entra-Sicherheitsgruppen anlegen | Gruppen-Administrator | Entra Admin Center |
| 2 | Daten-Website anlegen | SharePoint-Administrator | SharePoint Admin Center |
| 3 | Paket in den App-Katalog laden | SharePoint-Administrator | SharePoint Admin Center |
| 4 | Graph-Berechtigungen genehmigen | Globaler Administrator (oder Rolle mit Admin-Zustimmung) | SharePoint Admin Center |
| 5 | App in Teams bereitstellen | SharePoint- und Teams-Administrator | App-Katalog, Teams Admin Center |
| 6 | Einrichtungs-Assistent ausführen | Besitzer der Daten-Website (mit Lizenz) | in der App |
| 7 | Optional: Tenant-Standard und monatlicher Quellen-Abgleich | App-Katalog-Admin bzw. Admin der App | in der App / Copilot |

## Voraussetzungen

- Microsoft-365-Tenant mit SharePoint Online und Microsoft Teams
- Ein **Tenant-App-Katalog** (wird beim ersten Öffnen von *Apps* im SharePoint Admin Center automatisch angelegt)
- Das Paket `copilot-clues.sppkg` aus dem [neuesten Release](../../../releases/latest)
- Spielende brauchen eine Lizenz mit SharePoint und Teams. Eine Copilot-Lizenz ist zum Spielen **nicht** nötig (sie wird nur für die optionale Spieler-Gruppe «alle mit Copilot-Lizenz» ausgewertet).

## 1. Entra-Sicherheitsgruppen anlegen (empfohlen)

Entra Admin Center → **Gruppen** → **Alle Gruppen** → **Neue Gruppe**:

| Gruppe | Typ | Zweck |
|---|---|---|
| `CopilotClues_Admins` | Sicherheit | Admins der App. Mitglieder werden Besitzer der Daten-Website. |
| `CopilotClues_Players` | Sicherheit | Spielende. Mitglieder werden Mitglieder der Daten-Website. |

Die Namen sind Vorschläge – im Einrichtungs-Assistenten lassen sich andere angeben. Statt einer Spieler-Gruppe kann der Assistent auch **alle internen Personen** berechtigen.

> Die App kann die Spieler-Gruppe später selbst pflegen (Verwaltung → Entra-Gruppen → «Gruppe aktualisieren»): alle internen, aktivierten Konten mit aktiver Microsoft-365-Copilot-Lizenz. Dafür braucht es die Berechtigung `GroupMember.ReadWrite.All` (Schritt 4) und Besitzerrechte auf der Gruppe.

## 2. Daten-Website anlegen

SharePoint Admin Center → **Websites** → **Aktive Websites** → **Erstellen** → **Kommunikationswebsite** (empfohlen) oder Teamwebsite:

- Name z. B. `Copilot Clues`, Adresse z. B. `/sites/copilot-clues`
- **Primärer Besitzer: die Person mit Lizenz, die den Assistenten ausführen wird** (z. B. Adoption-Verantwortliche). So bleibt das Admin-Konto aussen vor.

Alternativ legt das Skript [`setup/Set-CopilotCluesDataSite.ps1`](../setup/Set-CopilotCluesDataSite.ps1) die Website an und setzt sie gleich als Tenant-Standard (Schritt 7).

> **Variante Teams-Team:** Wird die App als Registerkarte in einem Team hinzugefügt, kann auch die SharePoint-Website dieses Teams die Daten-Website sein. Dann ist kein separater Schritt 2 nötig – Besitzer des Teams führen den Assistenten aus.

## 3. Paket hochladen

SharePoint Admin Center → **Weitere Features** → **Apps** → **Öffnen** (Seite «Apps verwalten»):

1. **Hochladen** → `copilot-clues.sppkg` wählen
2. Im Dialog **«Diese App aktivieren und allen Websites hinzufügen»** bzw. «Diese App allen Websites zur Verfügung stellen» wählen
3. Der Dialog weist auf die angeforderten Microsoft-Graph-Berechtigungen hin → weiter mit Schritt 4

## 4. Graph-Berechtigungen genehmigen

SharePoint Admin Center → **Erweitert** → **API-Zugriff** → ausstehende Anforderungen von `copilot-clues-client-side-solution`:

| Berechtigung | Wofür | Ohne Genehmigung |
|---|---|---|
| `User.Read.All` | Verzeichnis und Lizenzstatus für Spieler-Registry und Spieler-Gruppe | Gruppenabgleich und Registry-Import nicht möglich |
| `GroupMember.Read.All` | Admin-Gruppe finden und Mitgliedschaft prüfen | Admins nur über Admin-Liste bzw. Website-Besitz |
| `GroupMember.ReadWrite.All` | Abgleich der Entra-Gruppen per Knopfdruck | Abgleich nicht möglich – **darf abgelehnt werden** |

Jede Anforderung lässt sich einzeln genehmigen oder ablehnen. Wichtig zu wissen: Genehmigte Berechtigungen gelten für alle SharePoint-Framework-Lösungen im Tenant (Dienstprinzipal «SharePoint Online Client Extensibility Web Application Principal»). Details: [PERMISSIONS.md](PERMISSIONS.md).

## 5. In Teams bereitstellen

1. In «Apps verwalten» die App markieren → **Zu Teams hinzufügen**.
2. Teams Admin Center → **Teams-Apps** → **Apps verwalten** → «Copilot Clues: Who am AI?» suchen → Status **Zugelassen**.
3. Optional: über eine **Setup-Richtlinie** für die Spieler-Gruppe anheften, oder über eine **Berechtigungsrichtlinie** auf die Gruppe einschränken.

Die App erscheint dann in Teams (persönliche App und Registerkarte) sowie – je nach Tenant-Einstellung – in Outlook und der Microsoft-365-App.

**SharePoint-Seite:** Seite auf der Daten-Website bearbeiten → **+** → «Copilot Clues: Who am AI?» → am besten in einen **Abschnitt mit voller Breite** → Veröffentlichen.

## 6. Einrichtungs-Assistent ausführen

Die Besitzerin bzw. der Besitzer der Daten-Website öffnet die App **einmal**. Der Assistent erscheint automatisch:

1. **Daten-Website** prüfen (welche Website verwendet wird und woher die Angabe stammt)
2. **Admin-Gruppe** angeben (Standard `CopilotClues_Admins`)
3. **Wer darf spielen?** – Entra-Gruppe, alle internen Personen oder «Berechtigungen selbst verwalten»
4. **Rangliste** ein- oder ausschalten (Teilnahme immer nur mit Zustimmung der einzelnen Person)
5. **Einrichtung starten**

Der Assistent:

- legt 7 Listen mit allen Spalten an (siehe [DATA-MODEL.md](DATA-MODEL.md))
- setzt **Elementberechtigungen**: Spielstände sieht jede Person nur für sich selbst
- schützt Admin-Listen (Einstellungen, Admins, Fragenprüfung): Spielende nur lesen
- fügt die Admin-Gruppe den **Besitzern** und die Spieler-Gruppe den **Mitgliedern** der Website hinzu
- trägt dich als **erste Admin-Person** ein

Jeder Schritt zeigt ✓, ⚠ oder ✗. Warnungen (⚠) verhindern das Spielen nicht – sie nennen, was manuell nachzuholen ist. Der Assistent lässt sich gefahrlos wiederholen (Verwaltung → Einstellungen → «Einrichtung erneut ausführen»).

Danach: **Verwaltung → Quellen-Abgleich → «Katalog übertragen»**, damit der Fragekatalog in der Liste `CopilotClues-Fragenpruefung` steht.

## 7. Optional

### Daten-Website als Tenant-Standard

In Teams als **persönliche App** läuft der Webpart im Kontext der Stammwebsite. Damit alle dieselbe Daten-Website verwenden, wird sie als Tenant-Standard gespeichert (Tenant-Eigenschaft `CopilotClues.DataSiteUrl` im App-Katalog). Reihenfolge, nach der die App die Daten-Website bestimmt:

1. Webpart-Eigenschaft «Daten-Website» (Seite bearbeiten → Webpart-Einstellungen)
2. Tenant-Standard `CopilotClues.DataSiteUrl`
3. die Website, auf der die App gerade läuft

Setzen: in der App unter **Verwaltung → Einstellungen → «Als Standard für den ganzen Tenant festlegen»** (braucht Admin-Rechte auf der App-Katalog-Website) oder per PowerShell:

```powershell
Connect-SPOService -Url https://contoso-admin.sharepoint.com
Set-SPOStorageEntity -Site https://contoso.sharepoint.com/sites/appcatalog -Key "CopilotClues.DataSiteUrl" -Value "https://contoso.sharepoint.com/sites/copilot-clues" -Description "Copilot Clues: Website mit den Spieldaten" -Comments "" -StoreType Tenant
```

### Monatliche Automatisierung (Quellen-Abgleich und neue Fragen)

Optional. Siehe [monthly-check-prompt.de.md](monthly-check-prompt.de.md) – als geplante Aufgabe in Copilot Cowork. Ablauf und Freigabe: [QUESTION-CATALOG.de.md](QUESTION-CATALOG.de.md).

## Aktualisieren

1. Neues `copilot-clues.sppkg` herunterladen
2. In «Apps verwalten» erneut hochladen → **Ersetzen**
3. Kommen neue Listen oder Spalten dazu, zeigt die App Admins unter **Verwaltung → Einstellungen** den Hinweis «Update verfügbar». Dort **«Einrichtung erneut ausführen»** (als Besitzer der Daten-Website). Spielstände bleiben erhalten; bis dahin läuft das Spiel normal weiter.
   - **Update auf 1.2:** legt die Liste `CopilotClues-Fragenkatalog` und in `CopilotClues-Fragenpruefung` die Spalten `Zielgruppe`, `Modus`, `Familie` an. Danach unter *Quellen-Abgleich* einmal «Katalog übertragen», damit die neuen Spalten gefüllt werden.

## Deinstallieren

1. App in «Apps verwalten» entfernen (und in Teams sperren)
2. Daten löschen: die Listen `CopilotClues-*` auf der Daten-Website oder die ganze Website
3. Optional: Graph-Berechtigungen unter «API-Zugriff» entfernen, Tenant-Eigenschaft `CopilotClues.DataSiteUrl` löschen (`Remove-SPOStorageEntity`)

Probleme? → [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
