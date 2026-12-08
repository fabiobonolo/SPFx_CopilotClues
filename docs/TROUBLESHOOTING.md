# Fehlerbehebung / Troubleshooting

| Symptom | Ursache | Lösung |
|---|---|---|
| «Noch nicht eingerichtet» für alle | Der Assistent wurde noch nicht ausgeführt | Besitzer der Daten-Website öffnet die App und startet die Einrichtung |
| «Kein Zugriff auf die Daten-Website» | Person ist weder Mitglied noch Besucher der Website | Spieler-Gruppe prüfen bzw. Person zur Website hinzufügen; Assistent mit «Alle internen Personen» erneut ausführen |
| «Website nicht gefunden» | Falsche Adresse in Webpart-Eigenschaft oder Tenant-Standard | Webpart-Einstellungen bzw. `CopilotClues.DataSiteUrl` korrigieren |
| In Teams (persönliche App) werden Listen auf der Stammwebsite gesucht | Kein Tenant-Standard gesetzt | Verwaltung → Einstellungen → «Als Standard für den ganzen Tenant festlegen» oder `Set-SPOStorageEntity` |
| Admin-Gruppe wirkt nicht | Graph-Berechtigung `GroupMember.Read.All` nicht genehmigt, oder Gruppe beim Einrichten nicht gefunden | API-Zugriff genehmigen, dann Assistent erneut ausführen (verknüpft die Gruppen-ID) |
| «Gruppe aktualisieren» schlägt fehl | `GroupMember.ReadWrite.All` fehlt oder die Person ist nicht Besitzer der Gruppe | Berechtigung genehmigen und Person als Gruppenbesitzer eintragen |
| Lizenzen nicht lesbar beim Spieler-Abgleich | `User.Read.All` fehlt | API-Zugriff genehmigen |
| Assistent: ⚠ bei «nur eigene Einträge» | Elementberechtigungen konnten nicht gesetzt werden | Liste → Einstellungen → Erweiterte Einstellungen → «Lese-/Bearbeitungszugriff auf Elemente»: nur eigene |
| Assistent: ⚠ bei Gruppen | Gruppe fehlt oder Graph-Berechtigungen fehlen | Gruppe anlegen / genehmigen und erneut ausführen; alternativ Gruppe in SharePoint selbst zu Besitzern/Mitgliedern hinzufügen |
| Weisse Fläche, Meldung «konnte nicht geladen werden» | App-Dateien aus dem Paket wurden nicht geladen (Paket unvollständig hochgeladen oder CDN-Verzögerung) | Paket erneut hochladen (Ersetzen), Seite neu laden, Browser-Konsole prüfen |
| Rangliste fehlt im Menü | Admins haben die Rangliste ausgeschaltet | Verwaltung → Einstellungen → Rangliste |
| Ich erscheine nicht in der Rangliste | Keine Zustimmung erteilt | Rangliste oder Kompetenzprofil → «Teilnehmen» |
| Nach Update fehlen neue Funktionen | Browser-Cache | Seite neu laden (Strg+F5); Dateien sind mit Hash versioniert |

## Diagnose

- Browser-Entwicklertools (F12) → Konsole: Meldungen beginnen mit `[Copilot Clues]` oder nennen die fehlgeschlagene Anfrage mit HTTP-Status.
- Content Security Policy testen: `?csp=enforce` an die Seiten-URL anhängen. Die App braucht keine zusätzlichen Skriptquellen.

## English summary

Most issues come from (1) the wizard not having been run by a site owner, (2) unapproved Graph permissions in *API access*, or (3) the personal Teams app running against the root site because no tenant default (`CopilotClues.DataSiteUrl`) is set. Re-running the wizard is always safe.
