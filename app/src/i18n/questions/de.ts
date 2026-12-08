// Automatisch erzeugt aus dem deutschen Fragekatalog. Positionen von clues/answers/why entsprechen dem Original.
import type { QText } from "./types";

export const DE: Record<string, QText> = {
 "enduser-chat-001": {
  "product": "Copilot Chat",
  "question": "Wer bin ich?",
  "clues": [
   "Ich beantworte Fragen auf Basis öffentlicher Webinformationen.",
   "Mit der passenden Lizenz kann ich zusätzlich deine Arbeitsdaten verstehen.",
   "Ich eigne mich besonders für Recherche, Zusammenfassungen und erste Entwürfe.",
   "Du erreichst mich in der Microsoft Copilot App, im Browser und in Edge."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot Studio"
  ],
  "explanation": "Copilot Chat ist der Einstiegspunkt für Fragen, Recherche und Entwürfe. Anders als Copilot in Word arbeitet es nicht in einem einzelnen Dokument, sondern app-übergreifend im Chat. Ohne Premium-Lizenz ist es webbasiert; Arbeitsinhalte musst du dann selbst hochladen.",
  "why": [
   "Copilot Chat ist das zentrale Chat-Erlebnis – webbasiert und mit Premium-Lizenz zusätzlich in Arbeitsdaten verankert.",
   "Copilot Chat arbeitet ausschliesslich mit Arbeitsdaten und hat nie Webzugriff.",
   "Copilot Chat ist in erster Linie ein Werkzeug zum Bauen eigener Agents."
  ],
  "reviewReason": null
 },
 "enduser-word-001": {
  "product": "Copilot in Word",
  "question": "Wer bin ich?",
  "clues": [
   "Ich helfe dir direkt dort, wo dein Dokument entsteht.",
   "Ich kann Text überarbeiten, zusammenfassen und neu strukturieren.",
   "Ich erstelle auf Wunsch einen ersten Entwurf – auch auf Basis anderer Dateien.",
   "Mein Ergebnis ist bearbeitbarer Fliesstext mit Überschriften und Absätzen."
  ],
  "answers": [
   "Copilot in Word",
   "Copilot in OneNote",
   "Copilot Chat",
   "Copilot in Outlook"
  ],
  "explanation": "Copilot in Word entwirft, überarbeitet und fasst Dokumente zusammen – direkt im Dokument. Copilot Chat kann ebenfalls Text liefern, aber das Weiterarbeiten im Dokument mit Struktur und Formatierung gelingt in Word besser.",
  "why": [
   "Die Aufgabe findet im Dokument selbst statt – der App-Copilot hat den Dokumentkontext direkt zur Hand.",
   "Word ist die einzige App, in der Copilot überhaupt Text erzeugen kann.",
   "Copilot in Word arbeitet nur mit Webdaten und nie mit Dateien."
  ],
  "reviewReason": null
 },
 "enduser-teams-001": {
  "product": "Copilot in Teams",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin dabei, wenn ihr gemeinsam sprecht.",
   "Ich kann Besprechungen transkribieren und zusammenfassen.",
   "Ich halte Aufgaben und offene Punkte fest.",
   "Wer zu spät kommt, erfährt von mir, was bisher besprochen wurde."
  ],
  "answers": [
   "Copilot in Teams",
   "Copilot in Outlook",
   "Copilot in OneNote",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in Teams fasst Meetings zusammen, transkribiert sie und hält Aufgaben fest. Copilot in Outlook hilft eher vor und nach dem Meeting bei der Kommunikation – nicht während des Gesprächs.",
  "why": [
   "Copilot in Teams hat den Meeting-Kontext inklusive Transkript und kann deshalb live und danach zusammenfassen.",
   "Copilot in Teams liest automatisch alle E-Mails der Teilnehmenden mit.",
   "Meetings können nur mit Copilot Cowork zusammengefasst werden."
  ],
  "reviewReason": null
 },
 "enduser-outlook-001": {
  "product": "Copilot in Outlook",
  "question": "Wer bin ich?",
  "clues": [
   "Ich lebe in deinem Posteingang.",
   "Ich fasse lange E-Mail-Verläufe zusammen.",
   "Ich entwerfe Antworten in passendem Ton.",
   "Mit Coaching-Tipps verbessere ich Klarheit und Wirkung deiner Nachricht."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot in Teams",
   "Copilot Chat",
   "Copilot in Word"
  ],
  "explanation": "Copilot in Outlook entwirft E-Mails, fasst E-Mail-Verläufe zusammen und gibt Coaching-Tipps zu Klarheit, Stimmung und Ton. Copilot Chat könnte einen Entwurf schreiben, kennt aber nicht automatisch den Verlauf, in dem du gerade antwortest.",
  "why": [
   "Der App-Copilot kennt den geöffneten E-Mail-Verlauf und kann direkt im Antwortfenster arbeiten.",
   "Nur Outlook darf E-Mails lesen, alle anderen Copilots sind davon ausgeschlossen.",
   "Coaching-Tipps gibt es ausschliesslich in Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-excel-001": {
  "product": "Copilot in Excel",
  "question": "Wer bin ich?",
  "clues": [
   "Ich arbeite gern mit Zahlen in Tabellen.",
   "Ich erkläre Trends und Auffälligkeiten in deinen Daten.",
   "Ich schlage Formeln vor und erkläre sie.",
   "Ich erstelle Diagramme und Visualisierungen."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot in PowerPoint",
   "Copilot Chat",
   "Copilot Studio"
  ],
  "explanation": "Copilot in Excel analysiert Daten, erzeugt Erkenntnisse, Formeln und Visualisierungen. PowerPoint kann Diagramme zeigen, aber die eigentliche Analyse gehört in die Tabelle.",
  "why": [
   "Die Analyse braucht die Tabellenstruktur – genau dort arbeitet Copilot in Excel.",
   "Copilot in Excel funktioniert nur mit Daten aus dem Internet.",
   "Formeln kann Copilot nicht erklären, nur ausrechnen."
  ],
  "reviewReason": null
 },
 "enduser-ppt-001": {
  "product": "Copilot in PowerPoint",
  "question": "Wer bin ich?",
  "clues": [
   "Ich denke in Folien.",
   "Ich erstelle eine Präsentation aus einem Prompt oder einem bestehenden Dokument.",
   "Ich fasse lange Präsentationen zusammen.",
   "Ich ändere Formatierungen auf allen Folien auf einmal."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot in OneNote"
  ],
  "explanation": "Copilot in PowerPoint erstellt Präsentationen aus Prompts oder vorhandenen Inhalten, fasst sie zusammen und ändert Formatierungen über alle Folien hinweg. Cowork lohnt sich erst, wenn vor der Präsentation mehrere Analyse- und Rechercheschritte nötig sind.",
  "why": [
   "Für eine Präsentation aus einer klaren Vorlage reicht der App-Copilot – Cowork wäre ein Umweg.",
   "Präsentationen kann nur Copilot Cowork erzeugen.",
   "Copilot in PowerPoint kann keine bestehenden Dokumente als Grundlage nutzen."
  ],
  "reviewReason": null
 },
 "enduser-onenote-001": {
  "product": "Copilot in OneNote",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin in deinem digitalen Notizbuch zu Hause.",
   "Ich entwerfe Pläne, Ideen und Listen.",
   "Ich fasse deine Notizen zusammen.",
   "Ich helfe, lose Gedanken aus Seiten und Abschnitten zu ordnen."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams",
   "Copilot in Loop"
  ],
  "explanation": "Copilot in OneNote hilft beim Entwerfen von Plänen, Ideen und Listen und beim Zusammenfassen von Notizen. Word ist stärker, wenn daraus ein formales Dokument werden soll.",
  "why": [
   "Die Inhalte liegen als Notizen vor – Copilot in OneNote arbeitet direkt auf diesen Seiten.",
   "OneNote-Notizen sind für Copilot grundsätzlich unsichtbar.",
   "Copilot in OneNote ist nur für Administratoren verfügbar."
  ],
  "reviewReason": null
 },
 "enduser-cowork-001": {
  "product": "Copilot Cowork",
  "question": "Wer bin ich?",
  "clues": [
   "Ich beantworte nicht nur eine Frage, sondern übernehme einen ganzen Arbeitsauftrag.",
   "Ich plane mehrere Schritte und arbeite sie nacheinander ab.",
   "Ich kann Projekte, frühere Chats und Aufgaben als Kontext nutzen.",
   "Bevor ich etwas verändere, hole ich deine Freigabe ein."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Copilot Cowork ist auf mehrstufige Aufgaben ausgelegt: Es plant, arbeitet über mehrere Schritte und führt zu einem fertigen Ergebnis. Copilot Chat liefert Antworten auf einzelne Fragen; Agent Builder baut wiederverwendbare Agents.",
  "why": [
   "Cowork übernimmt ganze Aufträge über mehrere Schritte und Quellen hinweg – nicht nur einzelne Antworten.",
   "Cowork ist ein Low-Code-Werkzeug zum Bauen von Agents.",
   "Cowork ersetzt die Microsoft-365-Apps und braucht keine Freigaben."
  ],
  "reviewReason": null
 },
 "enduser-workiq-001": {
  "product": "Work IQ",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin kein Programm, das du öffnest, sondern eine Intelligenzschicht.",
   "Ich bringe Kontext aus E-Mails, Dateien, Meetings und Chats in Copilot-Antworten.",
   "Ich kann ein- und ausgeschaltet werden.",
   "Ich respektiere deine Berechtigungen: Ich nutze nur, worauf du Zugriff hast."
  ],
  "answers": [
   "Work IQ",
   "Verankerung in Webdaten",
   "Copilot Search",
   "Copilot Studio"
  ],
  "explanation": "Work IQ reichert Copilot-Antworten mit Arbeitskontext an – E-Mails, Dateien, Meetings, Kalender und Beziehungen. Die Verankerung in Webdaten liefert dagegen öffentliche Informationen aus dem Internet.",
  "why": [
   "Work IQ ist die Schicht, die Copilot mit deinem Arbeitskontext verankert – im Rahmen deiner Berechtigungen.",
   "Work IQ durchsucht ausschliesslich öffentliche Webseiten.",
   "Work IQ ist eine eigene App, die du statt Copilot öffnest."
  ],
  "reviewReason": null
 },
 "enduser-search-001": {
  "product": "Copilot Search",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin die Suche – aber mit KI.",
   "Ich finde Inhalte über alle Microsoft-365-Anwendungen hinweg.",
   "Ich kann auch verbundene Datenquellen ausserhalb von Microsoft einbeziehen.",
   "Aus meinen Ergebnissen wechselst du nahtlos in den Chat."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Work IQ",
   "SharePoint Advanced Management"
  ],
  "explanation": "Copilot Search ist die KI-gestützte, universelle Suche über Microsoft 365 und verbundene Quellen. Wer nach dem Finden weiterdenken will, wechselt in Copilot Chat.",
  "why": [
   "Copilot Search findet zuerst – der Chat vertieft danach. Beides greift ineinander.",
   "Copilot Search kann nur Dateien auf dem lokalen PC finden.",
   "Copilot Search ist ein Admin-Werkzeug zur Bereinigung von SharePoint-Websites."
  ],
  "reviewReason": null
 },
 "enduser-web-001": {
  "product": "Verankerung in Webdaten",
  "question": "Wer bin ich?",
  "clues": [
   "Ich verbinde Copilot mit aktuellen Informationen aus dem öffentlichen Internet.",
   "Dafür formuliert Copilot im Hintergrund eine Suchanfrage an Bing.",
   "Ich bin ideal für Marktrecherche, Nachrichten und öffentliche Fakten.",
   "Administratoren können mich per Richtlinie zulassen oder deaktivieren."
  ],
  "answers": [
   "Verankerung in Webdaten",
   "Work IQ",
   "Copilot Search",
   "Microsoft Graph Connectors"
  ],
  "explanation": "Mit der Verankerung in Webdaten erstellt Copilot eine Suchanfrage an Bing, um Antworten mit öffentlichen Informationen anzureichern. Work IQ liefert dagegen Arbeitskontext aus deiner Organisation.",
  "why": [
   "Die Verankerung in Webdaten holt öffentliches Wissen dazu – für interne Fakten braucht es die Verankerung in Arbeitsdaten.",
   "Die Verankerung in Webdaten schickt deine Dateien an öffentliche Websites.",
   "Die Verankerung in Webdaten ist nur in Copilot Studio verfügbar."
  ],
  "reviewReason": null
 },
 "enduser-loop-001": {
  "product": "Copilot in Loop",
  "question": "Wer bin ich?",
  "clues": [
   "Ich arbeite in einem gemeinsamen Arbeitsbereich.",
   "Mehrere Personen bearbeiten meine Ergebnisse gleichzeitig weiter.",
   "Ich helfe beim Brainstorming und Strukturieren auf gemeinsamen Seiten.",
   "Meine Inhalte lassen sich als Komponenten in Teams oder Outlook teilen."
  ],
  "answers": [
   "Copilot in Loop",
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams"
  ],
  "explanation": "Copilot in Loop unterstützt gemeinsames Brainstorming und Strukturieren in Loop-Seiten und -Komponenten, die in Teams und Outlook geteilt werden. OneNote ist eher das persönliche oder Team-Notizbuch.",
  "why": [
   "Loop ist auf gleichzeitige Zusammenarbeit an teilbaren Komponenten ausgelegt.",
   "Loop-Inhalte können nicht geteilt werden.",
   "Copilot in Loop ersetzt Teams-Meetings."
  ],
  "reviewReason": null
 },
 "enduser-usecase-001": {
  "product": "Copilot Cowork",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Ich habe fünf längere E-Mail-Verläufe, drei Besprechungsprotokolle und mehrere Dateien zu einem Kunden.",
   "Ich möchte daraus einen konsolidierten Projektstatus mit Risiken, Entscheidungen und nächsten Schritten erstellen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Outlook",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "Die Aufgabe umfasst mehrere Informationsquellen, Analyseschritte und ein definiertes Endergebnis. Für eine einzelne Zusammenfassung wäre Copilot Chat ausreichend. Für den gesamten Arbeitsauftrag ist Cowork geeigneter.",
  "why": [
   "Mehrere Quellen, mehrere Schritte und ein fertiges Ergebnis sprechen für Cowork.",
   "Weil E-Mails beteiligt sind, muss es Copilot in Outlook sein.",
   "Für jeden Kunden braucht man zuerst einen eigenen Agent."
  ],
  "reviewReason": null
 },
 "enduser-usecase-002": {
  "product": "Copilot Chat",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Du möchtest wissen, welche Projektentscheidungen in E-Mails, Meetings und Dateien getroffen wurden."
  ],
  "answers": [
   "Copilot Chat mit Verankerung in Arbeitsdaten",
   "Copilot Chat nur mit Webdaten",
   "Copilot in Excel",
   "Copilot Studio"
  ],
  "explanation": "Die Antwort steckt in deinen Arbeitsdaten. Copilot Chat mit Verankerung in Arbeitsdaten (Microsoft Graph und Work IQ) findet sie über E-Mails, Meetings und Dateien hinweg. Webdaten allein kennen deine Projektentscheidungen nicht.",
  "why": [
   "Die gesuchte Information liegt in Arbeitsdaten – also braucht es die Verankerung in Arbeitsdaten.",
   "Webdaten enthalten alle internen Entscheidungen, sobald sie gefallen sind.",
   "Entscheidungen lassen sich nur mit einem selbst gebauten Agent finden."
  ],
  "reviewReason": null
 },
 "enduser-decide-001": {
  "product": "Copilot Cowork",
  "question": "Entscheide dich: Welche Lösung passt besser?",
  "clues": [
   "Du möchtest aus mehreren Quellen eine komplette Präsentation für die Geschäftsleitung samt Analyse und Handlungsempfehlungen erstellen."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in PowerPoint ist stark, wenn die Inhalte schon vorliegen. Hier müssen zuerst mehrere Quellen analysiert und Empfehlungen abgeleitet werden – das ist ein mehrstufiger Auftrag für Cowork, das am Ende auch die Präsentation erstellt.",
  "why": [
   "Analyse aus mehreren Quellen plus fertige Präsentation ist ein mehrstufiger Auftrag.",
   "PowerPoint kann grundsätzlich keine Präsentationen erstellen.",
   "Präsentationen für die Geschäftsleitung dürfen nicht mit Copilot erstellt werden."
  ],
  "reviewReason": null
 },
 "enduser-myth-001": {
  "product": "Verantwortungsvolle Nutzung",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wenn eine Copilot-Antwort überzeugend klingt, muss sie nicht mehr kontrolliert werden.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Antworten generativer KI sind nicht garantiert zu 100 % korrekt. Microsoft empfiehlt ausdrücklich, Ergebnisse zu prüfen, bevor sie weitergegeben werden – Quellenangaben helfen dabei. Ein überzeugender Ton ersetzt keine Prüfung der Fakten.",
  "why": [
   "Generative KI kann überzeugend und trotzdem falsch formulieren – Prüfen bleibt Pflicht.",
   "Copilot prüft jede Antwort selbst gegen das Internet, daher ist sie immer korrekt.",
   "Nur Antworten aus Word müssen geprüft werden."
  ],
  "reviewReason": null
 },
 "enduser-usecase-003": {
  "product": "Copilot Cowork",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Ich vergleiche drei Excel-Dateien, identifiziere Abweichungen und erstelle einen erklärenden Text für die Geschäftsleitung."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot Cowork",
   "Copilot in Word",
   "Bestehender HR-Agent"
  ],
  "explanation": "Ein Anwendungsfall für Analyse und Berichterstattung mit mehreren Arbeitsschritten: Dateien vergleichen, Abweichungen erkennen, Text formulieren. Für eine einzelne Tabelle wäre Copilot in Excel ideal – bei drei Dateien plus einem Text für die Geschäftsleitung ist Cowork die bessere Wahl.",
  "why": [
   "Mehrere Dateien plus ein zweites Ergebnis machen daraus einen mehrstufigen Auftrag.",
   "Excel-Dateien können nur von Copilot in Word gelesen werden.",
   "Abweichungen erkennt nur ein HR-Agent."
  ],
  "reviewReason": null
 },
 "enduser-prompt-001": {
  "product": "Prompts formulieren",
  "question": "Welcher Prompt repariert den schwachen Prompt am besten?",
  "clues": [
   "Schwacher Prompt: „Mach mir eine Zusammenfassung.“"
  ],
  "answers": [
   "Fasse den E-Mail-Verlauf „Angebot Brunner AG“ der letzten zwei Wochen in fünf Punkten zusammen: Entscheidungen, offene Fragen, nächste Schritte mit Verantwortlichen.",
   "Mach mir bitte eine richtig gute Zusammenfassung.",
   "Zusammenfassung. Schnell. Alles.",
   "Fasse alles zusammen, was du im Internet über Angebote findest."
  ],
  "explanation": "Ein guter Prompt nennt Ziel, Quelle, Zeitraum und gewünschtes Format. Höflichkeit oder Dringlichkeit allein verbessern das Ergebnis nicht.",
  "why": [
   "Er nennt Quelle, Zeitraum, Struktur und Umfang – Copilot weiss, was „fertig“ bedeutet.",
   "Er ist am kürzesten, und kurze Prompts liefern immer die besten Ergebnisse.",
   "Er nutzt das Internet und ist daher vollständiger."
  ],
  "reviewReason": null
 },
 "enduser-myth-002": {
  "product": "Berechtigungen",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Copilot zeigt mir nur Inhalte meiner Organisation, auf die ich mindestens Leserechte habe.“"
  ],
  "answers": [
   "Fakt",
   "Mythos"
  ],
  "explanation": "Copilot zeigt nur Organisationsdaten, auf die die jeweilige Person mindestens Leserechte hat. Deshalb sind saubere Berechtigungen so wichtig: Zu weit geteilte Inhalte werden auch für Copilot auffindbar. Copilot hat dagegen keinen Sonderzugriff über deine eigenen Rechte hinaus.",
  "why": [
   "Copilot nutzt dieselben Berechtigungsmodelle wie die übrigen Microsoft-365-Dienste.",
   "Copilot hat Administratorrechte und sieht alles.",
   "Copilot sieht nur Inhalte, die als „Copilot-freigegeben“ markiert sind."
  ],
  "reviewReason": null
 },
 "enduser-odd-001": {
  "product": "Copilot in Outlook",
  "question": "Wer passt nicht? Welche Aufgabe passt NICHT zu Copilot in Outlook?",
  "clues": [
   "Drei Aufgaben gehören typischerweise zu Copilot in Outlook, eine nicht."
  ],
  "answers": [
   "Einen langen E-Mail-Verlauf zusammenfassen",
   "Einen Antwortentwurf im passenden Ton schreiben",
   "Coaching-Tipps zur Klarheit einer Nachricht erhalten",
   "Einen Folienmaster für eine Präsentation gestalten"
  ],
  "explanation": "Zusammenfassen, Entwerfen und Coaching sind typische Outlook-Aufgaben. Folien und Formatierungen für die ganze Präsentation gehören zu Copilot in PowerPoint.",
  "why": [
   "Folien gestalten ist eine PowerPoint-Aufgabe – Outlook ist für E-Mail-Kommunikation gedacht.",
   "Outlook kann keine E-Mail-Verläufe zusammenfassen.",
   "Coaching-Tipps gibt es nur in Teams."
  ],
  "reviewReason": null
 },
 "enduser-nba-001": {
  "product": "Verantwortungsvolle Nutzung",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Copilot hat einen Vertragsentwurf zusammengefasst. Du willst die Zusammenfassung an die Geschäftsleitung schicken."
  ],
  "answers": [
   "Zitierte Quellen öffnen und Kernaussagen gegen das Original prüfen",
   "Sofort senden – Copilot hat das Dokument ja gelesen",
   "Den gleichen Prompt fünfmal wiederholen, bis die Antwort gefällt",
   "Die Zusammenfassung ohne Kontext an einen anderen Agent weitergeben"
  ],
  "explanation": "Copilot liefert Entwürfe und Zusammenfassungen, die du vor dem Weitergeben prüfst. Zitate machen die Prüfung schnell; die Verantwortung für den Inhalt bleibt bei dir. Den Prompt bloss zu wiederholen ersetzt diese Prüfung nicht.",
  "why": [
   "Bei Entscheidungsvorlagen bleibt die inhaltliche Verantwortung beim Menschen.",
   "Zusammenfassungen von Verträgen sind rechtsverbindlich und müssen nicht geprüft werden.",
   "Wiederholen ersetzt das Prüfen, weil sich Fehler herausmitteln."
  ],
  "reviewReason": null
 },
 "enduser-decide-002": {
  "product": "Copilot in Outlook",
  "question": "Entscheide dich: Welche Lösung passt besser?",
  "clues": [
   "Du willst eine einzelne lange E-Mail an einen Kunden kürzer und freundlicher formulieren."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot Cowork"
  ],
  "explanation": "Eine einzelne E-Mail umformulieren ist eine klassische Aufgabe direkt in der App. Cowork lohnt sich für mehrstufige Aufträge – hier wäre es ein Umweg.",
  "why": [
   "Ein Schritt, ein Ergebnis, direkt in der App – der App-Copilot ist am schnellsten.",
   "Cowork darf keine E-Mails formulieren.",
   "Outlook kann den Ton einer E-Mail nicht verändern."
  ],
  "reviewReason": null
 },
 "enduser-tool-001": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Prozess muss bei jeder neuen SharePoint-Listenzeile automatisch starten, eine Genehmigung einholen und anschliessend eine Teams-Nachricht senden."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Kein klassischer Chat-Anwendungsfall. Hier braucht es einen ereignisgesteuerten Arbeitsablauf, beispielsweise über Copilot Studio oder Power Automate. Ein Prompt startet nicht bei jeder neuen Listenzeile von selbst.",
  "why": [
   "Auslöser, Genehmigung und Benachrichtigung sind ein automatisierter Prozess – kein Prompt.",
   "Copilot Chat kann jede Listenänderung dauerhaft überwachen.",
   "Genehmigungen dürfen nur per E-Mail eingeholt werden."
  ],
  "reviewReason": null
 },
 "enduser-tool-002": {
  "product": "Copilot Chat",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du brauchst eine schnelle Erklärung, was ein Fachbegriff aus einem Branchenartikel bedeutet."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Eine schnelle Wissensfrage mit öffentlichem Hintergrund ist ein typischer Chat-Fall. Weder ein Agent noch ein mehrstufiger Auftrag ist nötig.",
  "why": [
   "Eine einzelne Frage mit Webwissen – genau dafür ist Copilot Chat da.",
   "Für Begriffe braucht man immer einen eigenen Agent.",
   "Fachbegriffe sollte man grundsätzlich nicht mit Copilot klären."
  ],
  "reviewReason": null
 },
 "enduser-tool-003": {
  "product": "Copilot in Word",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du willst ein Word-Dokument, das du gerade bearbeitest, in einfachere Sprache umschreiben."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Das Dokument ist offen, die Aufgabe ist klar umrissen: Copilot in Word schreibt direkt im Dokument um. Ein Umweg über den Chat kostet nur Kopierarbeit.",
  "why": [
   "Arbeit am geöffneten Dokument gehört zum App-Copilot.",
   "Umschreiben ist nur mit Cowork möglich.",
   "Word-Dokumente dürfen nicht mit Copilot verändert werden."
  ],
  "reviewReason": null
 },
 "enduser-tool-004": {
  "product": "Agents",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Deine Firma hat einen IT-Helpdesk-Agent bereitgestellt. Du willst wissen, wie du dein VPN-Profil neu einrichtest."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Wenn die Organisation einen passenden, freigegebenen Agent bereitstellt, ist er die erste Wahl: Er kennt die internen Anleitungen. Einen eigenen Agent zu bauen wäre doppelte Arbeit.",
  "why": [
   "Ein freigegebener Agent bündelt genau dieses Wissen – nutzen statt nachbauen.",
   "Bestehende Agents sind nur für Administratoren gedacht.",
   "VPN-Fragen beantwortet nur Copilot in Excel."
  ],
  "reviewReason": null
 },
 "enduser-tool-005": {
  "product": "Grenzen von Copilot",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du sollst die Lohnabrechnung eines Mitarbeitenden verbindlich freigeben."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Verbindliche Freigaben mit rechtlicher oder finanzieller Wirkung gehören zu verantwortlichen Personen und den dafür vorgesehenen Systemen. Copilot kann vorbereiten oder erklären, die Entscheidung bleibt beim Menschen. Ein Arbeitsablauf in Copilot Studio wäre hier ebenfalls falsch, solange die Entscheidung selbst verantwortet werden muss.",
  "why": [
   "Verantwortung für verbindliche Entscheidungen lässt sich nicht an KI delegieren.",
   "Copilot Cowork darf jede Freigabe eigenständig erteilen.",
   "Lohnabrechnungen sind für Copilot unsichtbar, deshalb ist es egal."
  ],
  "reviewReason": null
 },
 "enduser-tool-006": {
  "product": "Copilot Cowork",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du willst eine Kundenrecherche, einen Angebotsentwurf und die Vorbereitung für den Termin morgen in einem Auftrag erledigt haben."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Drei verbundene Arbeitsschritte mit einem gemeinsamen Ziel – das ist ein typischer Cowork-Auftrag. Copilot Chat würde jeden Schritt einzeln von dir angestossen bekommen.",
  "why": [
   "Mehrere zusammenhängende Schritte mit Ergebnis – Cowork plant und führt sie aus.",
   "Recherche ist nur mit Copilot Studio möglich.",
   "Angebote dürfen nicht mit Copilot erstellt werden."
  ],
  "reviewReason": null
 },
 "enduser-tool-007": {
  "product": "Agent Builder",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du möchtest einen kleinen Assistenten, der Fragen zu den Team-Richtlinien aus einem SharePoint-Ordner beantwortet – ohne Aktionen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Agent Builder eignet sich für einfache, fokussierte Agents mit Wissensquellen wie SharePoint. Für Aktionen, Konnektoren oder Arbeitsabläufe verweist Microsoft auf Copilot Studio.",
  "why": [
   "Fokussiert, wissensbasiert, ohne Aktionen – genau dafür ist Agent Builder ideal.",
   "Jeder Agent muss in Copilot Studio mit Code gebaut werden.",
   "SharePoint-Ordner können nicht als Wissen dienen."
  ],
  "reviewReason": null
 },
 "enduser-tool-008": {
  "product": "Copilot in Teams",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du willst aus dem Teams-Meeting von gestern die vereinbarten Aufgaben herausziehen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Copilot in Teams fasst Meetings zusammen und hält Aufgaben fest – direkt im Meeting-Kontext. Ein mehrstufiger Auftrag ist das nicht. Copilot Cowork wäre für diesen einzelnen Schritt ein Umweg.",
  "why": [
   "Meeting-Kontext und Aufgaben stecken direkt in Teams.",
   "Aufgaben aus Meetings erkennt nur ein eigener Agent.",
   "Meetings sind für Copilot nicht zugänglich."
  ],
  "reviewReason": null
 },
 "maker-agentbuilder-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich erstelle einen fokussierten Agent – ganz ohne Programmierkenntnisse.",
   "Ich kann SharePoint-Inhalte als Wissen verwenden.",
   "Ich eigne mich für einfache, fokussierte Agents.",
   "Für Aktionen, Konnektoren oder Arbeitsabläufe wirst du an Copilot Studio verwiesen."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Agent Builder eignet sich für einfache, fokussierte Agents. Für Low-Code-Aktionen, Konnektoren oder Arbeitsabläufe verweist Microsoft auf Copilot Studio.",
  "why": [
   "Agent Builder ist der schnelle Weg zu einfachen, wissensbasierten Agents.",
   "Agent Builder ist für komplexe, mehrstufige Unternehmensprozesse gedacht.",
   "Agent Builder ist ein Admin-Portal zur Lizenzvergabe."
  ],
  "reviewReason": null
 },
 "maker-studio-001": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein grafisches Low-Code-Studio.",
   "In mir entstehen Agents, Arbeitsabläufe und Agent Flows.",
   "Ich verbinde Lösungen über vorgefertigte oder eigene Konnektoren mit Unternehmenssystemen.",
   "Ich veröffentliche Agents in Kanälen wie Teams, Microsoft Copilot oder Websites."
  ],
  "answers": [
   "Copilot Studio",
   "Agent Builder",
   "Power Automate",
   "Copilot Cowork"
  ],
  "explanation": "Copilot Studio ist das Low-Code-Studio für Agents, Arbeitsabläufe und Agent Flows inklusive Konnektoren und Veröffentlichung. Agent Builder ist der einfachere Einstieg für fokussierte Agents.",
  "why": [
   "Agents, Arbeitsabläufe, Konnektoren und Veröffentlichung in einem Studio – das ist Copilot Studio.",
   "Copilot Studio ist nur für Profi-Entwickler mit Code nutzbar.",
   "Copilot Studio ist ein Berichtswerkzeug für Lizenzen."
  ],
  "reviewReason": null
 },
 "maker-knowledge-001": {
  "product": "Wissensquellen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin das, woraus ein Agent sein Wissen bezieht.",
   "Ich kann eine SharePoint-Website, ein Ordner oder eine öffentliche Website sein.",
   "Je besser ich kuratiert bin, desto besser werden die Antworten.",
   "Ich bestimme nicht, wie der Agent sich verhält – nur, worauf er sich stützt."
  ],
  "answers": [
   "Wissensquellen",
   "Anweisungen",
   "Werkzeuge",
   "Auslöser"
  ],
  "explanation": "Wissensquellen liefern den Inhalt, auf den sich ein Agent stützt. Anweisungen steuern dagegen das Verhalten, Werkzeuge ermöglichen Aktionen.",
  "why": [
   "Wissen = worauf der Agent sich stützt; Anweisungen = wie er sich verhält.",
   "Wissensquellen legen Ton und Rolle des Agents fest.",
   "Wissensquellen starten Flows zeitgesteuert."
  ],
  "reviewReason": null
 },
 "maker-instructions-001": {
  "product": "Anweisungen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin Text, kein Code.",
   "Ich beschreibe Rolle, Ton und Grenzen eines Agents.",
   "Ich lege fest, wie der Agent mit unklaren Fragen umgehen soll.",
   "Ohne mich weiss ein Agent nicht, wie er sich verhalten soll."
  ],
  "answers": [
   "Anweisungen",
   "Wissensquellen",
   "Werkzeuge",
   "Themen"
  ],
  "explanation": "Anweisungen beschreiben Rolle, Ton, Grenzen und Vorgehen eines Agents. Sie ersetzen weder Wissen noch Aktionen, sondern steuern, wie beides genutzt wird.",
  "why": [
   "Anweisungen steuern das Verhalten – Wissen und Werkzeuge werden dadurch gezielt eingesetzt.",
   "Anweisungen sind Dateien, aus denen der Agent Fakten zitiert.",
   "Anweisungen sind nur für Administratoren sichtbare Richtlinien."
  ],
  "reviewReason": null
 },
 "maker-tools-001": {
  "product": "Werkzeuge",
  "question": "Wer bin ich?",
  "clues": [
   "Ich gebe einem Agent Hände statt nur Wissen.",
   "Mit mir kann ein Agent etwas tun, zum Beispiel einen Eintrag anlegen.",
   "Ich basiere oft auf einem Konnektor oder einem Flow.",
   "Der Agent entscheidet anhand von Kontext und Anweisungen, wann er mich nutzt."
  ],
  "answers": [
   "Werkzeuge",
   "Wissensquellen",
   "Anweisungen",
   "Veröffentlichung"
  ],
  "explanation": "Werkzeuge ermöglichen Agents, Aktionen auszuführen – etwa über Konnektoren oder Flows. Wissensquellen liefern nur Inhalte.",
  "why": [
   "Aktionen statt Antworten: Dafür braucht ein Agent Werkzeuge.",
   "Werkzeuge sind eine andere Bezeichnung für Wissensquellen.",
   "Werkzeuge werden nur beim Veröffentlichen benötigt."
  ],
  "reviewReason": null
 },
 "maker-agentflows-001": {
  "product": "Agent Flows",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin das etablierte Flow-Format in Copilot Studio.",
   "Mein Designer erinnert an Power Automate.",
   "Ich laufe eigenständig oder gebe einem Agent als Werkzeug Ergebnisse zurück.",
   "Ich kann Prompts ausführen, Agents aufrufen und menschliche Prüfschritte enthalten."
  ],
  "answers": [
   "Agent Flows",
   "Themen",
   "Wissensquellen",
   "Organisationsnachrichten"
  ],
  "explanation": "Agent Flows sind das etablierte Flow-Format in Copilot Studio: eigenständig oder als Werkzeug eines Agents, mit Prompts, Agent-Aufrufen und menschlicher Prüfung. Themen strukturieren dagegen Gespräche.",
  "why": [
   "Agent Flows automatisieren Abläufe und können einem Agent als Werkzeug dienen.",
   "Agent Flows sind Gesprächsabschnitte mit Fragen und Antworten.",
   "Agent Flows sind Admin-Nachrichten an inaktive Benutzer."
  ],
  "reviewReason": null
 },
 "maker-connectors-001": {
  "product": "Konnektoren",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine typisierte Brücke zu einer Schnittstelle.",
   "Es gibt mich zertifiziert oder benutzerdefiniert.",
   "Administratoren können mich per Datenrichtlinie erlauben oder blockieren.",
   "Über mich greifen Power Apps, Power Automate und Copilot Studio auf Daten zu."
  ],
  "answers": [
   "Konnektoren",
   "Wissensquellen",
   "Anweisungen",
   "Umgebungen"
  ],
  "explanation": "Konnektoren verbinden Power Apps, Power Automate und Copilot Studio mit Diensten und Daten. Weil sie Daten bewegen, unterliegen sie den Datenrichtlinien im Power Platform Admin Center.",
  "why": [
   "Konnektoren bewegen Daten zwischen Systemen – deshalb werden sie kontrolliert.",
   "Konnektoren sind Textanweisungen für das Verhalten eines Agents.",
   "Konnektoren lassen sich nicht einschränken."
  ],
  "reviewReason": null
 },
 "maker-trigger-001": {
  "product": "Auslöser",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin der Startschuss.",
   "Ich kann ein Zeitplan, ein Ereignis oder eine manuelle Auslösung sein.",
   "Ohne mich läuft ein automatisierter Flow nie los.",
   "Beispiel: Eine neue Zeile in einer SharePoint-Liste."
  ],
  "answers": [
   "Auslöser",
   "Werkzeuge",
   "Anweisungen",
   "Wissensquellen"
  ],
  "explanation": "Auslöser starten Flows – manuell, ereignisbasiert oder nach Zeitplan. Werkzeuge sind dagegen Aktionen, die ein Agent während einer Aufgabe nutzt.",
  "why": [
   "Der Auslöser entscheidet, wann ein Ablauf startet.",
   "Auslöser sind Wissensquellen mit Datum.",
   "Auslöser gibt es nur in Copilot Chat."
  ],
  "reviewReason": null
 },
 "maker-publishing-001": {
  "product": "Veröffentlichung",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin der Moment, in dem ein Agent für andere verfügbar wird.",
   "Vor mir sollte getestet werden.",
   "Ich bestimme, in welchen Kanälen ein Agent erscheint.",
   "Administratoren können steuern, welche Agents in der Organisation erlaubt sind."
  ],
  "answers": [
   "Veröffentlichung",
   "Auslöser",
   "Wissensquellen",
   "Agent Flows"
  ],
  "explanation": "Die Veröffentlichung macht einen Agent in Kanälen wie Teams, Microsoft Copilot oder Websites verfügbar. Vorher testen – und Regeln und Kontrolle früh mitdenken, denn Admins entscheiden, welche Agents erlaubt sind.",
  "why": [
   "Veröffentlichen öffnet den Agent für andere – deshalb gehören Test und Kontrolle davor.",
   "Die Veröffentlichung löscht alle Testdaten des Agents.",
   "Nach der Veröffentlichung ist ein Agent nicht mehr änderbar."
  ],
  "reviewReason": null
 },
 "maker-powerautomate-001": {
  "product": "Power Automate",
  "question": "Wer bin ich?",
  "clues": [
   "Ich automatisiere wiederkehrende Abläufe zwischen Apps und Diensten.",
   "Ich arbeite mit Auslösern und Aktionen.",
   "Ich bin Teil der Power Platform.",
   "Datenrichtlinien meiner Plattform regeln, welche Konnektoren ich kombinieren darf."
  ],
  "answers": [
   "Power Automate",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Cowork"
  ],
  "explanation": "Power Automate automatisiert wiederkehrende Abläufe mit Auslösern, Aktionen und Konnektoren. Ein Chat-Prompt startet dagegen nicht von allein bei jedem Ereignis.",
  "why": [
   "Wiederkehrend und ereignisgesteuert – das ist Prozessautomatisierung.",
   "Power Automate ist ein Chat für Webrecherche.",
   "Power Automate ersetzt Copilot in Word."
  ],
  "reviewReason": null
 },
 "maker-evaluations-001": {
  "product": "Evaluierungen in Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich prüfe die Qualität eines Agents mit Testsätzen.",
   "Ich nutze eine gemeinsame Bibliothek von Bewertungsmethoden.",
   "Ich komme vor und nach dem Veröffentlichen zum Einsatz.",
   "Ich zeige, ob die Antworten eines Agents stabil gut sind."
  ],
  "answers": [
   "Evaluierungen",
   "Analysen",
   "AI Adoption Score",
   "Purview Audit"
  ],
  "explanation": "Evaluierungen in Copilot Studio prüfen die Qualität mit Testsätzen und einer gemeinsamen Bibliothek von Bewertungsmethoden. Analysen zeigen dagegen, wie ein Agent im Betrieb genutzt wird.",
  "why": [
   "Qualität vor der Einführung messen – nicht erst die Nutzung danach.",
   "Evaluierungen messen, wie viele Lizenzen aktiv sind.",
   "Evaluierungen ersetzen das Testen vor der Veröffentlichung."
  ],
  "reviewReason": null
 },
 "maker-topics-001": {
  "product": "Themen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein gestalteter Gesprächsabschnitt.",
   "Ich bestehe aus verbundenen Schritten, Fragen und Bedingungen.",
   "Agents mit der Standard-Laufzeitumgebung ordnen Anfragen mir zu.",
   "Ich sorge für vorhersehbare, strukturierte Dialoge."
  ],
  "answers": [
   "Themen",
   "Anweisungen",
   "Wissensquellen",
   "Auslöser"
  ],
  "explanation": "Themen sind gestaltete Gesprächsabschnitte mit Schritten, Fragen und Bedingungen. Liegt eine Anfrage ausserhalb der Themen, kann der Agent aus Wissensquellen antworten.",
  "why": [
   "Themen geben strukturierten Dialogen einen festen Ablauf.",
   "Themen sind die Datenrichtlinien für Konnektoren.",
   "Themen sind Nutzungsberichte pro Sachgebiet."
  ],
  "reviewReason": null
 },
 "maker-build-001": {
  "product": "Agent Builder",
  "question": "Wo sollte ich gebaut werden?",
  "clues": [
   "Ich soll Fragen zu einer internen HR-Richtlinie beantworten.",
   "Meine Wissensbasis sind ausgewählte SharePoint-Dateien.",
   "Ich brauche keine externen Aktionen und keinen komplexen Arbeitsablauf."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot in Word"
  ],
  "explanation": "Ein fokussierter, wissensbasierter Agent ohne Aktionen ist der typische Fall für Agent Builder. Copilot Studio wäre für diesen Umfang unnötig komplex.",
  "why": [
   "Nur Wissen, keine Aktionen, klarer Fokus – Agent Builder genügt.",
   "HR-Themen dürfen nur in Copilot Studio gebaut werden.",
   "SharePoint-Dateien lassen sich nur mit Code anbinden."
  ],
  "reviewReason": null
 },
 "maker-build-002": {
  "product": "Copilot Studio",
  "question": "Wo sollte ich gebaut werden?",
  "clues": [
   "Ich soll nicht nur eine HR-Richtlinie erklären,",
   "sondern einen Abwesenheitsantrag erfassen, die Führungskraft um Freigabe bitten und den Status aktualisieren."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot Chat"
  ],
  "explanation": "Sobald Aktionen, Freigaben und Statusänderungen dazukommen, braucht es Copilot Studio beziehungsweise einen angebundenen Arbeitsablauf. Agent Builder ist für einfache, wissensbasierte Agents gedacht.",
  "why": [
   "Aktionen, Genehmigung und Statusaktualisierung erfordern Werkzeuge und Arbeitsabläufe.",
   "Weil es um HR geht, reicht ein wissensbasierter Agent.",
   "Freigaben lassen sich nur per Teams-Chat einholen."
  ],
  "reviewReason": null
 },
 "maker-decide-001": {
  "product": "Agent Builder",
  "question": "Entscheide dich: Welche Lösung passt besser?",
  "clues": [
   "Ein Team will Fragen zu fünf internen PDF-Handbüchern beantwortet bekommen. Nur das Team nutzt den Agent, Aktionen sind nicht nötig."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Kleiner Nutzerkreis, reine Wissensfragen, keine Aktionen – Agent Builder ist schneller gebaut und leichter zu pflegen. Copilot Studio wäre erst bei Aktionen oder Arbeitsabläufen nötig.",
  "why": [
   "Für reine Wissensfragen ohne Aktionen ist der einfachere Builder ausreichend.",
   "PDF-Dateien kann nur Copilot Studio lesen.",
   "Agent Builder darf nur von Administratoren genutzt werden."
  ],
  "reviewReason": null
 },
 "maker-odd-001": {
  "product": "Agent-Konfiguration",
  "question": "Wer passt nicht? Was gehört NICHT zur Konfiguration eines Agents?",
  "clues": [
   "Drei Elemente legst du beim Bauen direkt im Agent fest, eines nicht."
  ],
  "answers": [
   "Anweisungen",
   "Wissensquellen",
   "Werkzeuge",
   "Lizenzzuweisung im Microsoft 365 Admin Center"
  ],
  "explanation": "Anweisungen, Wissen und Werkzeuge sind die Bausteine eines Agents. Lizenzen weisen Administratoren im Microsoft 365 Admin Center zu – das ist keine Aufgabe für Agent-Ersteller.",
  "why": [
   "Lizenzen sind eine Admin-Entscheidung, keine Agent-Eigenschaft.",
   "Anweisungen sind optional und gehören nicht zum Agent.",
   "Werkzeuge werden nur von Administratoren konfiguriert."
  ],
  "reviewReason": null
 },
 "maker-alarm-001": {
  "product": "Konnektor-Kontrolle",
  "question": "Kontroll-Alarm: Welches Risiko steckt dahinter?",
  "clues": [
   "Jemand hat einen Agent gebaut, der Kundendaten über einen nicht freigegebenen Drittanbieter-Konnektor an ein externes System sendet."
  ],
  "answers": [
   "Datenabfluss über einen nicht geregelten Konnektor – Datenrichtlinien prüfen",
   "Der Agent antwortet zu langsam",
   "Die Anweisungen sind zu kurz",
   "Kein Risiko – Konnektoren sind immer sicher"
  ],
  "explanation": "Datenrichtlinien im Power Platform Admin Center sind Leitplanken, die das unbeabsichtigte Offenlegen von Organisationsdaten über Konnektoren reduzieren. Wer Agents baut, sollte solche Anforderungen früh klären.",
  "why": [
   "Konnektoren bewegen Daten – ungeregelte Kombinationen sind ein Abflussrisiko.",
   "Das Risiko liegt allein in der Antwortgeschwindigkeit.",
   "Externe Systeme sind grundsätzlich vertrauenswürdig."
  ],
  "reviewReason": null
 },
 "maker-nba-001": {
  "product": "Wissensquellen",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Dein Agent liefert zu einer Richtlinie veraltete Antworten."
  ],
  "answers": [
   "Wissensquelle prüfen und veraltete Dokumente entfernen oder aktualisieren",
   "Mehr Emojis in die Anweisungen schreiben",
   "Einen zweiten Auslöser hinzufügen",
   "Den Agent sofort an alle Mitarbeitenden veröffentlichen"
  ],
  "explanation": "Ein Agent ist nur so aktuell wie seine Wissensquellen. Veraltete Dokumente führen zu veralteten Antworten – Kuratieren ist Teil des Agent-Betriebs.",
  "why": [
   "Antwortqualität hängt direkt an der Qualität der Wissensquellen.",
   "Auslöser bestimmen, welche Dokumente aktuell sind.",
   "Mehr Nutzer verbessern die Aktualität automatisch."
  ],
  "reviewReason": null
 },
 "maker-buy-001": {
  "product": "Copilot in Outlook",
  "question": "Bauen oder nutzen: Bestehende Funktion oder eigener Agent?",
  "clues": [
   "Mitarbeitende wollen E-Mail-Verläufe schneller zusammenfassen. Ein Maker schlägt vor, dafür einen eigenen Agent zu bauen."
  ],
  "answers": [
   "Bestehende Funktion nutzen: Copilot in Outlook",
   "Eigenen Agent in Copilot Studio bauen",
   "Agent Flow mit täglichem Auslöser",
   "Eigenen Agent im Agent Builder"
  ],
  "explanation": "Copilot in Outlook fasst E-Mail-Verläufe bereits zusammen. Einen eigenen Agent für eine vorhandene Standardfunktion zu bauen erzeugt Pflegeaufwand ohne Mehrwert.",
  "why": [
   "Was der Standard schon kann, muss man nicht nachbauen.",
   "Nur eigene Agents dürfen E-Mails lesen.",
   "Zusammenfassungen sind nur mit Agent Flows möglich."
  ],
  "reviewReason": null
 },
 "maker-prompt-001": {
  "product": "Anweisungen",
  "question": "Welche Anweisungen reparieren die schwache Vorgabe am besten?",
  "clues": [
   "Schwache Anweisungen für einen Reiserichtlinien-Agent: „Sei hilfreich.“"
  ],
  "answers": [
   "Beantworte Fragen zur Reiserichtlinie nur auf Basis der hinterlegten Dokumente, nenne die Quelle und sage klar, wenn die Antwort nicht enthalten ist – verweise dann auf das HR-Serviceportal.",
   "Sei sehr, sehr hilfreich und freundlich.",
   "Beantworte alle Fragen zu allen Themen so gut du kannst.",
   "Erfinde eine plausible Antwort, wenn du nichts findest."
  ],
  "explanation": "Gute Anweisungen legen Zweck, Wissensgrundlage, Quellenangabe und den Umgang mit Wissenslücken fest. „Hilfreich sein“ allein steuert nichts.",
  "why": [
   "Ein klarer Rahmen, Quellenpflicht und eine Ausweichregel verhindern erfundene Antworten.",
   "Freundlichkeit ist die wichtigste Eigenschaft von Anweisungen.",
   "Ein breiter Themenrahmen macht Agents zuverlässiger."
  ],
  "reviewReason": null
 },
 "maker-usecase-001": {
  "product": "Agent Flows",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Jeden Montag um 8 Uhr soll eine Zusammenfassung neuer Einträge einer SharePoint-Liste per Teams an ein Team gehen."
  ],
  "answers": [
   "Agent Flow oder Workflow in Copilot Studio mit Zeitplan-Auslöser",
   "Agent Builder mit SharePoint als Wissen",
   "Copilot Chat mit einer Kalender-Erinnerung",
   "Copilot in Teams"
  ],
  "explanation": "Zeitgesteuert, wiederkehrend, mit Aktion (Teams-Nachricht): Das ist ein Flow mit Zeitplan-Auslöser. Agent Flows können dabei auch Prompts für die Zusammenfassung ausführen.",
  "why": [
   "Ein Zeitplan-Auslöser startet den Ablauf ohne menschliches Zutun.",
   "Agent Builder verschickt automatisch wöchentliche Berichte.",
   "Copilot in Teams liest SharePoint-Listen jeden Montag von selbst."
  ],
  "reviewReason": null
 },
 "maker-myth-001": {
  "product": "Wissensquellen",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Je mehr Wissensquellen ein Agent hat, desto besser werden automatisch seine Antworten.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Masse ersetzt keine Qualität: Widersprüchliche, veraltete oder thematisch fremde Quellen verschlechtern Antworten. Kuratierte, fokussierte Quellen passen zum Zweck des Agents.",
  "why": [
   "Antwortqualität hängt an Relevanz und Aktualität der Quellen, nicht an ihrer Anzahl.",
   "Jede zusätzliche Quelle erhöht die Genauigkeit linear.",
   "Agents ignorieren Quellen ohnehin."
  ],
  "reviewReason": null
 },
 "maker-tool-001": {
  "product": "Agent Builder",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Agent soll Fragen zur Reisekostenrichtlinie aus einer SharePoint-Bibliothek beantworten. Aktionen sind nicht nötig."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Wissensbasiert, fokussiert, ohne Aktionen: Agent Builder. Copilot Studio wird erst nötig, wenn Aktionen, Konnektoren oder Workflows dazukommen.",
  "why": [
   "Nur Wissen, kein Prozess – der einfache Agent Builder reicht.",
   "Richtlinien-Agents müssen immer in Copilot Studio entstehen.",
   "Richtlinienfragen beantwortet man besser ohne Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-002": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Agent soll Bestellungen über einen Konnektor im ERP-System anlegen und den Status zurückmelden."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Aktionen in Fremdsystemen über Konnektoren sind ein Fall für Copilot Studio. Agent Builder ist für einfache, wissensbasierte Agents gedacht.",
  "why": [
   "Schreibende Aktionen über Konnektoren brauchen Werkzeuge in Copilot Studio.",
   "Bestellungen kann Copilot Chat direkt im ERP anlegen.",
   "ERP-Systeme lassen sich grundsätzlich nicht anbinden."
  ],
  "reviewReason": null
 },
 "maker-tool-003": {
  "product": "Copilot Chat",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Marketing-Team möchte einmalig fünf Varianten eines Produkttexts für soziale Medien."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Einmalige Kreativarbeit braucht keinen Agent und keinen Workflow. Ein guter Prompt in Copilot Chat liefert die Varianten sofort.",
  "why": [
   "Einmalig und ohne Prozess – ein Agent wäre völlig überdimensioniert.",
   "Texte für soziale Medien erfordern einen Konnektor.",
   "Kreativtexte sind nur mit Agent Flows möglich."
  ],
  "reviewReason": null
 },
 "maker-tool-004": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Jede neue Rechnung im Gruppenpostfach soll automatisch abgelegt werden; ab einem festgelegten Betrag braucht es eine Freigabe."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Ereignis-Auslöser, Ablage und Freigabe durch einen Menschen: ein Workflow in Copilot Studio (oder Power Automate). Kein Prompt läuft bei jeder neuen E-Mail von selbst.",
  "why": [
   "Wiederkehrender, ereignisgesteuerter Prozess mit Freigabeschritt = Workflow.",
   "Rechnungen dürfen nur manuell abgelegt werden.",
   "Copilot in Outlook legt Rechnungen automatisch nach Betrag ab."
  ],
  "reviewReason": null
 },
 "maker-tool-005": {
  "product": "Agents",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Für IT-Fragen existiert bereits ein freigegebener Helpdesk-Agent. Ein Team will einen fast identischen eigenen Agent bauen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Doppelte Agents erzeugen Wildwuchs, widersprüchliche Antworten und Pflegeaufwand. Besser: den bestehenden Agent nutzen und Verbesserungen bei dessen Verantwortlichen einbringen. Ein neuer Agent im Agent Builder wäre hier nur eine Kopie.",
  "why": [
   "Wiederverwenden verhindert Wildwuchs und doppelte Pflege.",
   "Jedes Team braucht aus Sicherheitsgründen einen eigenen Agent.",
   "Bestehende Agents dürfen nicht von anderen Teams genutzt werden."
  ],
  "reviewReason": null
 },
 "maker-tool-006": {
  "product": "Copilot Cowork",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Maker soll einmalig drei Projektordner analysieren und daraus einen Statusbericht samt Präsentation erstellen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Einmaliger, mehrstufiger Arbeitsauftrag: Cowork. Ein Agent lohnt sich erst, wenn derselbe Ablauf wiederkehrend von mehreren Personen gebraucht wird.",
  "why": [
   "Einmalig, aber mehrstufig – dafür ist Cowork gemacht, nicht ein neuer Agent.",
   "Für jede Analyse muss zuerst ein Agent gebaut werden.",
   "Präsentationen lassen sich nur ohne Copilot erstellen."
  ],
  "reviewReason": null
 },
 "maker-tool-007": {
  "product": "Copilot in Excel",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Eine Abteilungsleiterin möchte eine Budgettabelle bereinigen und Formeln ergänzen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Arbeit an einer konkreten Tabelle gehört zu Copilot in Excel: Formeln vorschlagen, erklären, Daten analysieren. Weder Agent noch Workflow sind nötig.",
  "why": [
   "Die Tabelle ist das Arbeitsobjekt – der App-Copilot arbeitet direkt darin.",
   "Formeln kann nur ein Agent in Copilot Studio erstellen.",
   "Budgetdaten dürfen nie in Excel bearbeitet werden."
  ],
  "reviewReason": null
 },
 "maker-tool-008": {
  "product": "Grenzen von Copilot",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Agent soll aus Chatverläufen die Leistung einzelner Mitarbeitender bewerten und Kündigungsempfehlungen aussprechen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Bewertungen und Urteile über Mitarbeitende auf Basis ihrer Kommunikation gelten als Schäden am Arbeitsplatz. Microsoft schränkt solche Nutzungen ein – Personalentscheidungen gehören zu Menschen und HR-Prozessen. Auch ein Agent in Copilot Studio ändert daran nichts – er wäre dafür das falsche Werkzeug.",
  "why": [
   "Leistungsurteile über Personen aus Kommunikation sind ein eingeschränkter Einsatzzweck.",
   "Mit genug Wissensquellen ist das ein idealer Agent.",
   "Solange der Agent freundlich formuliert, ist es unproblematisch."
  ],
  "reviewReason": null
 },
 "admin-orgmessages-001": {
  "product": "Organisationsnachrichten",
  "question": "Wer bin ich?",
  "clues": [
   "Ich erreiche Benutzer direkt im Arbeitsfluss.",
   "Ich spreche gezielt Gruppen an statt alle Mitarbeitenden.",
   "Ich werde oft aus Nutzungsberichten heraus angestossen.",
   "500 Lizenzen, viele in den letzten 28 Tagen ungenutzt – genau diese Gruppe erreiche ich."
  ],
  "answers": [
   "Organisationsnachrichten",
   "AI Adoption Score",
   "Microsoft Purview",
   "Agenten-Inventar"
  ],
  "explanation": "Im Copilot-Nutzungsbericht lassen sich inaktive Benutzer erkennen und über Organisationsnachrichten gezielt ansprechen. Der AI Adoption Score misst – er kommuniziert nicht.",
  "why": [
   "Organisationsnachrichten verwandeln Erkenntnisse aus der Nutzung in gezielte Massnahmen.",
   "Organisationsnachrichten sind Sicherheitswarnungen von Purview.",
   "Organisationsnachrichten gehen technisch immer an alle Mitarbeitenden."
  ],
  "reviewReason": null
 },
 "admin-adoptionscore-001": {
  "product": "AI Adoption Score",
  "question": "Wer bin ich?",
  "clues": [
   "Ich messe, wie verankert KI-Nutzung im Alltag ist.",
   "Mich interessiert nicht, ob jemand Copilot einmal ausprobiert hat.",
   "Ich betrachte Nutzung an durchschnittlich mindestens drei Tagen pro Woche.",
   "Alternativ zählen 12 der letzten 28 Tage."
  ],
  "answers": [
   "AI Adoption Score",
   "Copilot-Nutzungsbericht",
   "Purview Audit",
   "Power Platform Admin Center"
  ],
  "explanation": "Der AI Adoption Score orientiert sich daran, ob lizenzierte Benutzer Copilot durchschnittlich an mindestens drei Tagen pro Woche beziehungsweise an 12 der letzten 28 Tage verwenden. Der Nutzungsbericht zeigt dagegen detaillierte Trends und inaktive Benutzer.",
  "why": [
   "Der Score misst regelmässige Nutzung – nicht bloss Aktivierung.",
   "Der Score zählt nur zugewiesene Lizenzen.",
   "Der Score bewertet die Qualität einzelner Prompts."
  ],
  "reviewReason": null
 },
 "admin-usagereport-001": {
  "product": "Copilot-Nutzungsbericht",
  "question": "Wer bin ich?",
  "clues": [
   "Ich zeige Nutzungstrends über die Zeit.",
   "Ich mache inaktive lizenzierte Benutzer sichtbar.",
   "Ich unterscheide Nutzung in Apps wie Teams, Outlook, Word, Excel und PowerPoint.",
   "Aus mir heraus kannst du Organisationsnachrichten anstossen."
  ],
  "answers": [
   "Copilot-Nutzungsbericht",
   "AI Adoption Score",
   "DSPM for AI",
   "Agenten-Inventar"
  ],
  "explanation": "Der Copilot-Nutzungsbericht zeigt Nutzungstrends und inaktive Benutzer in den Microsoft-365-Apps. Der Nutzungsbericht für Copilot Chat ergänzt die Sicht auf die Chat-Nutzung.",
  "why": [
   "Trends und Inaktive pro App – dafür ist der Nutzungsbericht da.",
   "Der Nutzungsbericht schützt sensible Daten vor Copilot.",
   "Der Nutzungsbericht listet alle Agents im Mandanten."
  ],
  "reviewReason": null
 },
 "admin-controls-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Rahmenwerk, kein einzelnes Portal.",
   "Ich habe drei Säulen.",
   "Sicherheit und Governance, Verwaltungskontrollen, Messung und Berichte.",
   "Meine Einstellungen findest du im Microsoft 365 Admin Center, im Power Platform Admin Center und in Copilot Studio."
  ],
  "answers": [
   "Copilot Controls (Copilot Control System)",
   "Microsoft Purview",
   "Copilot Analytics",
   "Power Platform Admin Center"
  ],
  "explanation": "Copilot Controls bilden den integrierten Rahmen, um Daten zu schützen, Copilot und Agents zu verwalten sowie Akzeptanz und Wirkung zu messen. Purview und Copilot Analytics sind Bausteine darin.",
  "why": [
   "Ein Rahmen über Sicherheit, Management und Messung – nicht ein einzelnes Werkzeug.",
   "Copilot Controls sind ein einzelner Schalter, der Copilot ein- oder ausschaltet.",
   "Copilot Controls gelten nur für Copilot Studio."
  ],
  "reviewReason": null
 },
 "admin-analytics-001": {
  "product": "Copilot Analytics",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin die Säule für Messung und Berichte.",
   "Ich helfe, Akzeptanz und Geschäftsnutzen zu verstehen.",
   "Ich betrachte Einsatzbereitschaft, Produktivitätswirkung und ROI.",
   "In mir laufen die Messfunktionen rund um Copilot zusammen."
  ],
  "answers": [
   "Copilot Analytics",
   "AI Adoption Score",
   "Copilot-Nutzungsbericht",
   "Purview Audit"
  ],
  "explanation": "Messung und Berichte der Copilot Controls kommen vor allem in Copilot Analytics zusammen: Einsatzbereitschaft, Akzeptanz, Produktivitätswirkung und ROI. Der Nutzungsbericht ist ein einzelner Bericht darin.",
  "why": [
   "Copilot Analytics bündelt Akzeptanz, Wirkung und Geschäftsnutzen.",
   "Copilot Analytics klassifiziert vertrauliche Dateien.",
   "Copilot Analytics ist nur ein anderer Name für den Nutzungsbericht."
  ],
  "reviewReason": null
 },
 "admin-purview-001": {
  "product": "Microsoft Purview",
  "question": "Wer bin ich?",
  "clues": [
   "Ich klassifiziere und kennzeichne Daten nach ihrer Sensibilität.",
   "Ich helfe, übermässige Freigaben und Datenabfluss bei KI zu verhindern.",
   "Ich erfasse Prompts und Antworten für Audit, eDiscovery und Aufbewahrung.",
   "Mein Einstiegspunkt für KI heisst Data Security Posture Management."
  ],
  "answers": [
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Power Platform Admin Center",
   "Microsoft 365 Admin Center"
  ],
  "explanation": "Microsoft Purview schützt Daten mit Vertraulichkeitsbezeichnungen, DLP, Audit, eDiscovery und Aufbewahrung – auch für Copilot und Agents. DSPM ist der Einstieg für KI-Szenarien.",
  "why": [
   "Purview ist die Schicht für Datensicherheit und Compliance bei KI-Interaktionen.",
   "Purview misst den AI Adoption Score.",
   "Purview baut Agents für Compliance-Teams."
  ],
  "reviewReason": null
 },
 "admin-sam-001": {
  "product": "SharePoint Advanced Management",
  "question": "Wer bin ich?",
  "clues": [
   "Ich helfe, übermässige Freigaben in SharePoint zu reduzieren.",
   "Ich räume inaktive Websites auf.",
   "Dadurch werden die Datenquellen von Copilot sauberer.",
   "Ich kann die Auffindbarkeit bestimmter Websites einschränken, während Prüfungen laufen."
  ],
  "answers": [
   "SharePoint Advanced Management",
   "Microsoft Purview",
   "Power Platform Admin Center",
   "Organisationsnachrichten"
  ],
  "explanation": "SharePoint Advanced Management reduziert übermässige Freigaben und bereinigt inaktive Websites; Restricted Content Discovery begrenzt die Auffindbarkeit während Prüfungen. Das verbessert die Qualität von Copilot-Antworten. Microsoft Purview klassifiziert dagegen Inhalte, räumt aber keine Websites auf.",
  "why": [
   "Saubere Berechtigungen und Websites sind die Datenbasis guter Copilot-Antworten.",
   "SAM verschlüsselt alle Dateien automatisch.",
   "SAM sendet Nachrichten zur Nutzungsförderung an Benutzer."
  ],
  "reviewReason": null
 },
 "admin-ppac-001": {
  "product": "Power Platform Admin Center",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin die Verwaltungszentrale für Power Apps, Power Automate und Copilot Studio.",
   "Hier werden Umgebungen verwaltet.",
   "Ich verwalte Datenrichtlinien für Konnektoren.",
   "Änderungen an meinen Richtlinien können bis zu 24 Stunden brauchen, bis sie überall greifen."
  ],
  "answers": [
   "Power Platform Admin Center",
   "Microsoft 365 Admin Center",
   "Microsoft Purview",
   "Copilot Studio"
  ],
  "explanation": "Im Power Platform Admin Center verwalten Admins Umgebungen und Datenrichtlinien für Konnektoren. Die volle Durchsetzung dauert in Extremfällen bis zu 24 Stunden, meist unter einer Stunde. Lizenzen für Copilot werden dagegen im Microsoft 365 Admin Center verwaltet.",
  "why": [
   "Umgebungen und Konnektor-Richtlinien gehören zur Steuerung der Power Platform.",
   "Lizenzen für Copilot weist man nur im Power Platform Admin Center zu.",
   "Das PPAC ist ein Maker-Werkzeug zum Bauen von Agents."
  ],
  "reviewReason": null
 },
 "admin-dlp-001": {
  "product": "Datenrichtlinien (DLP) im PPAC",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Leitplanke für Konnektoren.",
   "Ein Maker kann seinen Flow nicht speichern, wenn er einen von mir blockierten Konnektor nutzt.",
   "Bestehende Apps und Flows, die mich verletzen, werden ausgesetzt.",
   "Ich wirke in Power Apps, Power Automate und Copilot Studio."
  ],
  "answers": [
   "Datenrichtlinien (DLP) im PPAC",
   "Vertraulichkeitsbezeichnungen",
   "Restricted Content Discovery",
   "Organisationsnachrichten"
  ],
  "explanation": "Datenrichtlinien im Power Platform Admin Center steuern Konnektoren zur Entwurfs- und Laufzeit. Vertraulichkeitsbezeichnungen schützen dagegen Inhalte, nicht Konnektor-Kombinationen.",
  "why": [
   "Sie regeln, welche Konnektoren genutzt und kombiniert werden dürfen.",
   "Sie verschlüsseln Word-Dokumente.",
   "Sie wirken ausschliesslich in Copilot Chat."
  ],
  "reviewReason": null
 },
 "admin-inventory-001": {
  "product": "Agenten-Inventar",
  "question": "Wer bin ich?",
  "clues": [
   "Ich zeige, welche Agents in der Organisation existieren.",
   "Ich helfe, Agent-Erstellung und Agent-Nutzung auseinanderzuhalten.",
   "Ich bin Teil der Administration in Copilot Studio.",
   "Mit mir behältst du Wildwuchs im Blick, bevor er zum Risiko wird."
  ],
  "answers": [
   "Agenten-Inventar",
   "Copilot-Nutzungsbericht",
   "Purview Audit",
   "Integrierte Apps"
  ],
  "explanation": "Die Administration in Copilot Studio inventarisiert, sichert und verwaltet Agents organisationsweit. Der Nutzungsbericht zeigt dagegen die Nutzung von Copilot durch Benutzer.",
  "why": [
   "Inventar = welche Agents gibt es; Nutzung = wer verwendet sie.",
   "Das Agenten-Inventar zeigt nur Agents von Microsoft.",
   "Das Agenten-Inventar ersetzt Datenrichtlinien."
  ],
  "reviewReason": null
 },
 "admin-integratedapps-001": {
  "product": "Integrierte Apps",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Bereich im Microsoft 365 Admin Center.",
   "Hier siehst du, welche Berechtigungen und Datenzugriffe ein Agent benötigt.",
   "Hier findest du Nutzungsbedingungen und Datenschutzerklärung eines Agents.",
   "Hier entscheidest du, welche Agents in der Organisation erlaubt sind."
  ],
  "answers": [
   "Integrierte Apps",
   "Agenten-Inventar",
   "Power Platform Admin Center",
   "Microsoft Purview"
  ],
  "explanation": "Im Bereich Integrierte Apps des Microsoft 365 Admin Centers prüfen Admins Berechtigungen, Nutzungsbedingungen und Datenschutzerklärungen von Agents und legen fest, welche erlaubt sind.",
  "why": [
   "Hier wird über Zulassung und Zuweisung von Agents für Benutzer entschieden.",
   "Integrierte Apps ist ein Power-Automate-Konnektor.",
   "Integrierte Apps klassifiziert Dateien nach Sensibilität."
  ],
  "reviewReason": null
 },
 "admin-airole-001": {
  "product": "AI Administrator",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Rolle, kein Portal.",
   "Ich verwalte Copilot- und KI-Funktionen.",
   "Ich folge dem Prinzip der minimalen Rechte.",
   "Mit mir braucht niemand Global-Administrator-Rechte, nur um Copilot zu verwalten."
  ],
  "answers": [
   "AI Administrator",
   "Global Administrator",
   "Copilot Studio Maker",
   "Compliance Administrator"
  ],
  "explanation": "Die Rolle AI Administrator ermöglicht die Verwaltung von Copilot- und KI-Funktionen nach dem Prinzip der minimalen Rechte – ohne Global-Administrator-Rechte. Global Administrator wäre für diese Aufgabe zu weitreichend.",
  "why": [
   "Minimale Rechte: genau die Rechte, die für die Copilot-Verwaltung nötig sind.",
   "Für Copilot-Einstellungen braucht man immer Global-Administrator-Rechte.",
   "Die Rolle ist für Maker gedacht, die Agents veröffentlichen."
  ],
  "reviewReason": null
 },
 "admin-usecase-001": {
  "product": "Organisationsnachrichten",
  "question": "Welche Massnahme passt am besten?",
  "clues": [
   "500 Benutzer besitzen eine Copilot-Lizenz.",
   "Viele davon haben Copilot innerhalb der letzten 28 Tage nicht verwendet.",
   "Ich möchte diese Gruppe gezielt erreichen, ohne alle Mitarbeitenden anzuschreiben."
  ],
  "answers": [
   "Organisationsnachrichten aus dem Copilot-Nutzungsbericht",
   "Rundmail an alle Mitarbeitenden",
   "Lizenzen sofort entziehen",
   "Purview-Audit-Suche starten"
  ],
  "explanation": "Der Nutzungsbericht identifiziert inaktive Benutzer; Organisationsnachrichten erreichen genau diese Gruppe im Arbeitsfluss. Eine Rundmail streut, ein Lizenzentzug ohne Befähigung verschenkt Potenzial.",
  "why": [
   "Daten zeigen die Zielgruppe, Organisationsnachrichten erreichen sie gezielt.",
   "Inaktive Lizenzen sind immer ein Sicherheitsvorfall.",
   "Purview Audit versendet Kampagnen zur Nutzungsförderung."
  ],
  "reviewReason": null
 },
 "admin-alarm-001": {
  "product": "Übermässige Freigaben",
  "question": "Kontroll-Alarm: Was ist hier das eigentliche Problem?",
  "clues": [
   "Im Pilotprojekt findet Copilot vertrauliche Gehaltslisten, weil eine SharePoint-Website für alle internen Benutzer freigegeben ist."
  ],
  "answers": [
   "Übermässige Freigabe durch zu weite Berechtigungen – Freigaben bereinigen, etwa mit SharePoint Advanced Management",
   "Copilot umgeht Berechtigungen und muss abgeschaltet werden",
   "Ein Fehler in Copilot – Supportanfrage bei Microsoft eröffnen",
   "Kein Problem, solche Treffer sehen nur Administratoren"
  ],
  "explanation": "Copilot zeigt nur Inhalte, auf die Benutzer Leserechte haben. Wenn Copilot vertrauliche Inhalte findet, war die Datei bereits zu weit freigegeben – Copilot macht die übermässige Freigabe sichtbar. Ein Abschalten von Copilot würde dagegen nur das Symptom verstecken.",
  "why": [
   "Copilot respektiert Berechtigungen – die Ursache liegt in der Freigabe.",
   "Copilot hat eigene, uneingeschränkte Sonderrechte.",
   "Gehaltslisten sind für Copilot grundsätzlich gesperrt."
  ],
  "reviewReason": null
 },
 "admin-decide-001": {
  "product": "AI Adoption Score",
  "question": "Entscheide dich: Welche Kennzahl passt besser?",
  "clues": [
   "Du willst wissen, ob Copilot im Alltag verankert ist – nicht nur, ob es ausprobiert wurde."
  ],
  "answers": [
   "AI Adoption Score",
   "Anzahl zugewiesener Lizenzen"
  ],
  "explanation": "Zugewiesene Lizenzen sagen nichts über Nutzung aus. Der AI Adoption Score betrachtet regelmässige Nutzung an mindestens drei Tagen pro Woche beziehungsweise 12 von 28 Tagen.",
  "why": [
   "Akzeptanz ist regelmässige Nutzung – nicht Verfügbarkeit.",
   "Jede zugewiesene Lizenz bedeutet automatisch aktive Nutzung.",
   "Der Score misst nur die Anzahl der Agents."
  ],
  "reviewReason": null
 },
 "admin-myth-001": {
  "product": "Datenschutz",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Prompts und Antworten aus Microsoft Copilot werden zum Training der Basismodelle verwendet.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Prompts, Antworten und über Microsoft Graph abgerufene Daten werden nicht zum Training der grundlegenden Sprachmodelle (LLMs) verwendet. Diese Frage taucht bei fast jeder Einführung auf – gut, wenn Admins sie sicher beantworten.",
  "why": [
   "Microsoft schliesst das Training von Basismodellen mit Prompts und Graph-Daten aus.",
   "Alle Prompts fliessen direkt in die nächste Modellaktualisierung.",
   "Nur Prompts aus Teams werden für das Training genutzt."
  ],
  "reviewReason": null
 },
 "admin-odd-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Wer passt nicht? Was gehört NICHT zu den drei Säulen der Copilot Controls?",
  "clues": [
   "Drei Säulen strukturieren die Copilot Controls, eine Option ist erfunden."
  ],
  "answers": [
   "Sicherheit und Governance",
   "Verwaltungskontrollen",
   "Messung und Berichte",
   "Quellcode-Verwaltung für Agents"
  ],
  "explanation": "Die Copilot Controls bestehen aus Sicherheit und Governance, Verwaltungskontrollen sowie Messung und Berichten. Quellcode-Verwaltung ist ein Entwicklerthema und gehört nicht dazu.",
  "why": [
   "Die drei Säulen sind Schutz, Steuerung und Messung.",
   "Quellcode-Verwaltung ist die wichtigste Säule.",
   "Messung gehört nicht zu den Copilot Controls."
  ],
  "reviewReason": null
 },
 "admin-nba-001": {
  "product": "Massnahmen zur Nutzungsförderung",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Die Copilot-Nutzung im Vertrieb ist hoch, in der Buchhaltung kaum vorhanden. Technisch ist alles gleich konfiguriert."
  ],
  "answers": [
   "Nutzung nach Abteilung auswerten, Befähigung für die Buchhaltung planen und per Organisationsnachricht begleiten",
   "Allen Abteilungen dieselbe Rundmail schicken",
   "Buchhaltungslizenzen ohne Gespräch entziehen",
   "Abwarten – das regelt sich von selbst"
  ],
  "explanation": "Massnahmen zur Nutzungsförderung sollten aus Nutzungsdaten abgeleitet werden: Zielgruppe erkennen, passende Anwendungsfälle zeigen, gezielt kommunizieren. Gleich konfiguriert heisst: Es ist ein Befähigungs-, kein Technikproblem. Eine Rundmail an alle wäre dagegen zu unspezifisch.",
  "why": [
   "Datenbasierte, zielgruppengenaue Massnahmen wirken besser als Gleichverteilung.",
   "Niedrige Nutzung ist immer ein technischer Fehler.",
   "Lizenzentzug steigert die Nutzung in der Abteilung."
  ],
  "reviewReason": null
 },
 "admin-alarm-002": {
  "product": "Umgebungsstrategie",
  "question": "Kontroll-Alarm: Welche Kontrolle fehlt?",
  "clues": [
   "In der Standardumgebung entstehen Dutzende Agents mit unterschiedlichen Konnektoren, ohne dass jemand den Überblick hat."
  ],
  "answers": [
   "Umgebungsstrategie und Konnektor-Steuerung – Umgebungen, Datenrichtlinien und Agenten-Inventar nutzen",
   "Es gibt zu wenige Agents",
   "Copilot Chat ist falsch konfiguriert",
   "Keine – Wildwuchs ist ein Zeichen guter Akzeptanz"
  ],
  "explanation": "Ohne Umgebungsstrategie, Datenrichtlinien und Inventar entsteht Wildwuchs mit Datenrisiken. Agent-Erstellung braucht Leitplanken – ein pauschales Verbot von Copilot Studio wäre dagegen überzogen.",
  "why": [
   "Sichtbarkeit und Leitplanken trennen gesunde Verbreitung von Wildwuchs.",
   "Mehr Agents lösen das Problem.",
   "Konnektoren in der Standardumgebung sind automatisch gesperrt."
  ],
  "reviewReason": null
 },
 "admin-decide-002": {
  "product": "Vertraulichkeitsbezeichnungen",
  "question": "Entscheide dich: Welche Lösung passt besser?",
  "clues": [
   "Ein Fachbereich will vertrauliche Vorstandsunterlagen besser schützen – auch in Copilot-Antworten."
  ],
  "answers": [
   "Berechtigungen prüfen und Vertraulichkeitsbezeichnungen mit Verschlüsselung anwenden",
   "Copilot Chat für alle Benutzer entfernen"
  ],
  "explanation": "Copilot respektiert Berechtigungen und die Nutzungsrechte verschlüsselnder Vertraulichkeitsbezeichnungen (VIEW und EXTRACT). Gezielter Schutz der Inhalte wirkt präziser als ein pauschales Abschalten von Copilot Chat.",
  "why": [
   "Schutz gehört an die Daten – Copilot hält sich an Berechtigungen und Vertraulichkeitsbezeichnungen.",
   "Vertraulichkeitsbezeichnungen werden von Copilot ignoriert.",
   "Nur das Abschalten von Copilot schützt Daten zuverlässig."
  ],
  "reviewReason": null
 },
 "admin-usecase-002": {
  "product": "Microsoft Purview",
  "question": "Welches Werkzeug passt am besten?",
  "clues": [
   "Ein Compliance-Team muss in einem Rechtsfall nachvollziehen, welche Prompts ein Benutzer gestellt hat."
  ],
  "answers": [
   "Microsoft Purview eDiscovery und Audit",
   "Copilot-Nutzungsbericht",
   "Organisationsnachrichten",
   "Agenten-Inventar"
  ],
  "explanation": "Prompts und Antworten werden im Audit-Protokoll erfasst und sind über eDiscovery auffindbar. Der Nutzungsbericht zeigt dagegen aggregierte Nutzung, keine Inhalte.",
  "why": [
   "Inhalte von KI-Interaktionen sind Compliance-Daten – dafür gibt es Purview.",
   "Der Nutzungsbericht zeigt den Wortlaut aller Prompts.",
   "Prompts werden nirgends gespeichert."
  ],
  "reviewReason": null
 },
 "admin-usecase-003": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Welche Massnahme passt am besten?",
  "clues": [
   "Copilot Chat soll in deiner Organisation keine Websuche mehr verwenden; Antworten sollen sich auf Arbeitsdaten stützen."
  ],
  "answers": [
   "Richtlinie „Allow web search in Copilot“ in den Copilot Controls anpassen",
   "Datenrichtlinie für Konnektoren im PPAC",
   "Vertraulichkeitsbezeichnung auf alle Dateien",
   "Organisationsnachricht mit der Bitte um Verzicht"
  ],
  "explanation": "Die Verankerung in Webdaten wird über die Richtlinie „Allow web search in Copilot“ gesteuert; sie gilt für Copilot-Chat-Erlebnisse über alle Lizenzen hinweg. Eine Bitte per Nachricht ist keine Kontrolle.",
  "why": [
   "Eine technische Richtlinie setzt die Vorgabe durch – Kommunikation allein nicht.",
   "Websuche ist an Vertraulichkeitsbezeichnungen gekoppelt.",
   "Websuche lässt sich nur über Konnektoren abschalten."
  ],
  "reviewReason": null
 },
 "admin-tool-001": {
  "product": "Microsoft 365 Admin Center",
  "question": "Wo setzt du an?",
  "clues": [
   "Du willst Copilot-Lizenzen gezielt einer Pilotgruppe zuweisen."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Lizenzierung und Bereitstellung gehören zu den Verwaltungskontrollen, die vor allem im Microsoft 365 Admin Center liegen. Purview oder das Power Platform Admin Center sind dagegen für die Steuerung von Daten und Konnektoren zuständig.",
  "why": [
   "Lizenzen und Bereitstellung sind Microsoft-365-Verwaltung.",
   "Lizenzen werden in Purview zugewiesen.",
   "Lizenzen weist man über Organisationsnachrichten zu."
  ],
  "reviewReason": null
 },
 "admin-tool-002": {
  "product": "Power Platform Admin Center",
  "question": "Wo setzt du an?",
  "clues": [
   "Ein Konnektor für soziale Medien darf in keiner Umgebung mit Konnektoren für Geschäftsdaten kombiniert werden."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Konnektor-Kombinationen regeln Datenrichtlinien im Power Platform Admin Center. Purview schützt Inhalte, nicht Konnektor-Kombinationen.",
  "why": [
   "Die Steuerung von Konnektoren gehört zur Power Platform.",
   "Konnektoren werden in SharePoint Advanced Management gesteuert.",
   "Das lässt sich nur durch Befähigung lösen."
  ],
  "reviewReason": null
 },
 "admin-tool-003": {
  "product": "Copilot-Nutzungsbericht",
  "question": "Wo setzt du an?",
  "clues": [
   "Du sollst der Geschäftsleitung zeigen, wie sich aktive Copilot-Nutzer über die letzten 90 Tage entwickelt haben."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Nutzungsberichte bieten Ansichten über 7, 30, 90 oder 180 Tage mit aktiven Benutzern und Trends. Lizenzzuweisungen zeigen dagegen nur die Verfügbarkeit, nicht die Nutzung.",
  "why": [
   "Trends über Zeit sind Berichtswesen – nicht Sicherheit oder Lizenzierung.",
   "Nutzertrends findet man nur in Purview.",
   "Trends lassen sich nicht messen."
  ],
  "reviewReason": null
 },
 "admin-tool-004": {
  "product": "Microsoft Purview",
  "question": "Wo setzt du an?",
  "clues": [
   "Prompts und Antworten sollen nach einer festgelegten Frist automatisch gelöscht werden."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Aufbewahrungsrichtlinien der Datenlebenszyklusverwaltung in Purview (Data Lifecycle Management) bewahren Prompts und Antworten auf oder löschen sie automatisch.",
  "why": [
   "Aufbewahrung und Löschung sind Compliance-Funktionen von Purview.",
   "Prompts lassen sich nur im PPAC löschen.",
   "Nur Benutzer selbst können Prompts entfernen."
  ],
  "reviewReason": null
 },
 "admin-tool-005": {
  "product": "SharePoint Advanced Management",
  "question": "Wo setzt du an?",
  "clues": [
   "Viele SharePoint-Websites sind veraltet und zu weit freigegeben. Das verschlechtert die Copilot-Antworten."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "SharePoint Advanced Management reduziert übermässige Freigaben und bereinigt inaktive Websites – das räumt die Datenbasis von Copilot auf. Vertraulichkeitsbezeichnungen in Purview schützen Inhalte, räumen aber keine veralteten Websites auf.",
  "why": [
   "Saubere Websites verbessern direkt die Datengrundlage von Copilot.",
   "Veraltete Websites löscht der Nutzungsbericht automatisch.",
   "Übermässige Freigaben sind ein reines Befähigungsthema."
  ],
  "reviewReason": null
 },
 "admin-tool-006": {
  "product": "Befähigung",
  "question": "Wo setzt du an?",
  "clues": [
   "Benutzer kennen Copilot, nutzen es aber kaum für Meetings. Technisch ist alles korrekt konfiguriert."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Akzeptanz und tatsächliche Nutzung sind nicht dasselbe: Wenn die Technik stimmt, helfen Schulungen, Beispiele für Anwendungsfälle und interne Multiplikatoren mehr als weitere Einstellungen im Admin Center.",
  "why": [
   "Nicht jedes Akzeptanzproblem ist ein Konfigurationsproblem.",
   "Meetings lassen sich nur über das PPAC freischalten.",
   "Purview erhöht die Nutzung in Meetings."
  ],
  "reviewReason": null
 },
 "admin-tool-007": {
  "product": "Integrierte Apps",
  "question": "Wo setzt du an?",
  "clues": [
   "Du willst festlegen, welche Agents Benutzer in der Organisation verwenden dürfen."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Im Bereich Integrierte Apps des Microsoft 365 Admin Centers wählen Admins aus, welche Agents erlaubt sind, und prüfen deren Berechtigungen.",
  "why": [
   "Zulassung von Agents für Benutzer ist Microsoft-365-Verwaltung.",
   "Agents werden ausschliesslich in Purview zugelassen.",
   "Agents dürfen alle Benutzer ohne Kontrolle nutzen."
  ],
  "reviewReason": null
 },
 "admin-tool-008": {
  "product": "Microsoft Purview",
  "question": "Wo setzt du an?",
  "clues": [
   "Du willst verhindern, dass Benutzer sensible Daten in KI-Websites von Drittanbietern einfügen."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Endpunkt-DLP in Purview kann Benutzer warnen oder blockieren, wenn sie sensible Informationen in generative KI-Websites einfügen. DSPM liefert den Überblick über KI-Nutzung. Datenrichtlinien im Power Platform Admin Center regeln dagegen Konnektoren, nicht Websites im Browser.",
  "why": [
   "Datenabfluss an externe KI-Dienste ist ein Fall für Purview-DLP.",
   "Das PPAC kontrolliert alle Websites im Browser.",
   "Eine Organisationsnachricht blockiert das Einfügen technisch."
  ],
  "reviewReason": null
 },
 "enduser-cowork-002": {
  "product": "Copilot Cowork",
  "question": "Wer bin ich?",
  "clues": [
   "Ich arbeite mit Plug-ins und zusätzlichen Konnektoren.",
   "Ich übernehme mehrstufige Aufgaben.",
   "Ich nutze Projects als gemeinsamen Kontext.",
   "Ich frage nach, bevor ich etwas verändere."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Copilot Studio",
   "Agent Builder"
  ],
  "explanation": "Copilot Cowork unterstützt mehrstufige Arbeiten, Projects sowie zusätzliche Plug-ins und Konnektoren.",
  "why": [
   "Cowork führt mehrstufige Aufträge mit zusätzlichem Kontext aus.",
   "Cowork ist ein Admin-Portal.",
   "Cowork baut Agents für andere Benutzer."
  ],
  "reviewReason": "Quelle aktualisiert (Funktionsumfang von Cowork nach Ignite 2026) – Hinweise 3 und 4 prüfen"
 },
 "maker-harness-001": {
  "product": "Harness in Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin die Ausführungsumgebung hinter einem Agent oder Workflow.",
   "Ich beeinflusse, wie komplex eine Aufgabe sein darf.",
   "Ich beeinflusse auch die Abrechnung.",
   "Es gibt mich für schlussfolgerndes Denken, für Kundengespräche und als Standard."
  ],
  "answers": [
   "Harness",
   "Thema",
   "Konnektor",
   "Auslöser"
  ],
  "explanation": "Der Harness ist die Ausführungsumgebung, auf der ein Agent oder Workflow läuft – er bestimmt schlussfolgerndes Denken, Komplexität, Funktionen und Abrechnung.",
  "why": [
   "Die Wahl des Harness prägt Fähigkeiten und Abrechnung.",
   "Ein Harness ist eine Wissensquelle.",
   "Ein Harness ist ein Admin-Bericht."
  ],
  "reviewReason": "Neu generierter Entwurf – Zielgruppe und Schwierigkeit prüfen"
 },
 "enduser-chatapp-legacy-001": {
  "product": "Microsoft 365 Copilot Chat",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin die App für Chat-Erlebnisse.",
   "Ich heisse Microsoft 365 Copilot Chat.",
   "Ich bin unter copilot.cloud.microsoft erreichbar.",
   "Ich bin in Edge verfügbar."
  ],
  "answers": [
   "Microsoft 365 Copilot Chat",
   "Copilot Studio",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "Veraltet: Die App wurde in Microsoft Copilot Chat umbenannt.",
  "why": [
   "Umbenannt in Microsoft Copilot Chat.",
   "Die App wurde eingestellt.",
   "Die App ist ein Admin-Werkzeug."
  ],
  "reviewReason": "Produktname geändert: Die App heisst jetzt Microsoft Copilot Chat"
 },
 "maker-adaptivecard-001": {
  "product": "Adaptive Cards",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Ein Agent soll seine Antwort als Adaptive-Card-JSON mit eigenem Schema zurückgeben."
  ],
  "answers": [
   "Adaptive-Card-JSON im Manifest anpassen",
   "Agent Builder",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Entwickler-Thema – nicht Teil des Maker-Modus.",
  "why": [
   "Code-Thema.",
   "Kein Code nötig.",
   "Nur für Admins."
  ],
  "reviewReason": "Entwicklerinhalt erkannt (Adaptive-Card-JSON) – durch die Produkt-Zulassungsliste ausgeschlossen"
 },
 "enduser-pages-101": {
  "product": "Copilot Pages",
  "question": "Wer bin ich?",
  "clues": [
   "Ich mache aus etwas Flüchtigem etwas Dauerhaftes.",
   "Ich öffne mich neben dem Chat, und Copilot ergänzt oder überarbeitet meinen Inhalt auf deinen Zuruf.",
   "Teilst du mich, können Kolleginnen und Kollegen mitarbeiten, ohne deine Chat-Sitzung zu sehen.",
   "Auf Wunsch werde ich zu einem Word-Dokument oder einer PowerPoint-Präsentation; gespeichert werde ich als .page-Datei."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot in Word"
  ],
  "explanation": "Copilot Pages ist eine dauerhafte, bearbeitbare Seite neben Copilot Chat: Du übernimmst eine Antwort, lässt Copilot weiter daran arbeiten und teilst die Seite – Mitwirkende sehen deine Chat-Sitzung dabei nicht. Copilot Notebooks sammelt dagegen Referenzen, aus denen Copilot antwortet, und Copilot in Word arbeitet in einem bestehenden Dokument statt aus einer Chat-Antwort heraus.",
  "why": [
   "Pages macht aus Chat-Antworten eine teilbare, gemeinsam bearbeitbare Seite, die sich nach Word oder PowerPoint überführen lässt.",
   "Pages ist ein Sammelordner für Referenzdateien, aus denen Copilot ausschliesslich antwortet.",
   "Pages funktioniert nur innerhalb eines geöffneten Word-Dokuments."
  ],
  "reviewReason": null
 },
 "enduser-researcher-101": {
  "product": "Researcher",
  "question": "Wer bin ich?",
  "clues": [
   "Ich lasse mir bewusst Zeit – Tempo ist nicht mein Ziel.",
   "Bevor ich loslege, stelle ich dir manchmal Rückfragen, damit du die Richtung steuern kannst.",
   "Ich verbinde Webquellen mit deinen Dateien, E-Mails, Besprechungen und Chats – soweit du Zugriff hast.",
   "Am Ende erhältst du einen strukturierten Bericht mit Abschnitten, Visualisierungen und Quellenangaben."
  ],
  "answers": [
   "Researcher",
   "Analyst",
   "Copilot Chat",
   "Copilot Search"
  ],
  "explanation": "Researcher ist für komplexe, mehrstufige Recherchen gebaut: Er nimmt sich mehr Bearbeitungszeit, stellt bei Bedarf Rückfragen und liefert einen strukturierten Bericht mit Quellen aus Web- und Arbeitsdaten. Der normale Copilot Chat ist dagegen auf Tempo für kurze Antworten und leichtes Brainstorming ausgelegt, und Copilot Search findet Inhalte, schreibt aber keinen Bericht.",
  "why": [
   "Tiefe, mehrstufige Recherche über Web und Arbeitsdaten mit Quellen und klarer Struktur ist genau die Rolle von Researcher.",
   "Researcher rechnet Statistiken mit Code und analysiert ausschliesslich Tabellen.",
   "Researcher ist eine schnelle Suchleiste, die nur Links zu Dokumenten zurückgibt."
  ],
  "reviewReason": null
 },
 "enduser-ppt-101": {
  "product": "Copilot in PowerPoint",
  "question": "Wer bin ich?",
  "clues": [
   "Du öffnest mich über das Symbol unten rechts in deiner App.",
   "Bevor ich loslege, frage ich vielleicht nach Zielgruppe, Länge und Designrichtung – du kannst das aber auch mir überlassen.",
   "Verlangt deine Organisation ein Brand Kit, wende ich Logos, Schriften und Farben daraus an.",
   "Aus einem Word-Dokument baue ich am liebsten, wenn es kleiner als 24 MB ist."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Pages",
   "Researcher"
  ],
  "explanation": "Beim Erstellen einer neuen Präsentation stellt Copilot in PowerPoint Rückfragen zu Zielgruppe, Länge und Design, wendet auf Wunsch das Brand Kit der Organisation an und arbeitet am besten mit Word-Quellen unter 24 MB. Copilot in Word erzeugt dagegen Fliesstext, und Researcher liefert einen Bericht, aus dem du erst noch Folien machen müsstest.",
  "why": [
   "Folien aus einem Prompt oder einer Word-Datei im Firmendesign zu erstellen ist die Kernaufgabe von Copilot in PowerPoint.",
   "Ein Brand Kit kann nur in Word angewendet werden.",
   "Rückfragen zu Zielgruppe und Länge stellt ausschliesslich Researcher."
  ],
  "reviewReason": null
 },
 "enduser-search-101": {
  "product": "Copilot Search",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eher Lupe als Schreibfeder.",
   "Du kannst mir Stichworte oder ganze Fragen in Alltagssprache geben.",
   "In meiner rechten Spalte grenzt du Ergebnisse auf SharePoint, Teams, Outlook oder per Connector angebundene Systeme ein.",
   "Mich gibt es nur in der Microsoft Copilot App – und nicht mit einer reinen Copilot-Chat-Berechtigung."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Microsoft Search (klassische Suche)",
   "Researcher"
  ],
  "explanation": "Copilot Search ist die KI-gestützte Unternehmenssuche in der Microsoft Copilot App: Sie versteht Stichworte und Alltagssprache und bietet rechts einen Datenquellen-Filter, auch für über Connectors angebundene Drittsysteme. Sie ist in der Microsoft-Copilot-Lizenz enthalten, nicht aber in Copilot Chat allein. Die klassische Microsoft Search setzt dagegen auf Stichworte und liefert nur eine Linkliste ohne KI-Antworten.",
  "why": [
   "Schnelles Finden über Microsoft 365 und Connectors mit Datenquellen-Filter ist genau der Zweck von Copilot Search.",
   "Copilot Search erstellt ausführliche Berichte mit Diagrammen und Handlungsempfehlungen.",
   "Copilot Search ist direkt in jede Microsoft-365-App wie SharePoint eingebaut."
  ],
  "reviewReason": null
 },
 "enduser-teams-101": {
  "product": "Copilot in Teams",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Einstellung, keine eigene App.",
   "Organisatorinnen und Organisatoren wählen mich in den Besprechungsoptionen unter „Copilot und andere KI“.",
   "Mit mir hilft Copilot bei Notizen und Aufgaben, obwohl weder aufgezeichnet noch transkribiert wird.",
   "Nach dem Meeting taucht Copilot im Recap-Tab nur auf, wenn doch noch jemand Transkription oder Aufzeichnung gestartet hat."
  ],
  "answers": [
   "Copilot-Option „Nur während der Besprechung“",
   "Copilot-Option „Während und nach der Besprechung“",
   "Live-Transkription",
   "Intelligente Zusammenfassung (Recap)"
  ],
  "explanation": "Mit der Option „Nur während der Besprechung“ arbeitet Copilot mit temporären Sprache-zu-Text-Daten – praktisch für vertrauliche Meetings ohne Aufzeichnung. Im Recap-Tab steht Copilot danach nur ab dem Moment zur Verfügung, ab dem doch transkribiert wurde. Bei „Während und nach der Besprechung“ ist die Transkription dagegen Voraussetzung. Beachte: Je nach Purview-Aufbewahrungsrichtlinien können Prompts und Antworten trotzdem gespeichert werden.",
  "why": [
   "Diese Option nutzt temporäre Sprache-zu-Text-Daten und braucht keine Transkription.",
   "Diese Option speichert automatisch eine Aufzeichnung für das Recap.",
   "Diese Option deaktiviert Copilot für das Meeting vollständig."
  ],
  "reviewReason": null
 },
 "enduser-outlook-101": {
  "product": "Copilot in Outlook",
  "question": "Wer bin ich?",
  "clues": [
   "Ich mache aus einem Hin und Her einen Termin.",
   "Du startest mich direkt in einem E-Mail-Verlauf im neuen Outlook.",
   "Ich schlage Titel und Agenda vor, hänge den Verlauf an und übernehme alle Beteiligten als Teilnehmende.",
   "Ist die Diskussion als vertraulich klassifiziert, bekommst du von mir nur den ursprünglichen Betreff – ohne generierten Inhalt."
  ],
  "answers": [
   "„Mit Copilot planen“ in Outlook",
   "„Zusammenfassung durch Copilot“ in Outlook",
   "Copilot in Teams (Meeting-Recap)",
   "Copilot Pages"
  ],
  "explanation": "„Mit Copilot planen“ (Schedule with Copilot) analysiert im neuen Outlook einen E-Mail-Verlauf, füllt Titel und Agenda einer Einladung aus, hängt den Verlauf an und lädt die Beteiligten ein. Die Funktion setzt eine Microsoft-Copilot-Lizenz (Arbeit) voraus. Die „Zusammenfassung durch Copilot“ fasst den Verlauf dagegen nur zusammen, ohne eine Einladung zu erstellen.",
  "why": [
   "Die Funktion erstellt aus einem E-Mail-Verlauf eine fertige Einladung samt Agenda und Teilnehmenden.",
   "Die Funktion fasst nur den Verlauf zusammen und erstellt keine Einladung.",
   "Die Funktion funktioniert nur aus einem Teams-Chat heraus."
  ],
  "reviewReason": null
 },
 "enduser-excel-101": {
  "product": "Copilot in Excel",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin einer von drei Wegen, wie Copilot in einer Tabellen-App mit dir arbeitet.",
   "Ich lege nicht sofort los, sondern schlage dir zuerst einen strukturierten Ablauf vor.",
   "Erst wenn du meinen Ansatz geprüft und bestätigt hast, wird die Arbeitsmappe verändert.",
   "Auf dem iPad gibt es mich zusammen mit dem Chatmodus, während der Bearbeitungsmodus dort noch ausgerollt wird."
  ],
  "answers": [
   "Planmodus in Copilot in Excel",
   "Bearbeitungsmodus in Copilot in Excel",
   "Chatmodus in Copilot in Excel",
   "Analyst"
  ],
  "explanation": "Im Planmodus erstellt Copilot in Excel zuerst einen strukturierten Plan, den du prüfst und bestätigst, bevor die Arbeitsmappe verändert wird. Der Bearbeitungsmodus ist der Standard und ändert die Arbeitsmappe direkt; der Chatmodus liefert nur Erkenntnisse, ohne etwas zu verändern.",
  "why": [
   "Der Planmodus trennt Planung und Ausführung: erst bestätigen, dann ändern.",
   "Der Planmodus ist die Standardeinstellung und ändert sofort Zellen.",
   "Der Planmodus ist ein eigener Agent ausserhalb von Excel."
  ],
  "reviewReason": null
 },
 "enduser-word-101": {
  "product": "Copilot in Word",
  "question": "Wer bin ich?",
  "clues": [
   "Ich begrüsse dich, bevor du die erste Zeile gelesen hast.",
   "Ich erscheine oben im Dokument, sobald du eine längere Datei öffnest.",
   "Unter mir findest du Vorschläge, mit denen du direkt in den Chat über das Dokument einsteigst.",
   "Von selbst zeige ich mich nur mit Microsoft-Copilot-Lizenz (Arbeit), bei Dateien in OneDrive oder SharePoint und ab 200 Wörtern."
  ],
  "answers": [
   "Automatische Zusammenfassung in Word",
   "„Zusammenfassung durch Copilot“ in Outlook",
   "Thread-Zusammenfassung in Teams",
   "Audioübersicht in Copilot Notebooks"
  ],
  "explanation": "Copilot in Word kann beim Öffnen eines Dokuments automatisch eine Zusammenfassung oben anzeigen – sofern du eine Microsoft-Copilot-Lizenz (Arbeit) hast, die Datei in OneDrive oder SharePoint liegt und mindestens 200 Wörter enthält. Sonst erzeugst du die Zusammenfassung manuell über „Zusammenfassung“. Die Outlook-Zusammenfassung arbeitet dagegen mit E-Mail-Verläufen, nicht mit Dokumenten.",
  "why": [
   "Die Zusammenfassung erscheint beim Öffnen oben im Word-Dokument und führt per Vorschlag in den Chat.",
   "Die Zusammenfassung erscheint nur für Dateien, die lokal auf dem Gerät gespeichert sind.",
   "Die Zusammenfassung funktioniert nur für E-Mail-Anhänge."
  ],
  "reviewReason": null
 },
 "enduser-onenote-101": {
  "product": "Copilot in OneNote",
  "question": "Wer bin ich?",
  "clues": [
   "Ich wohne dort, wo deine Gedanken auf Seiten und in Abschnitten landen.",
   "Bittest du mich um eine Zusammenfassung, nehme ich standardmässig den ganzen Abschnitt.",
   "Über ein Symbol direkt auf der Seite oder per Rechtsklick erreichst du meine Schnellaktionen.",
   "Ist Windows Information Protection auf deinem Gerät aktiv, bin ich nicht verfügbar."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot Pages"
  ],
  "explanation": "Copilot in OneNote fasst standardmässig einen ganzen Abschnitt zusammen, erstellt Aufgabenlisten und ist über das Symbol auf der Seite oder per Rechtsklick erreichbar; mit aktivierter Windows Information Protection steht er nicht zur Verfügung. Copilot Notebooks sammelt dagegen ausgewählte Referenzen in einem eigenen Arbeitsbereich und antwortet nur daraus.",
  "why": [
   "Abschnittsweise Zusammenfassungen und Schnellaktionen direkt auf der Notizseite sind typisch für Copilot in OneNote.",
   "Copilot in OneNote antwortet nur aus Dateien, die du vorher als Referenz hinzugefügt hast.",
   "Copilot in OneNote funktioniert ausschliesslich in der Loop-App."
  ],
  "reviewReason": null
 },
 "enduser-teamschat-101": {
  "product": "Copilot in Teams",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Du kommst aus drei Wochen Ferien zurück und willst wissen, was im Projekt-Gruppenchat entschieden wurde.",
   "Jede Aussage soll per Klick zur ursprünglichen Nachricht im Chat springen."
  ],
  "answers": [
   "Copilot im Gruppenchat öffnen und den Zeitraum im Prompt nennen",
   "„Thread zusammenfassen“ im Menü des Gruppenchats",
   "Researcher mit Fokus auf Arbeitsdaten",
   "Copilot Search mit Filter auf Teams"
  ],
  "explanation": "Copilot in einem Teams-Chat fasst Entscheidungen und Aufgaben aus genau diesem Verlauf zusammen; standardmässig schaut er 30 Tage zurück, mit einem Zeitraum im Prompt gezielter. Über „Quellen“ springt der Chat direkt zur zitierten Nachricht. „Thread zusammenfassen“ gibt es dagegen nur für Kanal-Threads (ab 1000 Zeichen), und Researcher ist für aufwendige Berichte statt für einen schnellen Rückblick gedacht.",
  "why": [
   "Copilot im Chat nutzt genau diesen Verlauf und verlinkt seine Quellen auf die einzelnen Nachrichten.",
   "„Thread zusammenfassen“ funktioniert in jedem Einzel- und Gruppenchat.",
   "Nur Researcher kann Teams-Chats lesen."
  ],
  "reviewReason": null
 },
 "enduser-workiq-101": {
  "product": "Copilot Chat",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Du hast eine Microsoft-Copilot-Lizenz und willst eine Marktübersicht zu einem Mitbewerber erstellen.",
   "Die Antwort soll nur auf dem öffentlichen Web und einer angehängten Datei beruhen – deine E-Mails, Chats und Dokumente sollen nicht einfliessen."
  ],
  "answers": [
   "Copilot Chat mit ausgeschaltetem Work-IQ-Schalter",
   "Copilot Chat mit eingeschaltetem Work-IQ-Schalter",
   "Copilot Search mit Filter auf SharePoint",
   "Copilot Notebook mit der Datei als einziger Referenz"
  ],
  "explanation": "Mit Microsoft-Copilot-Lizenz steuert der Work-IQ-Schalter die Verankerung: Ausgeschaltet stützt sich Copilot Chat nur auf Webdaten und angehängte Dateien, eingeschaltet zusätzlich auf deine Microsoft-365-Arbeitsdaten. Personalisierung und Angaben, die du selbst im Chat machst, kann Copilot aber weiterhin nutzen. Ein Notebook würde dagegen nur die hinzugefügten Referenzen und nicht das Web verwenden.",
  "why": [
   "Ausgeschaltet verankert Work IQ die Antwort nur in Webdaten und angehängten Dateien.",
   "Ausgeschaltet verhindert Work IQ jede Nutzung des Webs.",
   "Der Schalter ist nur für Personen ohne Copilot-Lizenz sichtbar."
  ],
  "reviewReason": null
 },
 "enduser-decide-101": {
  "product": "Copilot Chat",
  "question": "Entscheide dich: Welches Erlebnis passt?",
  "clues": [
   "Du brauchst in zwei Minuten fünf Titelideen für einen internen Newsletter und willst danach im Hin und Her daran feilen."
  ],
  "answers": [
   "Copilot Chat",
   "Researcher",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Für kurze Antworten, leichtes Brainstorming und ein Hin und Her ohne schwere Analyse empfiehlt Microsoft den normalen Copilot Chat – er ist auf Tempo optimiert. Researcher nimmt sich dagegen bewusst mehr Zeit für mehrstufige Recherchen und zitierte Berichte; für fünf Titelideen wäre das zu schwerfällig.",
  "why": [
   "Schnelles Brainstorming mit Rückfragen ist genau der Einsatzzweck des normalen Chats.",
   "Researcher ist schneller, weil er im Hintergrund mehr Quellen parallel liest.",
   "Brainstorming ist in Copilot Chat nicht vorgesehen und nur über Agents möglich."
  ],
  "reviewReason": null
 },
 "enduser-decide-102": {
  "product": "Copilot Notebooks",
  "question": "Entscheide dich: Welches Erlebnis passt?",
  "clues": [
   "Für eine Ausschreibung sammelst du Angebote, Präsentationen, OneNote-Seiten und zwei Web-Links.",
   "Copilot soll Fragen nur aus genau diesem Material beantworten – nicht aus deinem gesamten Postfach oder OneDrive."
  ],
  "answers": [
   "Copilot Notebooks",
   "Copilot Pages",
   "Copilot Chat mit Work IQ",
   "Copilot Search"
  ],
  "explanation": "Ein Copilot Notebook ist ein abgegrenzter Arbeitsbereich: Copilot antwortet nur aus den hinzugefügten Referenzen – etwa Office-Dateien, PDFs, OneNote-Seiten oder gezielt angegebenen Web-URLs – und greift nicht auf dein ganzes OneDrive, deine E-Mails oder Chats zu. Copilot Chat mit Work IQ würde dagegen breit in deinen Arbeitsdaten suchen, und Pages ist eine Seite zum gemeinsamen Schreiben statt ein Quellencontainer.",
  "why": [
   "Notebooks grenzen die Verankerung bewusst auf die hinzugefügten Referenzen ein.",
   "Notebooks durchsuchen automatisch dein gesamtes Postfach mit.",
   "Notebooks können keine OneNote-Inhalte aufnehmen."
  ],
  "reviewReason": null
 },
 "enduser-odd-101": {
  "product": "Copilot Notebooks",
  "question": "Wer passt nicht? Was kann ein Copilot Notebook derzeit NICHT?",
  "clues": [
   "Drei Fähigkeiten gehören zu Copilot Notebooks, eine nicht."
  ],
  "answers": [
   "Antworten nur aus den hinzugefügten Referenzen geben",
   "Eine Audioübersicht deiner Inhalte erstellen",
   "Eigene Anweisungen für Ton oder Format berücksichtigen",
   "Diagramme und Bilder direkt im Notebook erzeugen"
  ],
  "explanation": "Copilot Notebooks antwortet nur aus den hinzugefügten Referenzen, bietet Audioübersichten zum Nachhören und berücksichtigt eigene Anweisungen. Diagramme, Grafiken oder Bilder lassen sich laut Microsoft derzeit nicht direkt im Notebook erzeugen – dafür wäre etwa Analyst mit seinen Berichten samt Diagrammen die bessere Wahl. Eine weitere Grenze: Pro Notebook nutzt Copilot höchstens 300 Dateien zur Verankerung.",
  "why": [
   "Bild- und Diagrammerstellung ist eine dokumentierte aktuelle Einschränkung von Notebooks.",
   "Audioübersichten gibt es nur in Researcher.",
   "Eigene Anweisungen kann man nur in Agent Builder hinterlegen."
  ],
  "reviewReason": null
 },
 "enduser-odd-102": {
  "product": "Verankerung in Webdaten",
  "question": "Wer passt nicht? Drei Dinge gehen bei der Websuche NICHT an Bing – eines schon.",
  "clues": [
   "Copilot Chat ergänzt eine Antwort mit Webergebnissen und erzeugt dafür eine Suchanfrage an Bing."
  ],
  "answers": [
   "Dein vollständiger, längerer Prompt",
   "Ganze Dokumente oder E-Mails aus Microsoft 365",
   "Dein Benutzername, deine Domäne oder Tenant-ID",
   "Deine Client-IP-Adresse zur Lokalisierung der Ergebnisse"
  ],
  "explanation": "Copilot sendet nur eine kurze, aus deinem Prompt abgeleitete Suchanfrage an Bing – nicht den ganzen Prompt (ausser er ist sehr kurz), keine ganzen Dateien und keine Entra-ID-Angaben wie Benutzername oder Tenant-ID. Mitgeschickt wird hingegen die Client-IP-Adresse, damit Bing Ergebnisse wie lokales Wetter passend liefern kann.",
  "why": [
   "Die IP-Adresse wird zur Lokalisierung mitgesendet – die anderen drei Punkte bleiben aussen vor.",
   "Copilot sendet immer den vollständigen Prompt an Bing, damit die Suche präzise ist.",
   "Copilot hängt referenzierte Dokumente vollständig an die Bing-Anfrage an."
  ],
  "reviewReason": null
 },
 "enduser-buy-101": {
  "product": "Analyst",
  "question": "Bauen oder nutzen: Was ist der bessere Weg?",
  "clues": [
   "Ein Teamkollege will in Copilot Studio einen eigenen Agent bauen, der mehrere Excel- und CSV-Exporte zusammenführt, Statistiken berechnet, Ausreisser findet und Diagramme liefert.",
   "Die Daten liegen bereits in OneDrive; Aktionen in anderen Systemen braucht es nicht."
  ],
  "answers": [
   "Bestehendes nutzen: Analyst-Agent",
   "Eigenen Agent in Copilot Studio bauen",
   "Eigenen Agent mit Agent Builder bauen",
   "Power-Automate-Flow, der die Dateien zusammenführt"
  ],
  "explanation": "Genau dafür gibt es den Analyst-Agent von Microsoft: Du hängst Excel- oder CSV-Dateien an, und er berechnet Statistiken, erkennt Trends und Ausreisser und liefert einen Bericht mit Diagrammen und Tabellen. Ein eigener Agent in Copilot Studio würde denselben Nutzen nur mit viel mehr Aufwand nachbauen. Fehlt Analyst in deiner Copilot App, hat ihn die Administration eventuell noch nicht aktiviert.",
  "why": [
   "Analyst deckt mehrere Dateien, Statistiken und Visualisierungen bereits ab – Nachbauen bringt keinen Mehrwert.",
   "Analyst kann nur eine einzige Excel-Datei mit wenigen Zeilen lesen.",
   "Für Datenanalysen braucht es immer einen eigenen Agent mit Connector."
  ],
  "reviewReason": null
 },
 "enduser-nba-101": {
  "product": "Copilot in PowerPoint",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Du lässt Copilot in PowerPoint aus einem 40-seitigen Word-Konzept eine Präsentation erstellen.",
   "Das Ergebnis verteilt die Inhalte willkürlich auf Folien – im Word-Dokument ist alles einfach fett formatierter Fliesstext."
  ],
  "answers": [
   "Im Word-Dokument Überschriften-Formatvorlagen anwenden und die Präsentation neu erstellen lassen",
   "Das Word-Dokument als PDF exportieren und erneut versuchen",
   "Die Präsentation lieber von Researcher erstellen lassen",
   "Alle Folien manuell neu gliedern und auf Copilot verzichten"
  ],
  "explanation": "Microsoft empfiehlt, im Word-Dokument Formatvorlagen zu nutzen: Daran erkennt Copilot die Struktur und kann sie sinnvoll auf Folien aufteilen. Zusätzlich hilft es, passende Bilder ins Dokument einzufügen und mit der Vorlage der Organisation zu starten. Ein PDF-Export oder ein Wechsel zu Researcher löst dagegen das eigentliche Problem – die fehlende Gliederung – nicht.",
  "why": [
   "Formatvorlagen geben Copilot die Gliederung vor, aus der die Folienstruktur entsteht.",
   "Copilot liest Word-Dokumente grundsätzlich nur als PDF richtig.",
   "Researcher erstellt Präsentationen direkt im Firmendesign."
  ],
  "reviewReason": null
 },
 "enduser-nba-102": {
  "product": "Copilot in Teams",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Im Projektmeeting war Copilot auf „Nur während der Besprechung“ eingestellt, und niemand hat transkribiert.",
   "Am nächsten Tag fragst du Copilot im Meeting-Chat, was zum Budget gesagt wurde – die Antwort stützt sich nur auf den geschriebenen Chat."
  ],
  "answers": [
   "Für künftige Meetings die Live-Transkription starten, damit Copilot auch danach das Gesagte kennt",
   "Den Recap-Tab öffnen – dort ist das Gesprochene trotzdem gespeichert",
   "Copilot im Meeting-Chat bitten, die Sprachdaten nachträglich zu laden",
   "Researcher fragen, weil er Zugriff auf alle Meeting-Audios hat"
  ],
  "explanation": "Wer nach dem Meeting Fragen zum Gesagten stellen will, braucht ein Transkript. Bei „Nur während der Besprechung“ ohne Transkription nutzt Copilot im Meeting-Chat nur den geschriebenen Chat, und die temporären Sprachdaten sind nach Meetingende nicht mehr verfügbar. Der Recap-Tab bietet Copilot dagegen nur an, wenn transkribiert wurde.",
  "why": [
   "Nur mit Transkript kann Copilot nach dem Meeting auf das Gesprochene zugreifen.",
   "Der Recap-Tab speichert das Gesprochene auch ohne Transkription.",
   "Copilot kann temporäre Sprachdaten nachträglich wiederherstellen."
  ],
  "reviewReason": null
 },
 "enduser-myth-101": {
  "product": "Copilot Pages",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Copilot Pages kannst du auch ohne Microsoft-Copilot-Zusatzlizenz nutzen – eine OneDrive-Lizenz mit aktiver OneDrive-Site genügt.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Fakt. Laut Microsoft braucht Copilot Pages eine OneDrive-Lizenz und eine aktive OneDrive-Site, aber keine Copilot-Zusatzlizenz. Viele vermuten, Pages sei eine reine Premium-Funktion – das gilt eher für Copilot Notebooks, wofür eine Microsoft-Copilot- oder Copilot-Chat-Lizenz nötig ist.",
  "why": [
   "Pages hängt an OneDrive, nicht an der Copilot-Zusatzlizenz.",
   "Pages ist eine Premium-Funktion und nur mit Copilot-Zusatzlizenz sichtbar.",
   "Pages setzt zusätzlich eine Teams-Premium-Lizenz voraus."
  ],
  "reviewReason": null
 },
 "enduser-myth-102": {
  "product": "Copilot in Excel",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Mit der Formel =COPILOT() klassifizierst du heute Kundenfeedback direkt in Zellen – das ist der empfohlene Weg.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Mythos. Die COPILOT-Funktion war eine Vorschaufunktion und ist seit dem 14. September 2026 nicht mehr verfügbar; berechnet eine solche Zelle neu, zeigt sie #NAME?, bereits berechnete Werte bleiben zwischengespeichert stehen. Microsoft empfiehlt stattdessen den Copilot-Bereich in Excel, etwa mit „Klassifiziere die Einträge in B2:B100 und füge das Ergebnis in einer neuen Spalte hinzu“.",
  "why": [
   "Die Funktion wurde eingestellt; der Copilot-Bereich übernimmt solche Aufgaben.",
   "Die Funktion ist der einzige Weg, Text in Excel mit KI zu klassifizieren.",
   "Die Funktion funktioniert weiterhin, aber nur in Excel für das Web."
  ],
  "reviewReason": null
 },
 "enduser-tool-101": {
  "product": "Copilot in Teams",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du hast in einem Teams-Kanal eine knappe Antwort getippt und willst sie vor dem Senden professioneller und kürzer formulieren lassen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Im Teams-Eingabefeld gibt es „Mit Copilot umschreiben“: Damit lässt du die Nachricht neu formulieren oder Länge und Ton anpassen, etwa prägnant oder professionell – sogar nachträglich bei bereits gesendeten Nachrichten. Ein Umweg über Copilot Chat würde nur zusätzliches Kopieren bedeuten.",
  "why": [
   "Umschreiben und Tonanpassung sind direkt im Teams-Eingabefeld eingebaut.",
   "Nachrichten in Kanälen können von Copilot nicht verändert werden.",
   "Dafür braucht es einen eigenen Agent aus Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-tool-102": {
  "product": "Researcher",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du brauchst bis morgen eine fundierte Wettbewerbsanalyse mit Quellenangaben, die aktuelle Webberichte mit euren internen Strategiedokumenten verbindet."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Microsoft stellt mit Researcher einen fertigen Agent für tiefgehende Recherche mit Quellenangaben bereit; du findest ihn in Microsoft Copilot unter „Agents“ – mit Microsoft-Copilot-Lizenz und sofern die Administration ihn aktiviert hat. Ein eigener Agent wäre unnötiger Aufwand, und ein schneller Copilot Chat liefert eher eine Kurzantwort als einen strukturierten Bericht.",
  "why": [
   "Researcher ist ein von Microsoft bereitgestellter Agent genau für zitierte Tiefenrecherche.",
   "Für Web plus interne Quellen muss man immer selbst einen Agent bauen.",
   "Wettbewerbsanalysen sind aus Compliance-Gründen für Copilot gesperrt."
  ],
  "reviewReason": null
 },
 "enduser-tool-103": {
  "product": "Copilot in Excel",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "In deiner geöffneten Budget-Arbeitsmappe willst du Zahlen aus einer zweiten Arbeitsmappe auf SharePoint übernehmen und daraus eine PivotTable mit Diagramm erstellen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Copilot in Excel kann Daten aus anderen Arbeitsmappen in OneDrive, SharePoint oder auf dem Computer übernehmen und PivotTables sowie Diagramme mit verknüpften Quelldaten erstellen – direkt in deiner Datei, die bearbeitbar bleibt. Copilot Cowork wäre für diesen einzelnen Arbeitsschritt in einer offenen Datei überdimensioniert.",
  "why": [
   "Import, PivotTable und Diagramm gehören zu den Kernfunktionen von Copilot in Excel.",
   "Copilot in Excel kann nur mit Daten aus dem aktuellen Tabellenblatt arbeiten.",
   "PivotTables lassen sich nur mit einem eigenen Agent erstellen."
  ],
  "reviewReason": null
 },
 "enduser-tool-104": {
  "product": "Copilot in Teams",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du organisierst ein vertrauliches Personalgespräch in Teams. Die Vorgabe lautet: keine Aufzeichnung, keine Transkription und keine KI-Auswertung des Gesprächs."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Hier ist der Verzicht richtig: Als Organisatorin oder Organisator stellst du Copilot in den Besprechungsoptionen auf „Aus“ – dann kann niemand Copilot nutzen, und auch Aufzeichnung und Transkription sind deaktiviert. „Nur während der Besprechung“ würde dagegen weiterhin eine KI-Auswertung mit temporären Sprachdaten erlauben.",
  "why": [
   "Die Vorgabe schliesst KI-Auswertung aus – mit „Aus“ sind Copilot, Aufzeichnung und Transkription deaktiviert.",
   "Mit „Nur während der Besprechung“ wertet Copilot gar nichts aus.",
   "Ein eigener Agent in Copilot Studio darf vertrauliche Gespräche trotzdem auswerten."
  ],
  "reviewReason": null
 },
 "enduser-tool-105": {
  "product": "Copilot Chat",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du willst bei einer Webrecherche genau nachvollziehen, mit welchen Suchbegriffen Copilot im Web gesucht hat, um deinen Prompt zu verbessern."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Die genauen Websuchanfragen zeigt Copilot nur in Microsoft Copilot Chat im Quellenbereich der Antwort – im Copilot-Bereich von Word oder PowerPoint sind diese Angaben nicht verfügbar. Zudem bleiben die Suchanfragen nur 24 Stunden im Chatverlauf sichtbar.",
  "why": [
   "Nur Copilot Chat zeigt die an Bing gesendeten Suchanfragen in den Quellenangaben.",
   "Die Suchbegriffe sieht man nur im Copilot-Bereich von Word.",
   "Suchanfragen sind für Benutzer nie einsehbar, nur für Administratoren."
  ],
  "reviewReason": null
 },
 "enduser-tool-106": {
  "product": "Copilot in OneNote",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Deine OneNote-Notizen aus fünf Workshops liegen in einem Abschnitt; du willst daraus eine Liste der offenen Aufgaben."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Copilot in OneNote erstellt Aufgabenlisten aus einer Seite, einem Abschnitt oder markiertem Text – über die Copilot-Schaltfläche im Menüband oder per Rechtsklick. Ein eigener Agent oder Copilot Cowork wäre für diese klar umrissene Aufgabe in den eigenen Notizen nur ein Umweg.",
  "why": [
   "Aufgabenlisten aus Notizen sind eine eingebaute Funktion von Copilot in OneNote.",
   "Copilot in OneNote kann nur einzelne Sätze umformulieren.",
   "Aufgabenlisten aus Notizen erfordern immer einen bestehenden Agent."
  ],
  "reviewReason": null
 },
 "enduser-cowork-plugin-201": {
  "product": "Copilot Cowork",
  "question": "Wer bin ich?",
  "clues": [
   "Ich mache einen digitalen Helfer klüger, ohne dass du ihn neu bauen musst.",
   "Ich kann Skills, Connectors oder beides mitbringen.",
   "Du findest mich im Microsoft 365 App Store – oder deine IT verteilt mich automatisch.",
   "Hat mich deine IT verteilt, kannst du mich nicht entfernen, aber für deine Sitzungen ein- und ausschalten."
  ],
  "answers": [
   "Cowork-Plugin",
   "Eigener Cowork-Skill (SKILL.md)",
   "Agent Builder",
   "Copilot Connector (Graph Connector)"
  ],
  "explanation": "Ein Cowork-Plugin ist ein Paket aus dem Microsoft 365 App Store, das Cowork neue Skills (Fachwissen) und Connectors (externe Dienste) hinzufügt. Von der IT verteilte Plugins erscheinen automatisch, lassen sich nicht entfernen, aber im Bereich „Sources & Skills“ ein- und ausschalten. Ein eigener Skill (SKILL.md) liegt dagegen in deinem OneDrive und bringt keine Connectors mit; Agent Builder erstellt einen separaten Agent, statt Cowork zu erweitern.",
  "why": [
   "Plugins bündeln Skills und Connectors, kommen aus dem App Store oder von der IT und lassen sich pro Sitzung aktivieren.",
   "Plugins legt man immer selbst als SKILL.md-Datei im OneDrive ab.",
   "Plugins sind eigenständige Agents, die man im Agent Builder zusammenklickt."
  ],
  "reviewReason": null
 },
 "enduser-temporarychat-201": {
  "product": "Copilot Chat",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Gespräch, das nichts mitnimmt.",
   "Ich greife nicht auf personalisierte Informationen zu und speichere auch keine.",
   "Später findest du mich nicht in deinem Chatverlauf – auch Copilot kann nicht mehr auf mich verweisen.",
   "Du startest mich oben rechts auf der Seite von Copilot Chat."
  ],
  "answers": [
   "Temporärer Chat",
   "Benutzerdefinierte Anweisungen",
   "Copilot Memory",
   "Copilot Notebooks"
  ],
  "explanation": "Ein temporärer Chat nutzt und aktualisiert weder Memory noch Personalisierung und erscheint danach nicht im Chatverlauf. Achtung: Die Aufbewahrungsrichtlinien deiner Organisation können solche Chats trotzdem erfassen. Copilot Memory macht das Gegenteil und merkt sich Präferenzen über Gespräche hinweg; benutzerdefinierte Anweisungen gelten dauerhaft für künftige Chats.",
  "why": [
   "Der temporäre Chat lässt Memory und Verlauf aussen vor – ideal für einmalige Fragen ohne Personalisierung.",
   "Der temporäre Chat löscht zusätzlich alle bisherigen Erinnerungen von Copilot.",
   "Der temporäre Chat ist vor jeder Aufbewahrungsrichtlinie der Organisation geschützt."
  ],
  "reviewReason": null
 },
 "enduser-custominstructions-201": {
  "product": "Copilot Chat",
  "question": "Wer bin ich?",
  "clues": [
   "Ich wirke im Hintergrund, bevor du überhaupt tippst.",
   "Ich gelte nicht für einen einzelnen Prompt, sondern für künftige Gespräche.",
   "Du kannst mir sagen, dass Meeting-Zusammenfassungen immer als Aufzählung kommen sollen.",
   "Du findest mich in den Chat-Einstellungen unter Personalisierung – mit eigenem Ein/Aus-Schalter."
  ],
  "answers": [
   "Benutzerdefinierte Anweisungen",
   "Copilot Memory",
   "Temporärer Chat",
   "Prompt Coach"
  ],
  "explanation": "Benutzerdefinierte Anweisungen legst du selbst in den Chat-Einstellungen unter Personalisierung fest, etwa zum Antwortformat oder zu Informationen über dich; Copilot berücksichtigt sie in künftigen Gesprächen. Copilot Memory merkt sich dagegen Details automatisch aus früheren Chats, ohne dass du sie ausformulierst. Der Prompt Coach hilft beim Formulieren einzelner Prompts, speichert aber keine Vorlieben.",
  "why": [
   "Du formulierst die Anweisungen selbst, und Copilot wendet sie auf künftige Antworten an.",
   "Copilot erstellt die Anweisungen automatisch aus deinen E-Mails.",
   "Die Anweisungen gelten nur für den gerade offenen Chat."
  ],
  "reviewReason": null
 },
 "enduser-researcher-201": {
  "product": "Researcher",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin nicht der Schnellste – und das mit Absicht.",
   "Bevor ich loslege, stelle ich dir manchmal Rückfragen; du kannst auch einfach „Leg los“ sagen.",
   "Ich kombiniere Webquellen mit Dateien, E-Mails, Meetings und Chats, auf die du Zugriff hast.",
   "Am Ende bekommst du einen strukturierten Bericht mit Quellenangaben."
  ],
  "answers": [
   "Researcher",
   "Copilot Chat",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Researcher ist für mehrstufige, tiefgehende Recherchen gebaut, nimmt sich bewusst mehr Zeit und liefert einen strukturierten Bericht mit Quellen aus Web- und Arbeitsinhalten. Bei der Arbeit setzt er eine Microsoft-365-Copilot-Lizenz voraus. Copilot Chat ist dagegen auf schnelle Antworten und kurze Zusammenfassungen optimiert, und Analyst konzentriert sich auf Datenanalyse statt auf Recherche.",
  "why": [
   "Researcher liefert nach optionalen Rückfragen einen ausführlichen, belegten Bericht aus Web- und Arbeitsquellen.",
   "Researcher ist die schnellste Variante für kurze Ein-Satz-Antworten.",
   "Researcher analysiert ausschliesslich Excel-Tabellen und berechnet Statistiken."
  ],
  "reviewReason": null
 },
 "enduser-analyst-201": {
  "product": "Analyst",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin wie eine Fachperson auf Abruf – nur ohne Kaffeepause.",
   "Tausende Zeilen in mehreren Dateien schrecken mich nicht ab.",
   "Ich berechne Statistiken, erkenne Trends und zeige Ausreisser – du musst kein Datenprofi sein.",
   "Du öffnest mich unter Agents und hängst deine Excel- oder CSV-Dateien über das +-Symbol an."
  ],
  "answers": [
   "Analyst",
   "Copilot in Excel",
   "Researcher",
   "Copilot Notebooks"
  ],
  "explanation": "Analyst ist der Agent für Datenanalyse: Er führt Daten aus mehreren Dateien wie Excel oder CSV zusammen, berechnet Kennzahlen, findet Trends und Ausreisser und liefert einen gut lesbaren Bericht mit Diagrammen und Tabellen. Copilot in Excel arbeitet dagegen direkt in der geöffneten Arbeitsmappe. Fehlt Analyst bei dir, hat ihn die Administration möglicherweise nicht freigegeben.",
  "why": [
   "Analyst fasst Daten aus mehreren Dateien zusammen und macht Trends und Ausreisser ohne Fachwissen sichtbar.",
   "Analyst funktioniert nur innerhalb einer einzigen geöffneten Excel-Arbeitsmappe.",
   "Analyst ist ein Recherche-Agent, der hauptsächlich Webseiten zusammenfasst."
  ],
  "reviewReason": null
 },
 "enduser-promptcoach-201": {
  "product": "Prompting",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Agent, den Microsoft selbst gebaut hat.",
   "In deiner Navigation tauche ich erst auf, wenn du mich unter „Alle Agents“ hinzufügst.",
   "Ich bringe dir bei, deine Anfragen besser zu strukturieren.",
   "Mein Motto: Besser fragen, besser bekommen."
  ],
  "answers": [
   "Prompt Coach",
   "Writing Coach",
   "Idea Coach",
   "Researcher"
  ],
  "explanation": "Prompt Coach ist ein von Microsoft gebauter Agent, der dir zeigt, wie du Anfragen an Copilot und andere Agents strukturierst, um präzisere Antworten zu erhalten. Wie Writing Coach und Idea Coach musst du ihn zuerst unter „Alle Agents“ hinzufügen. Writing Coach verbessert dagegen Ton, Grammatik und Stil fertiger Texte, und Idea Coach hilft beim Entwickeln von Ideen.",
  "why": [
   "Prompt Coach trainiert, wie man Anfragen an Copilot besser aufbaut.",
   "Prompt Coach korrigiert Grammatik und Stil von E-Mails und Berichten.",
   "Prompt Coach ist automatisch in der linken Navigation angeheftet."
  ],
  "reviewReason": null
 },
 "enduser-cowork-trigger-201": {
  "product": "Copilot Cowork",
  "question": "Wer bin ich?",
  "clues": [
   "Ich schaue nicht auf die Uhr, sondern auf das, was passiert.",
   "Ich springe an, wenn eine passende E-Mail eintrifft oder du in einem Teams-Kanal erwähnt wirst.",
   "Standardmässig bereite ich Antworten nur vor und hole vor dem Senden deine Freigabe ein.",
   "Du findest mich neben geplanten Prompts auf der Seite Automatisierungen."
  ],
  "answers": [
   "Ereignisgesteuerte Aufgabe in Copilot Cowork",
   "Geplanter Prompt in Copilot Cowork",
   "Outlook-Regel",
   "Power-Automate-Flow"
  ],
  "explanation": "Ereignisgesteuerte Aufgaben in Cowork starten, wenn etwas passiert – etwa wenn eine passende E-Mail eintrifft oder eine Teams-Nachricht dich erwähnt. Sie arbeiten standardmässig nach dem Prinzip „Entwurf und Freigabe“ und laufen nur mit deinen Berechtigungen. Ein geplanter Prompt startet dagegen zu einer festen Zeit, und eine Outlook-Regel sortiert oder verschiebt Mails, entwirft aber keine Antworten mit KI.",
  "why": [
   "Der Auslöser ist ein Ereignis, und Aktionen werden standardmässig zur Freigabe vorbereitet.",
   "Die Aufgabe läuft immer zu einer festen Uhrzeit, unabhängig von eingehenden Nachrichten.",
   "Die Aufgabe sendet Antworten sofort und ohne Rückfrage, weil sie mit Admin-Rechten läuft."
  ],
  "reviewReason": null
 },
 "enduser-sensitivitylabel-201": {
  "product": "Microsoft Purview",
  "question": "Wer bin ich?",
  "clues": [
   "Ich hafte an Dateien und E-Mails und verrate, wie heikel sie sind.",
   "Stützt sich eine Antwort in Copilot Chat auf mehrere Quellen, zeige ich mich in meiner höchsten Stufe.",
   "Erstellt Copilot aus markierten Quellen etwas Neues, kann ich mitwandern.",
   "Bringe ich Verschlüsselung mit, brauchst du die Nutzungsrechte VIEW und EXTRACT, damit Copilot zusammenfassen darf."
  ],
  "answers": [
   "Vertraulichkeitsbezeichnung",
   "Freigabelink",
   "Aufbewahrungsrichtlinie",
   "DLP-Richtlinie (Data Loss Prevention)"
  ],
  "explanation": "Copilot respektiert Vertraulichkeitsbezeichnungen aus Microsoft Purview: Copilot Chat kann die Bezeichnung der genutzten Quellen anzeigen – bei mehreren die mit der höchsten Priorität –, und neue Inhalte können sie erben. Ist die Bezeichnung verschlüsselt, brauchst du VIEW und EXTRACT, sonst liefert Copilot höchstens einen Link. Eine DLP-Richtlinie kann Copilot zwar am Zusammenfassen hindern, wird aber nicht als sichtbares Etikett an neue Inhalte vererbt.",
  "why": [
   "Die Bezeichnung wird angezeigt, an neue Inhalte vererbt und steuert über Verschlüsselung, was Copilot zusammenfassen darf.",
   "Die Bezeichnung erlaubt Copilot, Inhalte auch ohne deine Leserechte zusammenzufassen.",
   "Copilot ignoriert die Bezeichnung, sobald die Datei in OneDrive liegt."
  ],
  "reviewReason": null
 },
 "enduser-prompt-goal-201": {
  "product": "Prompting",
  "question": "Welcher Prompt repariert den schwachen Prompt am besten?",
  "clues": [
   "Schwacher Prompt: „Mach eine Schulungsunterlage zu Zeitmanagement.“"
  ],
  "answers": [
   "Entwirf die Gliederung eines Schulungshandbuchs zu Zeitmanagement für hybrid arbeitende Fachleute mit vielen virtuellen Meetings und knappen Fristen. Ton: freundlich und ermutigend.",
   "Mach eine sehr gute, professionelle Schulungsunterlage zu Zeitmanagement – bitte ausführlich!",
   "Zeitmanagement, Schulung, hybrid, Meetings, Fristen.",
   "Du bist ein Experte. Mach eine Schulungsunterlage zu Zeitmanagement, aber keine langweilige."
  ],
  "explanation": "Ein guter Prompt nennt neben dem Ziel auch Kontext (für wen, warum) und Erwartungen (Form, Ton) – genau das ergänzt die beste Variante. Variante B fügt nur Adjektive hinzu, Variante C reiht Stichworte ohne klares Ziel aneinander. Variante D vergibt eine Rolle, sagt aber nicht, für wen und in welcher Form die Unterlage entstehen soll.",
  "why": [
   "Ziel, Kontext und Erwartungen machen klar, was entstehen soll und für wen.",
   "Mehr Nachdruck wie „sehr gut“ und „ausführlich“ ersetzt fehlenden Kontext.",
   "Je kürzer und stichwortartiger ein Prompt ist, desto präziser antwortet Copilot."
  ],
  "reviewReason": null
 },
 "enduser-prompt-order-201": {
  "product": "Prompting",
  "question": "Welcher Prompt repariert den schwachen Prompt am besten?",
  "clues": [
   "Schwacher Prompt: „/Quartalsbericht-Q3.docx – fass das zusammen. Nicht zu lang und keinen Fachjargon.“"
  ],
  "answers": [
   "Fasse die fünf wichtigsten Ergebnisse für das Leitungsteam in einfacher Sprache und höchstens 150 Wörtern zusammen. Nutze dafür /Quartalsbericht-Q3.docx.",
   "/Quartalsbericht-Q3.docx – fass das zusammen. Auf keinen Fall zu lang, auf keinen Fall Fachjargon, keine Tabellen.",
   "Nutze /Quartalsbericht-Q3.docx. Fasse zusammen. Schreib nicht zu lang und verwende keinen Fachjargon. Danke!",
   "Fasse alle Quartalsberichte, die du findest, in einfacher Sprache zusammen."
  ],
  "explanation": "Laut den Prompting-Tipps von Microsoft wirken positive Anweisungen („in einfacher Sprache, höchstens 150 Wörter“) besser als Verbote, und spätere Teile eines Prompts werden stärker gewichtet – konkrete Quellen gehören deshalb ans Ende. Variante B verstärkt nur die Verbote, Variante C behält die Verbote und stellt die Quelle an den Anfang. Variante D verzichtet auf die konkrete Quelle und lädt zu ungenauen Ergebnissen ein.",
  "why": [
   "Positiv formulierte Erwartungen plus Zielgruppe und Quelle am Schluss geben Copilot die klarste Richtung.",
   "Je mehr Verbote ein Prompt enthält, desto genauer hält sich Copilot daran.",
   "Die Quelle sollte immer zuerst stehen, weil Copilot den Anfang eines Prompts am stärksten gewichtet."
  ],
  "reviewReason": null
 },
 "enduser-prompt-researcher-201": {
  "product": "Researcher",
  "question": "Welcher Prompt repariert den schwachen Prompt am besten?",
  "clues": [
   "Schwacher Prompt an Researcher: „Schreib einen Bericht für mein Mitarbeitergespräch.“"
  ],
  "answers": [
   "Schreib einen Bericht über meinen geschäftlichen Beitrag im Projekt Contoso für mein Mitarbeitergespräch. Nutze nur Arbeitsquellen wie E-Mails, Meetings und Dateien, nicht das Web.",
   "Schreib einen sehr ausführlichen, professionellen Bericht für mein Mitarbeitergespräch mit vielen Grafiken.",
   "Such im Web nach Tipps für Mitarbeitergespräche und schreib daraus meinen Bericht.",
   "Schreib einen Bericht für mein Mitarbeitergespräch und stell mir keine Rückfragen."
  ],
  "explanation": "Microsoft empfiehlt für Researcher, konkret zu werden (welches Projekt, welcher Zweck) und den Suchbereich festzulegen – Arbeitsquellen, Web oder beides. Die beste Variante tut beides. Die Web-Variante lenkt die Recherche ausgerechnet nach draussen, obwohl es um deinen eigenen Beitrag geht, und die Variante ohne Rückfragen verzichtet auf die Phase, in der du den Bericht gezielt steuern kannst.",
  "why": [
   "Konkretes Thema plus klar festgelegter Suchbereich führen zu einem fokussierten Bericht.",
   "Viele Grafiken und Länge machen einen Bericht automatisch relevanter.",
   "Rückfragen von Researcher verlangsamen nur und sollten immer unterbunden werden."
  ],
  "reviewReason": null
 },
 "enduser-myth-randomness-201": {
  "product": "Verantwortungsvolle Nutzung",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wenn ich denselben Prompt zweimal eingebe, bekomme ich garantiert zweimal exakt dieselbe Antwort.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Mythos. Copilot basiert auf grossen Sprachmodellen mit einer gewissen Zufallskomponente; derselbe Prompt liefert deshalb meist leicht unterschiedliche Ergebnisse. Wer verlässliche Resultate braucht, prüft Antworten und gleicht sie mit vertrauenswürdigen Quellen ab, statt auf eine „feste“ Antwort zu zählen.",
  "why": [
   "Sprachmodelle enthalten Zufall – gleiche Eingabe, leicht unterschiedliche Ausgabe.",
   "Copilot speichert jede Antwort und gibt sie bei gleichem Prompt identisch wieder.",
   "Nur mit aktivierter Websuche schwanken die Antworten; ohne Web sind sie immer identisch."
  ],
  "reviewReason": null
 },
 "enduser-myth-alwaysallow-201": {
  "product": "Copilot Cowork",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wähle ich in Cowork beim Versand einer E-Mail „Immer zulassen“, gilt das nur für die aktuelle Unterhaltung – und ich kann die Entscheidung in der Seitenleiste wieder widerrufen.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Fakt. „Immer zulassen“ und die anderen „Nicht mehr fragen“-Optionen gelten laut Microsoft nur für die aktuelle Unterhaltung; im Bereich Berechtigungen der Seitenleiste kannst du sie prüfen und widerrufen. Ein verbreiteter Irrtum ist, dass damit eine dauerhafte Generalvollmacht für alle künftigen Aufgaben entsteht – in einer neuen Unterhaltung fragt Cowork aber wieder nach, und die Verantwortung für jede Aktion bleibt bei dir.",
  "why": [
   "Die Freigabe ohne Rückfrage ist auf die laufende Unterhaltung beschränkt und lässt sich widerrufen.",
   "Die Einstellung gilt dauerhaft für alle Cowork-Aufgaben deines Kontos und lässt sich nicht zurücknehmen.",
   "Die Einstellung gilt organisationsweit für alle Kolleginnen und Kollegen."
  ],
  "reviewReason": null
 },
 "enduser-myth-webquery-201": {
  "product": "Web Grounding",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wenn Copilot Chat im Web sucht, schickt es meinen ganzen Prompt samt angehängter Datei als Suchanfrage an Bing.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Mythos. Copilot erzeugt aus deinem Prompt oder einer hochgeladenen Datei nur eine kurze Suchanfrage aus wenigen Wörtern; der ganze Prompt wird nur verwendet, wenn er ohnehin sehr kurz ist. Über die Schaltfläche „Quellen“ unter der Antwort siehst du die exakte Anfrage an Bing und die genutzten Seiten – praktisch, um deinen Prompt zu verbessern.",
  "why": [
   "Copilot leitet nur eine kurze Suchanfrage ab, die du unter „Quellen“ einsehen kannst.",
   "Bing erhält immer den kompletten Prompt, damit die Suche präziser wird.",
   "Angehängte Dateien werden vollständig an Bing gesendet, sofern sie klein genug sind."
  ],
  "reviewReason": null
 },
 "enduser-nba-cowork-approval-201": {
  "product": "Copilot Cowork",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Cowork hat aus deinen Notizen einen Statusbericht erstellt und zeigt jetzt den Freigabedialog für den Versand an 12 Personen. Eine Empfängeradresse kennst du nicht."
  ],
  "answers": [
   "Nicht freigeben: Abbrechen wählen, die Empfängerliste korrigieren lassen und den neuen Entwurf erneut prüfen",
   "Über das Dropdown „Immer zulassen“ wählen, damit die übrigen Schritte schneller laufen",
   "Senden wählen – Cowork hat die Empfänger ja aus deinen eigenen Daten abgeleitet",
   "Senden wählen und die E-Mail an die unbekannte Adresse danach in Outlook zurückrufen"
  ],
  "explanation": "Du bist für Aktionen verantwortlich, die Copilot in deinem Namen ausführt. Microsoft rät, Empfänger, Inhalt und weitere Angaben im Freigabedialog zu prüfen und Freigaben bei Unsicherheit nicht zu überspringen, weil Copilot Fehler machen oder Anweisungen falsch verstehen kann. „Immer zulassen“ würde die Kontrolle für ähnliche Aktionen sogar aufheben, und ein späterer Rückruf ist keine verlässliche Absicherung.",
  "why": [
   "Der Freigabedialog ist genau der Moment, um Empfänger und Inhalt zu prüfen und notfalls abzubrechen.",
   "Weil Cowork mit deinen Daten arbeitet, sind seine Empfängerlisten immer korrekt.",
   "Mit „Immer zulassen“ prüft Cowork die Empfänger künftig selbst genauer."
  ],
  "reviewReason": null
 },
 "enduser-decide-chatcowork-201": {
  "product": "Copilot Chat",
  "question": "Entscheide dich: Welches Copilot-Erlebnis passt?",
  "clues": [
   "Du willst vor der täglichen Teambesprechung in zwei Minuten wissen, was sich seit gestern im Projekt Alpha getan hat. Handeln oder Dateien erstellen musst du nichts."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot Cowork",
   "Researcher",
   "Agent Builder"
  ],
  "explanation": "Laut Microsoft ist Copilot Chat ideal für schnelle, fokussierte Einzelschritte wie einen kurzen Tagesüberblick oder einen Projektstatus – Antworten kommen in Sekunden bis Minuten (mit Microsoft-365-Copilot-Lizenz auch aus deinen Arbeitsdaten). Copilot Cowork lohnt sich, wenn Copilot über mehrere Apps hinweg handeln soll, und braucht dafür Minuten bis Stunden. Researcher erstellt ausführliche Berichte, was für einen Zwei-Minuten-Überblick zu viel ist.",
  "why": [
   "Ein schneller Überblick ohne Aktionen ist ein typischer Einzelschritt für Copilot Chat.",
   "Cowork ist immer die beste Wahl, sobald ein Projekt erwähnt wird.",
   "Für einen Projektstatus braucht es zwingend einen eigenen Agent."
  ],
  "reviewReason": null
 },
 "enduser-usecase-pages-201": {
  "product": "Copilot Pages",
  "question": "Welches Copilot-Erlebnis eignet sich am besten?",
  "clues": [
   "Researcher hat dir einen Marktbericht für die neue Produktstrategie geliefert.",
   "Dein Team soll das Ergebnis direkt aus der Copilot-Antwort heraus gemeinsam weiterbearbeiten und ergänzen."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Im Marketing-Szenario der Microsoft Scenario Library wird das Researcher-Ergebnis nach Pages exportiert, damit das Team gemeinsam daran arbeiten kann (Szenario mit Microsoft-365-Copilot-Lizenz). Copilot Pages macht aus einer Copilot-Antwort eine bearbeitbare, teilbare Seite. Analyst ist im selben Szenario für die Auswertung von Markttrends vorgesehen, nicht für gemeinsames Redigieren, und Copilot Search findet Inhalte, statt sie zur Zusammenarbeit bereitzustellen.",
  "why": [
   "Pages verwandelt die Antwort in eine gemeinsame, bearbeitbare Seite für das Team.",
   "Analyst ist der Ort, an dem Teams Texte gemeinsam redigieren.",
   "Copilot Search speichert Antworten als gemeinsame Dokumente."
  ],
  "reviewReason": null
 },
 "enduser-alarm-overshare-201": {
  "product": "Verantwortungsvolle Nutzung",
  "question": "Kontroll-Alarm: Was steckt dahinter?",
  "clues": [
   "Du fragst Copilot nach Budgetzahlen. In der Antwort taucht eine Gehaltsliste der Personalabteilung auf, die eigentlich nicht für dich bestimmt ist."
  ],
  "answers": [
   "Copilot hat nichts umgangen: Die Datei ist für dich freigegeben (Oversharing) – nicht weiterverwenden und Besitzer oder IT informieren",
   "Copilot hat deine Berechtigungen umgangen – ein Fehler von Copilot",
   "Die Websuche hat die Liste gefunden – einfach die Websuche ausschalten",
   "Kein Problem: Was Copilot zeigt, darfst du automatisch auch weiterverwenden"
  ],
  "explanation": "Copilot fasst nur Inhalte zusammen, auf die du bereits Zugriff hast. Taucht etwas Vertrauliches auf, ist die Datei zu weit freigegeben – Copilot macht dieses Oversharing nur sichtbar. Die Lösung liegt bei Freigaben und Zugriffssteuerung, die Besitzer oder IT bereinigen; das Ausschalten der Websuche hilft nicht, denn interne Dateien stammen nicht aus dem Web.",
  "why": [
   "Copilot respektiert Berechtigungen; das Problem ist eine zu weite Freigabe der Datei.",
   "Copilot kann bei Bedarf Leserechte selbstständig erweitern.",
   "Interne Gehaltslisten gelangen über die Bing-Websuche in Copilot-Antworten."
  ],
  "reviewReason": null
 },
 "enduser-odd-cowork-201": {
  "product": "Copilot Cowork",
  "question": "Wer passt nicht? Was kann Copilot Cowork nicht?",
  "clues": [
   "Drei Aufträge kann Cowork laut Dokumentation erledigen, einer ist bewusst ausgeschlossen."
  ],
  "answers": [
   "Einen Projektordner samt Dateien in SharePoint löschen",
   "Eine bestehende Excel-Datei in SharePoint direkt bearbeiten",
   "Jeden Freitag automatisch einen Wochenbericht erstellen",
   "Einen früheren Copilot-Chat als Kontext für eine neue Aufgabe nutzen"
  ],
  "explanation": "Cowork kann laut den häufigen Fragen keine Dateien oder Ordner in OneDrive oder SharePoint löschen – das ist eine bewusste Einschränkung. Bestehende Word-, Excel- und PowerPoint-Dateien bearbeitet es dagegen direkt am Speicherort, wobei der Versionsverlauf erhalten bleibt. Zudem lassen sich Prompts planen, und frühere Chats oder Aufgaben kannst du als Kontext einbinden.",
  "why": [
   "Das Löschen von Dateien und Ordnern in OneDrive oder SharePoint ist bei Cowork ausgeschlossen.",
   "Cowork kann bestehende Office-Dateien nur lesen, nie bearbeiten.",
   "Wiederkehrende Aufgaben muss man immer mit Power Automate bauen."
  ],
  "reviewReason": null
 },
 "enduser-usecase-webtoggle-201": {
  "product": "Web Grounding",
  "question": "Welche Einstellung passt am besten?",
  "clues": [
   "Deine Organisation erlaubt die Websuche. Du willst aber, dass Copilot für deine Antworten keine Webinhalte mehr einbezieht – auch in künftigen Sitzungen und auf anderen Geräten."
  ],
  "answers": [
   "In den Einstellungen unter Personalisierung > Erweitert den Schalter „Websuche“ ausschalten",
   "Für jede Frage einen temporären Chat starten",
   "Die IT bitten, die Richtlinie „Allow web search in Copilot“ für die ganze Firma zu deaktivieren",
   "In Word und Teams die optionalen verbundenen Erfahrungen deaktivieren"
  ],
  "explanation": "Hat die IT die Websuche erlaubt, kannst du sie selbst über den Schalter unter Personalisierung > Erweitert abstellen; deine Einstellung bleibt über Sitzungen hinweg erhalten und gilt in den unterstützten Copilot-Clients und auf deinen Geräten. Die Admin-Richtlinie würde alle betreffen, obwohl nur du verzichten willst. Die optionalen verbundenen Erfahrungen in den Office-Apps haben laut Microsoft keinen Einfluss auf die Websuche, und ein temporärer Chat schaltet nur Memory aus.",
  "why": [
   "Der persönliche Websuche-Schalter wirkt dauerhaft für dich, ohne andere einzuschränken.",
   "Ein temporärer Chat schaltet automatisch auch die Websuche aus.",
   "Wer in Word die verbundenen Erfahrungen deaktiviert, stoppt damit auch die Websuche in Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-legalfiling-201": {
  "product": "Grenzen von Copilot",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Cowork soll eine rechtsverbindliche Eingabe an ein Gericht selbstständig erstellen und direkt einreichen – eine fachliche Prüfung durch einen Menschen ist nicht vorgesehen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Microsoft hält fest, dass Cowork nicht für Anwendungsfälle gedacht ist, die garantierte Genauigkeit ohne menschliche Prüfung verlangen – ausdrücklich genannt werden juristische Eingaben, medizinische Entscheidungen oder Finanztransaktionen ohne Freigabeprozess. KI-Ergebnisse sind Entwürfe. Copilot kann beim Entwurf helfen, die verbindliche Einreichung ohne Prüfung gehört aber weder zu Cowork noch zu einem selbst gebauten Workflow.",
  "why": [
   "Rechtsverbindliche Schritte ohne menschliche Prüfung liegen ausserhalb des vorgesehenen Einsatzzwecks.",
   "Cowork ist für mehrstufige Aufgaben gebaut und deshalb auch für Gerichtseingaben ohne Prüfung geeignet.",
   "Mit einem passenden Plugin darf Cowork rechtliche Eingaben ohne Kontrolle einreichen."
  ],
  "reviewReason": null
 },
 "enduser-tool-analyst-201": {
  "product": "Analyst",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du hast drei Excel-Exporte und eine CSV-Datei mit Verkaufszahlen und willst ohne Formelwissen Trends und Ausreisser je Region als gut lesbaren Bericht mit Diagrammen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Der von Microsoft gebaute Analyst-Agent führt Daten aus mehreren Dateien wie Excel und CSV zusammen, berechnet Statistiken, erkennt Trends und Ausreisser und liefert einen Bericht mit Visualisierungen – ohne dass du Datenprofi sein musst. Copilot in Excel arbeitet dagegen in einer einzelnen Arbeitsmappe, und einen eigenen Agent zu bauen wäre unnötiger Aufwand. Analyst muss in deiner Organisation freigegeben sein.",
  "why": [
   "Analyst ist genau für die Auswertung mehrerer Datendateien ohne Fachwissen gebaut.",
   "Für Daten aus mehreren Dateien muss man immer zuerst einen eigenen Agent in Copilot Studio bauen.",
   "Copilot Chat ohne Anhänge errät die Verkaufszahlen am zuverlässigsten."
  ],
  "reviewReason": null
 },
 "enduser-tool-coworkplugin-201": {
  "product": "Copilot Cowork",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Deine IT hat ein Cowork-Plugin mit Connector zum Spesensystem verteilt. Du willst, dass Copilot eine Quittung aus deinen Dateien an die passende Spesenabrechnung im Fremdsystem anhängt."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Plugins erweitern Cowork um Skills und Connectors zu externen Diensten; ein Connector kann auch Dateien aus deiner Sitzung verarbeiten, etwa eine Quittung an einen Datensatz in einem anderen System anhängen. Cowork fragt dich vor dem Ausführen um Freigabe, und die einmalige Anmeldung beim Dienst erledigst du selbst. Einen neuen Agent oder Workflow in Copilot Studio zu bauen wäre unnötig, weil die Lösung bereits verteilt ist.",
  "why": [
   "Cowork nutzt den verteilten Plugin-Connector und holt vor der Aktion deine Freigabe ein.",
   "Externe Systeme lassen sich nur mit einem selbst gebauten Workflow ansprechen.",
   "Copilot Chat kann Dateien ohne Plugin direkt in jedes Fremdsystem schreiben."
  ],
  "reviewReason": null
 },
 "enduser-tool-quickideas-201": {
  "product": "Copilot Chat",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du willst für ein Brainstorming in fünf Minuten ein paar Stichpunkte zu einem neuen Branchentrend – keinen ausführlichen Bericht, nur Denkanstösse."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Für schnelle Antworten, kurze Zusammenfassungen oder Ideen empfiehlt Microsoft Copilot Chat, das auf Tempo optimiert ist. Researcher nimmt sich für tiefe Recherchen bewusst mehr Zeit und liefert einen belegten Bericht – für ein paar Denkanstösse ist das zu viel. Cowork wäre nur nötig, wenn Copilot zusätzlich handeln soll.",
  "why": [
   "Schnelle Stichpunkte und Ideen sind die Stärke von Copilot Chat.",
   "Für jeden Branchentrend braucht es zwingend den Researcher-Bericht.",
   "Brainstorming funktioniert nur in Copilot Cowork mit mehreren Schritten."
  ],
  "reviewReason": null
 },
 "enduser-tool-weeklybriefing-201": {
  "product": "Copilot Cowork",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Jeden Montagmorgen soll aus deinem Kalender und Posteingang automatisch ein persönlicher Wochenüberblick entstehen – nur für dich, ohne dass jemand einen Ablauf baut."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "In Cowork beschreibst du einfach, was wann passieren soll – etwa eine Tagesübersicht jeden Morgen um 9 Uhr –, und Cowork richtet den geplanten Prompt ein; verwalten kannst du ihn unter Automatisierungen. Ein Workflow in Copilot Studio wäre für einen persönlichen Ablauf überdimensioniert und müsste erst gebaut werden; Copilot Chat beantwortet nur die Frage, die du gerade stellst. Cowork muss in deiner Organisation freigegeben sein und wird nutzungsbasiert abgerechnet.",
  "why": [
   "Cowork kann persönliche Prompts nach Zeitplan ausführen, ohne dass jemand etwas bauen muss.",
   "Wiederkehrende Abläufe erfordern immer einen Workflow in Copilot Studio.",
   "Copilot Chat merkt sich Wochentage und startet Antworten von selbst."
  ],
  "reviewReason": null
 },
 "enduser-tool-researcherdraft-201": {
  "product": "Researcher",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Für deine Produktstrategie brauchst du einen gründlichen, belegten Erstentwurf, der /Strategie-Vorlage.docx als Vorlage nutzt und zwei Präsentationen sowie die Marktanalyse einbezieht. Versenden oder planen musst du nichts."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Im IT-Szenario der Microsoft Scenario Library wird genau dieser Schritt mit Researcher gelöst: Der Agent nutzt ein Dokument als Vorlage, bezieht weitere Dateien ein und liefert einen durchdachten Entwurf (Szenario mit Microsoft-365-Copilot-Lizenz). Weil keine Aktionen wie Versand oder Termine nötig sind, braucht es kein Cowork, und einen eigenen Agent musst du für diese Aufgabe nicht bauen.",
  "why": [
   "Researcher erstellt tiefgehende, belegte Entwürfe aus mehreren Quellen – ohne zusätzliche Aktionen.",
   "Sobald mehr als eine Datei beteiligt ist, muss man einen eigenen Agent bauen.",
   "Strategiedokumente darf Copilot grundsätzlich nicht entwerfen."
  ],
  "reviewReason": null
 },
 "maker-starterprompts-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin weder Wissensquelle noch Anweisung, sondern eher eine Einladung.",
   "Ich zeige anderen, welche Szenarien ein Agent typischerweise abdeckt.",
   "Ich bestehe jeweils aus einem Namen und einer Beschreibung – eine Mindestanzahl von mir gibt es nicht.",
   "Im Testbereich startest du mit einem Klick auf mich direkt eine Unterhaltung."
  ],
  "answers": [
   "Agent-Beschreibung",
   "Starter-Prompts",
   "Anweisungen",
   "Willkommensnachricht"
  ],
  "explanation": "Starter-Prompts helfen anderen zu erkennen, wofür dein Agent gedacht ist; jeder hat einen Namen und eine Beschreibung, und im Testbereich lösen sie per Klick eine Unterhaltung aus. Die Agent-Beschreibung hilft dagegen vor allem dem Sprachmodell zu erkennen, wann der Agent passt, und Anweisungen steuern sein Verhalten – beide startet man nicht per Klick.",
  "why": [
   "Starter-Prompts machen typische Einsatzszenarien sichtbar und starten per Klick ein Gespräch.",
   "Starter-Prompts legen fest, aus welchen Dateien der Agent antworten darf.",
   "Starter-Prompts sind Pflicht: Ohne mindestens drei lässt sich ein Agent nicht erstellen."
  ],
  "reviewReason": null
 },
 "maker-tryit-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein geschützter Probelauf, bevor andere mit deinem Agent sprechen.",
   "Ich werde erst freigeschaltet, wenn Name, Beschreibung und Anweisungen vorhanden sind.",
   "Ich verhalte mich wie der fertige Agent – nur Prompts teilen, Feedback geben oder andere Agents per @ erwähnen geht bei mir nicht.",
   "Mit „Neuer Chat“ zeige ich die vorgeschlagenen Prompts erneut an."
  ],
  "answers": [
   "Bereich „Configure“",
   "Evaluations in Copilot Studio",
   "Testbereich „Try it“",
   "Agent Store"
  ],
  "explanation": "Im Testbereich „Try it“ prüfst du deinen Agent schon während des Erstellens; er folgt dort denselben Anweisungen wie später im Einsatz. Verfügbar ist er erst mit Name, Beschreibung und Anweisungen, und Funktionen wie Prompts teilen oder @-Erwähnungen gibt es erst nach dem Erstellen. Der Bereich „Configure“ dient dagegen zum Bearbeiten der Felder, nicht zum Chatten.",
  "why": [
   "Im Testbereich chattest du probeweise mit dem Agent, der bereits deinen Anweisungen folgt.",
   "Der Testbereich ist eine automatische Qualitätsmessung mit Testsets und Bewertungsregeln.",
   "Der Testbereich ist der Ort, an dem andere den Agent finden und hinzufügen."
  ],
  "reviewReason": null
 },
 "maker-codeinterpreter-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Fähigkeit deines Agents, keine Wissensquelle.",
   "Ich löse komplexe mathematische Aufgaben und analysiere Daten.",
   "Aus Zahlen mache ich Visualisierungen wie Balken- oder Kreisdiagramme.",
   "In Agent Builder schaltest du mich über „Dokumente, Diagramme und Code erstellen“ ein."
  ],
  "answers": [
   "Bildgenerator",
   "Analyst",
   "Copilot in Excel",
   "Code Interpreter"
  ],
  "explanation": "Der Code Interpreter ist eine Fähigkeit, die du deinem Agent in Agent Builder hinzufügst: Er rechnet, analysiert Daten und erzeugt Diagramme. Der Bildgenerator erstellt dagegen Bilder aus Prompts, und Analyst oder Copilot in Excel sind eigenständige Copilot-Erlebnisse statt eines Schalters in deinem Agent.",
  "why": [
   "Der Code Interpreter ist die Agent-Fähigkeit für Berechnungen, Datenanalyse und Diagramme.",
   "Der Code Interpreter ist eine Wissensquelle, die Excel-Dateien aus SharePoint einliest.",
   "Der Code Interpreter erzeugt vor allem Bilder und Illustrationen aus Text."
  ],
  "reviewReason": null
 },
 "maker-peopledata-001": {
  "product": "Wissensquellen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Wissensquelle über Menschen, nicht über Dokumente.",
   "Ich kenne Namen, Funktionen, Fähigkeiten und Berichtslinien.",
   "Für Agents von Erstellenden mit Microsoft-365-Copilot-Lizenz bin ich standardmässig eingeschaltet.",
   "Ein eigener Schalter im Konfigurationsbereich schaltet mich ab und wieder ein."
  ],
  "answers": [
   "Teams-Chats und -Besprechungen",
   "Personendaten",
   "Copilot Connectors",
   "Outlook-E-Mails"
  ],
  "explanation": "Personendaten liefern öffentliche Profilinformationen wie Name, Position, Fähigkeiten und Organisationsbeziehungen; bei Agents von Erstellenden mit Microsoft-365-Copilot-Lizenz sind sie standardmässig aktiv und lassen sich per Schalter deaktivieren. Copilot Connectors bringen dagegen Inhalte aus externen Systemen wie Tickets oder Wissensartikeln und müssen zuerst von der Administration aktiviert werden. Die Verfügbarkeit hängt von deiner Lizenz ab.",
  "why": [
   "Personendaten ergänzen Antworten um Profil- und Organisationsinfos und sind mit Copilot-Lizenz standardmässig aktiv.",
   "Personendaten sind eine Connector-Quelle, die die Administration für jeden Agent einzeln freischalten muss.",
   "Personendaten geben dem Agent Zugriff auf private Kalender und Postfächer aller Mitarbeitenden."
  ],
  "reviewReason": null
 },
 "maker-embeddedfiles-001": {
  "product": "Wissensquellen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich komme direkt von deinem Gerät, nicht aus einer Bibliothek.",
   "Einzelne Dateien nehme ich an, ganze Ordner nicht – und höchstens 20 Stück pro Agent.",
   "Ich werde in der Standard-Geografie des Tenants gespeichert, nicht am bevorzugten Datenstandort der Person.",
   "Passwortgeschützte Dateien oder solche mit doppelter Schlüsselverschlüsselung kann ich nicht als Wissen nutzen."
  ],
  "answers": [
   "SharePoint-Dateien als Wissensquelle",
   "Eingebettete (hochgeladene) Dateien",
   "OneDrive-Dateien als Wissensquelle",
   "Copilot Connectors"
  ],
  "explanation": "Dateien, die du vom Gerät hochlädst, werden als eingebettete Inhalte Teil des Agents: maximal 20 Einzeldateien, gespeichert in der Standard-Geografie des Tenants, ohne Unterstützung für Passwortschutz oder Double Key Encryption. SharePoint-Dateien (bis 100 pro Agent) und OneDrive-Dateien (bis 50) bleiben dagegen an ihrem Ort und werden nur referenziert, nicht eingebettet.",
  "why": [
   "Hochgeladene Dateien werden in den Agent eingebettet – mit eigenen Grenzen wie maximal 20 Dateien.",
   "Hochgeladene Dateien bleiben in OneDrive und werden dort nur verlinkt.",
   "Hochgeladene Dateien werden am bevorzugten Datenstandort jeder Person gespeichert, die den Agent nutzt."
  ],
  "reviewReason": null
 },
 "maker-copilotconnectors-001": {
  "product": "Wissensquellen",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bringe Wissen aus Systemen ausserhalb von Microsoft 365 in deinen Agent.",
   "Typisch für mich sind Kundenkonten, Störungstickets oder Wissensartikel.",
   "Bevor du mich auswählen kannst, muss die Administration mich im Microsoft 365 Admin Center aktivieren.",
   "Bei manchen von mir grenzt du das Wissen auf ein Projekt, einen Bereich oder einen Ordner ein."
  ],
  "answers": [
   "Copilot Connectors",
   "Power-Platform-Connectors für Aktionen",
   "Websites als Wissensquelle",
   "Agent Flows"
  ],
  "explanation": "Copilot Connectors machen Inhalte aus externen Systemen wie ServiceNow, Jira oder Confluence für Agents als Wissen nutzbar; Admins müssen sie zuerst im Microsoft 365 Admin Center einrichten, und einige lassen sich auf ein Attribut wie Projekt oder Bereich eingrenzen. Power-Platform-Connectors für Aktionen bietet Agent Builder dagegen nicht – dafür kopierst du den Agent nach Copilot Studio.",
  "why": [
   "Copilot Connectors liefern Wissen aus externen Systemen, das die Administration vorher aktiviert hat.",
   "Copilot Connectors lassen den Agent Datensätze im Fremdsystem anlegen und ändern.",
   "Copilot Connectors kann jede Erstellerin ohne Admin-Freigabe mit beliebigen Systemen verbinden."
  ],
  "reviewReason": null
 },
 "maker-spagent-001": {
  "product": "SharePoint",
  "question": "Wer bin ich?",
  "clues": [
   "Ich entstehe dort, wo deine Dokumente liegen.",
   "Mich erstellen kann nur, wer auf der Site Bearbeitungsrechte hat.",
   "Du startest mich über die Befehlsleiste einer Bibliothek oder Liste oder per Rechtsklick auf ausgewählte Dateien.",
   "Die gewählten Dateien oder Ordner werden mein anfänglicher Wissensbereich – ausgebaut werde ich im Agent Builder."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Studio",
   "Agent in SharePoint",
   "Copilot Pages"
  ],
  "explanation": "Mit Bearbeitungsrechten erstellst du direkt aus einer Bibliothek, Liste oder Dateiauswahl einen eigenen Agent in SharePoint; die Auswahl wird sein anfänglicher Bereich, ausgebaut wird er im Agent Builder von Microsoft 365 Copilot. Er antwortet nur aus Quellen, auf die die fragende Person Zugriff hat; Voraussetzung ist eine Copilot-Lizenz oder Pay-as-you-go-Abrechnung. Copilot Search würde Inhalte nur finden, aber keinen zugeschnittenen Agent mit eigenen Quellen und eigenem Verhalten anlegen.",
  "why": [
   "Ein Agent in SharePoint entsteht aus ausgewählten Site-Inhalten und braucht Bearbeitungsrechte.",
   "Ein Agent in SharePoint kann jede Site-Besucherin ohne Bearbeitungsrechte erstellen.",
   "Ein Agent in SharePoint antwortet auch aus Dateien, auf die die fragende Person keinen Zugriff hat."
  ],
  "reviewReason": null
 },
 "maker-orgcatalog-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich mache einen Agent in der ganzen Organisation auffindbar.",
   "Bevor ich wirke, prüft eine Administratorin den Agent im Microsoft 365 Admin Center.",
   "Nach der Genehmigung erscheint der Agent im Agent Store unter „Built by your org“.",
   "Meine Version verwaltet danach die Administration – die geteilte Version verwaltest weiterhin du."
  ],
  "answers": [
   "Organisationsweite Freigabe für Chatzugriff",
   "Teilen per Chat-Link",
   "Einreichung im Organisationskatalog",
   "Kopie nach Copilot Studio"
  ],
  "explanation": "Reichst du deinen Agent im Organisationskatalog ein, prüft ihn die Administration im Microsoft 365 Admin Center und stellt ihn nach Genehmigung im Agent Store unter „Built by your org“ bereit; diese Version verwaltet danach die Administration. Die organisationsweite Freigabe für Chatzugriff macht den Agent dagegen ohne Admin-Prüfung im Agent Store sichtbar und bleibt ganz in deiner Hand – sofern die Administration diese Option nicht eingeschränkt hat.",
  "why": [
   "Die Einreichung im Organisationskatalog führt über eine Admin-Prüfung in den Bereich „Built by your org“.",
   "Die Einreichung im Organisationskatalog veröffentlicht den Agent sofort und ohne Prüfung für alle.",
   "Nach der Einreichung kannst du die geteilte Version deines Agents nicht mehr bearbeiten."
  ],
  "reviewReason": null
 },
 "maker-chatuser-001": {
  "product": "Agent Builder",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Rolle im Teilen-Dialog deines Agents.",
   "Ich darf mit dem Agent chatten, aber nichts bearbeiten oder weiterteilen.",
   "Fügst du eine Gruppe hinzu, landet sie immer bei mir – nie als Besitzerin.",
   "Agents, die so mit mir geteilt sind, erscheinen nicht in der Liste „My agents“."
  ],
  "answers": [
   "Besitzer („Can edit“)",
   "Chat-Benutzer („Can chat“)",
   "Site-Mitglied mit Bearbeitungsrechten",
   "Site-Besucher"
  ],
  "explanation": "Im Teilen-Dialog von Agent Builder gibt es zwei Rollen: Chat-Benutzer dürfen nur mit dem Agent interagieren, Besitzer („Can edit“) dürfen ihn bearbeiten, teilen und verwalten. Gruppen können nur als Chat-Benutzer hinzugefügt werden; Besitzrechte vergibst du an einzelne Personen. Site-Rollen wie Besucher oder Mitglied gehören dagegen zu den SharePoint-Berechtigungen, nicht zum Teilen-Dialog des Agents.",
  "why": [
   "Chat-Benutzer können den Agent nutzen, aber nicht ändern – und Gruppen gibt es nur in dieser Rolle.",
   "Chat-Benutzer haben dieselben Rechte wie Besitzer, sehen aber die Anweisungen nicht.",
   "Chat-Benutzer ist eine SharePoint-Rolle, die automatisch Zugriff auf alle Wissensquellen gibt."
  ],
  "reviewReason": null
 },
 "maker-template-reuse-001": {
  "product": "Agent Builder",
  "question": "Bauen oder nutzen: Wie startest du am schnellsten?",
  "clues": [
   "Das HR-Team möchte, dass Mitarbeitende sofort Antworten zu Ferienguthaben und Spesenrichtlinien erhalten – direkt aus den eigenen Unterlagen."
  ],
  "answers": [
   "Einen Agent komplett neu in Copilot Studio mit Themen aufbauen",
   "Eine vorgefertigte Vorlage wie „My Company Policy“ in Agent Builder nutzen und anpassen",
   "Eine eigene Power App mit Dataverse-Tabelle für Fragen entwickeln",
   "Copilot Chat nutzen und die Richtlinien jedes Mal neu hochladen"
  ],
  "explanation": "Microsoft empfiehlt, mit einer vorgefertigten, unternehmenstauglichen Vorlage zu starten und sie in Agent Builder an die eigene Organisation anzupassen; „My Company Policy“ beantwortet genau Fragen zu Ferien, Spesen und HR aus den eigenen Dokumenten. Ein Neubau in Copilot Studio würde Aufwand für etwas erzeugen, das als Vorlage schon existiert, und Copilot Chat mit wiederholtem Hochladen wäre nicht wiederverwendbar.",
  "why": [
   "Vorlagen sind bewährt und lassen sich in Agent Builder schnell an die eigenen Quellen anpassen.",
   "Vorlagen lassen sich nicht anpassen, deshalb muss man für eigene Richtlinien immer neu bauen.",
   "HR-Fragen erfordern immer Copilot Studio, weil Agent Builder keine Dokumente nutzen kann."
  ],
  "reviewReason": null
 },
 "maker-sitecopilot-001": {
  "product": "SharePoint",
  "question": "Bauen oder nutzen: Brauchst du dafür einen eigenen Agent?",
  "clues": [
   "Dein Team möchte einfach Fragen zu den Inhalten der eigenen SharePoint-Site stellen und Dokumente zusammenfassen lassen – ohne besonderen Ton und ohne zusätzliche Sites."
  ],
  "answers": [
   "Einen eigenen Agent in SharePoint mit allen Bibliotheken als Quellen erstellen",
   "Einen Agent in Copilot Studio bauen und auf der Site veröffentlichen",
   "Einen Agent in Agent Builder erstellen und alle Site-Dateien hochladen",
   "Copilot in SharePoint nutzen, das auf jeder Site bereits vorhanden ist"
  ],
  "explanation": "Jede SharePoint-Site bringt Copilot in SharePoint mit, das Site-Inhalte zusammenfasst und Fragen dazu beantwortet – für Personen mit Copilot-Lizenz oder bei aktivierter Pay-as-you-go-Abrechnung. Einen eigenen Agent lohnt es sich erst zu erstellen, wenn du Wissensbereich, Identität oder Verhalten anpassen willst, etwa mit zusätzlichen Sites oder einem bestimmten Ton. Ein Copilot-Studio-Projekt wäre hier unnötiger Aufwand.",
  "why": [
   "Für allgemeine Fragen zur eigenen Site reicht das bereits vorhandene Copilot in SharePoint.",
   "Ohne eigenen Agent kann Copilot keine Fragen zu Inhalten einer SharePoint-Site beantworten.",
   "Für SharePoint-Inhalte braucht es immer Copilot Studio, weil nur dort Sites als Quelle möglich sind."
  ],
  "reviewReason": null
 },
 "maker-decide-onboarding-001": {
  "product": "Agent Builder",
  "question": "Entscheide dich: Womit baust du diesen Agent?",
  "clues": [
   "Ein Onboarding-Agent soll Neueinsteigenden aus fünf Abteilungen Fragen aus freigegebenen Onboarding-Unterlagen beantworten.",
   "Aktionen, Workflows und ein externer Kanal sind nicht nötig."
  ],
  "answers": [
   "Copilot Studio – weil mehrere Abteilungen beteiligt sind",
   "Copilot Studio mit Entwicklungs-, Test- und Produktionsumgebung",
   "Agent Builder – teilen und bei Bedarf im Organisationskatalog einreichen",
   "Je einen eigenen Agent in SharePoint pro Abteilung"
  ],
  "explanation": "Laut Microsoft entscheidest du nach benötigten Fähigkeiten und Betriebsmodell, nicht allein nach der Grösse des Publikums: Reichen Anweisungen und unterstützte Wissensquellen, startest du mit Agent Builder, der auch die Verteilung über Teilen und den Organisationskatalog unterstützt. Copilot Studio wäre bei externen Kanälen, Aktionen mit externen Diensten, Workflow-Logik oder getrennten Umgebungen angezeigt – nichts davon ist hier gefragt.",
  "why": [
   "Mehrere Abteilungen allein sind kein Grund für Copilot Studio – Wissen plus Anweisungen genügen.",
   "Sobald mehr als ein Team einen Agent nutzt, ist Copilot Studio Pflicht.",
   "Agent-Builder-Agents können nur von der Person genutzt werden, die sie erstellt hat."
  ],
  "reviewReason": null
 },
 "maker-decide-external-001": {
  "product": "Copilot Studio",
  "question": "Entscheide dich: Welches Werkzeug passt?",
  "clues": [
   "Ein Kundenservice-Agent soll auf der öffentlichen Firmenwebsite laufen, Supportfälle mit dem Servicesystem verknüpfen und bei Bedarf an einen Menschen eskalieren."
  ],
  "answers": [
   "Agent Builder mit organisationsweiter Freigabe",
   "Agent in SharePoint auf der Intranet-Startseite",
   "Copilot Chat mit Websuche",
   "Copilot Studio"
  ],
  "explanation": "Externe Kanäle wie eine kundenseitige Website, die Integration in Servicesysteme und die Eskalation an Menschen sind genau die Fälle, für die Microsoft Copilot Studio empfiehlt. Agent Builder richtet sich an Nutzende innerhalb der Organisation und unterstützt keine Aktionen mit externen Diensten; auch eine organisationsweite Freigabe macht daraus keinen öffentlichen Website-Agent.",
  "why": [
   "Externer Kanal plus Systemintegration und Eskalation sprechen klar für Copilot Studio.",
   "Agent Builder kann per organisationsweiter Freigabe auch auf öffentlichen Websites eingebunden werden.",
   "Für Kundenservice genügt Copilot Chat, weil die Websuche Supportfälle findet."
  ],
  "reviewReason": null
 },
 "maker-odd-copystudio-001": {
  "product": "Copilot Studio",
  "question": "Wer passt nicht? Was wird beim Kopieren nach Copilot Studio NICHT automatisch übernommen?",
  "clues": [
   "Du nutzt in Agent Builder die Funktion „Copy to Copilot Studio“. Drei Dinge landen automatisch in der Kopie, eines musst du neu einrichten."
  ],
  "answers": [
   "Anweisungen und vorgeschlagene Prompts",
   "SharePoint-Dateien, -Ordner und -Sites als Wissen",
   "Vom Gerät hochgeladene (eingebettete) Dateien",
   "Als Wissen hinzugefügte Websites"
  ],
  "explanation": "Beim Kopieren übernimmt Copilot Studio Name, Beschreibung, Anweisungen, vorgeschlagene Prompts, Symbol sowie SharePoint- und Website-Wissen. Eingebettete Dateien musst du in Copilot Studio erneut hochladen; auch Copilot Connectors, Teams- und E-Mail-Wissen richtest du dort neu ein. Die Kopie ist zudem ein Schnappschuss: Spätere Änderungen am Original wirken sich nicht auf sie aus.",
  "why": [
   "Eingebettete Dateien werden nicht mitkopiert und müssen in Copilot Studio neu hochgeladen werden.",
   "Anweisungen gehen beim Kopieren verloren und müssen neu geschrieben werden.",
   "Die Kopie bleibt mit dem Original synchronisiert, deshalb wird alles automatisch übernommen."
  ],
  "reviewReason": null
 },
 "maker-prompt-instructions-001": {
  "product": "Anweisungen",
  "question": "Welcher Prompt repariert den schwachen Prompt am besten?",
  "clues": [
   "Schwache Agent-Anweisungen: „Beantworte Fragen zu Spesen. Die restlichen Regeln stehen in der Datei ‚Agent-Regeln.docx‘ in SharePoint – halte dich daran.“"
  ],
  "answers": [
   "„Beantworte Fragen zu Spesen. Lies vor jeder Antwort ‚Agent-Regeln.docx‘ und ‚Agent-Regeln-Teil2.docx‘, damit das Zeichenlimit reicht.“",
   "„Vermeide falsche Antworten, sei nicht zu ausführlich und erfinde nichts.“",
   "„Zweck: Beantworte Fragen zum Spesenreglement 2026 anhand des gleichnamigen SharePoint-Dokuments. Regeln: Antworte freundlich in höchstens fünf Aufzählungspunkten, nenne den Abschnitt und sage klar, wenn etwas fehlt – verweise dann an die Buchhaltung.“",
   "„Beantworte Fragen zu Spesen. Die Regeln stehen in ‚Agent-Regeln.docx‘ – die Datei liegt jetzt in einem Ordner, den nur ich bearbeiten kann.“"
  ],
  "explanation": "Microsoft rät ausdrücklich davon ab, Anweisungen in SharePoint-Dokumente oder andere Wissensquellen auszulagern: Solche Inhalte gelten nicht als vertrauenswürdige Anweisungen, können zur Laufzeit gekürzt oder blockiert werden, und wer das Dokument bearbeiten kann, verändert das Verhalten des Agents. Gute Anweisungen stehen direkt im Anweisungsfeld, sind klar gegliedert und legen Ton, Umfang und den Umgang mit fehlenden Informationen fest. Die Variante „Vermeide …“ sagt nur, was der Agent nicht tun soll, statt was er tun soll.",
  "why": [
   "Anweisungen gehören ins Anweisungsfeld – gegliedert, mit Ton, Format und Verhalten bei Lücken.",
   "Anweisungen in SharePoint-Dateien auszulagern ist ein guter Trick gegen das Zeichenlimit.",
   "Ein Agent wird am zuverlässigsten, wenn man ihm vor allem sagt, was er nicht tun soll."
  ],
  "reviewReason": null
 },
 "maker-myth-onlysources-001": {
  "product": "Wissensquellen",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wenn ich beim Agent die Einstellung ‚Nur angegebene Quellen verwenden‘ aktiviere, antwortet er garantiert nie mehr aus allgemeinem KI-Wissen.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Mythos: Die Einstellung priorisiert die ausgewählten Quellen, blockiert allgemeines Wissen aber nicht. Der Agent sucht zuerst in deinen Quellen, kann für vollständige Antworten aber auf breiteres Wissen zurückgreifen. Prüfe deshalb wichtige Antworten und stelle sicher, dass alle Nutzenden Zugriff auf die Quellen haben – sonst fehlen ihnen genau diese Inhalte.",
  "why": [
   "Die Einstellung setzt eine Priorität, ist aber keine harte Sperre für allgemeines Wissen.",
   "Die Einstellung schaltet das Sprachmodell vollständig ab und liefert nur noch Dokumentzitate.",
   "Die Einstellung sorgt dafür, dass auch Personen ohne Zugriff die Quellinhalte sehen."
  ],
  "reviewReason": null
 },
 "maker-myth-siteshare-001": {
  "product": "Agent Builder",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Wenn ich meinen Agent mit Kolleginnen teile und eine von ihnen keinen Zugriff auf eine der SharePoint-Wissensquellen hat, fliessen Inhalte aus dieser Quelle nicht in ihre Antworten ein.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Fakt: Der Agent respektiert die Berechtigungen und Vertraulichkeitsstufen der Person, die fragt – fehlt ihr der Zugriff auf eine Quelle, lässt er deren Inhalte bei der Antwort weg. Ein verbreiteter Irrtum ist, dass der Agent im Namen der Erstellerin sucht oder das Teilen automatisch die ganze Site freigibt; automatisch mitgeteilt werden höchstens die ausdrücklich hinzugefügten Dateien und Ordner, Site-Zugriff vergibt die Site-Administration.",
  "why": [
   "Der Agent prüft bei jeder Antwort die Berechtigungen der fragenden Person, nicht die der Erstellerin.",
   "Wer den Agent nutzen darf, sieht automatisch alle Inhalte seiner Wissensquellen.",
   "Beim Teilen erhalten alle automatisch Zugriff auf die ganze hinzugefügte SharePoint-Site."
  ],
  "reviewReason": null
 },
 "maker-nba-preparing-001": {
  "product": "Wissensquellen",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Du hast eben neue PDF-Richtlinien in die SharePoint-Bibliothek deines Agents geladen. Im Testbereich antwortet der Agent noch ohne die neuen Inhalte – im Wissensbereich steht neben den Dateien „Preparing“."
  ],
  "answers": [
   "Den Agent löschen und mit denselben Quellen neu erstellen",
   "Die PDFs zusätzlich vom Gerät hochladen, damit sie sofort wirken",
   "Einige Minuten warten, bis die Quelle bereit ist, und dann mit einer gezielten Frage erneut testen",
   "Den Agent nach Copilot Studio kopieren"
  ],
  "explanation": "Neu hochgeladene SharePoint- und OneDrive-Inhalte brauchen einige Minuten, bis der Agent sie nutzen kann; solange steht „Preparing“ daneben. Testen kannst du währenddessen, die neuen Dateien fliessen aber erst danach in Antworten ein – prüfe dann mit einer Frage, deren Antwort in den neuen Dateien steht. Löschen oder doppelt hochladen würde nur Mehraufwand und doppelte Quellen erzeugen.",
  "why": [
   "„Preparing“ zeigt: Die Quelle ist noch nicht bereit – warten und gezielt nachtesten.",
   "„Preparing“ bedeutet, dass die Dateien abgelehnt wurden und der Agent neu erstellt werden muss.",
   "Nur eingebettete Dateien werden sofort genutzt, deshalb sollte man alles zusätzlich hochladen."
  ],
  "reviewReason": null
 },
 "maker-alarm-embedded-001": {
  "product": "Wissensquellen",
  "question": "Kontroll-Alarm: Wo liegt das Risiko?",
  "clues": [
   "Ein Ersteller lädt eine Excel-Datei mit Lohndaten vom Laptop direkt als Wissen in seinen Team-Agent hoch und teilt den Agent mit 40 Personen. In SharePoint dürfen nur drei davon die Originaldatei öffnen."
  ],
  "answers": [
   "Kein Risiko: Der Agent prüft auch bei hochgeladenen Dateien für jede Person die SharePoint-Rechte",
   "Das einzige Problem: Excel-Dateien lassen sich gar nicht als Wissen hochladen",
   "Kein Risiko, weil hochgeladene Dateien nur für den Ersteller sichtbar bleiben",
   "Wer den Agent nutzen darf, erhält Antworten aus der hochgeladenen Datei – die ursprünglichen Dateirechte schützen hier nicht"
  ],
  "explanation": "Bei vom Gerät hochgeladenen Dateien gilt: Jede Person mit Zugriff auf den Agent hat auch Zugriff auf deren Inhalt – die Rechte der Originaldatei in SharePoint spielen keine Rolle. Schützen kann höchstens ein Vertraulichkeitslabel, denn ohne Extraktionsrechte für das Label lässt sich der Agent nicht nutzen. Referenzierte SharePoint-Dateien respektieren dagegen die Berechtigungen der fragenden Person; sensible Daten gehören deshalb nicht als Upload in breit geteilte Agents.",
  "why": [
   "Eingebettete Inhalte stehen allen offen, die den Agent nutzen dürfen – unabhängig von den Originalrechten.",
   "Hochgeladene Dateien übernehmen automatisch die Berechtigungen der SharePoint-Kopie.",
   "Excel-Dateien werden beim Hochladen ignoriert, deshalb gibt es kein Datenrisiko."
  ],
  "reviewReason": null
 },
 "maker-usecase-splist-001": {
  "product": "Wissensquellen",
  "question": "Welches Vorgehen eignet sich am besten?",
  "clues": [
   "Dein Agent soll Fragen zu offenen Aufgaben aus einer SharePoint-Liste beantworten. Du hast die ganze Site als Wissensquelle hinzugefügt – trotzdem kennt der Agent die Listeneinträge nicht."
  ],
  "answers": [
   "Weitere Sites hinzufügen, damit der Agent mehr Kontext hat",
   "Die Anhänge der Listeneinträge als Wissensquelle markieren",
   "„Alle Websites durchsuchen“ einschalten",
   "Die Liste selbst als Wissensquelle hinzufügen – über die Auswahl oder ihren Direktlink, nicht über eine gefilterte Ansicht"
  ],
  "explanation": "Eine SharePoint-Site als Quelle schliesst ihre Listen nicht ein; die Liste musst du gezielt auswählen – über die Auswahl oder ihren direkten Link ohne Abfrageparameter, nicht über eine gefilterte oder gruppierte Ansicht. Pro Agent ist eine Liste mit bis zu 20 000 Einträgen möglich. Listenanhänge werden gar nicht indexiert, und die Websuche bringt keine internen Listendaten.",
  "why": [
   "Listen gehören nicht automatisch zur Site-Quelle und müssen einzeln hinzugefügt werden.",
   "Je mehr Sites der Agent kennt, desto eher findet er auch die Listeneinträge.",
   "Listeninhalte werden über die Anhänge der Einträge indexiert."
  ],
  "reviewReason": null
 },
 "maker-tool-personal-001": {
  "product": "Agent Builder",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Du möchtest ohne Programmierkenntnisse in wenigen Minuten einen eigenen Agent, der dir immer wieder hilft, einen Entwicklungsplan zu deiner Rolle und deinen Zielen zu erstellen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Agent Builder in Microsoft Copilot ist genau dafür gemacht: Unter „Agents“ wählst du „New Agent“, beschreibst in natürlicher Sprache, was der Agent tun soll, oder startest mit einer Vorlage – ganz ohne Code. Copilot Chat würde dir einmalig helfen, aber keinen wiederverwendbaren, zugeschnittenen Agent anlegen; Copilot Studio wäre für diesen einfachen Fall überdimensioniert.",
  "why": [
   "Agent Builder erstellt aus einer Beschreibung in Minuten einen wiederverwendbaren Agent ohne Code.",
   "Für jeden eigenen Agent braucht es Copilot Studio und Programmierkenntnisse.",
   "Ein persönlicher Agent lässt sich nur aus einer Vorlage, nie per Beschreibung erstellen."
  ],
  "reviewReason": null
 },
 "maker-tool-alm-001": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Dein FAQ-Agent aus Agent Builder läuft gut. Jetzt verlangt die IT Versionierung, eine Testumgebung vor der Produktion, Rollback-Möglichkeiten und detaillierte Nutzungsanalysen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Versionierung, gestaffelte Bereitstellung, Rollback, getrennte Entwicklungs-, Test- und Produktionsumgebungen sowie Analyse-Dashboards bietet Copilot Studio, nicht Agent Builder. Mit „Copy to Copilot Studio“ musst du den Agent nicht neu bauen (Voraussetzung: Copilot-Studio- oder Microsoft-365-Copilot-Lizenz). Die Kopie ist aber ein Schnappschuss, den du vor der Veröffentlichung testen solltest.",
  "why": [
   "Lebenszyklus-Management, Umgebungen und Analysen sind Stärken von Copilot Studio.",
   "Agent Builder bietet bereits eigene Entwicklungs-, Test- und Produktionsumgebungen.",
   "Für Versionierung muss man den Agent komplett neu programmieren."
  ],
  "reviewReason": null
 },
 "maker-tool-mainagent-001": {
  "product": "Agents",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Die Site-Besitzerin eures Projekts hat einen Projekt-Agent mit allen relevanten Quellen als Haupt-Agent der Site festgelegt. Du willst wissen, welcher Meilenstein als Nächstes fällig ist."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Site-Besitzende können einen Agent als Haupt-Agent der Site festlegen; er öffnet sich, wenn man in der Kopfzeile das Agent-Symbol auswählt. Dieser Agent ist bereits auf die Projektquellen zugeschnitten – ihn zu nutzen ist schneller und konsistenter, als selbst einen neuen Agent in Agent Builder zu bauen.",
  "why": [
   "Ein passender, bereits eingerichteter Agent ist die schnellste und konsistenteste Lösung.",
   "Für jede Projektfrage sollte man einen eigenen Agent bauen, damit die Antworten persönlicher werden.",
   "Den Haupt-Agent einer Site darf nur die Site-Besitzerin selbst verwenden."
  ],
  "reviewReason": null
 },
 "maker-tool-medical-001": {
  "product": "Verantwortungsvolle Nutzung",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Eine Klinik möchte einen SharePoint-Agent, der Patientinnen und Patienten auf Basis interner Merkblätter verbindliche Therapieentscheidungen mitteilt."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Microsoft hält fest, dass man sich bei medizinischen, rechtlichen oder finanziellen Fragen und bei Entscheidungen in regulierten oder kritischen Umgebungen nicht auf Agents in SharePoint verlassen soll; KI-Inhalte können unvollständig, ungenau oder veraltet sein. Verbindliche Therapieentscheide gehören deshalb in fachliche Verantwortung. Ein Agent in Copilot Studio würde daran nichts ändern – höchstens könnte er Fachpersonen beim Nachschlagen unterstützen, mit Prüfung vor jedem Handeln.",
  "why": [
   "Verbindliche medizinische Entscheide sind ein Hochrisikofall, für den Agents nicht gedacht sind.",
   "Mit genug Merkblättern als Wissensquelle sind die Antworten verlässlich genug für Therapieentscheide.",
   "Mit Copilot Studio statt SharePoint wäre der Anwendungsfall unproblematisch."
  ],
  "reviewReason": null
 },
 "maker-tool-addedvalue-001": {
  "product": "Copilot Chat",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Beim Testen deines geplanten Agents „Texte kürzen“ merkst du: Er liefert dieselben Ergebnisse wie Microsoft 365 Copilot Chat ohne Agent – es gibt keine speziellen Quellen, Regeln oder Abläufe."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Microsoft empfiehlt, beim Testen eines Agents die Ergebnisse mit Microsoft 365 Copilot zu vergleichen, um sicherzustellen, dass der Agent echten Mehrwert bringt. Hat er weder eigene Wissensquellen noch besondere Anweisungen oder Abläufe, ist ein direkter Prompt in Copilot Chat die schlankere Lösung. Ein eigener Agent in Agent Builder würde nur Pflegeaufwand erzeugen, ohne bessere Antworten zu liefern.",
  "why": [
   "Ohne Mehrwert gegenüber Copilot Chat lohnt sich kein eigener Agent.",
   "Jede wiederkehrende Aufgabe sollte als eigener Agent umgesetzt werden, auch ohne Unterschied.",
   "Ein Agent liefert immer bessere Ergebnisse als Copilot Chat, weil er spezialisiert ist."
  ],
  "reviewReason": null
 },
 "maker-tool-sharedlink-001": {
  "product": "Agents",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Eine Kollegin hat dir den Link zu ihrem selbst erstellten Agent für die Produkt-Site geschickt. Du brauchst Antworten aus genau diesen Produktunterlagen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Selbst erstellte Agents in SharePoint lassen sich per Link teilen; wer den Link auswählt, öffnet den Agent direkt. Da er schon auf die Produkt-Site zugeschnitten ist, nutzt du ihn, statt in Agent Builder einen eigenen zu bauen. Beachte: Du erhältst nur Antworten aus Inhalten, für die du selbst Berechtigungen hast.",
  "why": [
   "Ein geteilter, passender Agent ist sofort nutzbar – ein Neubau wäre doppelte Arbeit.",
   "Geteilte Agents muss man zuerst nach Copilot Studio kopieren, bevor man sie nutzen kann.",
   "Über den Link erhältst du auch Antworten aus Dateien, auf die du keinen Zugriff hast."
  ],
  "reviewReason": null
 },
 "maker-orchestration-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich arbeite im Hintergrund eines Agents und entscheide, wie er auf eine Anfrage reagiert.",
   "Für eine einzige Frage kann ich mehrere Themen, Tools und Wissensquellen nacheinander kombinieren.",
   "Themen wähle ich anhand ihrer Beschreibung aus – nicht anhand von Auslösephrasen.",
   "Fehlen Angaben für ein Tool, formuliere ich die Rückfrage an die Nutzenden selbst."
  ],
  "answers": [
   "Klassische Orchestrierung",
   "Generative Orchestrierung",
   "Agent Flow",
   "Systemthema Conversational boosting"
  ],
  "explanation": "Mit generativer Orchestrierung wählt der Agent selbst die passenden Themen, Tools, Wissensquellen und anderen Agents aus – entscheidend sind vor allem deren Beschreibungen. Fehlende Eingaben fragt er automatisch nach. Die klassische Orchestrierung würde dagegen nur das eine Thema mit den ähnlichsten Auslösephrasen starten, und Rückfragen müsstest du selbst mit Fragenknoten bauen.",
  "why": [
   "Generative Orchestrierung plant anhand von Beschreibungen und kombiniert mehrere Bausteine.",
   "Klassische Orchestrierung kombiniert ebenfalls mehrere Themen pro Antwort.",
   "Ein Agent Flow entscheidet, welches Thema auf eine Chatfrage antwortet."
  ],
  "reviewReason": null
 },
 "maker-agentacademy-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Mit mir baust du keinen einzigen Agent – und trotzdem werden deine Agents besser.",
   "Du arbeitest mich in deinem eigenen Tempo durch.",
   "Ich richte mich gezielt an Ersteller in Copilot Studio.",
   "Du findest mich auf der Adoption-Seite von Copilot Studio bei den Lernressourcen."
  ],
  "answers": [
   "Microsoft Champions Community",
   "Agent Academy",
   "Service Adoption Specialist",
   "Copilot Studio Community"
  ],
  "explanation": "Die Agent Academy ist laut Microsoft-Adoption-Seite ein Trainingsprogramm im Selbststudium, das sich speziell an Ersteller in Copilot Studio richtet. Die Champions Community vernetzt dagegen Personen, die die Einführung im Unternehmen vorantreiben, und der Service Adoption Specialist weist Kompetenzen in der Einführung nach – beides ist kein Bau-Training für Agents.",
  "why": [
   "Ein Lernprogramm im Selbststudium für Copilot-Studio-Ersteller.",
   "Ein Netzwerk, in dem Champions die Einführung im Unternehmen fördern.",
   "Ein Nachweis für Fachleute der Service-Einführung."
  ],
  "reviewReason": null
 },
 "maker-escalate-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich gehöre zu den Themen, die ein Agent von Haus aus mitbringt.",
   "Ich werde aktiv, wenn jemand mitten im Gespräch mit einem Menschen sprechen möchte.",
   "Ab Werk zeige ich nur eine einfache Nachricht – du kannst einen Link zum Supportportal oder Ticketsystem ergänzen.",
   "Erst mit einem Knoten «Unterhaltung übertragen» reiche ich das Gespräch samt Verlauf an einen Engagement-Hub weiter."
  ],
  "answers": [
   "Systemthema Fallback",
   "Systemthema Start over",
   "Systemthema Escalate",
   "Systemthema Conversational boosting"
  ],
  "explanation": "Escalate ist das Systemthema für den Wunsch nach einem Menschen: Standardmässig liefert es nur eine Hinweisnachricht, die du etwa um einen Supportlink ergänzen kannst. Für eine echte Übergabe an Mitarbeitende, z. B. in Omnichannel for Customer Service, fügst du einen Knoten «Unterhaltung übertragen» hinzu. Conversational boosting würde dagegen nur Wissensquellen nach einer Antwort durchsuchen.",
  "why": [
   "Escalate fängt den Wunsch nach einem Menschen ab und kann an einen Engagement-Hub übertragen.",
   "Fallback ist das Thema, das Gespräche an Live-Mitarbeitende überträgt.",
   "Conversational boosting verbindet Nutzende automatisch mit dem Support."
  ],
  "reviewReason": null
 },
 "maker-solutions-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Behälter – man nennt mich auch den «Träger» deiner Agents.",
   "Jeder neue Agent landet automatisch in mir, zuerst in einer Standardvariante.",
   "Willst du einen Agent von der Test- in die Produktionsumgebung bringen, legst du am besten eine eigene Variante von mir an.",
   "Ich nehme deine Agents samt Komponenten auf, damit du sie exportieren und anderswo importieren kannst."
  ],
  "answers": [
   "Umgebung (Environment)",
   "Lösung (Solution)",
   "Dataverse-Tabelle",
   "Agent-Vorlage"
  ],
  "explanation": "Agents werden in Copilot Studio immer in einer Power-Platform-Lösung angelegt. Zum Exportieren, Importieren und Verschieben zwischen Umgebungen brauchst du eine eigene (benutzerdefinierte) Lösung. Eine Umgebung ist dagegen der Ort, an dem Lösungen liegen – sie wird nicht selbst von Umgebung zu Umgebung transportiert.",
  "why": [
   "Die Lösung transportiert Agents zwischen Umgebungen, auch via Pipelines.",
   "Die Umgebung wird exportiert und in eine andere Umgebung importiert.",
   "Eine Dataverse-Tabelle bündelt alle Komponenten eines Agents für den Transport."
  ],
  "reviewReason": null
 },
 "maker-datapolicy-201": {
  "product": "Power Platform Admin Center",
  "question": "Wer bin ich?",
  "clues": [
   "Konfiguriert werde ich im Power Platform Admin Center – spüren tust du mich als Ersteller direkt in Copilot Studio.",
   "Ich sortiere Connectors in Gruppen wie Business, Non-Business und Blockiert.",
   "Ich kann verhindern, dass ein Agent ohne Authentifizierung, mit HTTP-Anfragen oder in bestimmten Kanälen veröffentlicht wird.",
   "Verstösst dein Agent gegen mich, erscheint ein Fehlerbanner und «Veröffentlichen» ist nicht mehr verfügbar."
  ],
  "answers": [
   "Vertraulichkeitsbezeichnung in Microsoft Purview",
   "Inhaltsmoderation des Agents",
   "Sicherheitsrolle in der Umgebung",
   "Datenrichtlinie (DLP) der Power Platform"
  ],
  "explanation": "Datenrichtlinien (DLP) der Power Platform steuern, welche Connectors und Funktionen Agents nutzen dürfen – etwa Kanäle, HTTP-Anfragen, Ereignis-Auslöser oder Chat ohne Entra-ID-Anmeldung. Copilot Studio setzt sie in Echtzeit durch: Gesperrte Connectors erscheinen deaktiviert, und bei einem Verstoss ist «Veröffentlichen» blockiert. Eine Sicherheitsrolle regelt dagegen, was eine Person in der Umgebung tun darf, nicht welche Connectors ein Agent verwenden darf.",
  "why": [
   "Datenrichtlinien klassifizieren Connectors und blockieren Agent-Funktionen bis hin zur Veröffentlichung.",
   "Purview-Bezeichnungen sperren die Veröffentlichung in Teams.",
   "Sicherheitsrollen teilen Connectors in Business und Non-Business ein."
  ],
  "reviewReason": null
 },
 "maker-monitor-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich zeige dir, wie sich dein Agent im echten Einsatz schlägt.",
   "Was du im Testbereich ausprobierst, taucht bei mir bewusst nicht auf.",
   "Aktive Nutzende pro Tag und Monat zähle ich nur, wenn der Agent eine Authentifizierung verlangt.",
   "Sitzungsdetails und Transkripte halte ich 28 Tage bereit; bei autonomen Agents zeige ich Läufe statt Unterhaltungen."
  ],
  "answers": [
   "Evaluations in Copilot Studio",
   "Monitor-Seite in Copilot Studio",
   "Copilot Analytics",
   "Aktivitätskarte im Testbereich"
  ],
  "explanation": "Die Monitor-Seite fasst Kennzahlen aus dem produktiven Betrieb zusammen: aktive Nutzende (nur mit Authentifizierung), Sitzungsergebnisse, Themen und – für Agents mit Ereignis-Auslösern – Läufe. Aktivität aus dem Testbereich wird bewusst nicht gezählt. Evaluations prüfen dagegen vorab mit Testsets die Antwortqualität und liefern keine Nutzungsdaten aus dem Alltag.",
  "why": [
   "Die Monitor-Seite misst den echten Einsatz inklusive autonomer Läufe.",
   "Evaluations zählen die täglich aktiven Nutzenden eines Agents.",
   "Die Aktivitätskarte speichert Transkripte für 28 Tage."
  ],
  "reviewReason": null
 },
 "maker-approvaltemplates-201": {
  "product": "Power Automate",
  "question": "Wer bin ich?",
  "clues": [
   "Ich erspare deinem Team, immer wieder dieselben Felder neu zu erfassen.",
   "Du findest mich im Approvals-Hub von Microsoft Teams, etwa für Rabattanfragen oder Spesenabrechnungen.",
   "Teambesitzende können mich nur teamweit anlegen – Admins auch organisationsweit oder für bestimmte Personen.",
   "Ich bringe ein Formulardesign und Workflow-Einstellungen wie Genehmigungsreihenfolge und eigene Antworten mit; mein Original liegt auf der Forms-Website."
  ],
  "answers": [
   "Microsoft-Forms-Formular",
   "Vorlage in der Approvals-App",
   "Listenvorlage in Microsoft Lists",
   "Flow-Vorlage in Power Automate"
  ],
  "explanation": "Vorlagen in Approvals bündeln vordefinierte Felder für wiederkehrende Genehmigungen wie Rabattanfragen oder Spesen direkt in Teams. Teambesitzende erstellen sie teamweit, Admins zusätzlich organisationsweit oder für bestimmte Personen; neben dem Formulardesign legst du Reihenfolge, Genehmigende und eigene Antworten fest. Ein reines Forms-Formular würde dagegen nur Antworten sammeln, aber keinen Genehmigungsablauf steuern – das Original der Vorlage muss allerdings auf der Forms-Website bleiben.",
  "why": [
   "Approvals-Vorlagen kombinieren Formularfelder mit einem Genehmigungs-Workflow in Teams.",
   "Teambesitzende können Vorlagen für die ganze Organisation freigeben.",
   "Ein Forms-Formular legt Genehmigungsreihenfolge und Genehmigende fest."
  ],
  "reviewReason": null
 },
 "maker-authmicrosoft-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Du findest mich in den Einstellungen deines Agents unter Sicherheit.",
   "In Teams merken die Nutzenden meist gar nicht, dass sie angemeldet werden.",
   "Ich richte die Entra-ID-Anmeldung für Teams, SharePoint, Power Apps und Microsoft Copilot ohne manuelle Konfiguration ein.",
   "Für den Kanal Teams + Microsoft 365 bin ich erste Wahl – ein Zugriffstoken (User.AccessToken) bekommst du von mir aber nicht."
  ],
  "answers": [
   "Authenticate manually",
   "No authentication",
   "Require users to sign in",
   "Authenticate with Microsoft"
  ],
  "explanation": "«Authenticate with Microsoft» richtet die Entra-ID-Anmeldung für Teams, SharePoint, Power Apps und Microsoft Copilot automatisch ein und ist für den Kanal Teams + Microsoft 365 vorgesehen. Brauchst du ein Zugriffstoken oder Anmeldung auf anderen Kanälen, wäre «Authenticate manually» nötig; «No authentication» würde dagegen jede Person mit dem Link chatten lassen.",
  "why": [
   "Diese Option richtet Entra ID für Microsoft-Kanäle automatisch ein.",
   "«No authentication» ist für Teams + Microsoft 365 die empfohlene Option.",
   "«Require users to sign in» stellt ein Zugriffstoken für Tools bereit."
  ],
  "reviewReason": null
 },
 "maker-ungrounded-201": {
  "product": "Copilot Studio",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin nur ein Schalter – aber ich entscheide, woher Antworten stammen dürfen.",
   "Ich wirke nur, wenn die generative Orchestrierung eingeschaltet ist.",
   "Bin ich aus, blockiert der Agent jede Antwort aus einer Runde, in der er weder Wissensquelle noch Tool genutzt hat – dann springt das Fallback-Thema an.",
   "Bin ich an, darf der Agent auch mit dem allgemeinen Wissen des Modells antworten."
  ],
  "answers": [
   "Use information from the web",
   "Allow ungrounded responses",
   "Official source",
   "Tenant graph grounding with semantic search"
  ],
  "explanation": "«Allow ungrounded responses» in den KI-Einstellungen legt fest, ob der Agent nur mit dem allgemeinen Modellwissen antworten darf. Ist die Einstellung aus, werden Antworten ohne genutzte Wissensquelle oder Tool blockiert – auch Folgefragen, die der Agent aus dem Verlauf beantworten würde. «Use information from the web» würde dagegen zusätzlich öffentliche, von Bing indexierte Websites durchsuchen und hat mit dieser Sperre nichts zu tun.",
  "why": [
   "Die Einstellung steuert, ob ungestützte Antworten aus Modellwissen erlaubt sind.",
   "«Official source» blockiert alle Antworten ohne Zitat.",
   "Tenant graph grounding schaltet das allgemeine Modellwissen ab."
  ],
  "reviewReason": null
 },
 "maker-decide-201": {
  "product": "Agent Flows",
  "question": "Entscheide dich: Thema oder Agent Flow?",
  "clues": [
   "Nach jeder bestätigten Bestellung soll im Hintergrund – ganz ohne Dialog – ein fester Ablauf laufen: Daten ins ERP schreiben, ein PDF ablegen, eine Bestätigung per E-Mail senden. Bei gleichen Eingaben muss immer dasselbe passieren."
  ],
  "answers": [
   "Ein Thema mit Fragen- und Nachrichtenknoten",
   "Ein Agent Flow",
   "Eine Wissensquelle mit generativen Antworten",
   "Das Systemthema Conversational boosting"
  ],
  "explanation": "Themen und Agent Flows sind beide deterministisch, aber Themen sind für Gesprächsabläufe optimiert, Agent Flows für nicht-dialogische Geschäftsprozesse mit umfangreicher Automatisierung. Ein Thema würde hier einen Chatpfad abbilden, obwohl gar kein Gespräch stattfindet; Wissensquellen liefern Antworten, führen aber keine Aktionen aus.",
  "why": [
   "Agent Flows sind auf nicht-dialogische Geschäftsprozesse optimiert.",
   "Themen sind nicht deterministisch und darum ungeeignet.",
   "Wissensquellen können Daten ins ERP schreiben."
  ],
  "reviewReason": null
 },
 "maker-decide-202": {
  "product": "Power Automate",
  "question": "Entscheide dich: Agent Flow oder Cloud Flow?",
  "clues": [
   "Ein Genehmigungsablauf für Materialbestellungen soll von drei Kolleginnen gemeinsam als Mitbesitzerinnen gepflegt werden. Weitere Teams sollen ihn nur ausführen dürfen. Ein Agent ist nicht beteiligt, Power-Automate-Lizenzen sind vorhanden."
  ],
  "answers": [
   "Agent Flow in Copilot Studio",
   "Autonomer Agent mit Ereignis-Auslöser",
   "Cloud Flow in Power Automate",
   "Thema mit Tool-Knoten"
  ],
  "explanation": "Agent Flows lassen sich in Copilot Studio nicht kopieren, teilen, mit Mitbesitzenden versehen oder mit Nur-Ausführen-Berechtigungen vergeben – genau das braucht dieser Fall. Ein Cloud Flow in Power Automate deckt allgemeine Automatisierung ab und läuft über die vorhandenen Power-Automate-Lizenzen; ein Agent Flow würde dagegen nach Verbrauch über Copilot Studio abgerechnet.",
  "why": [
   "Mitbesitz und Nur-Ausführen-Rechte bieten Cloud Flows, Agent Flows nicht.",
   "Agent Flows lassen sich beliebig teilen und mit Mitbesitzenden versehen.",
   "Ohne Agent lassen sich Genehmigungen nur per Ereignis-Auslöser starten."
  ],
  "reviewReason": null
 },
 "maker-buy-201": {
  "product": "Power Automate",
  "question": "Bauen oder nutzen: Agent oder Standard-Flow?",
  "clues": [
   "Jede Antwort auf ein Anmeldeformular in Microsoft Forms soll automatisch als neue Zeile in einer Excel-Datei auf SharePoint landen. Ein Ersteller plant dafür einen autonomen Copilot-Studio-Agent mit Ereignis-Auslöser."
  ],
  "answers": [
   "Autonomen Agent mit Ereignis-Auslöser bauen",
   "Automatisierten Cloud Flow mit «When a new response is submitted» und «Add a row into a table» nutzen",
   "Agent in SharePoint die Antworten zusammenfassen lassen",
   "Antworten wöchentlich manuell aus Forms exportieren"
  ],
  "explanation": "Für diesen festen Ablauf genügt ein automatisierter Cloud Flow in Power Automate: Auslöser «When a new response is submitted», dann «Get response details» und «Add a row into a table» in Excel Online (Business). Wichtig: Die Daten müssen in Excel als Tabelle formatiert sein. Ein autonomer Agent würde dagegen KI-Orchestrierung für eine rein deterministische Übertragung einsetzen.",
  "why": [
   "Ein Standard-Flow überträgt Forms-Antworten zuverlässig in eine Excel-Tabelle.",
   "Forms-Antworten lassen sich nur über einen Agent in Excel schreiben.",
   "Power Automate kann Excel-Zeilen nur in OneDrive, nie in SharePoint ergänzen."
  ],
  "reviewReason": null
 },
 "maker-buy-202": {
  "product": "SharePoint",
  "question": "Bauen oder nutzen: Agent oder Listenregel?",
  "clues": [
   "Steigt in einer Liste in Microsoft Lists der Kaufpreis über 5000 Franken, soll die erfassende Person eine E-Mail erhalten. Ein Ersteller plant dafür einen autonomen Agent mit Ereignis-Auslöser in Copilot Studio."
  ],
  "answers": [
   "Autonomen Agent mit Ereignis-Auslöser bauen",
   "Regel direkt in der Liste anlegen",
   "Agent Flow mit Zeitplan-Auslöser bauen",
   "Power App mit Formularlogik erstellen"
  ],
  "explanation": "Regeln in Microsoft Lists erledigen genau solche Benachrichtigungen: Du wählst eine Bedingung (z. B. Spaltenwert ändert sich und ist grösser als ein Betrag) und legst fest, wer per E-Mail informiert wird – dafür reicht die Berechtigung «Mitwirken». Ein autonomer Agent wäre dagegen überdimensioniert und bräuchte Kapazität sowie zusätzliche Governance.",
  "why": [
   "Listenregeln benachrichtigen bei Wertänderungen ohne Zusatzaufwand.",
   "Listenregeln lösen nur bei gelöschten Elementen aus.",
   "Benachrichtigungen aus Listen erfordern immer einen Agent."
  ],
  "reviewReason": null
 },
 "maker-nba-201": {
  "product": "Copilot Studio",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Dein Agent nutzt generative Orchestrierung. Die Themen «Aktuelles Wetter» und «Wetterprognose morgen» haben fast gleiche Beschreibungen – der Agent wählt mal das eine, mal das andere, egal was gefragt wird."
  ],
  "answers": [
   "Mehr Auslösephrasen zu beiden Themen hinzufügen",
   "Beschreibungen schärfen, klar abgrenzen (auch was ein Thema nicht kann) und erneut testen",
   "Das Systemthema «Multiple Topics Matched» einschalten, damit der Agent nachfragt",
   "Auf klassische Orchestrierung zurückwechseln"
  ],
  "explanation": "Bei generativer Orchestrierung sind die Beschreibungen der wichtigste Faktor für die Auswahl; überlappende Beschreibungen machen sie unvorhersehbar. Microsoft empfiehlt eindeutige Namen und Beschreibungen, die auch nennen, was ein Thema nicht kann, sowie gründliches Testen. Auslösephrasen zählen nur bei klassischer Orchestrierung, und «Multiple Topics Matched» wird bei generativer Orchestrierung derzeit nicht aufgerufen.",
  "why": [
   "Eindeutige Beschreibungen steuern die Auswahl bei generativer Orchestrierung.",
   "Auslösephrasen sind bei generativer Orchestrierung das wichtigste Auswahlkriterium.",
   "«Multiple Topics Matched» löst das Problem bei generativer Orchestrierung sofort."
  ],
  "reviewReason": null
 },
 "maker-nba-202": {
  "product": "Power Automate",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Eine Kollegin will für eine SharePoint-Liste einen Flow erstellen, findet unter «Integrieren» aber keine Option dafür. Sie hat auf der Website nur Leserechte."
  ],
  "answers": [
   "Eine Power-Automate-Premiumlizenz beantragen",
   "Die Website-Besitzenden um Rechte zum Hinzufügen und Bearbeiten von Elementen bitten",
   "Den Flow stattdessen in OneDrive anlegen und mit der Liste verknüpfen",
   "Einen Copilot-Studio-Agent mit Ereignis-Auslöser bauen"
  ],
  "explanation": "In SharePoint steht die Option zum Erstellen eines Flows nur Websitemitgliedern zur Verfügung, die Elemente hinzufügen und bearbeiten können. Mit reinen Leserechten fehlt der Menüpunkt also – unabhängig von der Lizenz. Ein Agent mit Ereignis-Auslöser wäre ein grosser Umweg und würde das Berechtigungsproblem nicht lösen.",
  "why": [
   "Flows für Listen erstellen nur Mitglieder mit Rechten zum Hinzufügen und Bearbeiten.",
   "Die Flow-Option erscheint erst mit einer Premiumlizenz.",
   "Für SharePoint-Listen lassen sich grundsätzlich keine Flows erstellen."
  ],
  "reviewReason": null
 },
 "maker-odd-201": {
  "product": "Power Platform Admin Center",
  "question": "Wer passt nicht? Was lässt sich NICHT per Datenrichtlinie für Copilot-Studio-Agents sperren?",
  "clues": [
   "Deine Admins prüfen, welche Agent-Funktionen sie über Datenrichtlinien im Power Platform Admin Center blockieren können."
  ],
  "answers": [
   "Veröffentlichung ohne Authentifizierung",
   "HTTP-Anfragen aus Themen",
   "Ereignis-Auslöser",
   "Die Moderationsstufe der Antworten"
  ],
  "explanation": "Datenrichtlinien blockieren Connectors und die damit verbundenen Funktionen: Chat ohne Entra-ID-Anmeldung, den HTTP-Connector, Ereignis-Auslöser (über den Connector «Microsoft Copilot Studio»), einzelne Kanäle oder Connectors als Tools. Die Moderationsstufe ist dagegen eine Einstellung, die du als Ersteller in den KI-Einstellungen des Agents wählst – sie ist kein Connector einer Datenrichtlinie.",
  "why": [
   "Die Moderationsstufe ist eine Agent-Einstellung, kein Connector in einer Datenrichtlinie.",
   "Ereignis-Auslöser lassen sich nur über Lizenzen sperren.",
   "HTTP-Anfragen lassen sich nur pro Thema, nie zentral blockieren."
  ],
  "reviewReason": null
 },
 "maker-alarm-201": {
  "product": "Copilot Studio",
  "question": "Kontroll-Alarm: Welches Risiko steckt dahinter?",
  "clues": [
   "Ein Ersteller veröffentlicht einen autonomen Agent für die ganze Abteilung. Ein Ereignis-Auslöser reagiert auf neue E-Mails in seinem Postfach, die Aktionen sind mit seinem eigenen Konto verbunden. Kolleginnen können dem Agent im Chat auch selbst Aufträge geben."
  ],
  "answers": [
   "Auslöser und Aktionen laufen mit den Anmeldedaten des Erstellers – Nutzende können darüber auf seine Daten und Systeme zugreifen",
   "Der Agent verbraucht für Ereignisse keine Copilot Credits und fällt aus der Kostenkontrolle",
   "Ereignis-Auslöser funktionieren nur mit klassischer Orchestrierung",
   "Die Monitor-Seite kann autonome Läufe nicht anzeigen"
  ],
  "explanation": "Ereignis-Auslöser können sich derzeit nur mit den Anmeldedaten des Erstellers authentifizieren. Wird so ein Agent veröffentlicht, können Nutzende Informationen abrufen oder Aktionen auslösen, die über sein Konto laufen; Payloads können zudem sensible Inhalte enthalten. Microsoft empfiehlt, Auslöser eng zu fassen und Datenflüsse zu testen. Kosten sind kein Ausweg: Jede Payload wird wie eine Nachricht mit Copilot Credits abgerechnet.",
  "why": [
   "Ereignis-Auslöser nutzen die Identität des Erstellers, nicht die der Nutzenden.",
   "Ereignis-Auslöser laufen immer mit dem Konto der fragenden Person.",
   "Autonome Agents erscheinen in keiner Kostenübersicht."
  ],
  "reviewReason": null
 },
 "maker-alarm-202": {
  "product": "Copilot Studio",
  "question": "Kontroll-Alarm: Was ist hier das eigentliche Problem?",
  "clues": [
   "Ein Ersteller stellt einen Agent für interne HR-Fragen auf «No authentication», damit sich niemand anmelden muss, und verschickt den Link per Rundmail. Eigentlich soll nur das HR-Team den Agent nutzen."
  ],
  "answers": [
   "Der Agent liegt nicht in einer eigenen Lösung",
   "Ohne Authentifizierung kann jede Person mit dem Link chatten – wer Zugriff hat, lässt sich nicht steuern",
   "Die Rundmail hätte über Teams verschickt werden müssen",
   "Der Agent hat zu wenige Wissensquellen"
  ],
  "explanation": "Mit «No authentication» kann jede Person, die den Link hat oder findet, mit dem Agent chatten, und du kannst nicht steuern, wer in der Organisation Zugriff erhält; zudem erreicht der Agent dann nur öffentliche Informationen. Für einen internen Kreis passt «Authenticate with Microsoft» mit gezielter Freigabe an das HR-Team. Die Lösung, in der der Agent liegt, ändert an diesem Zugriffsproblem nichts.",
  "why": [
   "No authentication öffnet den Agent für alle mit Link und verhindert gezieltes Teilen.",
   "Mit No authentication darf nur chatten, wer den Link über Teams erhält.",
   "Lösungen steuern, wer mit einem Agent chatten darf."
  ],
  "reviewReason": null
 },
 "maker-myth-201": {
  "product": "Agent Flows",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Haben alle Mitarbeitenden eine Microsoft-365-Copilot-Lizenz, verbrauchen die Agent Flows eines autonomen Agents mit Ereignis-Auslöser keine Copilot Credits.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Die Inklusion gilt nur, wenn eine angemeldete Person mit Microsoft-365-Copilot-Lizenz mit dem Agent interagiert, während er den Flow startet. Läuft der Agent autonom – etwa nach einem Ereignis-Auslöser –, werden seine Agent-Flow-Läufe abgerechnet und können blockiert werden, wenn keine Copilot Credits verfügbar sind. Testläufe im Designer oder im Testchat verbrauchen dagegen keine Kapazität.",
  "why": [
   "Autonome Agent-Flow-Läufe werden trotz Lizenzen abgerechnet.",
   "Microsoft-365-Copilot-Lizenzen decken jeden Agent-Flow-Lauf ab.",
   "Agent Flows verbrauchen grundsätzlich nie Copilot Credits."
  ],
  "reviewReason": null
 },
 "maker-usecase-201": {
  "product": "Power Automate",
  "question": "Welches Werkzeug passt am besten?",
  "clues": [
   "Ein Team will direkt aus einem Teams-Standardkanal heraus mit wenigen Klicks einen Ablauf einrichten – etwa eine wichtige Kanalnachricht automatisch weiterverarbeiten –, ohne Teams zu verlassen."
  ],
  "answers": [
   "Workflows-App in Teams",
   "Copilot-Studio-Agent mit Ereignis-Auslöser",
   "Agent in SharePoint",
   "Approvals-App in Teams"
  ],
  "explanation": "Die Workflows-App fügst du direkt in Teams hinzu und öffnest sie über Chats, Kanäle, einzelne Nachrichten oder das Eingabefeld, um Vorlagen zu nutzen oder neue Workflows anzulegen. Achtung: Private Kanäle werden derzeit nicht unterstützt. Ein Copilot-Studio-Agent wäre für diesen einfachen Ablauf überdimensioniert.",
  "why": [
   "Workflows starten direkt aus Chats, Kanälen und Nachrichten in Teams.",
   "Workflows funktionieren nur in privaten Kanälen.",
   "Ein Agent in SharePoint verarbeitet Teams-Nachrichten automatisch."
  ],
  "reviewReason": null
 },
 "maker-tool-201": {
  "product": "Power Apps",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Für eine Spesenliste in SharePoint braucht es ein angepasstes Erfassungsformular mit eigenem Layout und Pflichtfeldern, das direkt in der Liste erscheint."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Das ist ein Formularfall, kein KI-Fall: Über Power Apps > Formulare anpassen gestaltest du das Listenformular direkt in SharePoint bzw. Lists. Ein Agent würde strukturierte Pflichteingaben nur umständlich im Chat abfragen – eine Power App verbindet sich mit deinen Daten und bildet die Erfassung zuverlässig ab.",
  "why": [
   "Ein angepasstes Listenformular mit Power Apps löst das ohne KI.",
   "Agent Builder ersetzt Listenformulare durch einen Chat.",
   "Copilot Chat kann Listenformulare dauerhaft umgestalten."
  ],
  "reviewReason": null
 },
 "maker-tool-202": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Bei jeder neuen Zeile in einer Dataverse-Tabelle soll ein Agent automatisch prüfen, ob es den Kontonamen schon gibt, und bei einem Duplikat eine To-Do-Aufgabe mit Details anlegen – ohne dass jemand chattet."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Ein Agent, der ohne Chat auf ein Ereignis reagiert, braucht einen Ereignis-Auslöser in Copilot Studio (nur mit generativer Orchestrierung). Die Payload liefert die Zeilendaten, Anweisungen steuern Prüfung und Aufgabe. Agent Builder reagiert dagegen nicht selbstständig auf Ereignisse; beachte, dass jede Payload wie eine Nachricht mit Copilot Credits abgerechnet wird.",
  "why": [
   "Ereignis-Auslöser lassen Copilot-Studio-Agents ohne Chat autonom handeln.",
   "Agent Builder reagiert automatisch auf neue Dataverse-Zeilen.",
   "Copilot Chat überwacht Tabellen im Hintergrund."
  ],
  "reviewReason": null
 },
 "maker-tool-203": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein bewährter Power-Automate-Flow fragt den Lieferstatus im ERP ab. Dein Copilot-Studio-Agent soll ihn im Gespräch als Tool aufrufen und das Ergebnis zurückbekommen."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Ein Flow lässt sich als Tool in einen Copilot-Studio-Agent einbinden, wenn er in einer Lösung liegt und den Auslöser «When an agent calls the flow» sowie die Aktion «Respond to the agent» enthält. In Power Automate erstellte Flows erscheinen nicht automatisch auf der Flows-Seite von Copilot Studio – dort verwaltest du sie erst nach einer Umwandlung in Agent Flows. Ein Thema allein würde nicht reichen: Themen sind für Gesprächsabläufe optimiert, die Geschäftslogik steckt im Flow.",
  "why": [
   "Copilot-Studio-Agents rufen Lösungs-Flows mit Agent-Auslöser als Tool auf.",
   "Agent Builder ruft beliebige Power-Automate-Flows als Tool auf.",
   "Ein Flow muss dafür zwingend ausserhalb einer Lösung liegen."
  ],
  "reviewReason": null
 },
 "maker-tool-204": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein interner Agent soll Fragen zu Produktdaten aus mehreren Dataverse-Tabellen beantworten – und dabei jeder Person nur Inhalte zeigen, auf die sie selbst Zugriff hat."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "In Copilot Studio fügst du Dataverse als Wissensquelle hinzu; sie nutzt die Microsoft-Entra-ID-Authentifizierung der Agent-Nutzenden, sodass jede Person nur Inhalte sieht, auf die sie zugreifen darf. Mit generativer Orchestrierung ist die Zahl der Dataverse-Quellen nicht begrenzt, bei klassischer Orchestrierung sind es zwei Quellen mit je bis zu 15 Tabellen. «Bewusst nicht mit Copilot» wäre hier unnötig – die Berechtigungen bleiben gewahrt.",
  "why": [
   "Dataverse-Wissen in Copilot Studio respektiert die Berechtigungen der Nutzenden.",
   "Dataverse-Wissen zeigt allen Nutzenden die Daten mit den Rechten des Erstellers.",
   "Dataverse lässt sich grundsätzlich nicht als Wissensquelle anbinden."
  ],
  "reviewReason": null
 },
 "maker-tool-205": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Ein Kundenservice-Agent soll bei komplexen Reklamationen an menschliche Servicemitarbeitende in Omnichannel for Customer Service übergeben – inklusive Gesprächsverlauf und gesammelter Variablen für das Routing."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Copilot Studio übergibt Gespräche über das Escalate-Systemthema bzw. einen Knoten «Unterhaltung übertragen» an einen Engagement-Hub; dabei gehen der Verlauf und Kontextvariablen wie va_LastTopic mit, damit richtig geroutet wird. Ohne verbundenen Engagement-Hub würde Escalate dagegen nur eine Hinweisnachricht anzeigen. Solche Sitzungen erscheinen in den Analysen als eskaliert.",
  "why": [
   "Copilot Studio überträgt Gespräche samt Kontext an einen Engagement-Hub.",
   "Agent Builder leitet Gespräche direkt an Omnichannel weiter.",
   "Copilot Chat übergibt automatisch an den Kundenservice."
  ],
  "reviewReason": null
 },
 "maker-tool-206": {
  "product": "Copilot Studio",
  "question": "Womit sollte dieser Fall gelöst werden?",
  "clues": [
   "Das Verkaufsteam möchte einen Agent im eigenen Teams-Kanal per @-Erwähnung nutzen. Ein passender Agent ist bereits vom Admin-Team im Bereich «Built for your org» freigegeben, und sein Ersteller hat «Users can add this agent to a team» aktiviert."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in einer Microsoft-365-App",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (Agent oder Arbeitsablauf)",
   "Bestehender Agent",
   "Bewusst nicht mit Copilot"
  ],
  "explanation": "Ist bei einem freigegebenen Agent das Hinzufügen zu einem Team erlaubt, installiert das Team ihn aus dem Teams-App-Store und fügt ihn dem Kanal hinzu; danach können alle Mitglieder ihn per @ erwähnen und sehen die Antworten. Ein neuer Agent in Copilot Studio würde dieselbe Funktion doppelt bauen und erneut eine Admin-Freigabe brauchen. Wichtig: Der Agent muss für alle in der Organisation freigegeben bleiben, sonst drohen Berechtigungsfehler.",
  "why": [
   "Der freigegebene Agent lässt sich direkt einem Team hinzufügen.",
   "Für jeden Teams-Kanal braucht es einen eigenen Agent.",
   "Agents aus «Built for your org» lassen sich nicht in Kanälen nutzen."
  ],
  "reviewReason": null
 },
 "admin-rcd-001": {
  "product": "SharePoint Advanced Management",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Einstellung auf Site-Ebene und ändere keine einzige Berechtigung.",
   "Während Site-Besitzer ihre Freigaben prüfen, halte ich Inhalte aus der organisationsweiten Suche und aus Copilot-Antworten heraus.",
   "Wer schon Zugriff hat, öffnet die Dateien weiterhin direkt – auf der Site verschwinden aber Copilot-Schaltfläche und KI-Aktionen.",
   "Bei Sites mit über 500'000 Elementen kann es mehr als eine Woche dauern, bis ich überall greife."
  ],
  "answers": [
   "Restricted Content Discovery",
   "Restricted SharePoint Search",
   "Restricted Access Control",
   "Site Access Review"
  ],
  "explanation": "Restricted Content Discovery ist eine vorübergehend gedachte Site-Einstellung aus SharePoint Advanced Management: Inhalte der Site erscheinen nicht mehr in der organisationsweiten Suche und in Copilot, die Berechtigungen bleiben aber unverändert. Restricted Access Control würde dagegen den Zugriff selbst auf Mitglieder bestimmter Gruppen beschränken. Restricted SharePoint Search arbeitet mit einer Allow-List und kann seit Ende Juli 2026 nicht mehr neu aktiviert werden.",
  "why": [
   "Ich steuere Auffindbarkeit, nicht Zugriff – und bin für die Zeit einer Prüfung gedacht.",
   "Ich sperre alle Benutzer ohne Gruppenmitgliedschaft aus der Site aus.",
   "Ich arbeite mit einer Liste von höchstens 100 erlaubten Sites."
  ],
  "reviewReason": null
 },
 "admin-dagreports-001": {
  "product": "SharePoint Advanced Management",
  "question": "Wer bin ich?",
  "clues": [
   "Ich mache sichtbar, wo in SharePoint zu viel geteilt wird – selbst ändere ich nichts.",
   "Meine Momentaufnahmen zeigen dir die Berechtigungsstruktur über alle SharePoint- und OneDrive-Sites.",
   "Meine Aktivitätsberichte decken die letzten 28 Tage ab, etwa neue Freigabelinks oder Freigaben an „Jeder ausser externen Benutzern“.",
   "Du findest mich im SharePoint Admin Center unter „Berichte“."
  ],
  "answers": [
   "Data Access Governance-Berichte",
   "Datenrisikobewertung in DSPM for AI",
   "Copilot Usage Report",
   "Bericht „Change history“"
  ],
  "explanation": "Die Data Access Governance-Berichte aus SharePoint Advanced Management kombinieren Momentaufnahmen (etwa Site-Berechtigungen oder Sensitivity Labels in Dateien) mit Aktivitätsberichten der letzten 28 Tage zu Freigabelinks und „Jeder ausser externen Benutzern“. Die Datenrisikobewertung in DSPM for AI prüft dagegen standardmässig nur die 100 meistgenutzten Sites. Der Bericht „Change history“ hilft erst danach, die Ursache einer Berechtigungsänderung zu finden.",
  "why": [
   "Ich liefere Momentaufnahmen und 28-Tage-Aktivitätsberichte zu Freigaben im SharePoint Admin Center.",
   "Ich bewerte automatisch jede Woche nur die Top-100-Sites.",
   "Ich messe, wie viele Benutzer Copilot aktiv nutzen."
  ],
  "reviewReason": null
 },
 "admin-sitelifecycle-001": {
  "product": "SharePoint Advanced Management",
  "question": "Wer bin ich?",
  "clues": [
   "Ich sorge dafür, dass Sites nicht einfach vergessen werden.",
   "Ich kenne drei Richtlinientypen: Besitz, Inaktivität und regelmässige Bestätigung.",
   "Ich schreibe Site-Besitzer mit interaktiven Outlook-Nachrichten an und kann zuerst im Simulationsmodus laufen.",
   "Antwortet niemand, setze ich die Site schreibgeschützt oder archiviere sie – direkt löschen tue ich sie nie."
  ],
  "answers": [
   "Site-Lebenszyklusverwaltung",
   "Aufbewahrungsrichtlinie in Microsoft Purview",
   "Restricted Content Discovery",
   "Data Access Governance-Berichte"
  ],
  "explanation": "Die Site-Lebenszyklusverwaltung in SharePoint Advanced Management automatisiert Besitz-, Inaktivitäts- und Bestätigungsrichtlinien und kann nach mehreren unbeantworteten Benachrichtigungen Sites schreibgeschützt setzen oder archivieren. So schrumpft der Bestand an verwaisten Inhalten, auf die sich Copilot sonst stützt. Eine Purview-Aufbewahrungsrichtlinie würde dagegen Inhalte nach einer Frist aufbewahren oder löschen, ohne Besitzer zu befragen.",
  "why": [
   "Ich automatisiere Besitz-, Inaktivitäts- und Bestätigungsprüfungen mit Benachrichtigung und Durchsetzung.",
   "Ich lösche Inhalte zeitgesteuert nach einer Aufbewahrungsfrist.",
   "Ich blende Sites nur aus Copilot und der Suche aus."
  ],
  "reviewReason": null
 },
 "admin-semanticindex-001": {
  "product": "Semantischer Index",
  "question": "Wer bin ich?",
  "clues": [
   "Ich arbeite unsichtbar im Hintergrund und brauche keine Aktivierung durch Admins.",
   "Ich verstehe Bedeutungen statt nur exakter Wörter – dank Vektoren.",
   "Auf Mandantenebene entstehe ich aus textbasierten SharePoint-Dateien, zeige aber nur, worauf der Benutzer schon Zugriff hat.",
   "Abschalten kannst du mich nicht; blendest du eine Site aus den Suchergebnissen aus, verschwindet sie aus Microsoft Search und aus mir zugleich."
  ],
  "answers": [
   "Semantischer Index",
   "Copilot Connector",
   "Restricted SharePoint Search",
   "Element-Insights (Item insights)"
  ],
  "explanation": "Der semantische Index wird von Microsoft automatisch erstellt, lässt sich nicht deaktivieren und respektiert bei jeder Abfrage die Berechtigungen des Benutzers. Eine Site schliesst du nur über „Diese Site in Suchergebnissen anzeigen = Nein“ aus – das wirkt immer gleichzeitig auf Microsoft Search und den Index. Ein Copilot Connector würde dagegen zusätzliche externe Inhalte in Microsoft Graph bringen.",
  "why": [
   "Ich bin ein automatisch erstellter Vektorindex, der Berechtigungen respektiert und nicht abschaltbar ist.",
   "Ich hole Daten aus Fremdsystemen in Microsoft Graph.",
   "Ich beschränke Copilot auf eine Liste erlaubter Sites."
  ],
  "reviewReason": null
 },
 "admin-commcompliance-001": {
  "product": "Microsoft Purview",
  "question": "Wer bin ich?",
  "clues": [
   "Ich achte darauf, wie in deiner Organisation kommuniziert wird – auch mit KI.",
   "Belästigung, Drohungen oder vertrauliche Infos in Prompts und Antworten fallen mir auf.",
   "Benutzernamen zeige ich standardmässig pseudonymisiert, und Prüfer müssen ausdrücklich zugewiesen sein.",
   "Für Copilot habe ich eine eigene Vorlage: „Detect Microsoft Copilot interactions“."
  ],
  "answers": [
   "Communication Compliance",
   "Insider Risk Management",
   "Audit (Standard)",
   "Data Loss Prevention"
  ],
  "explanation": "Communication Compliance in Microsoft Purview analysiert Prompts und Antworten auf unangemessene oder riskante Inhalte und bietet dafür die Vorlage „Detect Microsoft Copilot interactions“; für Microsoft 365 Copilot fällt dabei keine Pay-as-you-go-Gebühr an. Treffer landen bei zugewiesenen Prüfern zur Bearbeitung. DLP würde dagegen Prompts mit sensiblen Daten blockieren, aber keine Verhaltensverstösse wie Belästigung untersuchen.",
  "why": [
   "Ich erkenne Verhaltens- und Regelverstösse in Prompts und Antworten und lasse sie von Prüfern bearbeiten.",
   "Ich blockiere Prompts in Echtzeit, bevor Copilot antwortet.",
   "Ich protokolliere nur, wer wann Copilot genutzt hat."
  ],
  "reviewReason": null
 },
 "admin-insiderrisk-001": {
  "product": "Microsoft Purview",
  "question": "Wer bin ich?",
  "clues": [
   "Ich kümmere mich um Risiken, die von innen kommen – nicht um Angreifer von aussen.",
   "Ich verknüpfe viele Signale und bewerte das Risiko einzelner Benutzer.",
   "Meine Vorlage „Risky AI usage“ erkennt etwa Prompt-Injection-Versuche und Zugriffe auf geschütztes Material.",
   "Meine Erkenntnisse zu KI-Risiken fliessen auch in Microsoft Defender XDR ein."
  ],
  "answers": [
   "Insider Risk Management",
   "Communication Compliance",
   "Data Loss Prevention",
   "Microsoft Defender for Cloud Apps"
  ],
  "explanation": "Insider Risk Management erkennt mit der Vorlage „Risky AI usage“ riskante KI-Nutzung wie Prompt Injection oder den Zugriff auf geschütztes Material und bezieht sie in das Risiko einzelner Benutzer ein; die Signale erscheinen auch in Defender XDR. Communication Compliance prüft dagegen den Inhalt von Nachrichten auf Verhaltensverstösse, ohne ein Benutzerrisiko zu berechnen. DLP blockiert sensible Daten, bewertet aber kein Verhalten über die Zeit.",
  "why": [
   "Ich verdichte KI-Signale zu einem Benutzerrisiko – mit eigener Vorlage für riskante KI-Nutzung.",
   "Ich prüfe Nachrichten nur auf Belästigung und Drohungen.",
   "Ich blockiere sensible Daten direkt im Prompt."
  ],
  "reviewReason": null
 },
 "admin-dspmai-001": {
  "product": "Microsoft Purview",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin der zentrale Einstieg, um KI-Nutzung sichtbar und sicher zu machen.",
   "Bei mir aktivierst du vorkonfigurierte Richtlinien mit einem Klick – Ergebnisse gibt es frühestens nach 24 Stunden.",
   "Ohne dein Zutun prüfe ich jede Woche die 100 meistgenutzten SharePoint-Sites auf mögliche Überfreigabe.",
   "In meinem Aktivitäts-Explorer siehst du sogar die Websuchbegriffe, die Copilot verwendet hat."
  ],
  "answers": [
   "DSPM for AI",
   "Data Access Governance-Berichte",
   "Compliance Manager",
   "Copilot Analytics"
  ],
  "explanation": "DSPM for AI (Data Security Posture Management for AI) bündelt in Microsoft Purview Ein-Klick-Richtlinien, Berichte, den Aktivitäts-Explorer und Datenrisikobewertungen; die Standardbewertung läuft wöchentlich für die 100 meistgenutzten SharePoint-Sites. Diese Ausprägung ist inzwischen als „classic“ markiert und wird von der neuen DSPM-Erfahrung abgelöst. Data Access Governance-Berichte zeigen Überfreigabe ebenfalls, aber rein aus SharePoint-Sicht und ohne KI-Interaktionen.",
  "why": [
   "Ich bin die zentrale Purview-Stelle für KI-Einblicke, Ein-Klick-Richtlinien und wöchentliche Datenrisikobewertungen.",
   "Ich bewerte nur die Konformität mit Regulierungsvorlagen.",
   "Ich messe die Copilot-Akzeptanz pro Abteilung."
  ],
  "reviewReason": null
 },
 "admin-aisecdashboard-001": {
  "product": "Microsoft Security Dashboard for AI",
  "question": "Wer bin ich?",
  "clues": [
   "Ich richte mich an CISOs und Verantwortliche für KI-Risiken.",
   "Ich bündle Signale aus Microsoft Defender, Microsoft Entra und Microsoft Purview in einer Ansicht.",
   "Ich sehe nicht nur Copilot, sondern auch Copilot-Studio-Agents, Foundry-Apps und nicht verwaltete Schatten-KI.",
   "Du erreichst mich unter ai.security.microsoft.com – derzeit in Vorschau und ohne eigene Rolle."
  ],
  "answers": [
   "Microsoft Security Dashboard for AI",
   "Copilot-Sicherheitsdashboard im Microsoft 365 Admin Center",
   "DSPM for AI",
   "Copilot Analytics"
  ],
  "explanation": "Das Microsoft Security Dashboard for AI (in Vorschau) bietet eine produktübergreifende Sicht auf KI-Risiken aus Defender, Entra und Purview – inklusive Agents, Foundry-Apps und nicht verwalteter KI – und nutzt die bestehenden Berechtigungen. Das Copilot-Sicherheitsdashboard im Microsoft 365 Admin Center konzentriert sich dagegen auf Datenschutz, Überfreigabe und Compliance von Microsoft Copilot und ist für die tägliche Copilot-Datengovernance gedacht.",
  "why": [
   "Ich bin die produktübergreifende KI-Risikosicht aus Defender, Entra und Purview.",
   "Ich zeige ausschliesslich Purview-Signale zu Microsoft Copilot.",
   "Ich messe Nutzung und Geschäftsnutzen von Copilot."
  ],
  "reviewReason": null
 },
 "admin-alarm-rss-001": {
  "product": "SharePoint Advanced Management",
  "question": "Kontroll-Alarm: Was ist hier das eigentliche Problem?",
  "clues": [
   "Das Projektteam will Copilot im Dezember 2026 ausrollen und als Schutz vor Überfreigabe Restricted SharePoint Search mit einer Allow-List der 100 wichtigsten Sites einschalten."
  ],
  "answers": [
   "Auslaufendes Werkzeug: Restricted SharePoint Search lässt sich seit dem 31. Juli 2026 nicht mehr neu aktivieren – auf Restricted Content Discovery und echte Bereinigung setzen",
   "Die Allow-List ist zu klein – mit 500 Sites wäre der Schutz vollständig",
   "Restricted SharePoint Search entzieht Benutzern dauerhaft Berechtigungen – das stört den Betrieb",
   "Kein Problem – Restricted SharePoint Search ist eine Sicherheitsgrenze und die empfohlene Dauerlösung"
  ],
  "explanation": "Restricted SharePoint Search wird eingestellt: Seit dem 31. Juli 2026 ist keine neue Aktivierung mehr möglich, Microsoft verweist auf Restricted Content Discovery. Zudem war RSS nie eine Sicherheitsgrenze – kürzlich genutzte oder direkt geteilte Inhalte erscheinen trotzdem – und auf 100 Sites begrenzt. Eine grössere Allow-List würde also nichts lösen; nachhaltig sind die Bereinigung mit SharePoint Advanced Management und Schutz mit Microsoft Purview.",
  "why": [
   "RSS ist ein auslaufendes Übergangswerkzeug ohne Sicherheitsgrenze; Nachfolger ist Restricted Content Discovery.",
   "Mehr Sites auf der Allow-List würden die Lücke schliessen.",
   "RSS ändert die SharePoint-Berechtigungen der Benutzer."
  ],
  "reviewReason": null
 },
 "admin-alarm-audittext-001": {
  "product": "Microsoft Purview",
  "question": "Kontroll-Alarm: Was ist hier das eigentliche Problem?",
  "clues": [
   "Die Compliance-Abteilung meldet: „Purview Audit ist defekt – wir sehen Copilot-Interaktionen mit Zeit, App und genutzten Dateien, aber nirgends den Text der Prompts.“"
  ],
  "answers": [
   "Kein Defekt: Audit-Einträge enthalten keinen Prompt-Text – dafür eDiscovery oder DSPM for AI nutzen",
   "Audit ist nicht aktiviert – sonst stünde der Prompt-Text im Eintrag",
   "Für Prompt-Texte braucht es zuerst eine Aufbewahrungsrichtlinie von mindestens einem Jahr",
   "Copilot speichert Prompts grundsätzlich nicht – sie sind nirgends abrufbar"
  ],
  "explanation": "Purview Audit protokolliert Copilot-Interaktionen automatisch – wer, wann, wo und welche Ressourcen genutzt wurden –, aber nicht den Text von Prompts und Antworten. Dieser liegt in einem versteckten Ordner im Postfach des Benutzers und ist über eDiscovery oder den Aktivitäts-Explorer in DSPM for AI einsehbar. Die Annahme, Prompts würden gar nicht gespeichert, ist falsch: Sie lassen sich per Aufbewahrungsrichtlinie sogar gezielt verwalten.",
  "why": [
   "Audit liefert Metadaten; den Text zeigen eDiscovery oder DSPM for AI.",
   "Erst ein aktiviertes Audit schreibt den Prompt-Text ins Log.",
   "Prompts existieren nur während der laufenden Sitzung."
  ],
  "reviewReason": null
 },
 "admin-alarm-extract-001": {
  "product": "Microsoft Purview",
  "question": "Kontroll-Alarm: Was ist hier das eigentliche Problem?",
  "clues": [
   "Nach dem Rollout beschweren sich Mitarbeitende: Bei Dokumenten mit dem Label „Vertraulich – Nur lesen“ fasst Copilot nichts zusammen, sondern zeigt nur einen Link. Ist ein solches Dokument geöffnet, ist Copilot in der App nicht nutzbar."
  ],
  "answers": [
   "Kein Fehler: Das Label verschlüsselt ohne EXTRACT-Recht (Kopieren) – Copilot respektiert das",
   "Den Benutzern fehlt eine Zusatzlizenz für verschlüsselte Inhalte",
   "Der semantische Index hat diese Dokumente noch nicht verarbeitet",
   "Restricted Content Discovery ist für die Site aktiv"
  ],
  "explanation": "Bei verschlüsselten Inhalten braucht der Benutzer neben VIEW auch das Nutzungsrecht EXTRACT (im Purview-Portal „Copy and extract content“), damit Copilot Text daraus zurückgibt. Fehlt EXTRACT, liefert Copilot nur einen Link, und im geöffneten Dokument steht Copilot nicht zur Verfügung. Restricted Content Discovery würde die Datei dagegen gar nicht erst in Copilot-Ergebnissen auftauchen lassen – ein Link wäre dann nicht zu sehen.",
  "why": [
   "Ohne EXTRACT-Recht gibt Copilot nur einen Link statt einer Zusammenfassung.",
   "Verschlüsselte Dokumente benötigen eine eigene Copilot-Lizenz.",
   "Neue Dokumente brauchen Wochen, bis Copilot sie sieht."
  ],
  "reviewReason": null
 },
 "admin-decide-rcdrac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Entscheide dich: Auffindbarkeit drosseln oder Zugriff sperren?",
  "clues": [
   "Eine HR-Site ist breit freigegeben. Während der Prüfung soll ihr Inhalt nicht mehr in Copilot-Antworten und in der organisationsweiten Suche auftauchen.",
   "Wer heute über Links direkt in der Site arbeitet, soll ungestört weiterarbeiten können."
  ],
  "answers": [
   "Restricted Content Discovery für die Site",
   "Restricted Access Control mit einer HR-Sicherheitsgruppe",
   "Die Site manuell aus dem semantischen Index löschen lassen",
   "Allen Benutzern die Copilot-Lizenz bis zum Ende der Prüfung entziehen"
  ],
  "explanation": "Restricted Content Discovery begrenzt die Auffindbarkeit in Copilot und organisationsweiter Suche, ohne Berechtigungen zu ändern – direkter Zugriff bleibt erhalten. Restricted Access Control beschränkt dagegen den Zugriff selbst auf Mitglieder der festgelegten Gruppen; alle anderen wären auch über ihre Links ausgesperrt. Lizenzen zu entziehen würde das Problem nur verdecken statt es zu lösen.",
  "why": [
   "Gefordert ist weniger Auffindbarkeit, nicht weniger Zugriffsrechte.",
   "Nur eine Zugriffssperre verhindert, dass Copilot die Inhalte findet.",
   "Der semantische Index lässt sich pro Site gezielt leeren."
  ],
  "reviewReason": null
 },
 "admin-decide-websearch-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Entscheide dich: Welche Einstellung für die Websuche passt?",
  "clues": [
   "Die Rechtsabteilung verlangt: Im Arbeitsmodus (Work) von Microsoft Copilot keine Webinhalte – im Web-Modus und in Copilot Chat ist die Websuche in Ordnung.",
   "Das Research-Team fragt, ob Researcher danach weiterhin im Web recherchieren kann."
  ],
  "answers": [
   "„Allow web search in Copilot“ auf „In Work deaktiviert, in Web und Copilot Chat aktiviert“ – und dem Team sagen, dass Researcher und Cowork dann keine Websuche haben",
   "Dieselbe Option wählen – Researcher behält die Websuche über seinen eigenen Schalter",
   "„Zusätzliche optionale verbundene Erlebnisse“ deaktivieren – das betrifft nur die Websuche",
   "Die Richtlinie nicht konfigurieren und die Benutzer bitten, den Web-Schalter selbst auszuschalten"
  ],
  "explanation": "Die Richtlinie „Allow web search in Copilot“ im Cloud Policy Service bietet genau die Option „Disabled in Microsoft Copilot Work mode; Enabled in Web mode and Copilot Chat“. Laut Dokumentation ist damit aber auch die Websuche in Researcher und Cowork deaktiviert – das musst du dem Team offen sagen. Optionale verbundene Erlebnisse abzuschalten würde dagegen viele weitere Microsoft-365-Funktionen einschränken, und ein freiwilliger Benutzerschalter erfüllt keine verbindliche Vorgabe.",
  "why": [
   "Die passende Option erfüllt die Vorgabe, nimmt aber Researcher und Cowork die Websuche.",
   "Researcher ignoriert die Admin-Richtlinie dank eigenem Schalter.",
   "Verbundene Erlebnisse betreffen ausschliesslich die Copilot-Websuche."
  ],
  "reviewReason": null
 },
 "admin-nba-dagreview-001": {
  "product": "SharePoint Advanced Management",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Der Bericht „Site permissions across your organization“ zeigt 40 Sites, die an „Jeder ausser externen Benutzern“ freigegeben sind. Die Site-Besitzer kennen ihre Inhalte am besten, und der Betrieb soll möglichst wenig gestört werden."
  ],
  "answers": [
   "Site Access Review starten, damit die Besitzer ihre Berechtigungen prüfen und anpassen",
   "Alle 40 Sites sofort löschen",
   "Restricted SharePoint Search mit einer Allow-List aktivieren",
   "Den Bericht monatlich wiederholen und vorerst nichts unternehmen"
  ],
  "explanation": "Für eine gemeinsame Bereinigung empfiehlt die Dokumentation den Site Access Review: Site-Besitzer prüfen und aktualisieren die Berechtigungen selbst, was Sicherheit und Produktivität ausbalanciert. Für akute Fälle mit sehr sensiblen Inhalten wäre Restricted Access Control die Sofortmassnahme. Sites zu löschen oder nur weiter zu beobachten, würde entweder Arbeit zerstören oder das Risiko bestehen lassen.",
  "why": [
   "Besitzer einzubinden ist der vorgesehene Weg für eine störungsarme Bereinigung.",
   "Nur eine sofortige Löschung beseitigt das Risiko sicher.",
   "Erst nach einem Monat Beobachtung gibt es genug Daten für Massnahmen."
  ],
  "reviewReason": null
 },
 "admin-nba-blueprint-001": {
  "product": "Übermässige Freigaben",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Ihr startet die Copilot-Einführung nach dem Blueprint „Secure and Govern Microsoft 365 Copilot“. Es gibt noch keinen Überblick, welche Sites und Inhalte besonders riskant sind."
  ],
  "answers": [
   "Hochrisiko-Sites und -Inhalte identifizieren und dann Übergangsschutz für Copilot anwenden",
   "Zuerst Compliance-Manager-Vorlagen für KI-Regulierungen ausfüllen",
   "Copilot breit lizenzieren und Rückmeldungen abwarten",
   "Sofort alle Sites per Restricted Content Discovery ausblenden"
  ],
  "explanation": "Der Blueprint beginnt mit der Säule „Überfreigabe beheben“: Hochrisiko-Sites und -Inhalte identifizieren, Übergangsschutz für Copilot anwenden und dann Zugriffe und Berechtigungen bereinigen – so sinkt die Exponierung schon vor der vollständigen Bereinigung. Die KI-Regulierung folgt erst in der dritten Säule. Alle Sites pauschal auszublenden, würde Copilot dagegen viel nützliches Wissen entziehen, statt gezielt das Risiko zu senken.",
  "why": [
   "Erst wissen, wo das Risiko liegt, dann gezielt eindämmen.",
   "Regulatorische Vorlagen kommen immer vor der Bereinigung.",
   "Ein breiter Rollout deckt Risiken am schnellsten auf."
  ],
  "reviewReason": null
 },
 "admin-odd-copilotdlp-001": {
  "product": "Microsoft Purview",
  "question": "Wer passt nicht? Was kann DLP für Copilot NICHT?",
  "clues": [
   "Du planst eine DLP-Richtlinie für den Standort „Microsoft Copilot, Copilot Chat und Copilot Cowork“. Drei Optionen gibt es dort, eine nicht."
  ],
  "answers": [
   "Inhalte von Dateien prüfen, die Benutzer direkt in den Prompt hochladen",
   "Prompts mit sensiblen Informationstypen blockieren",
   "Die Websuche unterbinden, wenn der Prompt sensible Informationstypen enthält",
   "Dateien und E-Mails mit bestimmten Sensitivity Labels von der Verarbeitung ausschliessen"
  ],
  "explanation": "DLP für Copilot kann Prompts mit sensiblen Informationstypen blockieren, für solche Prompts die Websuche unterbinden und gelabelte Dateien sowie E-Mails von der Verarbeitung ausschliessen. Direkt hochgeladene Dateien kann DLP jedoch nicht scannen – geprüft wird nur der eingetippte Prompt-Text. Diese Lücke gehört in deine Risikobewertung, statt dich allein auf DLP zu verlassen.",
  "why": [
   "Hochgeladene Dateien scannt DLP nicht, nur den Prompt-Text.",
   "DLP kann die Websuche von Copilot nicht beeinflussen.",
   "Labels lassen sich nur über Verschlüsselung durchsetzen, nicht per DLP."
  ],
  "reviewReason": null
 },
 "admin-myth-containerlabel-001": {
  "product": "Microsoft Purview",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Ein Sensitivity Label auf einem Team wird nicht an dessen Dateien und Kanalnachrichten vererbt – fasst Copilot Chat Kanalnachrichten aus einem als ‚Vertraulich‘ gelabelten Team zusammen, zeigt es dafür kein Label an.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Das stimmt: Labels auf Containern wie Teams, SharePoint-Sites oder Gruppen werden laut Purview-Dokumentation nicht an die enthaltenen Elemente vererbt, daher zeigt Copilot bei solchen Kanalnachrichten kein Label an und vererbt auch keines auf neue Inhalte. Verbreitet ist der Irrglaube, das Container-Label schütze automatisch alles darin. Wer einzelne Dateien schützen will, muss sie selbst labeln.",
  "why": [
   "Container-Labels schützen den Container, nicht die einzelnen Elemente.",
   "Container-Labels werden nach 24 Stunden automatisch auf alle Inhalte übertragen.",
   "Copilot liest immer das Label der übergeordneten Site und zeigt es an."
  ],
  "reviewReason": null
 },
 "admin-myth-bingquery-001": {
  "product": "Datenschutz",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Die Bing-Suchanfragen, die Copilot Chat aus Prompts ableitet, bestehen nur aus einigen Wörtern und sind nicht mit dem Konto oder der Organisation verknüpft.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Laut Microsoft Support bestehen die von Copilot Chat ausgelösten Bing-Anfragen aus wenigen Wörtern, die aus dem Prompt abgeleitet werden, und sind nicht mit Konto oder Organisation verknüpft. Trotzdem werden Prompts, diese Suchanfragen und Antworten protokolliert, sodass die IT sie mit Such- und Audit-Werkzeugen einsehen kann. Falsch wäre also die Annahme, der vollständige Prompt samt Benutzerkonto gehe an Bing.",
  "why": [
   "Bing erhält nur kurze, nicht zugeordnete Suchbegriffe.",
   "Bing erhält den vollständigen Prompt inklusive Benutzername.",
   "Suchanfragen werden nirgends protokolliert."
  ],
  "reviewReason": null
 },
 "admin-usecase-teamsmeeting-001": {
  "product": "Copilot in Teams",
  "question": "Welche Einstellung eignet sich am besten?",
  "clues": [
   "Die Geschäftsleitung will Copilot in vertraulichen Teams-Besprechungen für Notizen und Aufgaben nutzen – aber ohne dass ein Transkript oder eine Aufzeichnung entsteht."
  ],
  "answers": [
   "Copilot-Besprechungsoption „Nur während der Besprechung“",
   "Copilot-Option „Während und nach der Besprechung“ mit Transkription",
   "Copilot für diese Besprechungen ausschalten",
   "Transkription aktivieren und das Transkript nach der Sitzung löschen"
  ],
  "explanation": "Mit „Nur während der Besprechung“ erstellt Copilot Notizen und Aufgaben live, ohne Transkript oder Aufzeichnung; nach dem Ende ist Copilot im Recap nicht verfügbar. Wichtig für Admins: Je nach Purview-Aufbewahrungsrichtlinien können Prompts und Antworten trotzdem aufbewahrt und per eDiscovery auffindbar sein. Copilot ganz auszuschalten würde dagegen genau die gewünschte Unterstützung verhindern.",
  "why": [
   "Copilot arbeitet live während der Sitzung – ohne Transkript.",
   "Copilot funktioniert in Besprechungen nur mit gespeichertem Transkript.",
   "Ohne Transkript gibt es nichts, was Purview aufbewahren könnte."
  ],
  "reviewReason": null
 },
 "admin-usecase-externalmail-001": {
  "product": "Microsoft Purview",
  "question": "Welche Kontrolle eignet sich am besten?",
  "clues": [
   "Die Security-Abteilung befürchtet, dass externe E-Mails versteckte Anweisungen (Prompt Injection) enthalten. Copilot soll sich nur noch auf interne Quellen stützen – lesen sollen die Benutzer ihre E-Mails aber weiterhin."
  ],
  "answers": [
   "DLP-Richtlinie für Copilot mit der Bedingung „E-Mail von externen Benutzern empfangen“",
   "Transportregel, die externe E-Mails in Quarantäne verschiebt",
   "Sensitivity Label „Extern“ mit Verschlüsselung auf alle eingehenden E-Mails",
   "Restricted Content Discovery für die Postfächer"
  ],
  "explanation": "Die DLP-Bedingung „Email is received from > External users“ (in Vorschau) schliesst E-Mails von Absendern ausserhalb der akzeptierten Domänen von Grounding, Zusammenfassung und Zitaten in Copilot aus – der Zugriff des Benutzers auf die E-Mail bleibt unberührt. Geprüft werden nur Absender-Metadaten, nicht der Inhalt. Eine Quarantäne-Transportregel würde dagegen die Zustellung selbst behindern, und Restricted Content Discovery gilt nur für SharePoint-Sites.",
  "why": [
   "Der Ausschluss wirkt nur auf Copilot, nicht auf das Postfach.",
   "Nur eine Quarantäne verhindert Prompt Injection zuverlässig.",
   "Verschlüsselung entfernt versteckte Anweisungen aus E-Mails."
  ],
  "reviewReason": null
 },
 "admin-tool-connector-001": {
  "product": "Microsoft 365 Admin Center",
  "question": "Wo setzt du an?",
  "clues": [
   "Über einen Connector gelangen Daten aus einer externen Quelle in Copilot Chat. Deren Sensitivity Labels und Verschlüsselung erkennt Copilot dort nicht – bis zur Klärung soll die Quelle für die Benutzer abgeschaltet werden."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Copilot Chat erkennt Sensitivity Labels und Verschlüsselung von Daten, die über Plugins oder Connectors aus externen Quellen kommen, nicht. Laut Purview-Dokumentation schaltest du solche Plugins im Microsoft 365 Admin Center für die Benutzer ab und trennst die Connector-Verbindung. Eine Purview-Richtlinie würde hier nicht greifen, weil die Labels dieser Daten gar nicht erkannt werden.",
  "why": [
   "Plugins und Connectors werden im Microsoft 365 Admin Center abgeschaltet.",
   "Purview erkennt externe Labels und blockiert sie automatisch.",
   "SharePoint Advanced Management steuert alle Copilot-Datenquellen."
  ],
  "reviewReason": null
 },
 "admin-tool-usagetrend-001": {
  "product": "Copilot-Nutzungsbericht",
  "question": "Wo setzt du an?",
  "clues": [
   "Die Geschäftsleitung will monatlich sehen, wie sich Nutzung und Lizenzauslastung von Copilot entwickeln, um Lizenzen umzuverteilen – ohne einzelne Personen zu bewerten. Ein Kollege schlägt vor, dafür Audit-Logs auszuwerten."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Der Adoption-Leitfaden für IT-Admins empfiehlt, Nutzung und Lizenzen über die Zeit zu verfolgen und daraus Lizenz- und Befähigungsentscheide abzuleiten, ohne Einzelpersonen zu bewerten – dafür sind Copilot-Nutzungsbericht und Copilot Analytics gemacht. Audit-Logs in Purview dienen dagegen Sicherheit und Compliance; daraus gebaute Nutzungszahlen können von den offiziellen Berichten abweichen.",
  "why": [
   "Nutzungs- und Lizenztrends liefern die Copilot-Berichte, nicht das Audit-Log.",
   "Audit-Logs sind die offizielle Quelle für Nutzungszahlen.",
   "Lizenzentscheide trifft man im Power Platform Admin Center."
  ],
  "reviewReason": null
 },
 "admin-tool-promptdlp-001": {
  "product": "Microsoft Purview",
  "question": "Wo setzt du an?",
  "clues": [
   "Mitarbeitende kopieren Kreditkartennummern in Copilot-Prompts. Copilot soll in solchen Fällen nicht antworten und die Daten weder für das Grounding noch für die Websuche verwenden."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Data Loss Prevention in Microsoft Purview schützt Copilot-Interaktionen, indem sie sensible Informationen im Prompt erkennt und verhindert, dass Copilot oder Agents antworten, Grounding betreiben oder im Web suchen. Eine reine Abschaltung der Websuche über die Copilot-Einstellungen würde dagegen die Antwort auf den sensiblen Prompt nicht verhindern.",
  "why": [
   "DLP für Copilot erkennt sensible Daten im Prompt und blockiert die Verarbeitung.",
   "Prompts lassen sich nur über den Entzug von Lizenzen kontrollieren.",
   "SharePoint Advanced Management prüft Prompt-Inhalte."
  ],
  "reviewReason": null
 },
 "admin-tool-departinguser-001": {
  "product": "Microsoft Purview",
  "question": "Wo setzt du an?",
  "clues": [
   "Eine Mitarbeiterin verlässt das Unternehmen, ihr Konto wird gelöscht. Die Rechtsabteilung verlangt, dass ihre Copilot-Prompts und -Antworten für ein laufendes Verfahren auffindbar bleiben."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Copilot-Interaktionen liegen in einem versteckten Ordner im Exchange-Postfach. Wird das Konto gelöscht, landen sie in einem inaktiven Postfach, bleiben den zuvor zugewiesenen Aufbewahrungsrichtlinien unterworfen und sind per eDiscovery durchsuchbar – beides steuerst du in Microsoft Purview. Eine Lizenzänderung im Microsoft 365 Admin Center würde die Daten dagegen nicht für das Verfahren sichern.",
  "why": [
   "Aufbewahrung und eDiscovery für Copilot-Interaktionen laufen über Purview.",
   "Copilot-Prompts liegen in SharePoint und werden dort gesichert.",
   "Eine weiterhin zugewiesene Lizenz sichert die Daten automatisch."
  ],
  "reviewReason": null
 },
 "admin-tool-rac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Wo setzt du an?",
  "clues": [
   "In der Site der Forschungsabteilung gibt es Ordner mit unterbrochener Vererbung und alten Freigabelinks. Unabhängig davon sollen nur Mitglieder der Forschungsgruppe auf die Site zugreifen können – auch über Copilot."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Restricted Access Control (RAC) aus SharePoint Advanced Management wird auf Site-Ebene gesetzt: Selbst wenn einzelne Dateien oder Ordner überfreigegeben sind, erhalten nur Benutzer der erlaubten Gruppen Zugriff, und Copilot hält sich an die Richtlinie. Eine Purview-DLP-Richtlinie würde dagegen nur die Verarbeitung durch Copilot einschränken, nicht den Zugriff auf die Site.",
  "why": [
   "RAC beschränkt den Site-Zugriff auf Gruppen – Copilot respektiert das.",
   "Purview-Labels ersetzen alte Freigabelinks automatisch.",
   "Ohne Bereinigung jedes einzelnen Ordners ist keine Einschränkung möglich."
  ],
  "reviewReason": null
 },
 "admin-tool-webtoggle-001": {
  "product": "Befähigung",
  "question": "Wo setzt du an?",
  "clues": [
   "Ein Benutzer meldet, dass Copilot Chat keine aktuellen Webinfos mehr liefert. Die Organisation erlaubt die Websuche; im Gespräch stellt sich heraus, dass er in den Personalisierungs-Einstellungen etwas umgestellt hat."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Erlaubt die Organisation die Websuche, kann jeder Benutzer sie in Copilot Chat unter Einstellungen > Personalisierung > Erweitert per Schalter selbst ein- und ausschalten. Hier genügt es, dem Benutzer diesen Schalter zu zeigen – eine Admin-Massnahme ist nicht nötig. Nur wenn die Organisation die Websuche deaktiviert hätte, müsste die Richtlinie angepasst werden.",
  "why": [
   "Der Benutzer hat seinen eigenen Websuche-Schalter deaktiviert.",
   "Die Websuche muss pro Benutzer im Admin Center freigeschaltet werden.",
   "Die Copilot-Lizenz des Benutzers ist abgelaufen."
  ],
  "reviewReason": null
 },
 "admin-copilotdashboard-201": {
  "product": "Copilot Analytics",
  "question": "Wer bin ich?",
  "clues": [
   "Ich helfe Führungskräften, den Wert von KI im Arbeitsalltag sichtbar zu machen.",
   "Meine Kennzahlen gliedere ich in Bereitschaft, Nutzung, Wirkung und Stimmung.",
   "Ich schätze, wie viele Stunden Copilot unterstützt hat, und rechne sie standardmässig mit 72 US-Dollar pro Stunde in einen Wert um.",
   "Um mich anzusehen, braucht niemand eine kostenpflichtige Viva-Insights-Lizenz oder eine Copilot-Lizenz."
  ],
  "answers": [
   "Microsoft Copilot Dashboard (Viva Insights)",
   "Copilot-Nutzungsbericht",
   "AI Adoption Score",
   "Copilot Readiness Report"
  ],
  "explanation": "Das Copilot Dashboard in Viva Insights deckt Bereitschaft, Nutzung, Wirkung und Stimmung ab und schätzt mit den ‚Copilot assisted hours‘ die unterstützte Zeit samt Geldwert (Stundensatz anpassbar). Zum Ansehen braucht es weder eine bezahlte Viva-Insights- noch eine Copilot-Lizenz; welche Funktionen erscheinen, hängt aber von der Zahl zugewiesener Lizenzen ab. Der Copilot Usage Report im Admin Center zeigt dagegen aktive und lizenzierte Benutzer, aber keine Wirkungsschätzung.",
  "why": [
   "Nur das Copilot Dashboard verbindet Nutzung mit Wirkungs- und Stimmungsdaten und schätzt die unterstützten Stunden.",
   "Der Usage Report liefert dieselben Geldwerte, er liegt nur im Admin Center statt in Viva Insights.",
   "Der AI Adoption Score rechnet aktive Copilot-Tage direkt in eingesparte Franken um."
  ],
  "reviewReason": null
 },
 "admin-advancedreporting-201": {
  "product": "Copilot Analytics",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin für Fragen gedacht, die ein Standardbericht nicht beantwortet.",
   "Ich biete vorkonfigurierte Power-BI-Vorlagen und über 100 Copilot-Kennzahlen.",
   "Lädst du Geschäftsdaten wie Abschlussgrössen oder Ticket-Lösungszeiten hoch, setze ich sie in Bezug zur Copilot-Nutzung.",
   "Eigene Abfragen darf in mir nur einrichten, wer die Rolle Insights Analyst hat."
  ],
  "answers": [
   "Agent Dashboard",
   "Advanced Reporting in Viva Insights",
   "Microsoft Copilot Dashboard",
   "Copilot-Nutzungsbericht"
  ],
  "explanation": "Advanced Reporting in Viva Insights gehört zu Copilot Analytics und bietet vorkonfigurierte Power-BI-Vorlagen, mehr als 100 Copilot-Kennzahlen und den Upload von Geschäftsdaten, etwa für den Copilot Business Impact Report. Benutzerdefinierte Abfragen kann nur die Rolle Insights Analyst einrichten. Das Copilot Dashboard liefert dagegen fertige Einblicke, aber keine frei anpassbaren Abfragen mit eigenen Geschäftskennzahlen.",
  "why": [
   "Advanced Reporting verbindet frei wählbare Copilot-Kennzahlen mit hochgeladenen Geschäftsdaten.",
   "Das Copilot Dashboard erlaubt allen Managern beliebige eigene Power-BI-Abfragen.",
   "Der Usage Report importiert Geschäftskennzahlen direkt aus dem CRM."
  ],
  "reviewReason": null
 },
 "admin-consumptiondashboard-201": {
  "product": "Copilot Analytics",
  "question": "Wer bin ich?",
  "clues": [
   "Mich interessiert weniger, wie oft jemand Copilot nutzt, sondern was es kostet.",
   "Ich zeige, wie Copilot Credits über Agents, Dienste und Benutzer verbraucht werden.",
   "Ich mache sichtbar, welche Teams den Verbrauch treiben.",
   "Ich warne dich vor Benutzern und Ausgaberichtlinien, die bald an ihr Limit stossen."
  ],
  "answers": [
   "AI Adoption Score",
   "Copilot Readiness Report",
   "Consumption Dashboard",
   "Agent Dashboard"
  ],
  "explanation": "Das Consumption Dashboard in Copilot Analytics zeigt, wie Copilot Credits über Agents, Dienste und Benutzer verbraucht werden, und hebt Benutzer und Ausgaberichtlinien hervor, die sich ihrem Limit nähern. Zugriff haben Insights Analysts mit globalem Zugriff, Manager und Global Admins. Das Agent Dashboard zeigt dagegen, wie Agents genutzt und übernommen werden – nicht in erster Linie die Kosten.",
  "why": [
   "Das Consumption Dashboard ist auf den Verbrauch von Copilot Credits und nahende Ausgabenlimits ausgerichtet.",
   "Das Agent Dashboard ist der zentrale Ort, um Ausgabenlimits pro Benutzer zu überwachen.",
   "Der Readiness Report zeigt, welche Teams am meisten Credits verbrauchen."
  ],
  "reviewReason": null
 },
 "admin-champions-201": {
  "product": "Copilot Champions",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin weder ein Tool noch eine Einstellung im Admin Center.",
   "Ich verbinde technisches Verständnis mit Fähigkeiten im Umgang mit Menschen.",
   "Ich entlaste das Kernprojektteam und gebe Rückmeldungen an Projektteam und Sponsoren.",
   "Microsoft bietet mir eine eigene Community mit Zugang zu Fachleuten – ein Informatikstudium brauche ich dafür nicht."
  ],
  "answers": [
   "AI Administrator",
   "Copilot Success Kit",
   "Helpdesk",
   "Copilot Champions"
  ],
  "explanation": "Champions treiben Engagement und Veränderung, indem sie technisches Verständnis mit Menschenkenntnis verbinden, Kolleginnen und Kollegen unterstützen und dem Projektteam Rückmeldungen geben. Über die Microsoft Champions Community erhalten sie Zugang zu Fachleuten und Material; ein Informatikabschluss ist nicht nötig. Der AI Administrator ist dagegen eine Admin-Rolle für Einstellungen – kein Netzwerk von Fürsprechenden in den Teams.",
  "why": [
   "Champions sind Menschen, die die Einführung in ihren Teams vorantreiben und das Projektteam entlasten.",
   "Der AI Administrator übernimmt diese Aufgabe automatisch, sobald er Copilot-Rechte hat.",
   "Das Success Kit ist eine Community mit direktem Zugang zu Microsoft-Fachleuten."
  ],
  "reviewReason": null
 },
 "admin-successkit-201": {
  "product": "Copilot Success Kit",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin ein Paket zum Herunterladen, kein Portal.",
   "Für IT-Fachleute enthalte ich einen Leitfaden zur technischen Bereitschaft.",
   "Für die Befähigung bringe ich einen User Enablement Guide und eine Checkliste für die Adoptionsplanung mit.",
   "Ich enthalte sogar einen Leitfaden zur Lizenzzuweisung."
  ],
  "answers": [
   "Copilot Success Kit",
   "Agent Success Kit",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery"
  ],
  "explanation": "Das Copilot Success Kit auf adoption.microsoft.com bündelt Ressourcen nach Rolle: Technical Readiness Guide und Leitfaden zur Lizenzzuweisung für die IT, User Enablement Guide und Checkliste zur Adoptionsplanung für die Befähigung. Das Agent Success Kit konzentriert sich dagegen auf die Vorbereitung für Agents. Die Scenario Library ist eine interaktive Sammlung von Anwendungsfällen, kein Rollout-Paket.",
  "why": [
   "Das Success Kit vereint Leitfäden für technische Bereitschaft, Befähigung, Adoptionsplanung und Lizenzzuweisung.",
   "Das Agent Success Kit ist der einzige Ort mit einem Leitfaden zur Lizenzzuweisung.",
   "Die Prompt Gallery enthält die Checkliste für die Adoptionsplanung."
  ],
  "reviewReason": null
 },
 "admin-scenariolibrary-201": {
  "product": "Microsoft Scenario Library",
  "question": "Wer bin ich?",
  "clues": [
   "Ich liefere Inspiration statt Einstellungen.",
   "Du durchsuchst mich nach Funktion – etwa Finanzen, Personalwesen oder Recht.",
   "Branchen wie Gesundheitswesen, Fertigung oder Verwaltung haben bei mir eigene Bereiche.",
   "Zum Herunterladen biete ich funktionale Szenario-Kits und ‚Day in the Life‘-Leitfäden."
  ],
  "answers": [
   "Microsoft Copilot Dashboard",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery",
   "Copilot Success Kit"
  ],
  "explanation": "Die Microsoft Scenario Library auf adoption.microsoft.com hilft, KI auf konkrete Geschäftsszenarien zu übertragen: Du filterst nach Funktion oder Branche und lädst Szenario-Kits, Szenario-Leitfäden und ‚Day in the Life‘-Guides herunter. Die Prompt Gallery liefert dagegen einzelne, sofort nutzbare Prompts, aber keine ausgearbeiteten Szenarien pro Branche.",
  "why": [
   "Die Scenario Library ordnet KI-Szenarien nach Funktion und Branche und bietet Downloads dazu.",
   "Die Prompt Gallery ist nach Branchen wie Fertigung oder Gesundheitswesen gegliedert.",
   "Das Copilot Dashboard schlägt pro Branche passende Szenarien vor."
  ],
  "reviewReason": null
 },
 "admin-envrouting-201": {
  "product": "Power Platform Admin Center",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Premium-Governance-Funktion im Power Platform Admin Center.",
   "Ich sorge dafür, dass nicht mehr alle Ersteller in der Default-Umgebung bauen.",
   "Wer Copilot Studio, Power Apps oder Power Automate öffnet, landet dank mir in einer eigenen Entwicklerumgebung.",
   "Meine Umgebungen sind verwaltet und erlauben anfangs Freigaben an höchstens fünf Einzelpersonen, ohne Sicherheitsgruppen."
  ],
  "answers": [
   "Datenrichtlinien (DLP)",
   "Agent Registry",
   "Umgebungsrouting",
   "Umgebungsgruppen"
  ],
  "explanation": "Umgebungsrouting leitet neue oder bestehende Ersteller beim Öffnen von Copilot Studio, Power Apps oder Power Automate automatisch in eine persönliche, verwaltete Entwicklerumgebung statt in die Default-Umgebung. Diese ist mit Freigabelimits (keine Sicherheitsgruppen, fünf Personen) vorkonfiguriert und kann direkt einer Umgebungsgruppe zugeordnet werden. Umgebungsgruppen allein ordnen und regeln Umgebungen, schicken aber niemanden automatisch in einen eigenen Arbeitsbereich.",
  "why": [
   "Umgebungsrouting schickt Ersteller automatisch in eigene, verwaltete Entwicklerumgebungen.",
   "Umgebungsgruppen erstellen für jeden Ersteller automatisch eine eigene Umgebung.",
   "Datenrichtlinien bestimmen, in welcher Umgebung ein Ersteller landet."
  ],
  "reviewReason": null
 },
 "admin-agent365-201": {
  "product": "Agent 365",
  "question": "Wer bin ich?",
  "clues": [
   "Ich bin eine Plattform für den Überblick über KI-Agents, kein einzelner Bericht.",
   "Ich stütze mich auf vier Säulen: Management, Governance, Sicherheit und Geschäftswert.",
   "Ich zeige Agents von Microsoft, von Partnern und aus eigenen Teams – auch solche, die auf anderen Plattformen gebaut wurden.",
   "Ich werde pro Benutzer lizenziert; mindestens eine Person braucht eine passende Lizenz, damit ich aktiviert werden kann."
  ],
  "answers": [
   "Copilot Studio",
   "Microsoft Purview",
   "Agent Store",
   "Microsoft Agent 365"
  ],
  "explanation": "Microsoft Agent 365 bietet eine gemeinsame Sicht auf alle Agents im Unternehmen – egal ob von Microsoft, Partnern oder eigenen Teams – und ruht auf Management, Governance, Sicherheit und Geschäftswert. Es wird pro Benutzer lizenziert; mindestens ein Benutzer braucht eine qualifizierende Agent-365-Lizenz. Copilot Studio ist dagegen ein Werkzeug zum Bauen von Agents, und im Agent Store finden und installieren Benutzer Agents.",
  "why": [
   "Agent 365 ist die übergreifende Plattform, um alle Agents zu verwalten, zu steuern, abzusichern und ihren Nutzen zu sehen.",
   "Copilot Studio zeigt auch Agents, die auf fremden Plattformen gebaut wurden, samt Risiken.",
   "Der Agent Store ist das Admin-Werkzeug für Governance und Sicherheit."
  ],
  "reviewReason": null
 },
 "admin-pilotkit-201": {
  "product": "Adoption-Massnahmen",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Nächste Woche startet die erste Copilot-Pilotgruppe. Bisher existiert nur eine Excel-Liste, wer eine Lizenz bekommt."
  ],
  "answers": [
   "Ein Bereitstellungspaket mit Vorabprüfungen, gestaffelter Lizenzzuweisung, Datenschutztests, Helpdesk-Leitfaden, Champion-Übergabe und Go/No-Go-Kriterien erstellen",
   "Allen Mitarbeitenden gleichzeitig eine Lizenz zuweisen, damit niemand benachteiligt wird",
   "Den Pilot einfach starten und Datenschutztests erst bei Beschwerden durchführen",
   "Auf Erfolgskriterien verzichten, weil sich der Nutzen von KI ohnehin nicht messen lässt"
  ],
  "explanation": "Die Seite für IT-Admins auf adoption.microsoft.com empfiehlt für die Umsetzung ein schrittweises Bereitstellungspaket: Vorabprüfungen, gestaffelte Lizenzzuweisung, Datenschutztests, Helpdesk-Anleitung, Übergabe an Champions und klare Go/No-Go-Kriterien – jede Aufgabe mit Verantwortlichen. Eine reine Lizenzliste deckt nur einen kleinen Teil ab. Alle gleichzeitig zu lizenzieren würde dagegen den kontrollierten, gestaffelten Rollout aushebeln.",
  "why": [
   "Ein Pilot braucht neben Lizenzen auch Tests, Support, Champions und klare Entscheidungskriterien.",
   "Ein Pilot ist fairer, wenn alle gleichzeitig starten.",
   "Datenschutztests lohnen sich erst, wenn ein Problem gemeldet wird."
  ],
  "reviewReason": null
 },
 "admin-deploytracking-201": {
  "product": "Adoption-Massnahmen",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Nach drei Monaten Rollout will die Geschäftsleitung wissen, ob weitere Lizenzen gekauft werden sollen. Ein Teamleiter schlägt vor, Mitarbeitende mit wenig Nutzung namentlich aufzulisten."
  ],
  "answers": [
   "Alle ungenutzten Lizenzen sofort entziehen und den Rollout stoppen",
   "Nutzung, Lizenzen, Support und Governance über die Zeit auswerten und daraus Lizenz- und Befähigungsempfehlungen ableiten – ohne Einzelpersonen zu bewerten",
   "Eine namentliche Rangliste der Wenignutzenden an alle Teamleitungen senden",
   "Prompts pro Person aus dem Purview-Audit-Log zählen und als Leistungskennzahl verwenden"
  ],
  "explanation": "Adoption.microsoft.com empfiehlt, die Bereitstellung anhand von Nutzung, Lizenzen, Support und Governance über die Zeit zu verfolgen, um zu sehen, was funktioniert und wo Lücken bleiben – und daraus Lizenz- und Befähigungsentscheide abzuleiten, ohne Einzelpersonen zu bewerten. Eine namentliche Rangliste würde genau das tun und Vertrauen kosten. Auch Prompt-Zählungen pro Person wären eine Leistungsbewertung statt einer Entscheidungsgrundlage für den Rollout.",
  "why": [
   "Entscheide über Lizenzen und Befähigung auf Basis von Trends und Lücken, nicht durch Bewertung einzelner Personen.",
   "Namentliche Ranglisten motivieren am schnellsten und sind die empfohlene Methode.",
   "Ungenutzte Lizenzen sind ein Beweis, dass Copilot gescheitert ist."
  ],
  "reviewReason": null
 },
 "admin-community-201": {
  "product": "Copilot Champions",
  "question": "Was ist der nächste sinnvolle Schritt?",
  "clues": [
   "Nach dem Start tauchen viele Fragen auf, und gute Beispiele verpuffen in Einzelchats. Deine Organisation nutzt bereits Viva Engage."
  ],
  "answers": [
   "Eine einmalige Organisationsnachricht mit Link zur Dokumentation senden und das Thema abschliessen",
   "Weitere Lizenzen kaufen, damit mehr Personen Fragen stellen können",
   "Eine Adoptions-Community mit der Copilot-Community-Vorlage in Viva Engage aufbauen und Erfolgsgeschichten dort sammeln und teilen",
   "Ein separates Ticketsystem nur für Copilot-Fragen einführen"
  ],
  "explanation": "Die Champion-Seite auf adoption.microsoft.com empfiehlt eine Lern-Community: Sie erzeugt Begeisterung, macht Erkenntnisse teilbar und stärkt künftige Champions. Für Unternehmen mit Viva Engage wird die Copilot-Community-Vorlage empfohlen; kleinere Organisationen können auch Teams nutzen. Eine einmalige Nachricht oder ein Ticketsystem beantwortet zwar einzelne Fragen, baut aber keinen dauerhaften Austausch auf.",
  "why": [
   "Eine Community bündelt Fragen und Erfolgsgeschichten und hält das Lernen in Gang.",
   "Ein Ticketsystem ersetzt eine Community, weil jede Frage einzeln beantwortet wird.",
   "Eine einzelne Nachricht reicht, weil Benutzer die Dokumentation selbst durcharbeiten."
  ],
  "reviewReason": null
 },
 "admin-sentiment-201": {
  "product": "Copilot Analytics",
  "question": "Entscheide dich: Wie bringst du die Stimmung der Mitarbeitenden zu Copilot ins Copilot Dashboard?",
  "clues": [
   "Die Geschäftsleitung will neben Nutzungszahlen auch sehen, wie Mitarbeitende den Einfluss von Copilot erleben – am selben Ort wie die übrigen Copilot-Einblicke."
  ],
  "answers": [
   "Ein Forms-Formular, dessen Resultate per E-Mail verteilt werden",
   "Den Copilot Usage Report nach Prompts pro Benutzer filtern",
   "Die Zahl der täglich aktiven Benutzer als Stimmungsindikator verwenden",
   "Eine Viva-Pulse-Umfrage, die in das Microsoft Copilot Dashboard einfliesst"
  ],
  "explanation": "Laut Microsoft Support ist Viva Pulse in das Microsoft Copilot Dashboard integriert, damit Führungskräfte sehen, wie Copilot ihre Belegschaft beeinflusst; das Dashboard selbst liefert datenschutzfreundliche Einblicke in den Einfluss auf zentrale Arbeitsaktivitäten. Ein separates Formular liefert zwar Meinungen, landet aber nicht neben den Dashboard-Einblicken. Nutzungszahlen wie aktive Benutzer oder Prompts sagen wenig darüber, wie Menschen den Nutzen empfinden.",
  "why": [
   "Viva Pulse ist mit dem Copilot Dashboard verbunden und bringt die Stimmung dorthin, wo die Führung bereits hinschaut.",
   "Ein Forms-Formular fliesst automatisch ins Copilot Dashboard ein.",
   "Viele Prompts beweisen, dass Mitarbeitende zufrieden sind."
  ],
  "reviewReason": null
 },
 "admin-payg-201": {
  "product": "Copilot Chat",
  "question": "Entscheide dich: Was brauchst du, damit Mitarbeitende ohne Copilot-Lizenz diesen Agent nutzen können?",
  "clues": [
   "Copilot Chat ist für alle verfügbar. Ein Agent soll Fragen zu HR-Richtlinien beantworten, die auf einer internen SharePoint-Site liegen – auch für Mitarbeitende ohne Copilot-Lizenz."
  ],
  "answers": [
   "Pay-as-you-go-Abrechnung einrichten, damit der Verbrauch dieser Agents verrechnet wird",
   "Nichts – in Copilot Chat sind alle Agents ohne Zusatzkosten enthalten",
   "Den Agent nur in Teams veröffentlichen, dann fallen keine Kosten an",
   "Eine DLP-Richtlinie im Power Platform Admin Center erstellen"
  ],
  "explanation": "Agents, die nur auf Anweisungen und öffentlichen Websites beruhen, sind in Copilot Chat enthalten. Agents mit gemeinsamen Tenant-Daten wie SharePoint werden für Benutzer ohne Copilot-Lizenz nach Verbrauch abgerechnet und sind standardmässig ausgeschaltet; du richtest dafür Pay-as-you-go im Microsoft 365 Admin Center oder im Power Platform Admin Center ein. Eine DLP-Richtlinie regelt dagegen Connectors, nicht die Abrechnung.",
  "why": [
   "Agents mit Tenant-Daten wie SharePoint sind für Benutzer ohne Copilot-Lizenz nur mit verbrauchsabhängiger Abrechnung nutzbar.",
   "Alle Agents in Copilot Chat sind unabhängig von ihren Datenquellen kostenlos.",
   "Der Veröffentlichungskanal bestimmt, ob ein Agent kostet."
  ],
  "reviewReason": null
 },
 "admin-frontier-201": {
  "product": "Microsoft 365 Admin Center",
  "question": "Welche Einstellung eignet sich am besten?",
  "clues": [
   "Ein Innovationsteam von 30 Personen soll neue Copilot-Vorschaufunktionen früh testen. Der Rest der Organisation soll sie noch nicht sehen."
  ],
  "answers": [
   "Eine Umgebungsgruppe im Power Platform Admin Center anlegen",
   "Copilot Frontier in den Copilot-Einstellungen für eine Gruppe freigeben",
   "Self-Service-Käufe von Copilot für alle erlauben",
   "Copilot Chat in allen Microsoft-365-Apps anheften"
  ],
  "explanation": "Unter Copilot > Einstellungen im Microsoft 365 Admin Center legst du mit ‚Copilot Frontier‘ fest, welche Benutzer oder Gruppen Zugriff auf berechtigte Vorschaufunktionen erhalten (in Vorschau) – ideal für eine kleine Testgruppe. Self-Service-Käufe steuern dagegen nur, ob Benutzer selbst Lizenzen oder Testversionen erwerben dürfen. Eine Umgebungsgruppe wirkt nur auf Power-Platform-Umgebungen, nicht auf Copilot in Microsoft 365.",
  "why": [
   "Copilot Frontier schaltet Vorschaufunktionen gezielt für ausgewählte Benutzer oder Gruppen frei.",
   "Self-Service-Käufe geben automatisch Zugang zu Vorschaufunktionen.",
   "Das Anheften von Copilot Chat aktiviert neue Vorschaufunktionen."
  ],
  "reviewReason": null
 },
 "admin-agentkit-201": {
  "product": "Agent Success Kit",
  "question": "Welches Angebot von adoption.microsoft.com eignet sich am besten?",
  "clues": [
   "Du willst deinen Tenant auf Agents vorbereiten und Mitarbeitende befähigen, Agents zu erstellen und zu nutzen – inklusive Infos zu Admin-Controls, Lizenz- und Zahlungsmodellen sowie Onboarding-Mailvorlagen."
  ],
  "answers": [
   "Microsoft Scenario Library",
   "Microsoft Champions Community",
   "Agent Success Kit",
   "Copilot Prompt Gallery"
  ],
  "explanation": "Das Agent Success Kit auf adoption.microsoft.com ist genau dafür gemacht: Es bereitet den Tenant auf Agents vor und befähigt Benutzer, Agents zu erstellen und zu nutzen – mit IT Controls Guide, Informationen zu Lizenzen und Zahlungsmethoden, Schulungsmaterial und Onboarding-Mailvorlagen. Eine Prompt-Sammlung oder eine Szenario-Bibliothek liefert dagegen Ideen für die Nutzung, aber keine Infos zu Admin-Controls oder Abrechnung.",
  "why": [
   "Das Agent Success Kit verbindet Admin-Controls, Lizenz- und Zahlungsinfos mit Material für die Befähigung.",
   "Die Prompt Gallery enthält einen IT Controls Guide für Agents.",
   "Die Champions Community stellt Zahlungsmodelle für Agents bereit."
  ],
  "reviewReason": null
 },
 "admin-scoremyth-201": {
  "product": "AI Adoption Score",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Ein AI Adoption Score von 50 bedeutet, dass die Hälfte der lizenzierten Benutzer Copilot regelmässig nutzt.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Der AI Adoption Score ist ein Durchschnitt: Jeder lizenzierte Benutzer erhält einen Wert aus seinen aktiven Tagen der letzten 28 Tage geteilt durch 12, und der Tenant-Wert ist der Mittelwert über alle. Ein Wert von 50 heisst also, dass lizenzierte Benutzer im Schnitt an 6 von 28 Tagen aktiv sind (etwa 1,5 Tage pro Woche). Derselbe Wert kann entstehen, wenn alle ein wenig und niemand regelmässig Copilot nutzt – er ist kein Anteil regelmässiger Nutzer.",
  "why": [
   "Der Score mittelt den Fortschritt aller lizenzierten Benutzer Richtung drei aktive Tage pro Woche.",
   "Der Score zählt nur Benutzer, welche die Drei-Tage-Schwelle erreicht haben.",
   "Der Score zeigt den Anteil der Benutzer mit mindestens einem Prompt."
  ],
  "reviewReason": null
 },
 "admin-coworkbilling-201": {
  "product": "Copilot Cowork",
  "question": "Mythos oder Fakt?",
  "clues": [
   "„Für Copilot Cowork reicht eine Microsoft-Copilot-Lizenz allein nicht: Die Nutzung wird zusätzlich nutzungsbasiert über Copilot Credits abgerechnet.“"
  ],
  "answers": [
   "Mythos",
   "Fakt"
  ],
  "explanation": "Laut der Copilot-Seite auf adoption.microsoft.com steht Cowork Geschäfts- und Schulkonten mit Microsoft-Copilot-Lizenz und nutzungsbasierter Abrechnung zur Verfügung; die Nutzung wird über Copilot Credits verrechnet, und die Verfügbarkeit variiert nach Organisation und Region. Ein verbreiteter Irrtum ist, dass Cowork einfach in der Copilot-Lizenz enthalten sei – wer es einführt, muss deshalb auch Budgets und Kostenkontrollen planen. Copilot Chat ist dagegen bereits mit einer Microsoft-365-Lizenz nutzbar.",
  "why": [
   "Cowork setzt neben der Copilot-Lizenz eine nutzungsbasierte Abrechnung über Copilot Credits voraus.",
   "Cowork ist wie Copilot Chat in jeder Microsoft-365-Lizenz ohne Zusatzkosten enthalten.",
   "Copilot Credits betreffen nur Agents in Copilot Studio, nicht Cowork."
  ],
  "reviewReason": null
 },
 "admin-championcharter-201": {
  "product": "Copilot Champions",
  "question": "Wer passt nicht? Welche Aufgabe gehört nicht zur Rolle eines Copilot Champions?",
  "clues": [
   "Du schreibst eine einseitige Rollenbeschreibung für deine Champions. Drei Aufgaben gehören hinein, eine gehört ausdrücklich nicht dazu."
  ],
  "answers": [
   "Sicherheits- und Compliance-Freigaben erteilen",
   "Verantwortungsvolle Copilot-Nutzung vorleben",
   "Praxisbeispiele und wiederverwendbare Prompts teilen",
   "Feedback sammeln und Kolleginnen und Kollegen mit Ressourcen verbinden"
  ],
  "explanation": "Laut adoption.microsoft.com gehören verantwortungsvolle Nutzung vorleben, Workflow-Beispiele teilen, Feedback sammeln und Kollegen mit Ressourcen verbinden zu den Champion-Aufgaben. Ausdrücklich nicht dazu gehören IT-Support, Lizenzierung, Sicherheits- und Compliance-Freigaben, formelle Schulungen oder die Adoptionsstrategie – Champions ergänzen diese Teams, statt sie zu ersetzen. Die Rollenbeschreibung sollte deshalb auch Eskalationswege für solche Themen festhalten.",
  "why": [
   "Freigaben für Sicherheit und Compliance liegen ausserhalb der Champion-Rolle.",
   "Prompts teilen gehört nicht zu Champions, sondern nur zur IT.",
   "Feedback sammeln ist Aufgabe des Lizenzteams, nicht der Champions."
  ],
  "reviewReason": null
 },
 "admin-sharinglimits-201": {
  "product": "Power Platform Admin Center",
  "question": "Kontroll-Alarm: Was ist das Problem, und wie behebst du es?",
  "clues": [
   "In den Entwicklungsumgebungen der Fachbereiche teilen Ersteller unfertige Copilot-Studio-Agents, die eine Anmeldung erfordern, mit ganzen Sicherheitsgruppen."
  ],
  "answers": [
   "Fehlende Sensitivity Labels – die Agents mit Purview verschlüsseln",
   "Fehlende Lizenzen – den Erstellern die Copilot-Studio-Lizenz entziehen",
   "Fehlende Freigabelimits – in Managed Environments (oder per Umgebungsgruppe) das Teilen auf Einzelpersonen beschränken und die Zahl der Viewer begrenzen",
   "Fehlende Datenrichtlinie – alle Connectors in diesen Umgebungen blockieren"
  ],
  "explanation": "Freigabelimits für Agents konfigurierst du als Managed-Environments-Steuerung im Power Platform Admin Center – pro Umgebung oder skaliert über Umgebungsgruppen und Regeln. Mit ‚Nur mit Einzelpersonen teilen‘ ist das Teilen mit Sicherheitsgruppen gesperrt, und du kannst die Zahl der Viewer begrenzen. Die Regeln greifen beim nächsten Teilen (bis zu einer Stunde Verzögerung), entziehen bestehenden Zugriff aber nicht und gelten nur für Agents mit Authentifizierung. Eine Datenrichtlinie regelt dagegen Connectors, nicht den Empfängerkreis.",
  "why": [
   "Das Risiko liegt im zu breiten Teilen – Freigabelimits in Managed Environments setzen genau dort an.",
   "Das Blockieren aller Connectors verhindert, dass Agents geteilt werden.",
   "Sensitivity Labels begrenzen, mit wie vielen Personen ein Agent geteilt wird."
  ],
  "reviewReason": null
 },
 "admin-ownerless-201": {
  "product": "Agent 365",
  "question": "Kontroll-Alarm: Was ist das Problem, und wie gehst du vor?",
  "clues": [
   "Nach einer Reorganisation wurden viele Benutzerkonten gelöscht. Seither sind Dutzende geteilte Agents weiter verfügbar, für die niemand mehr verantwortlich ist."
  ],
  "answers": [
   "Fehlende Datenrichtlinie – die Connectors der Agents im Power Platform Admin Center sperren",
   "Zu wenig Nutzung – eine Organisationsnachricht für diese Agents versenden",
   "Lizenzproblem – den gelöschten Konten wieder eine Lizenz zuweisen",
   "Besitzerlose Agents – in der Agent Registry über ‚Agents ohne Besitzer‘ filtern, prüfen und blockieren oder löschen"
  ],
  "explanation": "Geteilte Agents werden besitzerlos, wenn das Konto ihres Erstellers gelöscht wird. Die Agent Registry im Microsoft 365 Admin Center zählt Agents ohne Besitzer, filtert sie mit einem Klick und ermöglicht danach Blockieren oder Löschen. Eine Organisationsnachricht würde die Nutzung sogar fördern, statt das Verantwortungsproblem zu lösen.",
  "why": [
   "Agents ohne Besitzer sind ein Governance-Risiko, das die Agent Registry gezielt sichtbar macht.",
   "Besitzerlose Agents verschwinden automatisch, sobald das Konto gelöscht ist.",
   "Gelöschte Konten wieder zu lizenzieren macht sie zu gültigen Besitzern."
  ],
  "reviewReason": null
 },
 "admin-selfservice-201": {
  "product": "Microsoft 365 Admin Center",
  "question": "Wo setzt du an?",
  "clues": [
   "Mitarbeitende kaufen sich Copilot-Lizenzen per Self-Service selbst. Künftig sollen nur noch Testversionen möglich sein, keine Käufe."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Unter Copilot > Einstellungen > Benutzerzugriff im Microsoft 365 Admin Center steuerst du die Self-Service-Käufe für Microsoft Copilot: Testversionen und Käufe erlauben, nur Testversionen erlauben oder Self-Service ganz verhindern. Dafür reicht eine passende Admin-Rolle wie AI Administrator. Purview oder das Power Platform Admin Center haben mit Lizenzkäufen durch Benutzer nichts zu tun.",
  "why": [
   "Self-Service-Käufe sind eine Copilot-Einstellung im Microsoft 365 Admin Center.",
   "Lizenzkäufe werden über Datenrichtlinien im Power Platform Admin Center gesperrt.",
   "Das lässt sich nur mit einer Schulung zum Lizenzprozess lösen."
  ],
  "reviewReason": null
 },
 "admin-auditkpi-201": {
  "product": "Copilot-Nutzungsbericht",
  "question": "Wo setzt du an?",
  "clues": [
   "Das Security-Team schlägt vor, die Adoptions-KPIs für die Geschäftsleitung aus dem Purview-Audit-Log zu berechnen – etwa Prompts und aktive Benutzer pro Monat."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Microsoft weist ausdrücklich darauf hin, dass Audit-Log-Daten für Sicherheit und Compliance gedacht sind und nicht als Basis für Nutzungsberichte; selbst gebaute Kennzahlen wie Prompt- oder Aktivbenutzerzahlen können von den offiziellen Werten abweichen. Für verlässliche Nutzungszahlen nutzt du den Copilot Usage Report im Microsoft 365 Admin Center oder das Copilot Dashboard in Viva Insights. Purview bleibt das richtige Werkzeug für Audit und eDiscovery – nicht für Adoptions-KPIs.",
  "why": [
   "Offizielle Nutzungszahlen kommen aus dem Usage Report oder dem Copilot Dashboard, nicht aus Audit-Logs.",
   "Das Audit-Log ist die genaueste Quelle für Adoptions-KPIs, weil es jede Interaktion enthält.",
   "SharePoint Advanced Management liefert die monatlichen Prompt-Zahlen."
  ],
  "reviewReason": null
 },
 "admin-envgroups-201": {
  "product": "Power Platform Admin Center",
  "question": "Wo setzt du an?",
  "clues": [
   "Für 40 Abteilungsumgebungen sollen dieselben Freigabelimits und KI-Einstellungen gelten – zentral gesetzt und für lokale Umgebungsadmins nicht übersteuerbar."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Umgebungsgruppen im Power Platform Admin Center bündeln verwaltete Umgebungen wie Ordner; veröffentlichte Gruppenregeln, etwa zu Freigaben oder KI-Funktionen, gelten für alle Mitglieder und sind lokal schreibgeschützt. Ausnahmen pro Umgebung sind derzeit nicht möglich, und nur verwaltete Umgebungen können Mitglied sein. Das Microsoft 365 Admin Center steuert dagegen Copilot- und Agent-Einstellungen in Microsoft 365, nicht Power-Platform-Umgebungen.",
  "why": [
   "Umgebungsgruppen mit veröffentlichten Regeln setzen Einstellungen zentral und sperren sie lokal.",
   "Die Copilot-Einstellungen im Microsoft 365 Admin Center gelten automatisch für alle Power-Platform-Umgebungen.",
   "Purview-Richtlinien legen Freigabelimits für Umgebungen fest."
  ],
  "reviewReason": null
 },
 "admin-agentaudit-201": {
  "product": "Microsoft Purview",
  "question": "Wo setzt du an?",
  "clues": [
   "Die interne Revision verlangt, dass die Aktivitäten der Agents im Tenant nachvollziehbar aufgezeichnet werden, damit ihr für Prüfungen bereit seid."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "In Microsoft Agent 365 übernimmt Microsoft Purview den Teil der Governance, der Agent-Aktivitäten aufzeichnet, damit die Organisation prüfungsbereit ist; Purview hilft zudem, Oversharing und Datenabfluss durch Agents zu verhindern. Die Agent Registry im Microsoft 365 Admin Center zeigt Besitz, Nutzung und Risiken, ist aber kein Audit-Protokoll. Nutzungsberichte zählen Aktivität, liefern jedoch keinen revisionssicheren Nachweis.",
  "why": [
   "Purview zeichnet Agent-Aktivitäten für Audits auf.",
   "Der Usage Report ist ein revisionssicheres Protokoll aller Agent-Aktionen.",
   "Das Power Platform Admin Center protokolliert alle Agents aus Microsoft 365 für die Revision."
  ],
  "reviewReason": null
 },
 "admin-satisfaction-201": {
  "product": "Copilot Analytics",
  "question": "Wo setzt du an?",
  "clues": [
   "Im Copilot Dashboard zeigt die Finanzabteilung hohe Nutzung, aber eine tiefe Zufriedenheitsrate (Daumen hoch/runter). Lizenzen und Einstellungen sind korrekt."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Laut Copilot Dashboard deutet hohe Nutzung bei tiefer Zufriedenheit darauf hin, dass Mitarbeitende Copilot aktiv einsetzen, aber damit kämpfen – ein Fall für gezielte Befähigung dieser Gruppe. Die Zufriedenheitsrate erscheint erst ab 30 Rückmeldungen von mindestens fünf Personen innerhalb von 28 Tagen. Eine neue Einstellung im Admin Center würde nichts lösen, weil technisch alles stimmt.",
  "why": [
   "Hohe Nutzung mit tiefer Zufriedenheit zeigt Schwierigkeiten in der Anwendung – also Befähigung statt Konfiguration.",
   "Tiefe Zufriedenheit bedeutet, dass eine Copilot-Einstellung falsch gesetzt ist.",
   "Purview muss prüfen, ob die Antworten vertrauliche Daten enthalten."
  ],
  "reviewReason": null
 },
 "admin-chatenable-201": {
  "product": "Copilot Chat",
  "question": "Wo setzt du an?",
  "clues": [
   "Copilot Chat ist seit Wochen für alle verfügbar und in den Apps angeheftet, wird aber kaum genutzt. Viele wissen nicht, wofür sie es einsetzen sollen."
  ],
  "answers": [
   "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
   "Copilot-Nutzungsbericht / Copilot Analytics",
   "Power Platform Admin Center",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Keine Admin-Massnahme – Befähigung"
  ],
  "explanation": "Wenn die Technik stimmt, fehlt meist die Befähigung. Das Copilot Chat Success Kit auf adoption.microsoft.com liefert dafür Onboarding-Mailvorlagen, ein Trainer-Kit, ein Handout ‚4 steps to adoption‘ und Szenarien nach Funktion wie Finanzen, HR oder Vertrieb. Weitere Einstellungen im Admin Center würden die Wissenslücke dagegen nicht schliessen.",
  "why": [
   "Die Hürde ist fehlendes Wissen über Anwendungsfälle – dagegen helfen Onboarding, Training und Szenarien.",
   "Copilot Chat muss zusätzlich in Purview freigeschaltet werden.",
   "Ohne Copilot-Lizenz kann Copilot Chat grundsätzlich nicht genutzt werden."
  ],
  "reviewReason": null
 }
};
