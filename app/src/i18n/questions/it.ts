// Automatisch erzeugt aus dem deutschen Fragekatalog. Positionen von clues/answers/why entsprechen dem Original.
import type { QText } from "./types";

export const IT: Record<string, QText> = {
 "enduser-chat-001": {
  "product": "Copilot Chat",
  "question": "Chi sono?",
  "clues": [
   "Rispondo alle domande basandomi su informazioni pubbliche del Web.",
   "Con la licenza giusta posso comprendere anche i tuoi dati di lavoro.",
   "Sono particolarmente adatto per ricerche, riepiloghi e prime bozze.",
   "Mi trovi nell'app Microsoft Copilot, nel browser e in Edge."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot Studio"
  ],
  "explanation": "Copilot Chat è il punto di partenza per domande, ricerche e bozze. A differenza di Copilot in Word, non lavora all'interno di un singolo documento, ma in chat, trasversalmente a tutte le app. Senza licenza premium si basa sul Web: i contenuti di lavoro devi caricarli tu.",
  "why": [
   "Copilot Chat è l'esperienza di chat centrale: basata sul Web e, con licenza premium, ancorata anche ai dati di lavoro.",
   "Copilot Chat lavora esclusivamente con i dati di lavoro e non ha mai accesso al Web.",
   "Copilot Chat è soprattutto uno strumento per creare agenti personalizzati."
  ],
  "reviewReason": null
 },
 "enduser-word-001": {
  "product": "Copilot in Word",
  "question": "Chi sono?",
  "clues": [
   "Ti aiuto proprio lì dove nasce il tuo documento.",
   "Posso rivedere, riepilogare e riorganizzare il testo.",
   "Su richiesta creo una prima bozza, anche partendo da altri file.",
   "Il mio risultato è un testo modificabile con titoli e paragrafi."
  ],
  "answers": [
   "Copilot in Word",
   "Copilot in OneNote",
   "Copilot Chat",
   "Copilot in Outlook"
  ],
  "explanation": "Copilot in Word crea bozze, rivede e riepiloga i documenti, direttamente nel documento. Anche Copilot Chat può produrre testo, ma per continuare a lavorare nel documento con struttura e formattazione Word è più adatto.",
  "why": [
   "Il lavoro si svolge nel documento stesso: il Copilot dell'app ha il contesto del documento a portata di mano.",
   "Word è l'unica app in cui Copilot può generare testo.",
   "Copilot in Word lavora solo con dati del Web e mai con i file."
  ],
  "reviewReason": null
 },
 "enduser-teams-001": {
  "product": "Copilot in Teams",
  "question": "Chi sono?",
  "clues": [
   "Ci sono quando parlate insieme.",
   "Posso trascrivere e riepilogare le riunioni.",
   "Annoto le attività e i punti aperti.",
   "Chi arriva in ritardo scopre da me cosa è stato discusso finora."
  ],
  "answers": [
   "Copilot in Teams",
   "Copilot in Outlook",
   "Copilot in OneNote",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in Teams riepiloga e trascrive le riunioni e tiene traccia delle attività da svolgere. Copilot in Outlook aiuta piuttosto con la comunicazione prima e dopo la riunione, non durante la conversazione.",
  "why": [
   "Copilot in Teams ha il contesto della riunione, trascrizione inclusa, e può quindi riepilogare in tempo reale e dopo.",
   "Copilot in Teams legge automaticamente tutte le e-mail dei partecipanti.",
   "Le riunioni possono essere riepilogate solo con Copilot Cowork."
  ],
  "reviewReason": null
 },
 "enduser-outlook-001": {
  "product": "Copilot in Outlook",
  "question": "Chi sono?",
  "clues": [
   "Vivo nella tua posta in arrivo.",
   "Riepilogo i thread lunghi.",
   "Scrivo bozze di risposta con il tono giusto.",
   "Con i suggerimenti di coaching miglioro la chiarezza e l'efficacia del tuo messaggio."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot in Teams",
   "Copilot Chat",
   "Copilot in Word"
  ],
  "explanation": "Copilot in Outlook scrive bozze di e-mail, riepiloga i thread e offre suggerimenti di coaching su chiarezza, sentimento e tono. Copilot Chat potrebbe scrivere una bozza, ma non conosce automaticamente il thread a cui stai rispondendo.",
  "why": [
   "Il Copilot dell'app conosce il thread aperto e può lavorare direttamente nella finestra di risposta.",
   "Solo Outlook può leggere le e-mail, tutti gli altri Copilot ne sono esclusi.",
   "I suggerimenti di coaching esistono solo in Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-excel-001": {
  "product": "Copilot in Excel",
  "question": "Chi sono?",
  "clues": [
   "Mi piace lavorare con i numeri nelle tabelle.",
   "Spiego tendenze e anomalie nei tuoi dati.",
   "Suggerisco formule e le spiego.",
   "Creo grafici e visualizzazioni."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot in PowerPoint",
   "Copilot Chat",
   "Copilot Studio"
  ],
  "explanation": "Copilot in Excel analizza i dati e genera informazioni dettagliate, formule e visualizzazioni. PowerPoint può mostrare grafici, ma l'analisi vera e propria si fa nel foglio di calcolo.",
  "why": [
   "L'analisi ha bisogno della struttura del foglio di calcolo: è proprio lì che lavora Copilot in Excel.",
   "Copilot in Excel funziona solo con dati provenienti da Internet.",
   "Copilot non sa spiegare le formule, sa solo calcolarle."
  ],
  "reviewReason": null
 },
 "enduser-ppt-001": {
  "product": "Copilot in PowerPoint",
  "question": "Chi sono?",
  "clues": [
   "Ragiono per diapositive.",
   "Creo una presentazione partendo da un prompt o da un documento esistente.",
   "Riepilogo le presentazioni lunghe.",
   "Modifico la formattazione di tutte le diapositive in un colpo solo."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Cowork",
   "Copilot in OneNote"
  ],
  "explanation": "Copilot in PowerPoint crea presentazioni da prompt o contenuti esistenti, le riepiloga e modifica la formattazione dell'intera presentazione. Cowork conviene solo quando, prima della presentazione, servono diversi passaggi di analisi e ricerca.",
  "why": [
   "Per una presentazione basata su un modello chiaro basta il Copilot dell'app: Cowork sarebbe un giro inutile.",
   "Solo Copilot Cowork può creare presentazioni.",
   "Copilot in PowerPoint non può usare documenti esistenti come base."
  ],
  "reviewReason": null
 },
 "enduser-onenote-001": {
  "product": "Copilot in OneNote",
  "question": "Chi sono?",
  "clues": [
   "Sono di casa nel tuo blocco appunti digitale.",
   "Creo bozze di piani, idee ed elenchi.",
   "Riepilogo i tuoi appunti.",
   "Ti aiuto a mettere ordine tra pensieri sparsi in pagine e sezioni."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams",
   "Copilot in Loop"
  ],
  "explanation": "Copilot in OneNote aiuta a creare bozze di piani, idee ed elenchi e a riepilogare gli appunti. Word è più indicato se il risultato deve diventare un documento formale.",
  "why": [
   "I contenuti sono appunti: Copilot in OneNote lavora direttamente su queste pagine.",
   "Gli appunti di OneNote sono per principio invisibili a Copilot.",
   "Copilot in OneNote è disponibile solo per gli amministratori."
  ],
  "reviewReason": null
 },
 "enduser-cowork-001": {
  "product": "Copilot Cowork",
  "question": "Chi sono?",
  "clues": [
   "Non rispondo solo a una domanda: mi occupo di un intero incarico di lavoro.",
   "Pianifico più passaggi e li svolgo uno dopo l'altro.",
   "Posso usare come contesto i progetti, le chat precedenti e le attività.",
   "Prima di modificare qualcosa, chiedo la tua approvazione."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Copilot Cowork è pensato per attività in più fasi: pianifica, lavora attraverso più passaggi e arriva a un risultato finito. Copilot Chat fornisce risposte a singole domande; Agent Builder crea agenti riutilizzabili.",
  "why": [
   "Cowork si occupa di interi incarichi attraverso più passaggi e fonti, non solo di singole risposte.",
   "Cowork è uno strumento low-code per creare agenti.",
   "Cowork sostituisce le app di Microsoft 365 e non ha bisogno di approvazioni."
  ],
  "reviewReason": null
 },
 "enduser-workiq-001": {
  "product": "Work IQ",
  "question": "Chi sono?",
  "clues": [
   "Non sono un programma da aprire, ma un livello di intelligenza.",
   "Porto nelle risposte di Copilot il contesto di e-mail, file, riunioni e chat.",
   "Posso essere attivato e disattivato.",
   "Rispetto le tue autorizzazioni: uso solo ciò a cui hai accesso."
  ],
  "answers": [
   "Work IQ",
   "Grounding sul Web",
   "Copilot Search",
   "Copilot Studio"
  ],
  "explanation": "Work IQ arricchisce le risposte di Copilot con il contesto di lavoro: e-mail, file, riunioni, calendario e relazioni. Il grounding sul Web fornisce invece informazioni pubbliche da Internet.",
  "why": [
   "Work IQ è il livello che ancora Copilot al tuo contesto di lavoro, nei limiti delle tue autorizzazioni.",
   "Work IQ cerca esclusivamente nei siti Web pubblici.",
   "Work IQ è un'app separata che apri al posto di Copilot."
  ],
  "reviewReason": null
 },
 "enduser-search-001": {
  "product": "Copilot Search",
  "question": "Chi sono?",
  "clues": [
   "Sono la ricerca, ma con l'intelligenza artificiale.",
   "Trovo contenuti in tutte le applicazioni di Microsoft 365.",
   "Posso includere anche origini dati connesse esterne a Microsoft.",
   "Dai miei risultati passi alla chat senza interruzioni."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Work IQ",
   "SharePoint Advanced Management"
  ],
  "explanation": "Copilot Search è la ricerca universale basata sull'intelligenza artificiale in Microsoft 365 e nelle origini connesse. Se dopo aver trovato qualcosa vuoi approfondire, passi a Copilot Chat.",
  "why": [
   "Copilot Search prima trova, poi la chat approfondisce: le due cose si integrano.",
   "Copilot Search può trovare solo i file sul PC locale.",
   "Copilot Search è uno strumento di amministrazione per ripulire i siti."
  ],
  "reviewReason": null
 },
 "enduser-web-001": {
  "product": "Grounding sul Web",
  "question": "Chi sono?",
  "clues": [
   "Collego Copilot alle informazioni aggiornate dell'Internet pubblico.",
   "Per farlo, Copilot formula in background una query di ricerca per Bing.",
   "Sono ideale per ricerche di mercato, notizie e fatti pubblici.",
   "Gli amministratori possono consentirmi o disattivarmi tramite criteri."
  ],
  "answers": [
   "Grounding sul Web",
   "Work IQ",
   "Copilot Search",
   "Connettori di Microsoft Graph"
  ],
  "explanation": "Con il grounding sul Web, Copilot genera una query di ricerca per Bing per arricchire le risposte con informazioni pubbliche. Work IQ fornisce invece il contesto di lavoro della tua organizzazione.",
  "why": [
   "Il grounding sul Web aggiunge conoscenze pubbliche: per i fatti interni serve il grounding sui dati di lavoro.",
   "Il grounding sul Web invia i tuoi file a siti Web pubblici.",
   "Il grounding sul Web è disponibile solo in Copilot Studio."
  ],
  "reviewReason": null
 },
 "enduser-loop-001": {
  "product": "Copilot in Loop",
  "question": "Chi sono?",
  "clues": [
   "Lavoro in un'area di lavoro condivisa.",
   "Più persone possono continuare a modificare i miei risultati contemporaneamente.",
   "Aiuto a fare brainstorming e a strutturare le idee su pagine condivise.",
   "I miei contenuti possono essere condivisi come componenti in Teams o Outlook."
  ],
  "answers": [
   "Copilot in Loop",
   "Copilot in OneNote",
   "Copilot in Word",
   "Copilot in Teams"
  ],
  "explanation": "Copilot in Loop supporta il brainstorming e la strutturazione condivisi in pagine e componenti Loop, che vengono condivisi in Teams e Outlook. OneNote è piuttosto il blocco appunti personale o del team.",
  "why": [
   "Loop è pensato per la collaborazione simultanea su componenti condivisibili.",
   "I contenuti di Loop non possono essere condivisi.",
   "Copilot in Loop sostituisce le riunioni di Teams."
  ],
  "reviewReason": null
 },
 "enduser-usecase-001": {
  "product": "Copilot Cowork",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Ho cinque lunghi thread di e-mail, tre verbali di riunione e diversi file relativi a un cliente.",
   "Voglio ricavarne uno stato di avanzamento del progetto consolidato, con rischi, decisioni e prossimi passi."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in Outlook",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "L'attività comprende diverse fonti di informazione, passaggi di analisi e un risultato finale definito. Per un singolo riepilogo basterebbe Copilot Chat. Per l'intero incarico di lavoro Cowork è più adatto.",
  "why": [
   "Più fonti, più passaggi e un artefatto finito fanno pensare a Cowork.",
   "Visto che ci sono di mezzo le e-mail, deve essere Copilot in Outlook.",
   "Per ogni cliente serve prima un agente dedicato."
  ],
  "reviewReason": null
 },
 "enduser-usecase-002": {
  "product": "Copilot Chat",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Vuoi sapere quali decisioni di progetto sono state prese in e-mail, riunioni e file."
  ],
  "answers": [
   "Copilot Chat con grounding sui dati di lavoro",
   "Copilot Chat solo con dati del Web",
   "Copilot in Excel",
   "Copilot Studio"
  ],
  "explanation": "La risposta si trova nei tuoi dati di lavoro. Copilot Chat con grounding sui dati di lavoro (Microsoft Graph e Work IQ) la trova attraverso e-mail, riunioni e file. I soli dati del Web non conoscono le decisioni del tuo progetto.",
  "why": [
   "L'informazione cercata si trova nei dati di lavoro, quindi serve il grounding sui dati di lavoro.",
   "I dati del Web contengono tutte le decisioni interne non appena vengono prese.",
   "Le decisioni si possono trovare solo con un agente creato da te."
  ],
  "reviewReason": null
 },
 "enduser-decide-001": {
  "product": "Copilot Cowork",
  "question": "Scegli tu: quale soluzione è più adatta?",
  "clues": [
   "Vuoi creare da più fonti una presentazione completa per la direzione, con analisi e raccomandazioni operative."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot Cowork"
  ],
  "explanation": "Copilot in PowerPoint dà il meglio quando i contenuti sono già pronti. Qui bisogna prima analizzare diverse fonti e ricavarne raccomandazioni: è un incarico in più fasi per Cowork, che alla fine crea anche la presentazione.",
  "why": [
   "Un'analisi da più fonti più una presentazione finita è un incarico in più fasi.",
   "PowerPoint per principio non può creare presentazioni.",
   "Le presentazioni per la direzione non possono essere create con Copilot."
  ],
  "reviewReason": null
 },
 "enduser-myth-001": {
  "product": "Uso responsabile",
  "question": "Mito o realtà?",
  "clues": [
   "«Se una risposta di Copilot sembra convincente, non serve più controllarla.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Le risposte dell'intelligenza artificiale generativa non sono garantite corrette al 100%. Microsoft raccomanda espressamente di verificare i risultati prima di condividerli, e le citazioni delle fonti aiutano a farlo. Un tono convincente non sostituisce la verifica dei fatti.",
  "why": [
   "L'intelligenza artificiale generativa può esprimersi in modo convincente e sbagliare comunque: verificare resta un obbligo.",
   "Copilot verifica ogni risposta su Internet, quindi è sempre corretta.",
   "Solo le risposte in Word devono essere verificate."
  ],
  "reviewReason": null
 },
 "enduser-usecase-003": {
  "product": "Copilot Cowork",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Confronto tre file di Excel, individuo le discrepanze e scrivo un testo esplicativo per la direzione."
  ],
  "answers": [
   "Copilot in Excel",
   "Copilot Cowork",
   "Copilot in Word",
   "Agente HR esistente"
  ],
  "explanation": "Uno scenario di analisi e reporting con più passaggi: confrontare file, individuare discrepanze, scrivere un testo. Per un singolo foglio di calcolo Copilot in Excel sarebbe ideale, ma con tre file più un testo per la direzione Cowork è la scelta migliore.",
  "why": [
   "Più file più un secondo artefatto ne fanno un incarico in più fasi.",
   "I file di Excel possono essere letti solo da Copilot in Word.",
   "Solo un agente HR riconosce le discrepanze."
  ],
  "reviewReason": null
 },
 "enduser-prompt-001": {
  "product": "Prompting",
  "question": "Quale prompt migliora meglio il prompt debole?",
  "clues": [
   "Prompt debole: «Fammi un riepilogo.»"
  ],
  "answers": [
   "Riepiloga in cinque punti il thread di e-mail «Offerta Brunner AG» delle ultime due settimane: decisioni, domande aperte, prossimi passi con i responsabili.",
   "Fammi per favore un riepilogo fatto davvero bene.",
   "Riepilogo. Veloce. Tutto.",
   "Riepiloga tutto quello che trovi su Internet sulle offerte."
  ],
  "explanation": "Un buon prompt indica obiettivo, fonte, periodo e formato desiderato. La cortesia o l'urgenza da sole non migliorano il risultato.",
  "why": [
   "Indica fonte, periodo, struttura e lunghezza: Copilot sa cosa significa «finito».",
   "È il più breve, e i prompt brevi danno sempre i risultati migliori.",
   "Usa Internet ed è quindi più completo."
  ],
  "reviewReason": null
 },
 "enduser-myth-002": {
  "product": "Autorizzazioni",
  "question": "Mito o realtà?",
  "clues": [
   "«Copilot mi mostra solo i contenuti della mia organizzazione per cui ho almeno l'autorizzazione di lettura.»"
  ],
  "answers": [
   "Fatto",
   "Mito"
  ],
  "explanation": "Copilot mostra solo i dati dell'organizzazione per cui la persona ha almeno l'autorizzazione di lettura. Per questo è così importante avere autorizzazioni ben gestite: i contenuti condivisi in modo troppo ampio diventano reperibili anche per Copilot. Copilot invece non ha alcun accesso speciale oltre le tue autorizzazioni.",
  "why": [
   "Copilot usa gli stessi modelli di autorizzazione degli altri servizi di Microsoft 365.",
   "Copilot ha diritti di amministratore e vede tutto.",
   "Copilot vede solo i contenuti contrassegnati come «abilitati per Copilot»."
  ],
  "reviewReason": null
 },
 "enduser-odd-001": {
  "product": "Copilot in Outlook",
  "question": "L'intruso: quale attività NON è adatta a Copilot in Outlook?",
  "clues": [
   "Tre attività sono tipiche di Copilot in Outlook, una no."
  ],
  "answers": [
   "Riepilogare un thread lungo",
   "Scrivere una bozza di risposta con il tono giusto",
   "Ricevere suggerimenti di coaching sulla chiarezza di un messaggio",
   "Progettare uno schema diapositiva per una presentazione"
  ],
  "explanation": "Riepilogare, scrivere bozze e il coaching sono attività tipiche di Outlook. Le diapositive e la formattazione dell'intera presentazione sono compito di Copilot in PowerPoint.",
  "why": [
   "Progettare diapositive è un'attività di PowerPoint: Outlook è pensato per la comunicazione via e-mail.",
   "Outlook non può riepilogare i thread.",
   "I suggerimenti di coaching esistono solo in Teams."
  ],
  "reviewReason": null
 },
 "enduser-nba-001": {
  "product": "Uso responsabile",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Copilot ha riepilogato una bozza di contratto. Vuoi inviare il riepilogo alla direzione."
  ],
  "answers": [
   "Aprire le fonti citate e verificare i punti chiave rispetto all'originale",
   "Inviarlo subito: tanto Copilot ha letto il documento",
   "Ripetere lo stesso prompt cinque volte finché la risposta non ti piace",
   "Passare il riepilogo a un altro agente senza contesto"
  ],
  "explanation": "Copilot fornisce bozze e riepiloghi che devi verificare prima di condividerli. Le citazioni rendono la verifica rapida; la responsabilità del contenuto resta tua. Ripetere semplicemente il prompt non sostituisce questa verifica.",
  "why": [
   "Nei documenti a supporto delle decisioni, la responsabilità del contenuto resta all'essere umano.",
   "I riepiloghi dei contratti sono giuridicamente vincolanti e non devono essere verificati.",
   "Ripetere sostituisce la verifica, perché gli errori si compensano a vicenda."
  ],
  "reviewReason": null
 },
 "enduser-decide-002": {
  "product": "Copilot in Outlook",
  "question": "Scegli tu: quale soluzione è più adatta?",
  "clues": [
   "Vuoi riformulare una singola e-mail lunga a un cliente in modo più breve e cordiale."
  ],
  "answers": [
   "Copilot in Outlook",
   "Copilot Cowork"
  ],
  "explanation": "Riformulare una singola e-mail è una classica attività all'interno dell'app. Cowork conviene per incarichi in più fasi: qui sarebbe un giro inutile.",
  "why": [
   "Un passaggio, un artefatto, direttamente nell'app: il Copilot dell'app è il più rapido.",
   "Cowork non può scrivere e-mail.",
   "Outlook non può cambiare il tono di un'e-mail."
  ],
  "reviewReason": null
 },
 "enduser-tool-001": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un processo deve avviarsi automaticamente a ogni nuova riga di un elenco SharePoint, richiedere un'approvazione e poi inviare un messaggio in Teams."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Non è un classico caso d'uso da chat. Qui serve un flusso di lavoro basato su eventi, ad esempio tramite Copilot Studio o Power Automate. Un prompt non si avvia da solo a ogni nuova riga dell'elenco.",
  "why": [
   "Trigger, approvazione e notifica sono un processo automatizzato, non un prompt.",
   "Copilot Chat può monitorare in modo permanente ogni modifica dell'elenco.",
   "Le approvazioni possono essere richieste solo via e-mail."
  ],
  "reviewReason": null
 },
 "enduser-tool-002": {
  "product": "Copilot Chat",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Ti serve una spiegazione rapida di cosa significa un termine tecnico letto in un articolo di settore."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Una rapida domanda di conoscenza su un tema pubblico è un tipico caso da chat. Non servono né un agente né un incarico in più fasi.",
  "why": [
   "Una singola domanda con conoscenze dal Web: Copilot Chat è fatto proprio per questo.",
   "Per i termini tecnici serve sempre un agente dedicato.",
   "I termini tecnici non andrebbero mai chiariti con Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-003": {
  "product": "Copilot in Word",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Vuoi riscrivere in un linguaggio più semplice il documento di Word su cui stai lavorando."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Il documento è aperto e l'attività è ben definita: Copilot in Word riscrive direttamente nel documento. Passare dalla chat ti costerebbe solo lavoro di copia e incolla.",
  "why": [
   "Il lavoro sul documento aperto spetta al Copilot dell'app.",
   "Riscrivere è possibile solo con Cowork.",
   "I documenti di Word non possono essere modificati con Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-004": {
  "product": "Agenti",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "La tua azienda ha messo a disposizione un agente dell'help desk IT. Vuoi sapere come riconfigurare il tuo profilo VPN."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Se l'organizzazione mette a disposizione un agente adatto e approvato, è la prima scelta: conosce le istruzioni interne. Creare un agente tuo significherebbe fare il lavoro due volte.",
  "why": [
   "Un agente approvato raccoglie proprio queste conoscenze: usalo invece di ricrearlo.",
   "Gli agenti esistenti sono pensati solo per gli amministratori.",
   "Alle domande sulla VPN risponde solo Copilot in Excel."
  ],
  "reviewReason": null
 },
 "enduser-tool-005": {
  "product": "Limiti di Copilot",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Devi approvare in modo vincolante la busta paga di un collaboratore."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Le approvazioni vincolanti con effetti legali o finanziari spettano alle persone responsabili e ai sistemi previsti a tale scopo. Copilot può preparare o spiegare, ma la decisione resta all'essere umano. Anche un flusso di lavoro in Copilot Studio sarebbe sbagliato qui, finché qualcuno deve rispondere personalmente della decisione.",
  "why": [
   "La responsabilità delle decisioni vincolanti non si può delegare all'intelligenza artificiale.",
   "Copilot Cowork può concedere qualsiasi approvazione in autonomia.",
   "Le buste paga sono invisibili a Copilot, quindi non importa."
  ],
  "reviewReason": null
 },
 "enduser-tool-006": {
  "product": "Copilot Cowork",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Vuoi che una ricerca sul cliente, una bozza di offerta e la preparazione per l'appuntamento di domani vengano svolte in un unico incarico."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Tre passaggi di lavoro collegati con un obiettivo comune: è un tipico incarico per Cowork. Con Copilot Chat dovresti avviare tu ogni singolo passaggio.",
  "why": [
   "Più passaggi collegati con un risultato: Cowork li pianifica e li esegue.",
   "La ricerca è possibile solo con Copilot Studio.",
   "Le offerte non possono essere create con Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-007": {
  "product": "Agent Builder",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Vuoi un piccolo assistente che risponda alle domande sulle linee guida del team a partire da una cartella di SharePoint, senza azioni."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Agent Builder è adatto per agenti semplici e mirati con fonti di conoscenza come SharePoint. Per azioni, connettori o flussi di lavoro Microsoft rimanda a Copilot Studio.",
  "why": [
   "Mirato, basato sulla conoscenza, senza azioni: è il punto di forza di Agent Builder.",
   "Ogni agente deve essere creato con codice in Copilot Studio.",
   "Le cartelle di SharePoint non possono servire come fonte di conoscenza."
  ],
  "reviewReason": null
 },
 "enduser-tool-008": {
  "product": "Copilot in Teams",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Vuoi estrarre le attività concordate dalla riunione di Teams di ieri."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Copilot in Teams riepiloga le riunioni e tiene traccia delle attività da svolgere, direttamente nel contesto della riunione. Non si tratta di un incarico in più fasi: per questo singolo passaggio Copilot Cowork sarebbe un giro inutile.",
  "why": [
   "Il contesto della riunione e le attività si trovano direttamente in Teams.",
   "Solo un agente dedicato riconosce le attività emerse dalle riunioni.",
   "Le riunioni non sono accessibili a Copilot."
  ],
  "reviewReason": null
 },
 "maker-agentbuilder-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Creo un agente mirato, senza bisogno di saper programmare.",
   "Posso usare i contenuti di SharePoint come conoscenza.",
   "Sono adatto per agenti semplici e mirati.",
   "Per azioni, connettori o flussi di lavoro vieni rimandato a Copilot Studio."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Agent Builder è adatto per agenti semplici e mirati. Per azioni low-code, connettori o flussi di lavoro Microsoft rimanda a Copilot Studio.",
  "why": [
   "Agent Builder è la via rapida per agenti semplici basati sulla conoscenza.",
   "Agent Builder è pensato per processi aziendali complessi in più fasi.",
   "Agent Builder è un portale di amministrazione per assegnare le licenze."
  ],
  "reviewReason": null
 },
 "maker-studio-001": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Sono uno studio grafico low-code.",
   "In me nascono agenti, flussi di lavoro e Agent Flows.",
   "Collego le soluzioni ai sistemi aziendali tramite connettori predefiniti o personalizzati.",
   "Pubblico gli agenti in canali come Teams, Microsoft Copilot o siti Web."
  ],
  "answers": [
   "Copilot Studio",
   "Agent Builder",
   "Power Automate",
   "Copilot Cowork"
  ],
  "explanation": "Copilot Studio è lo studio low-code per agenti, flussi di lavoro e Agent Flows, con connettori e pubblicazione inclusi. Agent Builder è il punto di partenza più semplice per agenti mirati.",
  "why": [
   "Agenti, flussi di lavoro, connettori e pubblicazione in un unico studio: questo è Copilot Studio.",
   "Copilot Studio può essere usato solo da sviluppatori professionisti con il codice.",
   "Copilot Studio è uno strumento di reporting per le licenze."
  ],
  "reviewReason": null
 },
 "maker-knowledge-001": {
  "product": "Fonti di conoscenza",
  "question": "Chi sono?",
  "clues": [
   "Sono ciò da cui un agente trae la sua conoscenza.",
   "Posso essere un sito di SharePoint, una cartella o un sito Web pubblico.",
   "Più sono curata, migliori diventano le risposte.",
   "Non stabilisco come si comporta l'agente, ma solo su cosa si basa."
  ],
  "answers": [
   "Fonti di conoscenza",
   "Istruzioni",
   "Strumenti",
   "Trigger"
  ],
  "explanation": "Le fonti di conoscenza forniscono i contenuti su cui si basa un agente. Le istruzioni invece ne guidano il comportamento e gli strumenti consentono di eseguire azioni.",
  "why": [
   "Conoscenza = su cosa si basa l'agente; istruzioni = come si comporta.",
   "Le fonti di conoscenza stabiliscono il tono e il ruolo dell'agente.",
   "Le fonti di conoscenza avviano i flussi in base a una pianificazione."
  ],
  "reviewReason": null
 },
 "maker-instructions-001": {
  "product": "Istruzioni",
  "question": "Chi sono?",
  "clues": [
   "Sono testo, non codice.",
   "Descrivo il ruolo, il tono e i limiti di un agente.",
   "Stabilisco come l'agente deve gestire le domande poco chiare.",
   "Senza di me un agente non sa come comportarsi."
  ],
  "answers": [
   "Istruzioni",
   "Fonti di conoscenza",
   "Strumenti",
   "Argomenti"
  ],
  "explanation": "Le istruzioni descrivono il ruolo, il tono, i limiti e il modo di procedere di un agente. Non sostituiscono né la conoscenza né le azioni, ma stabiliscono come usarle entrambe.",
  "why": [
   "Le istruzioni guidano il comportamento: così conoscenza e strumenti vengono usati in modo mirato.",
   "Le istruzioni sono file da cui l'agente cita i fatti.",
   "Le istruzioni sono criteri visibili solo agli amministratori."
  ],
  "reviewReason": null
 },
 "maker-tools-001": {
  "product": "Strumenti",
  "question": "Chi sono?",
  "clues": [
   "Do a un agente delle mani, non solo conoscenza.",
   "Con me un agente può fare qualcosa, ad esempio creare una voce.",
   "Spesso mi baso su un connettore o su un flusso.",
   "L'agente decide quando usarmi in base al contesto e alle istruzioni."
  ],
  "answers": [
   "Strumenti",
   "Fonti di conoscenza",
   "Istruzioni",
   "Pubblicazione"
  ],
  "explanation": "Gli strumenti consentono agli agenti di eseguire azioni, ad esempio tramite connettori o flussi. Le fonti di conoscenza forniscono solo contenuti.",
  "why": [
   "Azioni invece di risposte: per questo un agente ha bisogno di strumenti.",
   "Strumenti è solo un altro nome per le fonti di conoscenza.",
   "Gli strumenti servono solo al momento della pubblicazione."
  ],
  "reviewReason": null
 },
 "maker-agentflows-001": {
  "product": "Agent Flows",
  "question": "Chi sono?",
  "clues": [
   "Sono il formato di flusso consolidato in Copilot Studio.",
   "Il mio editor ricorda Power Automate.",
   "Funziono in autonomia oppure restituisco risultati a un agente come strumento.",
   "Posso eseguire prompt, chiamare agenti e includere passaggi di revisione umana."
  ],
  "answers": [
   "Agent Flows",
   "Argomenti",
   "Fonti di conoscenza",
   "Messaggi dell'organizzazione"
  ],
  "explanation": "Gli Agent Flows sono il formato di flusso consolidato in Copilot Studio: in autonomia o come strumento di un agente, con prompt, chiamate ad agenti e revisione umana. Gli argomenti invece strutturano le conversazioni.",
  "why": [
   "Gli Agent Flows automatizzano i processi e possono servire a un agente come strumento.",
   "Gli Agent Flows sono sezioni di conversazione con domande e risposte.",
   "Gli Agent Flows sono messaggi degli amministratori agli utenti inattivi."
  ],
  "reviewReason": null
 },
 "maker-connectors-001": {
  "product": "Connettori",
  "question": "Chi sono?",
  "clues": [
   "Sono un ponte tipizzato verso un'interfaccia.",
   "Esisto in versione certificata o personalizzata.",
   "Gli amministratori possono consentirmi o bloccarmi tramite criteri dei dati.",
   "Attraverso di me Power Apps, Power Automate e Copilot Studio accedono ai dati."
  ],
  "answers": [
   "Connettori",
   "Fonti di conoscenza",
   "Istruzioni",
   "Ambienti"
  ],
  "explanation": "I connettori collegano Power Apps, Power Automate e Copilot Studio a servizi e dati. Poiché spostano dati, sono soggetti ai criteri dei dati nell'interfaccia di amministrazione di Power Platform.",
  "why": [
   "I connettori spostano dati tra sistemi: per questo sono sottoposti a governance.",
   "I connettori sono istruzioni testuali per il comportamento di un agente.",
   "I connettori non possono essere limitati."
  ],
  "reviewReason": null
 },
 "maker-trigger-001": {
  "product": "Trigger",
  "question": "Chi sono?",
  "clues": [
   "Sono il colpo di partenza.",
   "Posso essere una pianificazione, un evento o un avvio manuale.",
   "Senza di me un flusso automatizzato non parte mai.",
   "Esempio: una nuova riga in un elenco SharePoint."
  ],
  "answers": [
   "Trigger",
   "Strumenti",
   "Istruzioni",
   "Fonti di conoscenza"
  ],
  "explanation": "I trigger avviano i flussi: manualmente, in base a eventi o secondo una pianificazione. Gli strumenti sono invece azioni che un agente usa durante un'attività.",
  "why": [
   "Il trigger decide quando parte un processo.",
   "I trigger sono fonti di conoscenza con una data.",
   "I trigger esistono solo in Copilot Chat."
  ],
  "reviewReason": null
 },
 "maker-publishing-001": {
  "product": "Pubblicazione",
  "question": "Chi sono?",
  "clues": [
   "Sono il momento in cui un agente diventa disponibile per gli altri.",
   "Prima di me bisognerebbe fare dei test.",
   "Stabilisco in quali canali compare un agente.",
   "Gli amministratori possono controllare quali agenti sono consentiti nell'organizzazione."
  ],
  "answers": [
   "Pubblicazione",
   "Trigger",
   "Fonti di conoscenza",
   "Agent Flows"
  ],
  "explanation": "La pubblicazione rende disponibile un agente in canali come Teams, Microsoft Copilot o siti Web. Prima va testato, e la governance va considerata fin dall'inizio, perché sono gli amministratori a decidere quali agenti sono consentiti.",
  "why": [
   "La pubblicazione apre l'agente agli altri: per questo test e governance vanno fatti prima.",
   "La pubblicazione elimina tutti i dati di test dell'agente.",
   "Dopo la pubblicazione un agente non può più essere modificato."
  ],
  "reviewReason": null
 },
 "maker-powerautomate-001": {
  "product": "Power Automate",
  "question": "Chi sono?",
  "clues": [
   "Automatizzo processi ricorrenti tra app e servizi.",
   "Lavoro con trigger e azioni.",
   "Faccio parte di Power Platform.",
   "I criteri dei dati della mia piattaforma stabiliscono quali connettori posso combinare."
  ],
  "answers": [
   "Power Automate",
   "Copilot Chat",
   "Agent Builder",
   "Copilot Cowork"
  ],
  "explanation": "Power Automate automatizza processi ricorrenti con trigger, azioni e connettori. Un prompt in chat, invece, non si avvia da solo a ogni evento.",
  "why": [
   "Ricorrente e basato su eventi: questa è l'automazione dei flussi di lavoro.",
   "Power Automate è una chat per le ricerche sul Web.",
   "Power Automate sostituisce Copilot in Word."
  ],
  "reviewReason": null
 },
 "maker-evaluations-001": {
  "product": "Valutazioni in Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Verifico la qualità di un agente con set di test.",
   "Uso una libreria condivisa di valutatori.",
   "Entro in gioco prima e dopo la pubblicazione.",
   "Mostro se le risposte di un agente sono costantemente buone."
  ],
  "answers": [
   "Valutazioni",
   "Analisi",
   "AI Adoption Score",
   "Purview Audit"
  ],
  "explanation": "Le valutazioni in Copilot Studio convalidano la qualità con set di test e una libreria condivisa di valutatori. Le analisi mostrano invece come viene usato un agente in produzione.",
  "why": [
   "Misurare la qualità prima del rollout, non solo l'utilizzo dopo.",
   "Le valutazioni misurano quante licenze sono attive.",
   "Le valutazioni sostituiscono i test prima della pubblicazione."
  ],
  "reviewReason": null
 },
 "maker-topics-001": {
  "product": "Argomenti",
  "question": "Chi sono?",
  "clues": [
   "Sono una sezione di conversazione progettata.",
   "Sono composto da passaggi, domande e condizioni collegati tra loro.",
   "Gli agenti con l'orchestrazione standard assegnano le richieste a me.",
   "Garantisco dialoghi prevedibili e strutturati."
  ],
  "answers": [
   "Argomenti",
   "Istruzioni",
   "Fonti di conoscenza",
   "Trigger"
  ],
  "explanation": "Gli argomenti sono sezioni di conversazione progettate, con passaggi, domande e condizioni. Se una richiesta non rientra negli argomenti, l'agente può rispondere attingendo alle fonti di conoscenza.",
  "why": [
   "Gli argomenti danno ai dialoghi strutturati uno svolgimento fisso.",
   "Gli argomenti sono i criteri dei dati per i connettori.",
   "Gli argomenti sono report di utilizzo per tema."
  ],
  "reviewReason": null
 },
 "maker-build-001": {
  "product": "Agent Builder",
  "question": "Dove dovrei essere creato?",
  "clues": [
   "Devo rispondere alle domande su una politica HR interna.",
   "La mia base di conoscenza sono alcuni file di SharePoint selezionati.",
   "Non ho bisogno di azioni esterne né di un flusso di lavoro complesso."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot in Word"
  ],
  "explanation": "Un agente mirato, basato sulla conoscenza e senza azioni è il tipico caso per Agent Builder. Per questa portata Copilot Studio sarebbe inutilmente complesso.",
  "why": [
   "Solo conoscenza, nessuna azione, obiettivo chiaro: Agent Builder basta.",
   "I temi HR possono essere creati solo in Copilot Studio.",
   "I file di SharePoint possono essere collegati solo tramite codice."
  ],
  "reviewReason": null
 },
 "maker-build-002": {
  "product": "Copilot Studio",
  "question": "Dove dovrei essere creato?",
  "clues": [
   "Non devo solo spiegare una politica HR,",
   "ma anche registrare una richiesta di assenza, chiedere l'approvazione al responsabile e aggiornare lo stato."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio",
   "Copilot Cowork",
   "Copilot Chat"
  ],
  "explanation": "Non appena si aggiungono azioni, approvazioni e cambi di stato, serve Copilot Studio o un flusso di lavoro collegato. Agent Builder è pensato per agenti semplici basati sulla conoscenza.",
  "why": [
   "Azioni, approvazione e aggiornamento dello stato richiedono strumenti e flussi di lavoro.",
   "Visto che si tratta di HR, basta un agente basato sulla conoscenza.",
   "Le approvazioni si possono richiedere solo tramite chat di Teams."
  ],
  "reviewReason": null
 },
 "maker-decide-001": {
  "product": "Agent Builder",
  "question": "Scegli tu: quale soluzione è più adatta?",
  "clues": [
   "Un team vuole ottenere risposte a domande su cinque manuali interni in PDF. Solo il team usa l'agente e non servono azioni."
  ],
  "answers": [
   "Agent Builder",
   "Copilot Studio"
  ],
  "explanation": "Pochi utenti, solo domande di conoscenza, nessuna azione: con Agent Builder si fa prima a crearlo ed è più facile da mantenere. Copilot Studio servirebbe solo in caso di azioni o flussi di lavoro.",
  "why": [
   "Per semplici domande di conoscenza senza azioni basta lo strumento di creazione più semplice.",
   "Solo Copilot Studio può leggere i file PDF.",
   "Agent Builder può essere usato solo dagli amministratori."
  ],
  "reviewReason": null
 },
 "maker-odd-001": {
  "product": "Configurazione dell'agente",
  "question": "L'intruso: cosa NON fa parte della configurazione di un agente?",
  "clues": [
   "Tre elementi li configuri come maker direttamente nell'agente, uno no."
  ],
  "answers": [
   "Istruzioni",
   "Fonti di conoscenza",
   "Strumenti",
   "Assegnazione delle licenze nell'interfaccia di amministrazione di Microsoft 365"
  ],
  "explanation": "Istruzioni, conoscenza e strumenti sono gli elementi costitutivi di un agente. Le licenze vengono assegnate dagli amministratori nell'interfaccia di amministrazione di Microsoft 365: non è un compito del maker.",
  "why": [
   "Le licenze sono una decisione dell'amministratore, non una proprietà dell'agente.",
   "Le istruzioni sono facoltative e non fanno parte dell'agente.",
   "Gli strumenti vengono configurati solo dagli amministratori."
  ],
  "reviewReason": null
 },
 "maker-alarm-001": {
  "product": "Governance dei connettori",
  "question": "Allarme governance: quale rischio si nasconde qui?",
  "clues": [
   "Un maker ha creato un agente che invia dati dei clienti a un sistema esterno tramite un connettore di terze parti non approvato."
  ],
  "answers": [
   "Fuga di dati tramite un connettore non regolamentato: verificare i criteri dei dati",
   "L'agente risponde troppo lentamente",
   "Le istruzioni sono troppo brevi",
   "Nessun rischio: i connettori sono sempre sicuri"
  ],
  "explanation": "I criteri dei dati nell'interfaccia di amministrazione di Power Platform sono misure di protezione che riducono l'esposizione involontaria dei dati dell'organizzazione tramite i connettori. I maker dovrebbero chiarire presto questi requisiti.",
  "why": [
   "I connettori spostano dati: le combinazioni non regolamentate sono un rischio di fuga.",
   "Il rischio sta solo nella velocità di risposta.",
   "I sistemi esterni sono per principio affidabili."
  ],
  "reviewReason": null
 },
 "maker-nba-001": {
  "product": "Fonti di conoscenza",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Il tuo agente dà risposte obsolete su una policy aziendale."
  ],
  "answers": [
   "Controllare la fonte di conoscenza e rimuovere o aggiornare i documenti obsoleti",
   "Aggiungere più emoji nelle istruzioni",
   "Aggiungere un secondo trigger",
   "Pubblicare subito l'agente per tutti i dipendenti"
  ],
  "explanation": "Un agente è aggiornato solo quanto le sue fonti di conoscenza. Documenti obsoleti portano a risposte obsolete: curare le fonti fa parte della gestione di un agente.",
  "why": [
   "La qualità delle risposte dipende direttamente dalla qualità delle fonti di conoscenza.",
   "Sono i trigger a stabilire quali documenti sono aggiornati.",
   "Più utenti migliorano automaticamente l'attualità delle risposte."
  ],
  "reviewReason": null
 },
 "maker-buy-001": {
  "product": "Copilot in Outlook",
  "question": "Creare o riutilizzare: funzionalità esistente o agente personalizzato?",
  "clues": [
   "I dipendenti vogliono riassumere più velocemente le conversazioni e-mail. Un maker propone di creare un agente apposito."
  ],
  "answers": [
   "Usare la funzionalità esistente: Copilot in Outlook",
   "Creare un agente personalizzato in Copilot Studio",
   "Agent Flow con trigger giornaliero",
   "Creare un agente personalizzato in Agent Builder"
  ],
  "explanation": "Copilot in Outlook riassume già le conversazioni. Creare un agente personalizzato per una funzionalità standard già disponibile genera solo lavoro di manutenzione, senza valore aggiunto.",
  "why": [
   "Ciò che la funzionalità standard sa già fare non va ricostruito.",
   "Solo gli agenti personalizzati possono leggere le e-mail.",
   "I riepiloghi sono possibili solo con gli Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-prompt-001": {
  "product": "Istruzioni",
  "question": "Quali istruzioni correggono meglio questa indicazione debole?",
  "clues": [
   "Istruzioni deboli per un agente sulla policy per le trasferte: “Sii d'aiuto.”"
  ],
  "answers": [
   "Rispondi alle domande sulla policy per le trasferte solo in base ai documenti forniti, cita la fonte e di' chiaramente quando la risposta non è presente: in quel caso rimanda al portale dei servizi HR.",
   "Sii molto, molto d'aiuto e gentile.",
   "Rispondi a tutte le domande su qualsiasi argomento come meglio puoi.",
   "Inventa una risposta plausibile se non trovi nulla."
  ],
  "explanation": "Delle buone istruzioni definiscono scopo, base di conoscenza, citazione delle fonti e cosa fare quando mancano informazioni. “Essere d'aiuto” da solo non orienta nulla.",
  "why": [
   "Un ambito chiaro, l'obbligo di citare le fonti e un piano B impediscono risposte inventate.",
   "La gentilezza è la caratteristica più importante delle istruzioni.",
   "Un ambito ampio rende gli agenti più affidabili."
  ],
  "reviewReason": null
 },
 "maker-usecase-001": {
  "product": "Agent Flows",
  "question": "Quale esperienza Copilot è più adatta?",
  "clues": [
   "Ogni lunedì alle 8 un team deve ricevere in Teams un riepilogo delle nuove voci di un elenco SharePoint."
  ],
  "answers": [
   "Agent Flow o flusso di lavoro in Copilot Studio con trigger pianificato",
   "Agent Builder con SharePoint come fonte di conoscenza",
   "Copilot Chat con un promemoria nel calendario",
   "Copilot in Teams"
  ],
  "explanation": "Pianificato, ricorrente e con un'azione (messaggio in Teams): è un flusso con trigger pianificato. Gli Agent Flows possono anche eseguire prompt per creare il riepilogo.",
  "why": [
   "Un trigger pianificato avvia il processo senza intervento umano.",
   "Agent Builder invia automaticamente report settimanali.",
   "Copilot in Teams legge da solo gli elenchi SharePoint ogni lunedì."
  ],
  "reviewReason": null
 },
 "maker-myth-001": {
  "product": "Fonti di conoscenza",
  "question": "Mito o realtà?",
  "clues": [
   "“Più fonti di conoscenza ha un agente, migliori diventano automaticamente le sue risposte.”"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "La quantità non sostituisce la qualità: fonti contraddittorie, obsolete o fuori tema peggiorano le risposte. Fonti curate e mirate sono in linea con lo scopo dell'agente.",
  "why": [
   "La qualità delle risposte dipende dalla pertinenza e dall'attualità delle fonti, non dal loro numero.",
   "Ogni fonte aggiuntiva aumenta la precisione in modo lineare.",
   "Tanto gli agenti ignorano le fonti."
  ],
  "reviewReason": null
 },
 "maker-tool-001": {
  "product": "Agent Builder",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un agente deve rispondere a domande sulla policy per i rimborsi spese basandosi su una raccolta SharePoint. Non servono azioni."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Basato sulla conoscenza, mirato, senza azioni: Agent Builder. Copilot Studio diventa necessario solo quando servono azioni, connettori o flussi di lavoro.",
  "why": [
   "Solo conoscenza, nessun processo: basta il semplice Agent Builder.",
   "Gli agenti sulle policy devono sempre nascere in Copilot Studio.",
   "Alle domande sulle policy è meglio rispondere senza Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-002": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un agente deve creare ordini nel sistema ERP tramite un connettore e restituirne lo stato."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Le azioni in sistemi esterni tramite connettori sono un caso per Copilot Studio. Agent Builder è pensato per agenti semplici basati sulla conoscenza.",
  "why": [
   "Le azioni di scrittura tramite connettori richiedono strumenti in Copilot Studio.",
   "Copilot Chat può creare ordini direttamente nell'ERP.",
   "I sistemi ERP non si possono collegare in nessun caso."
  ],
  "reviewReason": null
 },
 "maker-tool-003": {
  "product": "Copilot Chat",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un team marketing vuole, una tantum, cinque varianti di un testo di prodotto per i social media."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Un lavoro creativo una tantum non richiede né un agente né un flusso di lavoro. Un buon prompt in Copilot Chat fornisce subito le varianti.",
  "why": [
   "Una tantum e senza processo: un agente sarebbe una complicazione inutile.",
   "I testi per i social media richiedono un connettore.",
   "I testi creativi sono possibili solo con gli Agent Flows."
  ],
  "reviewReason": null
 },
 "maker-tool-004": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Ogni nuova fattura che arriva nella cassetta postale condivisa deve essere archiviata automaticamente; sopra un determinato importo serve un'approvazione."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Trigger basato su eventi, archiviazione e approvazione con intervento umano (human-in-the-loop): un flusso di lavoro in Copilot Studio (o Power Automate). Nessun prompt si avvia da solo a ogni nuova e-mail.",
  "why": [
   "Processo ricorrente, basato su eventi e con un passaggio di approvazione = flusso di lavoro.",
   "Le fatture possono essere archiviate solo manualmente.",
   "Copilot in Outlook archivia automaticamente le fatture in base all'importo."
  ],
  "reviewReason": null
 },
 "maker-tool-005": {
  "product": "Agenti",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Per le domande IT esiste già un agente di helpdesk approvato. Un team vuole crearne uno proprio quasi identico."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Agenti duplicati generano proliferazione incontrollata, risposte contraddittorie e lavoro di manutenzione. Meglio usare l'agente esistente e proporre i miglioramenti ai suoi proprietari. Un nuovo agente in Agent Builder sarebbe solo una copia.",
  "why": [
   "Riutilizzare evita la proliferazione incontrollata e la doppia manutenzione.",
   "Per motivi di sicurezza ogni team ha bisogno di un proprio agente.",
   "Gli agenti esistenti non possono essere usati da altri team."
  ],
  "reviewReason": null
 },
 "maker-tool-006": {
  "product": "Copilot Cowork",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un maker deve analizzare una tantum tre cartelle di progetto e ricavarne un report sullo stato con relativa presentazione."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Un incarico una tantum in più passaggi: Cowork. Un agente conviene solo quando lo stesso processo serve ripetutamente a più persone.",
  "why": [
   "Una tantum ma in più passaggi: Cowork è fatto per questo, non serve un nuovo agente.",
   "Per ogni analisi bisogna prima creare un agente.",
   "Le presentazioni si possono creare solo senza Copilot."
  ],
  "reviewReason": null
 },
 "maker-tool-007": {
  "product": "Copilot in Excel",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Una responsabile di reparto vuole ripulire una tabella del budget e aggiungere formule."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Il lavoro su una tabella concreta spetta a Copilot in Excel: suggerire e spiegare formule, analizzare dati. Non servono né un agente né un flusso di lavoro.",
  "why": [
   "La tabella è l'oggetto di lavoro: il Copilot dell'app lavora direttamente al suo interno.",
   "Solo un agente in Copilot Studio può creare formule.",
   "I dati di budget non devono mai essere modificati in Excel."
  ],
  "reviewReason": null
 },
 "maker-tool-008": {
  "product": "Limiti di Copilot",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un agente deve valutare le prestazioni dei singoli dipendenti in base alle cronologie delle chat e suggerire licenziamenti."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Valutazioni e giudizi sui dipendenti basati sulla loro comunicazione rientrano nei danni sul posto di lavoro (Workplace Harms). Microsoft limita questi utilizzi: le decisioni sul personale spettano alle persone e ai processi HR. Nemmeno un agente in Copilot Studio cambia le cose: sarebbe lo strumento sbagliato.",
  "why": [
   "Giudicare le prestazioni delle persone in base alla loro comunicazione è un utilizzo soggetto a restrizioni.",
   "Con abbastanza fonti di conoscenza è un agente ideale.",
   "Finché l'agente si esprime in modo gentile, non c'è alcun problema."
  ],
  "reviewReason": null
 },
 "admin-orgmessages-001": {
  "product": "Messaggi dell'organizzazione",
  "question": "Chi sono?",
  "clues": [
   "Raggiungo gli utenti direttamente nel loro flusso di lavoro.",
   "Mi rivolgo a gruppi mirati invece che a tutti i dipendenti.",
   "Spesso vengo attivato a partire dai report sull'utilizzo.",
   "500 licenze, molte inutilizzate negli ultimi 28 giorni: è proprio questo il gruppo che raggiungo."
  ],
  "answers": [
   "Messaggi dell'organizzazione",
   "AI Adoption Score",
   "Microsoft Purview",
   "Inventario degli agenti"
  ],
  "explanation": "Nel report sull'utilizzo di Copilot puoi individuare gli utenti inattivi e raggiungerli in modo mirato con i messaggi dell'organizzazione. L'AI Adoption Score misura, non comunica.",
  "why": [
   "I messaggi dell'organizzazione trasformano le informazioni sull'utilizzo in azioni mirate.",
   "I messaggi dell'organizzazione sono avvisi di sicurezza di Purview.",
   "Per motivi tecnici i messaggi dell'organizzazione vanno sempre a tutti i dipendenti."
  ],
  "reviewReason": null
 },
 "admin-adoptionscore-001": {
  "product": "AI Adoption Score",
  "question": "Chi sono?",
  "clues": [
   "Misuro quanto l'uso dell'IA è radicato nella quotidianità.",
   "Non mi interessa se qualcuno ha provato Copilot una volta.",
   "Considero l'uso in media per almeno tre giorni a settimana.",
   "In alternativa contano 12 degli ultimi 28 giorni."
  ],
  "answers": [
   "AI Adoption Score",
   "Report sull'utilizzo di Copilot",
   "Purview Audit",
   "Interfaccia di amministrazione di Power Platform"
  ],
  "explanation": "L'AI Adoption Score si basa sul fatto che gli utenti con licenza usino Copilot in media per almeno tre giorni a settimana, ovvero in 12 degli ultimi 28 giorni. Il report sull'utilizzo mostra invece tendenze dettagliate e utenti inattivi.",
  "why": [
   "Lo score misura l'uso regolare, non la semplice attivazione.",
   "Lo score conta solo le licenze assegnate.",
   "Lo score valuta la qualità dei singoli prompt."
  ],
  "reviewReason": null
 },
 "admin-usagereport-001": {
  "product": "Report sull'utilizzo di Copilot",
  "question": "Chi sono?",
  "clues": [
   "Mostro le tendenze di utilizzo nel tempo.",
   "Rendo visibili gli utenti con licenza inattivi.",
   "Distinguo l'utilizzo in app come Teams, Outlook, Word, Excel e PowerPoint.",
   "Partendo da me puoi avviare messaggi dell'organizzazione."
  ],
  "answers": [
   "Report sull'utilizzo di Copilot",
   "AI Adoption Score",
   "DSPM for AI",
   "Inventario degli agenti"
  ],
  "explanation": "Il report sull'utilizzo di Copilot mostra le tendenze di utilizzo e gli utenti inattivi nelle app di Microsoft 365. Il report sull'utilizzo di Copilot Chat completa il quadro con l'uso della chat.",
  "why": [
   "Tendenze e utenti inattivi per app: è a questo che serve il report sull'utilizzo.",
   "Il report sull'utilizzo protegge i dati sensibili da Copilot.",
   "Il report sull'utilizzo elenca tutti gli agenti del tenant."
  ],
  "reviewReason": null
 },
 "admin-controls-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Chi sono?",
  "clues": [
   "Sono un framework, non un singolo portale.",
   "Ho tre pilastri.",
   "Sicurezza e governance, controlli di gestione, misurazione e reporting.",
   "Trovi le mie impostazioni nell'interfaccia di amministrazione di Microsoft 365, nell'interfaccia di amministrazione di Power Platform e in Copilot Studio."
  ],
  "answers": [
   "Copilot Controls (Copilot Control System)",
   "Microsoft Purview",
   "Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform"
  ],
  "explanation": "I Copilot Controls costituiscono il framework integrato per proteggere i dati, gestire Copilot e gli agenti e misurarne adozione e impatto. Purview e Copilot Analytics ne sono componenti.",
  "why": [
   "Un framework che copre sicurezza, gestione e misurazione, non un singolo strumento.",
   "I Copilot Controls sono un unico interruttore che attiva o disattiva Copilot.",
   "I Copilot Controls valgono solo per Copilot Studio."
  ],
  "reviewReason": null
 },
 "admin-analytics-001": {
  "product": "Copilot Analytics",
  "question": "Chi sono?",
  "clues": [
   "Sono il pilastro di misurazione e reporting.",
   "Aiuto a capire l'adozione e il valore per il business.",
   "Considero preparazione, impatto sulla produttività e ROI.",
   "In me confluiscono le funzionalità di misurazione relative a Copilot."
  ],
  "answers": [
   "Copilot Analytics",
   "AI Adoption Score",
   "Report sull'utilizzo di Copilot",
   "Purview Audit"
  ],
  "explanation": "La misurazione e il reporting dei Copilot Controls confluiscono soprattutto in Copilot Analytics: preparazione, adozione, impatto sulla produttività e ROI. Il report sull'utilizzo è uno dei singoli report al suo interno.",
  "why": [
   "Copilot Analytics riunisce adozione, impatto e valore per il business.",
   "Copilot Analytics classifica i file riservati.",
   "Copilot Analytics è solo un altro nome per il report sull'utilizzo."
  ],
  "reviewReason": null
 },
 "admin-purview-001": {
  "product": "Microsoft Purview",
  "question": "Chi sono?",
  "clues": [
   "Classifico ed etichetto i dati in base alla loro sensibilità.",
   "Aiuto a prevenire la condivisione eccessiva e la fuga di dati con l'IA.",
   "Registro prompt e risposte per audit, eDiscovery e conservazione.",
   "Il mio punto di accesso per l'IA si chiama Data Security Posture Management."
  ],
  "answers": [
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Interfaccia di amministrazione di Power Platform",
   "Interfaccia di amministrazione di Microsoft 365"
  ],
  "explanation": "Microsoft Purview protegge i dati con etichette di riservatezza, DLP, audit, eDiscovery e conservazione, anche per Copilot e gli agenti. DSPM è il punto di accesso per gli scenari di IA.",
  "why": [
   "Purview è il livello di sicurezza dei dati e conformità per le interazioni con l'IA.",
   "Purview misura l'AI Adoption Score.",
   "Purview crea agenti per i team di conformità."
  ],
  "reviewReason": null
 },
 "admin-sam-001": {
  "product": "SharePoint Advanced Management",
  "question": "Chi sono?",
  "clues": [
   "Aiuto a ridurre la condivisione eccessiva in SharePoint.",
   "Faccio pulizia dei siti inattivi.",
   "Così le origini dati di Copilot diventano più pulite.",
   "Posso limitare la reperibilità di determinati siti mentre sono in corso delle verifiche."
  ],
  "answers": [
   "SharePoint Advanced Management",
   "Microsoft Purview",
   "Interfaccia di amministrazione di Power Platform",
   "Messaggi dell'organizzazione"
  ],
  "explanation": "SharePoint Advanced Management riduce la condivisione eccessiva e ripulisce i siti inattivi; Restricted Content Discovery limita la reperibilità durante le verifiche. Questo migliora la qualità delle risposte di Copilot. Microsoft Purview invece classifica i contenuti, ma non fa pulizia dei siti.",
  "why": [
   "Autorizzazioni e siti in ordine sono la base dati per buone risposte di Copilot.",
   "SAM crittografa automaticamente tutti i file.",
   "SAM invia agli utenti messaggi sull'adozione."
  ],
  "reviewReason": null
 },
 "admin-ppac-001": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Chi sono?",
  "clues": [
   "Sono il centro di amministrazione per Power Apps, Power Automate e Copilot Studio.",
   "Qui si gestiscono gli ambienti.",
   "Gestisco i criteri dati per i connettori.",
   "Le modifiche ai miei criteri possono richiedere fino a 24 ore prima di essere applicate ovunque."
  ],
  "answers": [
   "Interfaccia di amministrazione di Power Platform",
   "Interfaccia di amministrazione di Microsoft 365",
   "Microsoft Purview",
   "Copilot Studio"
  ],
  "explanation": "Nell'interfaccia di amministrazione di Power Platform gli amministratori gestiscono gli ambienti e i criteri dati per i connettori. L'applicazione completa richiede nei casi estremi fino a 24 ore, di solito meno di un'ora. Le licenze di Copilot si gestiscono invece nell'interfaccia di amministrazione di Microsoft 365.",
  "why": [
   "Ambienti e criteri per i connettori sono governance di Power Platform.",
   "Le licenze di Copilot si assegnano solo nell'interfaccia di amministrazione di Power Platform.",
   "Il PPAC è uno strumento per maker con cui creare agenti."
  ],
  "reviewReason": null
 },
 "admin-dlp-001": {
  "product": "Criteri dati (DLP) nel PPAC",
  "question": "Chi sono?",
  "clues": [
   "Sono un guardrail per i connettori.",
   "Un maker non può salvare il suo flusso se usa un connettore che ho bloccato.",
   "Le app e i flussi esistenti che mi violano vengono sospesi.",
   "Agisco in Power Apps, Power Automate e Copilot Studio."
  ],
  "answers": [
   "Criteri dati (DLP) nel PPAC",
   "Etichette di riservatezza",
   "Restricted Content Discovery",
   "Messaggi dell'organizzazione"
  ],
  "explanation": "I criteri dati nell'interfaccia di amministrazione di Power Platform controllano i connettori in fase di progettazione e di esecuzione. Le etichette di riservatezza invece proteggono i contenuti, non le combinazioni di connettori.",
  "why": [
   "Stabiliscono quali connettori si possono usare e combinare.",
   "Crittografano i documenti Word.",
   "Agiscono esclusivamente in Copilot Chat."
  ],
  "reviewReason": null
 },
 "admin-inventory-001": {
  "product": "Inventario degli agenti",
  "question": "Chi sono?",
  "clues": [
   "Mostro quali agenti esistono nell'organizzazione.",
   "Aiuto a distinguere tra creazione e utilizzo degli agenti.",
   "Faccio parte dell'amministrazione di Copilot Studio.",
   "Con me tieni d'occhio la proliferazione incontrollata prima che diventi un rischio."
  ],
  "answers": [
   "Inventario degli agenti",
   "Report sull'utilizzo di Copilot",
   "Purview Audit",
   "App integrate"
  ],
  "explanation": "L'amministrazione di Copilot Studio inventaria, protegge e gestisce gli agenti in tutta l'organizzazione. Il report sull'utilizzo mostra invece come gli utenti usano Copilot.",
  "why": [
   "Inventario = quali agenti esistono; utilizzo = chi li usa.",
   "L'inventario degli agenti mostra solo gli agenti di Microsoft.",
   "L'inventario degli agenti sostituisce i criteri dati."
  ],
  "reviewReason": null
 },
 "admin-integratedapps-001": {
  "product": "App integrate",
  "question": "Chi sono?",
  "clues": [
   "Sono una sezione dell'interfaccia di amministrazione di Microsoft 365.",
   "Qui vedi di quali autorizzazioni e accessi ai dati ha bisogno un agente.",
   "Qui trovi le condizioni d'uso e l'informativa sulla privacy di un agente.",
   "Qui decidi quali agenti sono consentiti nell'organizzazione."
  ],
  "answers": [
   "App integrate",
   "Inventario degli agenti",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview"
  ],
  "explanation": "Nella sezione App integrate dell'interfaccia di amministrazione di Microsoft 365 gli amministratori verificano autorizzazioni, condizioni d'uso e informative sulla privacy degli agenti e stabiliscono quali sono consentiti.",
  "why": [
   "Qui si decide sull'approvazione e sull'assegnazione degli agenti agli utenti.",
   "App integrate è un connettore di Power Automate.",
   "App integrate classifica i file in base alla sensibilità."
  ],
  "reviewReason": null
 },
 "admin-airole-001": {
  "product": "Amministratore IA",
  "question": "Chi sono?",
  "clues": [
   "Sono un ruolo, non un portale.",
   "Gestisco Copilot e le funzionalità di IA.",
   "Seguo il principio dei privilegi minimi.",
   "Grazie a me nessuno ha bisogno dei diritti di amministratore globale solo per gestire Copilot."
  ],
  "answers": [
   "Amministratore IA",
   "Amministratore globale",
   "Maker di Copilot Studio",
   "Amministratore conformità"
  ],
  "explanation": "Il ruolo Amministratore IA consente di gestire Copilot e le funzionalità di IA con privilegi minimi, senza diritti di amministratore globale. Il ruolo Amministratore globale sarebbe troppo ampio per questo compito.",
  "why": [
   "Privilegi minimi: esattamente i diritti necessari per gestire Copilot.",
   "Per le impostazioni di Copilot serve sempre l'amministratore globale.",
   "Il ruolo è pensato per i maker che pubblicano agenti."
  ],
  "reviewReason": null
 },
 "admin-usecase-001": {
  "product": "Messaggi dell'organizzazione",
  "question": "Quale misura è la più adatta?",
  "clues": [
   "500 utenti hanno una licenza Copilot.",
   "Molti di loro non hanno usato Copilot negli ultimi 28 giorni.",
   "Voglio raggiungere questo gruppo in modo mirato, senza scrivere a tutti i dipendenti."
  ],
  "answers": [
   "Messaggi dell'organizzazione dal report sull'utilizzo di Copilot",
   "E-mail circolare a tutti i dipendenti",
   "Revocare subito le licenze",
   "Avviare una ricerca in Purview Audit"
  ],
  "explanation": "Il report sull'utilizzo individua gli utenti inattivi; i messaggi dell'organizzazione raggiungono proprio questo gruppo nel flusso di lavoro. Un'e-mail circolare arriva a tutti senza distinzione, e revocare le licenze senza formazione spreca potenziale.",
  "why": [
   "I dati mostrano il gruppo target, i messaggi dell'organizzazione lo raggiungono in modo mirato.",
   "Le licenze inattive sono sempre un incidente di sicurezza.",
   "Purview Audit invia campagne di adozione."
  ],
  "reviewReason": null
 },
 "admin-alarm-001": {
  "product": "Condivisione eccessiva",
  "question": "Allarme governance: qual è il vero problema qui?",
  "clues": [
   "Durante il progetto pilota Copilot trova elenchi riservati degli stipendi, perché un sito SharePoint è condiviso con tutti gli utenti interni."
  ],
  "answers": [
   "Condivisione eccessiva dovuta ad autorizzazioni troppo ampie: ripulire le condivisioni, ad esempio con SharePoint Advanced Management",
   "Copilot aggira le autorizzazioni e va disattivato",
   "Un errore di Copilot: aprire un ticket presso Microsoft",
   "Nessun problema, questi risultati li vedono solo gli amministratori"
  ],
  "explanation": "Copilot mostra solo i contenuti per cui gli utenti hanno diritti di lettura. Se Copilot trova contenuti riservati, il file era già condiviso troppo ampiamente: Copilot rende visibile la condivisione eccessiva. Disattivare Copilot nasconderebbe solo il sintomo.",
  "why": [
   "Copilot rispetta le autorizzazioni: la causa sta nella condivisione.",
   "Copilot ha propri diritti di superutente.",
   "Gli elenchi degli stipendi sono sempre bloccati per Copilot."
  ],
  "reviewReason": null
 },
 "admin-decide-001": {
  "product": "AI Adoption Score",
  "question": "Scegli tu: quale indicatore è più adatto?",
  "clues": [
   "Vuoi sapere se Copilot è radicato nella quotidianità, non solo se è stato provato."
  ],
  "answers": [
   "AI Adoption Score",
   "Numero di licenze assegnate"
  ],
  "explanation": "Le licenze assegnate non dicono nulla sull'utilizzo. L'AI Adoption Score considera l'uso regolare per almeno tre giorni a settimana, ovvero 12 giorni su 28.",
  "why": [
   "Adozione significa uso regolare, non disponibilità.",
   "Ogni licenza assegnata equivale automaticamente a un uso attivo.",
   "Lo score misura solo il numero di agenti."
  ],
  "reviewReason": null
 },
 "admin-myth-001": {
  "product": "Protezione dei dati",
  "question": "Mito o realtà?",
  "clues": [
   "“I prompt e le risposte di Microsoft Copilot vengono usati per addestrare i modelli di base.”"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "I prompt, le risposte e i dati recuperati tramite Microsoft Graph non vengono usati per addestrare i modelli linguistici di base (LLM). Questa domanda emerge in quasi ogni implementazione: meglio se gli amministratori sanno rispondere con sicurezza.",
  "why": [
   "Microsoft esclude l'addestramento dei modelli di base con prompt e dati di Graph.",
   "Tutti i prompt confluiscono direttamente nel prossimo aggiornamento del modello.",
   "Solo i prompt di Teams vengono usati per l'addestramento."
  ],
  "reviewReason": null
 },
 "admin-odd-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "L'intruso: cosa NON fa parte dei tre pilastri dei Copilot Controls?",
  "clues": [
   "Tre pilastri strutturano i Copilot Controls, un'opzione è inventata."
  ],
  "answers": [
   "Sicurezza e governance",
   "Controlli di gestione",
   "Misurazione e reporting",
   "Gestione del codice sorgente per gli agenti"
  ],
  "explanation": "I Copilot Controls comprendono sicurezza e governance, controlli di gestione e misurazione e reporting. La gestione del codice sorgente è un tema per sviluppatori e non ne fa parte.",
  "why": [
   "I tre pilastri sono protezione, gestione e misurazione.",
   "La gestione del codice sorgente è il pilastro più importante.",
   "La misurazione non fa parte dei Copilot Controls."
  ],
  "reviewReason": null
 },
 "admin-nba-001": {
  "product": "Misure per l'adozione",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "L'uso di Copilot nelle vendite è alto, in contabilità quasi inesistente. Dal punto di vista tecnico la configurazione è identica."
  ],
  "answers": [
   "Analizzare l'utilizzo per reparto, pianificare formazione per la contabilità e accompagnarla con un messaggio dell'organizzazione",
   "Inviare la stessa e-mail circolare a tutti i reparti",
   "Revocare le licenze della contabilità senza parlarne",
   "Aspettare: si sistemerà da sé"
  ],
  "explanation": "Le misure per l'adozione dovrebbero derivare dai dati di utilizzo: individuare il gruppo target, mostrare casi d'uso pertinenti, comunicare in modo mirato. Configurazione identica significa che il problema riguarda la formazione, non la tecnica. Un'e-mail circolare a tutti sarebbe invece troppo generica.",
  "why": [
   "Misure basate sui dati e mirate al gruppo target funzionano meglio di un approccio uguale per tutti.",
   "Un utilizzo basso è sempre un errore tecnico.",
   "Revocare le licenze aumenta l'adozione nel reparto."
  ],
  "reviewReason": null
 },
 "admin-alarm-002": {
  "product": "Strategia degli ambienti",
  "question": "Allarme governance: quale controllo manca?",
  "clues": [
   "Nell'ambiente predefinito nascono decine di agenti con connettori diversi, senza che nessuno abbia una visione d'insieme."
  ],
  "answers": [
   "Strategia degli ambienti e governance dei connettori: usare ambienti, criteri dati e inventario degli agenti",
   "Ci sono troppo pochi agenti",
   "Copilot Chat è configurato in modo errato",
   "Nessuno: la proliferazione incontrollata è segno di una buona adozione"
  ],
  "explanation": "Senza strategia degli ambienti, criteri dati e inventario nasce una proliferazione incontrollata con rischi per i dati. La creazione di agenti ha bisogno di guardrail; vietare in blocco Copilot Studio sarebbe invece eccessivo.",
  "why": [
   "Visibilità e guardrail distinguono un'adozione sana dalla proliferazione incontrollata.",
   "Più agenti risolvono il problema.",
   "I connettori nell'ambiente predefinito sono bloccati automaticamente."
  ],
  "reviewReason": null
 },
 "admin-decide-002": {
  "product": "Etichette di riservatezza",
  "question": "Scegli tu: quale soluzione è più adatta?",
  "clues": [
   "Un reparto vuole proteggere meglio i documenti riservati del consiglio di amministrazione, anche nelle risposte di Copilot."
  ],
  "answers": [
   "Verificare le autorizzazioni e applicare etichette di riservatezza con crittografia",
   "Rimuovere Copilot Chat per tutti gli utenti"
  ],
  "explanation": "Copilot rispetta le autorizzazioni e i diritti di utilizzo delle etichette con crittografia (VIEW ed EXTRACT). Una protezione mirata dei contenuti è più precisa che disattivare in blocco Copilot Chat.",
  "why": [
   "La protezione va applicata ai dati: Copilot rispetta autorizzazioni ed etichette.",
   "Copilot ignora le etichette.",
   "Solo disattivare Copilot protegge i dati in modo affidabile."
  ],
  "reviewReason": null
 },
 "admin-usecase-002": {
  "product": "Microsoft Purview",
  "question": "Quale strumento è il più adatto?",
  "clues": [
   "Per un caso legale, un team di conformità deve ricostruire quali prompt ha inviato un utente."
  ],
  "answers": [
   "Microsoft Purview eDiscovery e audit",
   "Report sull'utilizzo di Copilot",
   "Messaggi dell'organizzazione",
   "Inventario degli agenti"
  ],
  "explanation": "Prompt e risposte vengono registrati nel log di audit e sono reperibili tramite eDiscovery. Il report sull'utilizzo mostra invece dati aggregati, non i contenuti.",
  "why": [
   "I contenuti delle interazioni con l'IA sono dati di conformità: per questo c'è Purview.",
   "Il report sull'utilizzo mostra il testo esatto di tutti i prompt.",
   "I prompt non vengono salvati da nessuna parte."
  ],
  "reviewReason": null
 },
 "admin-usecase-003": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Quale misura è la più adatta?",
  "clues": [
   "Nella tua organizzazione Copilot Chat non deve più usare la ricerca Web; le risposte devono basarsi sui dati di lavoro."
  ],
  "answers": [
   "Modificare il criterio “Allow web search in Copilot” nei Copilot Controls",
   "Criterio dati per i connettori nel PPAC",
   "Etichetta di riservatezza su tutti i file",
   "Messaggio dell'organizzazione che chiede di rinunciarvi"
  ],
  "explanation": "Il grounding sul Web è controllato dal criterio “Allow web search in Copilot”, che vale per le esperienze di Copilot Chat con qualsiasi licenza. Una richiesta via messaggio non è un controllo.",
  "why": [
   "Un criterio tecnico impone la regola, la sola comunicazione no.",
   "La ricerca Web è legata alle etichette di riservatezza.",
   "La ricerca Web si può disattivare solo tramite i connettori."
  ],
  "reviewReason": null
 },
 "admin-tool-001": {
  "product": "Interfaccia di amministrazione di Microsoft 365",
  "question": "Dove intervieni?",
  "clues": [
   "Vuoi assegnare le licenze Copilot in modo mirato a un gruppo pilota."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Licenze e distribuzione fanno parte dei controlli di gestione, che si trovano soprattutto nell'interfaccia di amministrazione di Microsoft 365. Purview e l'interfaccia di amministrazione di Power Platform si occupano invece della governance di dati e connettori.",
  "why": [
   "Licenze e distribuzione rientrano nell'amministrazione di Microsoft 365.",
   "Le licenze si assegnano in Purview.",
   "Le licenze si assegnano tramite i messaggi dell'organizzazione."
  ],
  "reviewReason": null
 },
 "admin-tool-002": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Dove intervieni?",
  "clues": [
   "Un connettore per i social media non deve essere combinato in nessun ambiente con connettori per i dati aziendali."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Le combinazioni di connettori sono regolate dai criteri dati nell'interfaccia di amministrazione di Power Platform. Purview protegge i contenuti, non le combinazioni di connettori.",
  "why": [
   "La governance dei connettori è governance di Power Platform.",
   "I connettori si controllano in SharePoint Advanced Management.",
   "Si può risolvere solo con la formazione."
  ],
  "reviewReason": null
 },
 "admin-tool-003": {
  "product": "Report sull'utilizzo di Copilot",
  "question": "Dove intervieni?",
  "clues": [
   "Devi mostrare al management come si sono evoluti gli utenti attivi di Copilot negli ultimi 90 giorni."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "I report sull'utilizzo offrono visualizzazioni su 7, 30, 90 o 180 giorni con utenti attivi e tendenze. Le assegnazioni delle licenze mostrano invece solo la disponibilità, non l'utilizzo.",
  "why": [
   "Le tendenze nel tempo sono reporting, non sicurezza né gestione delle licenze.",
   "Le tendenze degli utenti si trovano solo in Purview.",
   "Le tendenze non si possono misurare."
  ],
  "reviewReason": null
 },
 "admin-tool-004": {
  "product": "Microsoft Purview",
  "question": "Dove intervieni?",
  "clues": [
   "Prompt e risposte devono essere eliminati automaticamente dopo un periodo stabilito."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "I criteri di conservazione di Purview Gestione del ciclo di vita dei dati conservano prompt e risposte o li eliminano automaticamente.",
  "why": [
   "Conservazione ed eliminazione sono funzionalità di conformità di Purview.",
   "I prompt si possono eliminare solo nel PPAC.",
   "Solo gli utenti stessi possono rimuovere i prompt."
  ],
  "reviewReason": null
 },
 "admin-tool-005": {
  "product": "SharePoint Advanced Management",
  "question": "Dove intervieni?",
  "clues": [
   "Molti siti SharePoint sono obsoleti e condivisi troppo ampiamente. Questo peggiora le risposte di Copilot."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "SharePoint Advanced Management riduce la condivisione eccessiva e ripulisce i siti inattivi: così mette in ordine la base dati di Copilot. Le etichette di riservatezza di Purview proteggono i contenuti, ma non fanno pulizia dei siti obsoleti.",
  "why": [
   "Siti in ordine migliorano direttamente il grounding di Copilot.",
   "Il report sull'utilizzo elimina automaticamente i siti obsoleti.",
   "La condivisione eccessiva è solo una questione di formazione."
  ],
  "reviewReason": null
 },
 "admin-tool-006": {
  "product": "Formazione",
  "question": "Dove intervieni?",
  "clues": [
   "Gli utenti conoscono Copilot, ma lo usano poco per le riunioni. Dal punto di vista tecnico tutto è configurato correttamente."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Adozione e utilizzo effettivo non sono la stessa cosa: se la tecnica è a posto, servono più corsi di formazione, esempi di casi d'uso e champion che altre impostazioni nell'interfaccia di amministrazione.",
  "why": [
   "Non ogni problema di adozione è un problema di configurazione.",
   "Le riunioni si possono abilitare solo tramite il PPAC.",
   "Purview aumenta l'utilizzo nelle riunioni."
  ],
  "reviewReason": null
 },
 "admin-tool-007": {
  "product": "App integrate",
  "question": "Dove intervieni?",
  "clues": [
   "Vuoi stabilire quali agenti possono usare gli utenti nell'organizzazione."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Nella sezione App integrate dell'interfaccia di amministrazione di Microsoft 365 gli amministratori scelgono quali agenti sono consentiti e ne verificano le autorizzazioni.",
  "why": [
   "L'approvazione degli agenti per gli utenti rientra nell'amministrazione di Microsoft 365.",
   "Gli agenti si approvano esclusivamente in Purview.",
   "Tutti gli utenti possono usare gli agenti senza alcun controllo."
  ],
  "reviewReason": null
 },
 "admin-tool-008": {
  "product": "Microsoft Purview",
  "question": "Dove intervieni?",
  "clues": [
   "Vuoi impedire che gli utenti incollino dati sensibili in siti Web di IA di terze parti."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "La DLP degli endpoint di Purview può avvisare o bloccare gli utenti quando incollano informazioni sensibili in siti Web di IA generativa. DSPM offre una panoramica sull'uso dell'IA. I criteri dati nell'interfaccia di amministrazione di Power Platform regolano invece i connettori, non i siti Web nel browser.",
  "why": [
   "La fuga di dati verso servizi di IA esterni è un caso per la DLP di Purview.",
   "Il PPAC controlla tutti i siti Web nel browser.",
   "Un messaggio dell'organizzazione blocca tecnicamente l'operazione di incolla."
  ],
  "reviewReason": null
 },
 "enduser-cowork-002": {
  "product": "Copilot Cowork",
  "question": "Chi sono?",
  "clues": [
   "Lavoro con plug-in e connettori aggiuntivi.",
   "Mi occupo di attività in più passaggi.",
   "Uso i Projects come contesto condiviso.",
   "Chiedo conferma prima di modificare qualcosa."
  ],
  "answers": [
   "Copilot Cowork",
   "Copilot Chat",
   "Copilot Studio",
   "Agent Builder"
  ],
  "explanation": "Copilot Cowork supporta lavori in più passaggi, i Projects e plug-in e connettori aggiuntivi.",
  "why": [
   "Cowork esegue incarichi in più passaggi con contesto aggiuntivo.",
   "Cowork è un portale di amministrazione.",
   "Cowork crea agenti per altri utenti."
  ],
  "reviewReason": "Fonte aggiornata (funzionalità di Cowork dopo Ignite 2026): verificare gli indizi 3 e 4"
 },
 "maker-harness-001": {
  "product": "Harness in Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Sono il motore dietro un agente o un flusso di lavoro.",
   "Influisco su quanto può essere complessa un'attività.",
   "Influisco anche sulla fatturazione.",
   "Esisto per il ragionamento, per le conversazioni con i clienti e in versione standard."
  ],
  "answers": [
   "Harness",
   "Argomento",
   "Connettore",
   "Trigger"
  ],
  "explanation": "L'harness è il motore su cui gira un agente o un flusso di lavoro: determina ragionamento, complessità, funzionalità e fatturazione.",
  "why": [
   "La scelta dell'harness definisce capacità e fatturazione.",
   "Un harness è una fonte di conoscenza.",
   "Un harness è un report di amministrazione."
  ],
  "reviewReason": "Bozza appena generata: verificare pubblico di destinazione e difficoltà"
 },
 "enduser-chatapp-legacy-001": {
  "product": "Microsoft 365 Copilot Chat",
  "question": "Chi sono?",
  "clues": [
   "Sono l'app per le esperienze di chat.",
   "Mi chiamo Microsoft 365 Copilot Chat.",
   "Sono raggiungibile all'indirizzo copilot.cloud.microsoft.",
   "Sono disponibile in Edge."
  ],
  "answers": [
   "Microsoft 365 Copilot Chat",
   "Copilot Studio",
   "Copilot Cowork",
   "Agent Builder"
  ],
  "explanation": "Obsoleto: l'app è stata rinominata Microsoft Copilot Chat.",
  "why": [
   "Rinominata Microsoft Copilot Chat.",
   "L'app è stata dismessa.",
   "L'app è uno strumento di amministrazione."
  ],
  "reviewReason": "Nome del prodotto cambiato: l'app ora si chiama Microsoft Copilot Chat"
 },
 "maker-adaptivecard-001": {
  "product": "Schede adattive",
  "question": "Quale esperienza Copilot è più adatta?",
  "clues": [
   "Un agente deve restituire la sua risposta come JSON di una scheda adattiva con uno schema personalizzato."
  ],
  "answers": [
   "Personalizzare il JSON della scheda adattiva nel manifesto",
   "Agent Builder",
   "Copilot Chat",
   "Copilot Cowork"
  ],
  "explanation": "Tema per sviluppatori: non fa parte della modalità maker.",
  "why": [
   "Tema di codice.",
   "Non serve codice.",
   "Solo per amministratori."
  ],
  "reviewReason": "Rilevato contenuto per sviluppatori (JSON di schede adattive): escluso dalla lista dei prodotti consentiti"
 },
 "enduser-pages-101": {
  "product": "Copilot Pages",
  "question": "Chi sono?",
  "clues": [
   "Trasformo qualcosa di effimero in qualcosa di duraturo.",
   "Mi apro accanto alla chat, e Copilot integra o rielabora il mio contenuto quando glielo chiedi.",
   "Se mi condividi, i colleghi possono collaborare senza vedere la tua sessione di chat.",
   "Su richiesta divento un documento Word o una presentazione PowerPoint; vengo salvata come file .page."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot in Word"
  ],
  "explanation": "Copilot Pages è una pagina persistente e modificabile accanto a Copilot Chat: ci trasferisci una risposta, lasci che Copilot continui a lavorarci e condividi la pagina – chi collabora non vede la tua sessione di chat. Copilot Notebooks, invece, raccoglie riferimenti da cui Copilot risponde, e Copilot in Word lavora in un documento esistente anziché partire da una risposta della chat.",
  "why": [
   "Pages trasforma le risposte della chat in una pagina condivisibile e modificabile insieme, convertibile in Word o PowerPoint.",
   "Pages è una cartella di file di riferimento da cui Copilot risponde esclusivamente.",
   "Pages funziona solo all'interno di un documento Word aperto."
  ],
  "reviewReason": null
 },
 "enduser-researcher-101": {
  "product": "Researcher",
  "question": "Chi sono?",
  "clues": [
   "Mi prendo volutamente il mio tempo: la velocità non è il mio obiettivo.",
   "Prima di iniziare, a volte ti faccio domande di chiarimento così puoi orientare la direzione.",
   "Combino fonti web con i tuoi file, e-mail, riunioni e chat, nei limiti dei tuoi accessi.",
   "Alla fine ricevi un report strutturato con sezioni, elementi visivi e fonti citate."
  ],
  "answers": [
   "Researcher",
   "Analyst",
   "Copilot Chat",
   "Copilot Search"
  ],
  "explanation": "Researcher è pensato per ricerche complesse in più fasi: impiega più tempo di elaborazione, pone domande di chiarimento quando serve e fornisce un report strutturato con fonti dal Web e dai dati di lavoro. Il Copilot Chat standard è invece progettato per la velocità, con risposte brevi e brainstorming leggero, e Copilot Search trova contenuti ma non scrive report.",
  "why": [
   "Una ricerca approfondita in più fasi su Web e dati di lavoro, con fonti e una struttura chiara, è esattamente il ruolo di Researcher.",
   "Researcher calcola statistiche con codice e analizza solo tabelle.",
   "Researcher è una barra di ricerca rapida che restituisce solo link a documenti."
  ],
  "reviewReason": null
 },
 "enduser-ppt-101": {
  "product": "Copilot in PowerPoint",
  "question": "Chi sono?",
  "clues": [
   "Mi apri tramite l'icona in basso a destra nella tua app.",
   "Prima di iniziare, forse ti chiedo pubblico, lunghezza e direzione grafica – ma puoi anche lasciar decidere a me.",
   "Se la tua organizzazione richiede un kit del marchio, ne applico loghi, caratteri e colori.",
   "Lavoro al meglio partendo da un documento Word più piccolo di 24 MB."
  ],
  "answers": [
   "Copilot in PowerPoint",
   "Copilot in Word",
   "Copilot Pages",
   "Researcher"
  ],
  "explanation": "Quando crea una nuova presentazione, Copilot in PowerPoint pone domande su pubblico, lunghezza e design, applica il kit del marchio dell'organizzazione se selezionato e lavora al meglio con fonti Word sotto i 24 MB. Copilot in Word produce invece testo continuo, e Researcher fornisce un report che dovresti ancora trasformare in diapositive.",
  "why": [
   "Creare diapositive da un prompt o da un file Word nel design aziendale è il compito principale di Copilot in PowerPoint.",
   "Un kit del marchio può essere applicato solo in Word.",
   "Solo Researcher fa domande su pubblico e lunghezza."
  ],
  "reviewReason": null
 },
 "enduser-search-101": {
  "product": "Copilot Search",
  "question": "Chi sono?",
  "clues": [
   "Sono più lente d'ingrandimento che penna.",
   "Puoi darmi parole chiave o domande intere in linguaggio quotidiano.",
   "Nella mia colonna di destra restringi i risultati a SharePoint, Teams, Outlook o a sistemi collegati tramite connettori.",
   "Esisto solo nell'app Microsoft Copilot – e non con il solo accesso a Copilot Chat."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Chat",
   "Microsoft Search (ricerca classica)",
   "Researcher"
  ],
  "explanation": "Copilot Search è la ricerca aziendale basata sull'IA nell'app Microsoft Copilot: comprende parole chiave e linguaggio quotidiano e offre a destra un filtro per origine dati, anche per sistemi di terze parti collegati tramite connettori. È inclusa nella licenza Microsoft Copilot, ma non nel solo Copilot Chat. La classica Microsoft Search si basa invece su parole chiave e restituisce solo un elenco di link senza risposte IA.",
  "why": [
   "Trovare rapidamente contenuti in Microsoft 365 e tramite connettori con un filtro per origine dati è esattamente lo scopo di Copilot Search.",
   "Copilot Search crea report dettagliati con grafici e raccomandazioni.",
   "Copilot Search è integrato direttamente in ogni app Microsoft 365 come SharePoint."
  ],
  "reviewReason": null
 },
 "enduser-teams-101": {
  "product": "Copilot in Teams",
  "question": "Chi sono?",
  "clues": [
   "Sono un'impostazione, non un'app a sé.",
   "Gli organizzatori mi scelgono nelle opzioni della riunione alla voce «Copilot e altre IA».",
   "Con me Copilot aiuta con appunti e attività anche se nulla viene registrato o trascritto.",
   "Dopo la riunione, Copilot compare nella scheda Riepilogo solo se qualcuno ha comunque avviato trascrizione o registrazione."
  ],
  "answers": [
   "Opzione Copilot «Solo durante la riunione»",
   "Opzione Copilot «Durante e dopo la riunione»",
   "Trascrizione dal vivo",
   "Riepilogo intelligente"
  ],
  "explanation": "Con l'opzione «Solo durante la riunione», Copilot lavora con dati temporanei di riconoscimento vocale – utile per riunioni riservate senza registrazione. In seguito, Copilot è disponibile nella scheda Riepilogo solo dal momento in cui è stata avviata una trascrizione. Con «Durante e dopo la riunione», invece, la trascrizione è un prerequisito. Nota: a seconda dei criteri di conservazione di Purview, prompt e risposte possono comunque essere conservati.",
  "why": [
   "Questa opzione usa dati vocali temporanei e non richiede la trascrizione.",
   "Questa opzione salva automaticamente una registrazione per il riepilogo.",
   "Questa opzione disattiva completamente Copilot per la riunione."
  ],
  "reviewReason": null
 },
 "enduser-outlook-101": {
  "product": "Copilot in Outlook",
  "question": "Chi sono?",
  "clues": [
   "Trasformo un botta e risposta in un appuntamento.",
   "Mi avvii direttamente da una conversazione e-mail nel nuovo Outlook.",
   "Propongo titolo e ordine del giorno, allego la conversazione e aggiungo tutte le persone coinvolte come partecipanti.",
   "Se la discussione è classificata come riservata, da me ottieni solo l'oggetto originale – senza contenuto generato."
  ],
  "answers": [
   "«Pianifica con Copilot» in Outlook",
   "«Riepilogo di Copilot» in Outlook",
   "Copilot in Teams (riepilogo della riunione)",
   "Copilot Pages"
  ],
  "explanation": "«Pianifica con Copilot» analizza una conversazione e-mail nel nuovo Outlook, compila titolo e ordine del giorno di un invito, allega la conversazione e invita le persone coinvolte. La funzione richiede una licenza Microsoft Copilot (lavoro). Il «Riepilogo di Copilot», invece, si limita a riassumere la conversazione senza creare un invito.",
  "why": [
   "La funzione trasforma una conversazione e-mail in un invito pronto con ordine del giorno e partecipanti.",
   "La funzione si limita a riassumere la conversazione e non crea inviti.",
   "La funzione funziona solo a partire da una chat di Teams."
  ],
  "reviewReason": null
 },
 "enduser-excel-101": {
  "product": "Copilot in Excel",
  "question": "Chi sono?",
  "clues": [
   "Sono uno dei tre modi in cui Copilot lavora con te in un'app per fogli di calcolo.",
   "Non parto subito: prima ti propongo un procedimento strutturato.",
   "Solo dopo che hai verificato e confermato il mio approccio la cartella di lavoro viene modificata.",
   "Su iPad sono disponibile insieme alla modalità chat, mentre la modalità di modifica è ancora in fase di distribuzione."
  ],
  "answers": [
   "Modalità pianificazione di Copilot in Excel",
   "Modalità modifica di Copilot in Excel",
   "Modalità chat di Copilot in Excel",
   "Analyst"
  ],
  "explanation": "In modalità pianificazione, Copilot in Excel crea prima un piano strutturato che verifichi e confermi prima che la cartella di lavoro venga modificata. La modalità modifica è quella predefinita e modifica direttamente la cartella di lavoro; la modalità chat fornisce solo analisi senza cambiare nulla.",
  "why": [
   "La modalità pianificazione separa pianificazione ed esecuzione: prima confermi, poi si modifica.",
   "La modalità pianificazione è l'impostazione predefinita e modifica subito le celle.",
   "La modalità pianificazione è un agente separato al di fuori di Excel."
  ],
  "reviewReason": null
 },
 "enduser-word-101": {
  "product": "Copilot in Word",
  "question": "Chi sono?",
  "clues": [
   "Ti accolgo prima ancora che tu abbia letto la prima riga.",
   "Compaio in cima al documento non appena apri un file piuttosto lungo.",
   "Sotto di me trovi suggerimenti che ti portano direttamente in una chat sul documento.",
   "Compaio da solo solo con una licenza Microsoft Copilot (lavoro), per file in OneDrive o SharePoint e a partire da 200 parole."
  ],
  "answers": [
   "Riepilogo automatico in Word",
   "«Riepilogo di Copilot» in Outlook",
   "Riepilogo del thread in Teams",
   "Panoramica audio in Copilot Notebooks"
  ],
  "explanation": "Copilot in Word può mostrare automaticamente un riepilogo in cima a un documento quando lo apri – purché tu abbia una licenza Microsoft Copilot (lavoro), il file sia salvato in OneDrive o SharePoint e contenga almeno 200 parole. Altrimenti generi il riepilogo manualmente tramite «Riepilogo». Il riepilogo di Outlook lavora invece su conversazioni e-mail, non su documenti.",
  "why": [
   "Il riepilogo compare in cima al documento Word all'apertura e porta alla chat tramite suggerimenti.",
   "Il riepilogo compare solo per file salvati localmente sul dispositivo.",
   "Il riepilogo funziona solo per gli allegati e-mail."
  ],
  "reviewReason": null
 },
 "enduser-onenote-101": {
  "product": "Copilot in OneNote",
  "question": "Chi sono?",
  "clues": [
   "Vivo dove i tuoi pensieri finiscono su pagine e in sezioni.",
   "Se mi chiedi un riepilogo, per impostazione predefinita considero l'intera sezione.",
   "Raggiungi le mie azioni rapide tramite un'icona direttamente sulla pagina o con il clic destro.",
   "Se sul tuo dispositivo è attivo Windows Information Protection, non sono disponibile."
  ],
  "answers": [
   "Copilot in OneNote",
   "Copilot Notebooks",
   "Copilot in Loop",
   "Copilot Pages"
  ],
  "explanation": "Copilot in OneNote riassume per impostazione predefinita un'intera sezione, crea elenchi di attività ed è raggiungibile tramite l'icona sulla pagina o con il clic destro; con Windows Information Protection attivo non è disponibile. Copilot Notebooks, invece, raccoglie riferimenti selezionati in un'area di lavoro separata e risponde solo a partire da quelli.",
  "why": [
   "Riepiloghi di intere sezioni e azioni rapide direttamente sulla pagina di appunti sono tipici di Copilot in OneNote.",
   "Copilot in OneNote risponde solo da file che hai aggiunto prima come riferimenti.",
   "Copilot in OneNote funziona solo nell'app Loop."
  ],
  "reviewReason": null
 },
 "enduser-teamschat-101": {
  "product": "Copilot in Teams",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Torni da tre settimane di ferie e vuoi sapere cosa è stato deciso nella chat di gruppo del progetto.",
   "Ogni affermazione deve rimandare con un clic al messaggio originale nella chat."
  ],
  "answers": [
   "Aprire Copilot nella chat di gruppo e indicare il periodo nel prompt",
   "«Riepiloga thread» nel menu della chat di gruppo",
   "Researcher focalizzato sui dati di lavoro",
   "Copilot Search filtrato su Teams"
  ],
  "explanation": "Copilot in una chat di Teams riassume decisioni e attività proprio di quella conversazione; per impostazione predefinita guarda indietro di 30 giorni, e un periodo indicato nel prompt lo rende più mirato. Tramite «Fonti», la chat scorre direttamente al messaggio citato. «Riepiloga thread» esiste invece solo per i thread dei canali (da 1000 caratteri), e Researcher è pensato per report elaborati più che per un rapido aggiornamento.",
  "why": [
   "Copilot nella chat usa proprio questa conversazione e collega le sue fonti ai singoli messaggi.",
   "«Riepiloga thread» funziona in ogni chat individuale e di gruppo.",
   "Solo Researcher può leggere le chat di Teams."
  ],
  "reviewReason": null
 },
 "enduser-workiq-101": {
  "product": "Copilot Chat",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Hai una licenza Microsoft Copilot e vuoi creare una panoramica di mercato su un concorrente.",
   "La risposta deve basarsi solo sul Web pubblico e su un file allegato – le tue e-mail, chat e documenti non devono essere usati."
  ],
  "answers": [
   "Copilot Chat con l'interruttore Work IQ disattivato",
   "Copilot Chat con l'interruttore Work IQ attivato",
   "Copilot Search filtrato su SharePoint",
   "Copilot Notebook con il file come unico riferimento"
  ],
  "explanation": "Con una licenza Microsoft Copilot, l'interruttore Work IQ controlla il grounding: se disattivato, Copilot Chat si basa solo sui dati del Web e sui file allegati; se attivato, usa anche i tuoi dati di lavoro di Microsoft 365. Copilot può comunque continuare a usare la personalizzazione e le informazioni che condividi tu stesso nella chat. Un notebook, invece, userebbe solo i riferimenti aggiunti e non il Web.",
  "why": [
   "Con Work IQ disattivato, la risposta si basa solo su dati del Web e file allegati.",
   "Con Work IQ disattivato, qualsiasi uso del Web è bloccato.",
   "L'interruttore è visibile solo a chi non ha una licenza Copilot."
  ],
  "reviewReason": null
 },
 "enduser-decide-101": {
  "product": "Copilot Chat",
  "question": "Scegli tu: quale esperienza è adatta?",
  "clues": [
   "In due minuti ti servono cinque idee di titolo per una newsletter interna, che poi vuoi perfezionare con qualche botta e risposta."
  ],
  "answers": [
   "Copilot Chat",
   "Researcher",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Per risposte brevi, brainstorming leggero e scambi senza analisi pesanti, Microsoft consiglia il Copilot Chat standard: è ottimizzato per la velocità. Researcher, invece, si prende volutamente più tempo per ricerche in più fasi e report con fonti; per cinque idee di titolo sarebbe troppo pesante.",
  "why": [
   "Un brainstorming rapido con botta e risposta è esattamente lo scopo della chat standard.",
   "Researcher è più veloce perché in background legge più fonti in parallelo.",
   "Il brainstorming non è previsto in Copilot Chat ed è possibile solo tramite agenti."
  ],
  "reviewReason": null
 },
 "enduser-decide-102": {
  "product": "Copilot Notebooks",
  "question": "Scegli tu: quale esperienza è adatta?",
  "clues": [
   "Per una gara d'appalto raccogli offerte, presentazioni, pagine di OneNote e due link web.",
   "Copilot deve rispondere alle domande solo a partire da questo materiale – non dall'intera casella di posta o da OneDrive."
  ],
  "answers": [
   "Copilot Notebooks",
   "Copilot Pages",
   "Copilot Chat con Work IQ",
   "Copilot Search"
  ],
  "explanation": "Un notebook di Copilot è un'area di lavoro delimitata: Copilot risponde solo a partire dai riferimenti aggiunti – file Office, PDF, pagine di OneNote o URL web specifici – e non accede a tutto il tuo OneDrive, alle e-mail o alle chat. Copilot Chat con Work IQ cercherebbe invece ampiamente nei tuoi dati di lavoro, e Pages è una pagina per scrivere insieme più che un contenitore di fonti.",
  "why": [
   "I notebook limitano volutamente il grounding ai riferimenti aggiunti.",
   "I notebook cercano automaticamente anche in tutta la tua casella di posta.",
   "I notebook non possono includere contenuti di OneNote."
  ],
  "reviewReason": null
 },
 "enduser-odd-101": {
  "product": "Copilot Notebooks",
  "question": "L'intruso: cosa NON può fare attualmente un notebook di Copilot?",
  "clues": [
   "Tre capacità appartengono a Copilot Notebooks, una no."
  ],
  "answers": [
   "Rispondere solo dai riferimenti aggiunti",
   "Creare una panoramica audio dei tuoi contenuti",
   "Seguire istruzioni personalizzate per tono o formato",
   "Creare grafici e immagini direttamente nel notebook"
  ],
  "explanation": "Copilot Notebooks risponde solo dai riferimenti aggiunti, offre panoramiche audio da ascoltare e segue istruzioni personalizzate. Secondo Microsoft, al momento non è possibile creare grafici o immagini direttamente nel notebook – per questo sarebbe meglio Analyst, con i suoi report che includono grafici. Un altro limite: Copilot usa al massimo 300 file per notebook per il grounding.",
  "why": [
   "La creazione di immagini e grafici è un limite attuale documentato dei notebook.",
   "Le panoramiche audio esistono solo in Researcher.",
   "Le istruzioni personalizzate si possono impostare solo in Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-odd-102": {
  "product": "Grounding sul Web",
  "question": "L'intruso: tre cose NON vengono inviate a Bing durante la ricerca web – una sì.",
  "clues": [
   "Copilot Chat arricchisce una risposta con risultati web e genera a tale scopo una query di ricerca verso Bing."
  ],
  "answers": [
   "Il tuo prompt completo e piuttosto lungo",
   "Interi documenti o e-mail di Microsoft 365",
   "Il tuo nome utente, il dominio o l'ID tenant",
   "Il tuo indirizzo IP client per localizzare i risultati"
  ],
  "explanation": "Copilot invia a Bing solo una breve query derivata dal tuo prompt – non l'intero prompt (a meno che sia molto breve), non file interi e nessun dato di Entra ID come nome utente o ID tenant. Viene invece trasmesso l'indirizzo IP client, così Bing può fornire risultati pertinenti come il meteo locale.",
  "why": [
   "L'indirizzo IP viene inviato per la localizzazione – gli altri tre elementi restano esclusi.",
   "Copilot invia sempre il prompt completo a Bing perché la ricerca sia precisa.",
   "Copilot allega per intero i documenti citati alla richiesta a Bing."
  ],
  "reviewReason": null
 },
 "enduser-buy-101": {
  "product": "Analyst",
  "question": "Creare o riutilizzare: qual è la strada migliore?",
  "clues": [
   "Un collega vuole creare in Copilot Studio un proprio agente che unisca diverse esportazioni Excel e CSV, calcoli statistiche, individui valori anomali e produca grafici.",
   "I dati sono già in OneDrive; non servono azioni in altri sistemi."
  ],
  "answers": [
   "Riutilizzare l'esistente: l'agente Analyst",
   "Creare un proprio agente in Copilot Studio",
   "Creare un proprio agente con Agent Builder",
   "Un flusso di Power Automate che unisce i file"
  ],
  "explanation": "È proprio il compito dell'agente Analyst di Microsoft: alleghi file Excel o CSV e lui calcola statistiche, individua tendenze e valori anomali e fornisce un report con grafici e tabelle. Un agente personalizzato in Copilot Studio ricostruirebbe lo stesso valore con molto più impegno. Se Analyst non compare nella tua app Copilot, l'amministratore potrebbe non averlo ancora abilitato.",
  "why": [
   "Analyst copre già più file, statistiche e visualizzazioni – ricostruirlo non porta alcun valore aggiunto.",
   "Analyst può leggere solo un singolo file Excel con poche righe.",
   "Per l'analisi dei dati serve sempre un agente personalizzato con connettore."
  ],
  "reviewReason": null
 },
 "enduser-nba-101": {
  "product": "Copilot in PowerPoint",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Chiedi a Copilot in PowerPoint di creare una presentazione da un concept Word di 40 pagine.",
   "Il risultato distribuisce i contenuti a caso sulle diapositive – nel documento Word è tutto semplice testo in grassetto."
  ],
  "answers": [
   "Applicare gli stili titolo nel documento Word e far ricreare la presentazione",
   "Esportare il documento Word in PDF e riprovare",
   "Far creare la presentazione a Researcher",
   "Riorganizzare a mano tutte le diapositive e rinunciare a Copilot"
  ],
  "explanation": "Microsoft consiglia di usare gli stili nel documento Word: permettono a Copilot di riconoscere la struttura e di suddividerla sensatamente in diapositive. Aiuta anche inserire immagini pertinenti nel documento e partire dal modello dell'organizzazione. Un'esportazione in PDF o il passaggio a Researcher non risolvono invece il vero problema: la mancanza di una struttura.",
  "why": [
   "Gli stili forniscono a Copilot la struttura da cui nasce l'organizzazione delle diapositive.",
   "Copilot legge correttamente i documenti Word solo in formato PDF.",
   "Researcher crea presentazioni direttamente nel design aziendale."
  ],
  "reviewReason": null
 },
 "enduser-nba-102": {
  "product": "Copilot in Teams",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Nella riunione di progetto Copilot era impostato su «Solo durante la riunione» e nessuno ha avviato la trascrizione.",
   "Il giorno dopo chiedi a Copilot nella chat della riunione cosa è stato detto sul budget – la risposta si basa solo sulla chat scritta."
  ],
  "answers": [
   "Nelle prossime riunioni avviare la trascrizione dal vivo, così Copilot conosce anche dopo ciò che è stato detto",
   "Aprire la scheda Riepilogo: lì il parlato è comunque salvato",
   "Chiedere a Copilot nella chat della riunione di caricare i dati vocali a posteriori",
   "Chiedere a Researcher, perché ha accesso a tutti gli audio delle riunioni"
  ],
  "explanation": "Per fare domande su ciò che è stato detto dopo la riunione serve una trascrizione. Con «Solo durante la riunione» e senza trascrizione, Copilot nella chat della riunione usa solo la chat scritta, e i dati vocali temporanei non sono più disponibili al termine della riunione. La scheda Riepilogo offre invece Copilot solo se la riunione è stata trascritta.",
  "why": [
   "Solo con una trascrizione Copilot può accedere al parlato dopo la riunione.",
   "La scheda Riepilogo salva il parlato anche senza trascrizione.",
   "Copilot può ripristinare a posteriori i dati vocali temporanei."
  ],
  "reviewReason": null
 },
 "enduser-myth-101": {
  "product": "Copilot Pages",
  "question": "Mito o realtà?",
  "clues": [
   "«Puoi usare Copilot Pages anche senza una licenza aggiuntiva Microsoft Copilot: basta una licenza OneDrive con un sito OneDrive attivo.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Fatto. Secondo Microsoft, Copilot Pages richiede una licenza OneDrive e un sito OneDrive attivo, ma nessuna licenza aggiuntiva Copilot. Molti pensano che Pages sia una funzione solo premium – vale piuttosto per Copilot Notebooks, che richiede una licenza Microsoft Copilot o Copilot Chat.",
  "why": [
   "Pages dipende da OneDrive, non dalla licenza aggiuntiva Copilot.",
   "Pages è una funzione premium visibile solo con una licenza aggiuntiva Copilot.",
   "Pages richiede anche una licenza Teams Premium."
  ],
  "reviewReason": null
 },
 "enduser-myth-102": {
  "product": "Copilot in Excel",
  "question": "Mito o realtà?",
  "clues": [
   "«Con la formula =COPILOT() oggi classifichi il feedback dei clienti direttamente nelle celle: è il metodo consigliato.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Mito. La funzione COPILOT era una funzione in anteprima e dal 14 settembre 2026 non è più disponibile; quando una cella del genere viene ricalcolata mostra #NOME?, mentre i risultati già calcolati restano come valori memorizzati nella cache. Microsoft consiglia invece il riquadro Copilot in Excel, ad esempio con «Classifica ciascuna voce in B2:B100 e aggiungi il risultato in una nuova colonna».",
  "why": [
   "La funzione è stata ritirata; il riquadro Copilot si occupa di questo tipo di attività.",
   "La funzione è l'unico modo per classificare testo con l'IA in Excel.",
   "La funzione funziona ancora, ma solo in Excel per il Web."
  ],
  "reviewReason": null
 },
 "enduser-tool-101": {
  "product": "Copilot in Teams",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Hai scritto una risposta stringata in un canale di Teams e vuoi riformularla in modo più professionale e più breve prima di inviarla."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "La casella di composizione di Teams offre «Riscrivi con Copilot»: puoi riformulare il messaggio o regolarne lunghezza e tono, ad esempio conciso o professionale – anche a posteriori per messaggi già inviati. Una deviazione tramite Copilot Chat significherebbe solo copia e incolla in più.",
  "why": [
   "Riscrittura e regolazione del tono sono integrate direttamente nella casella di composizione di Teams.",
   "Copilot non può modificare i messaggi nei canali.",
   "Per questo serve un agente personalizzato creato con Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-tool-102": {
  "product": "Researcher",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Entro domani ti serve un'analisi della concorrenza solida, con fonti, che combini report web recenti con i vostri documenti di strategia interni."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Con Researcher, Microsoft mette a disposizione un agente pronto per ricerche approfondite con fonti citate; lo trovi in Microsoft Copilot alla voce «Agenti» – con una licenza Microsoft Copilot e a condizione che l'amministratore l'abbia abilitato. Un agente personalizzato sarebbe uno sforzo inutile, e un rapido Copilot Chat fornisce più una risposta breve che un report strutturato.",
  "why": [
   "Researcher è un agente fornito da Microsoft proprio per ricerche approfondite con fonti.",
   "Per combinare Web e fonti interne bisogna sempre creare un proprio agente.",
   "Le analisi della concorrenza sono bloccate per Copilot per motivi di conformità."
  ],
  "reviewReason": null
 },
 "enduser-tool-103": {
  "product": "Copilot in Excel",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Nella tua cartella di lavoro del budget aperta vuoi riprendere cifre da una seconda cartella di lavoro su SharePoint e ricavarne una tabella pivot con grafico."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Copilot in Excel può recuperare dati da altre cartelle di lavoro in OneDrive, SharePoint o sul computer e creare tabelle pivot e grafici collegati ai dati di origine – direttamente nel tuo file, che resta modificabile. Copilot Cowork sarebbe sovradimensionato per questo singolo passaggio in un file aperto.",
  "why": [
   "Importazione, tabelle pivot e grafici sono funzioni chiave di Copilot in Excel.",
   "Copilot in Excel può lavorare solo con i dati del foglio corrente.",
   "Le tabelle pivot si possono creare solo con un agente personalizzato."
  ],
  "reviewReason": null
 },
 "enduser-tool-104": {
  "product": "Copilot in Teams",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Organizzi un colloquio HR riservato in Teams. La regola: nessuna registrazione, nessuna trascrizione e nessuna analisi del colloquio tramite IA."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Qui la rinuncia è la scelta giusta: come organizzatore imposti Copilot su «Disattivato» nelle opzioni della riunione – così nessuno può usare Copilot, e anche registrazione e trascrizione sono disattivate. «Solo durante la riunione» consentirebbe invece ancora un'analisi tramite IA con dati vocali temporanei.",
  "why": [
   "La regola esclude l'analisi tramite IA – con «Disattivato», Copilot, registrazione e trascrizione sono disattivati.",
   "Con «Solo durante la riunione» Copilot non analizza assolutamente nulla.",
   "Un agente personalizzato in Copilot Studio può comunque analizzare colloqui riservati."
  ],
  "reviewReason": null
 },
 "enduser-tool-105": {
  "product": "Copilot Chat",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Durante una ricerca web vuoi vedere esattamente quali termini Copilot ha usato sul Web, per migliorare il tuo prompt."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Copilot mostra le query di ricerca web esatte solo in Microsoft Copilot Chat, nella sezione delle fonti della risposta – non sono disponibili nel riquadro Copilot di Word o PowerPoint. Inoltre, le query restano visibili nella conversazione solo per 24 ore.",
  "why": [
   "Solo Copilot Chat mostra nelle citazioni le query inviate a Bing.",
   "I termini di ricerca sono visibili solo nel riquadro Copilot di Word.",
   "Le query di ricerca non sono mai visibili agli utenti, solo agli amministratori."
  ],
  "reviewReason": null
 },
 "enduser-tool-106": {
  "product": "Copilot in OneNote",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "I tuoi appunti OneNote di cinque workshop si trovano in un'unica sezione; vuoi ricavarne un elenco delle attività aperte."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Copilot in OneNote crea elenchi di attività da una pagina, una sezione o un testo selezionato – tramite il pulsante Copilot sulla barra multifunzione o con il clic destro. Un agente personalizzato o Copilot Cowork sarebbero solo una deviazione per questa attività ben definita nei tuoi appunti.",
  "why": [
   "Gli elenchi di attività dagli appunti sono una funzione integrata di Copilot in OneNote.",
   "Copilot in OneNote può solo riformulare singole frasi.",
   "Gli elenchi di attività dagli appunti richiedono sempre un agente esistente."
  ],
  "reviewReason": null
 },
 "enduser-cowork-plugin-201": {
  "product": "Copilot Cowork",
  "question": "Chi sono?",
  "clues": [
   "Rendo più intelligente un assistente digitale senza che tu debba ricostruirlo.",
   "Posso portare skill, connettori o entrambi.",
   "Mi trovi nel Microsoft 365 App Store – oppure il tuo reparto IT mi distribuisce automaticamente.",
   "Se mi ha distribuito l'IT, non puoi rimuovermi, ma puoi attivarmi e disattivarmi per le tue sessioni."
  ],
  "answers": [
   "Plugin di Cowork",
   "Skill Cowork personale (SKILL.md)",
   "Agent Builder",
   "Connettore Copilot (connettore Graph)"
  ],
  "explanation": "Un plugin di Cowork è un pacchetto del Microsoft 365 App Store che aggiunge a Cowork nuove skill (competenze specialistiche) e connettori (servizi esterni). I plugin distribuiti dall'IT compaiono automaticamente e non si possono rimuovere, ma puoi attivarli o disattivarli nel pannello Sources & Skills. Una skill personale (SKILL.md) si trova invece nel tuo OneDrive e non porta connettori; Agent Builder crea un agente separato invece di estendere Cowork.",
  "why": [
   "I plugin raggruppano skill e connettori, arrivano dall'App Store o dall'IT e si attivano per sessione.",
   "I plugin si salvano sempre da soli come file SKILL.md in OneDrive.",
   "I plugin sono agenti autonomi che si assemblano in Agent Builder."
  ],
  "reviewReason": null
 },
 "enduser-temporarychat-201": {
  "product": "Copilot Chat",
  "question": "Chi sono?",
  "clues": [
   "Sono una conversazione che non si porta dietro nulla.",
   "Non accedo a informazioni personalizzate e non ne salvo.",
   "Dopo non mi trovi nella cronologia chat – e nemmeno Copilot può più fare riferimento a me.",
   "Mi avvii in alto a destra nella pagina di Copilot Chat."
  ],
  "answers": [
   "Chat temporanea",
   "Istruzioni personalizzate",
   "Copilot Memory",
   "Copilot Notebooks"
  ],
  "explanation": "Una chat temporanea non usa né aggiorna la memoria o la personalizzazione e poi non compare nella cronologia. Attenzione: i criteri di conservazione della tua organizzazione possono comunque registrare queste chat. Copilot Memory fa il contrario e ricorda le preferenze tra una conversazione e l'altra; le istruzioni personalizzate valgono in modo permanente per le chat future.",
  "why": [
   "La chat temporanea esclude memoria e cronologia – ideale per domande una tantum senza personalizzazione.",
   "La chat temporanea cancella anche tutti i ricordi esistenti di Copilot.",
   "La chat temporanea è protetta da qualsiasi criterio di conservazione dell'organizzazione."
  ],
  "reviewReason": null
 },
 "enduser-custominstructions-201": {
  "product": "Copilot Chat",
  "question": "Chi sono?",
  "clues": [
   "Agisco dietro le quinte prima ancora che tu inizi a scrivere.",
   "Non valgo per un singolo prompt, ma per le conversazioni future.",
   "Puoi dirmi che i riepiloghi delle riunioni devono essere sempre in elenco puntato.",
   "Mi trovi nelle impostazioni della chat, sotto Personalizzazione – con un mio interruttore on/off."
  ],
  "answers": [
   "Istruzioni personalizzate",
   "Copilot Memory",
   "Chat temporanea",
   "Prompt Coach"
  ],
  "explanation": "Le istruzioni personalizzate le imposti tu nelle impostazioni della chat, sotto Personalizzazione, ad esempio sul formato delle risposte o su informazioni che ti riguardano; Copilot ne tiene conto nelle conversazioni future. Copilot Memory invece ricorda automaticamente dettagli dalle chat precedenti senza che tu debba formularli. Prompt Coach ti aiuta a scrivere singoli prompt, ma non salva preferenze.",
  "why": [
   "Scrivi tu le istruzioni e Copilot le applica alle risposte future.",
   "Copilot crea automaticamente le istruzioni a partire dalle tue e-mail.",
   "Le istruzioni valgono solo per la chat attualmente aperta."
  ],
  "reviewReason": null
 },
 "enduser-researcher-201": {
  "product": "Researcher",
  "question": "Chi sono?",
  "clues": [
   "Non sono il più veloce – ed è voluto.",
   "Prima di iniziare a volte ti faccio domande di chiarimento; puoi anche dire semplicemente «Vai pure».",
   "Combino fonti web con file, e-mail, riunioni e chat a cui hai accesso.",
   "Alla fine ricevi un report strutturato con le fonti citate."
  ],
  "answers": [
   "Researcher",
   "Copilot Chat",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Researcher è pensato per ricerche approfondite in più passaggi, si prende volutamente più tempo e fornisce un report strutturato con citazioni da contenuti web e di lavoro. In ambito lavorativo richiede una licenza Microsoft 365 Copilot. Copilot Chat è invece ottimizzato per risposte rapide e brevi riepiloghi, mentre Analyst si concentra sull'analisi dei dati anziché sulla ricerca.",
  "why": [
   "Dopo eventuali domande di chiarimento, Researcher fornisce un report dettagliato e citato da fonti web e di lavoro.",
   "Researcher è l'opzione più veloce per risposte brevi di una frase.",
   "Researcher analizza solo tabelle Excel e calcola statistiche."
  ],
  "reviewReason": null
 },
 "enduser-analyst-201": {
  "product": "Analyst",
  "question": "Chi sono?",
  "clues": [
   "Sono come un esperto su chiamata – solo senza pausa caffè.",
   "Migliaia di righe in più file non mi spaventano.",
   "Calcolo statistiche, individuo tendenze e mostro valori anomali – non serve essere esperti di dati.",
   "Mi apri sotto Agenti e alleghi i tuoi file Excel o CSV tramite l'icona +."
  ],
  "answers": [
   "Analyst",
   "Copilot in Excel",
   "Researcher",
   "Copilot Notebooks"
  ],
  "explanation": "Analyst è l'agente per l'analisi dei dati: consolida dati da più file come Excel o CSV, calcola indicatori, trova tendenze e valori anomali e fornisce un report facile da leggere con grafici e tabelle. Copilot in Excel lavora invece direttamente nella cartella di lavoro aperta. Se Analyst non ti compare, l'amministratore potrebbe non averlo abilitato.",
  "why": [
   "Analyst riunisce dati da più file e mette in evidenza tendenze e valori anomali senza competenze specialistiche.",
   "Analyst funziona solo all'interno di una singola cartella di lavoro Excel aperta.",
   "Analyst è un agente di ricerca che riassume soprattutto pagine web."
  ],
  "reviewReason": null
 },
 "enduser-promptcoach-201": {
  "product": "Prompting",
  "question": "Chi sono?",
  "clues": [
   "Sono un agente creato direttamente da Microsoft.",
   "Compaio nella tua navigazione solo dopo che mi aggiungi da «Tutti gli agenti».",
   "Ti insegno a strutturare meglio le tue richieste.",
   "Il mio motto: chiedi meglio, ottieni di più."
  ],
  "answers": [
   "Prompt Coach",
   "Writing Coach",
   "Idea Coach",
   "Researcher"
  ],
  "explanation": "Prompt Coach è un agente creato da Microsoft che ti mostra come strutturare le richieste a Copilot e ad altri agenti per ottenere risposte più precise. Come Writing Coach e Idea Coach, devi prima aggiungerlo da «Tutti gli agenti». Writing Coach migliora invece tono, grammatica e stile di testi già scritti, mentre Idea Coach aiuta a sviluppare idee.",
  "why": [
   "Prompt Coach ti allena a costruire richieste migliori per Copilot.",
   "Prompt Coach corregge grammatica e stile di e-mail e report.",
   "Prompt Coach è aggiunto automaticamente alla navigazione di sinistra."
  ],
  "reviewReason": null
 },
 "enduser-cowork-trigger-201": {
  "product": "Copilot Cowork",
  "question": "Chi sono?",
  "clues": [
   "Non guardo l'orologio, ma ciò che succede.",
   "Mi attivo quando arriva un'e-mail corrispondente o quando vieni menzionato in un canale Teams.",
   "Per impostazione predefinita preparo solo le risposte e chiedo la tua approvazione prima dell'invio.",
   "Mi trovi accanto ai prompt pianificati nella pagina Automazioni."
  ],
  "answers": [
   "Attività basata su eventi in Copilot Cowork",
   "Prompt pianificato in Copilot Cowork",
   "Regola di Outlook",
   "Flusso di Power Automate"
  ],
  "explanation": "Le attività basate su eventi in Cowork partono quando succede qualcosa – ad esempio quando arriva un'e-mail corrispondente o un messaggio Teams ti menziona. Per impostazione predefinita seguono il principio «bozza e approvazione» e vengono eseguite solo con le tue autorizzazioni. Un prompt pianificato parte invece a un orario fisso, e una regola di Outlook ordina o sposta e-mail, ma non redige risposte con l'IA.",
  "why": [
   "Il trigger è un evento e le azioni vengono preparate per l'approvazione per impostazione predefinita.",
   "L'attività viene sempre eseguita a un orario fisso, indipendentemente dai messaggi in arrivo.",
   "L'attività invia subito le risposte senza chiedere, perché gira con diritti di amministratore."
  ],
  "reviewReason": null
 },
 "enduser-sensitivitylabel-201": {
  "product": "Microsoft Purview",
  "question": "Chi sono?",
  "clues": [
   "Resto attaccata a file ed e-mail e rivelo quanto sono delicati.",
   "Se una risposta di Copilot Chat si basa su più fonti, mi mostro al mio livello più alto.",
   "Quando Copilot crea qualcosa di nuovo da fonti etichettate, posso spostarmi insieme al contenuto.",
   "Se porto con me la crittografia, ti servono i diritti di utilizzo VIEW ed EXTRACT perché Copilot possa riassumere."
  ],
  "answers": [
   "Etichetta di riservatezza",
   "Link di condivisione",
   "Criterio di conservazione",
   "Criterio DLP (prevenzione della perdita di dati)"
  ],
  "explanation": "Copilot rispetta le etichette di riservatezza di Microsoft Purview: Copilot Chat può mostrare l'etichetta delle fonti usate – con più fonti quella con priorità più alta – e i nuovi contenuti possono ereditarla. Se l'etichetta applica la crittografia, ti servono VIEW ed EXTRACT, altrimenti Copilot restituisce al massimo un link. Un criterio DLP può impedire a Copilot di riassumere, ma non viene ereditato dai nuovi contenuti come etichetta visibile.",
  "why": [
   "L'etichetta viene mostrata, ereditata dai nuovi contenuti e, tramite la crittografia, controlla cosa Copilot può riassumere.",
   "L'etichetta consente a Copilot di riassumere contenuti anche senza i tuoi diritti di lettura.",
   "Copilot ignora l'etichetta non appena il file si trova in OneDrive."
  ],
  "reviewReason": null
 },
 "enduser-prompt-goal-201": {
  "product": "Prompting",
  "question": "Quale prompt migliora meglio il prompt debole?",
  "clues": [
   "Prompt debole: «Fai un materiale di formazione sulla gestione del tempo.»"
  ],
  "answers": [
   "Prepara la struttura di un manuale di formazione sulla gestione del tempo per professionisti in modalità ibrida con molte riunioni virtuali e scadenze strette. Tono: cordiale e incoraggiante.",
   "Fai un materiale di formazione sulla gestione del tempo davvero ottimo e professionale – dettagliato, per favore!",
   "Gestione del tempo, formazione, ibrido, riunioni, scadenze.",
   "Sei un esperto. Fai un materiale di formazione sulla gestione del tempo, ma non noioso."
  ],
  "explanation": "Un buon prompt indica non solo l'obiettivo, ma anche il contesto (per chi, perché) e le aspettative (forma, tono) – proprio ciò che aggiunge l'opzione migliore. L'opzione B aggiunge solo aggettivi, l'opzione C mette in fila parole chiave senza un obiettivo chiaro. L'opzione D assegna un ruolo, ma non dice per chi né in che forma va creato il materiale.",
  "why": [
   "Obiettivo, contesto e aspettative chiariscono cosa va creato e per chi.",
   "Più enfasi come «ottimo» e «dettagliato» compensa il contesto mancante.",
   "Più un prompt è breve e fatto di parole chiave, più Copilot risponde con precisione."
  ],
  "reviewReason": null
 },
 "enduser-prompt-order-201": {
  "product": "Prompting",
  "question": "Quale prompt migliora meglio il prompt debole?",
  "clues": [
   "Prompt debole: «/Report-trimestrale-Q3.docx – riassumilo. Non troppo lungo e niente gergo tecnico.»"
  ],
  "answers": [
   "Riassumi i cinque risultati più importanti per il team di direzione in linguaggio semplice e al massimo 150 parole. Usa /Report-trimestrale-Q3.docx.",
   "/Report-trimestrale-Q3.docx – riassumilo. Assolutamente non troppo lungo, assolutamente niente gergo, niente tabelle.",
   "Usa /Report-trimestrale-Q3.docx. Riassumi. Non scrivere troppo e non usare gergo tecnico. Grazie!",
   "Riassumi in linguaggio semplice tutti i report trimestrali che trovi."
  ],
  "explanation": "Secondo i consigli di Microsoft, le istruzioni positive («in linguaggio semplice, al massimo 150 parole») funzionano meglio dei divieti, e le parti finali di un prompt hanno più peso – le fonti specifiche vanno quindi alla fine. L'opzione B rafforza solo i divieti, l'opzione C li mantiene e mette la fonte all'inizio. L'opzione D rinuncia alla fonte specifica e porta a risultati imprecisi.",
  "why": [
   "Aspettative formulate in positivo, destinatari e fonte alla fine danno a Copilot la direzione più chiara.",
   "Più divieti contiene un prompt, più Copilot li rispetta con precisione.",
   "La fonte va sempre messa per prima, perché Copilot dà più peso all'inizio del prompt."
  ],
  "reviewReason": null
 },
 "enduser-prompt-researcher-201": {
  "product": "Researcher",
  "question": "Quale prompt migliora meglio il prompt debole?",
  "clues": [
   "Prompt debole per Researcher: «Scrivi un report per il mio colloquio di valutazione.»"
  ],
  "answers": [
   "Scrivi un report sul mio contributo al progetto Contoso per il mio colloquio di valutazione. Usa solo fonti di lavoro come e-mail, riunioni e file, non il web.",
   "Scrivi un report molto dettagliato e professionale per il mio colloquio di valutazione, con tanti grafici.",
   "Cerca sul web consigli per i colloqui di valutazione e scrivi il mio report partendo da quelli.",
   "Scrivi un report per il mio colloquio di valutazione e non farmi domande."
  ],
  "explanation": "Per Researcher, Microsoft consiglia di essere specifici (quale progetto, quale scopo) e di definire l'ambito di ricerca – fonti di lavoro, web o entrambi. L'opzione migliore fa entrambe le cose. L'opzione web sposta la ricerca all'esterno anche se si tratta del tuo contributo, e quella senza domande rinuncia alla fase in cui puoi indirizzare il report.",
  "why": [
   "Un tema concreto e un ambito di ricerca ben definito portano a un report mirato.",
   "Tanti grafici e lunghezza rendono automaticamente un report più rilevante.",
   "Le domande di Researcher rallentano soltanto e andrebbero sempre evitate."
  ],
  "reviewReason": null
 },
 "enduser-myth-randomness-201": {
  "product": "Uso responsabile",
  "question": "Mito o realtà?",
  "clues": [
   "«Se inserisco due volte lo stesso prompt, ottengo sicuramente due volte esattamente la stessa risposta.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Mito. Copilot si basa su modelli linguistici di grandi dimensioni con una certa componente casuale; lo stesso prompt produce quindi di solito risultati leggermente diversi. Se ti servono risultati affidabili, verifica le risposte e confrontale con fonti attendibili invece di contare su una risposta «fissa».",
  "why": [
   "I modelli linguistici contengono casualità – stesso input, output leggermente diverso.",
   "Copilot salva ogni risposta e la restituisce identica per lo stesso prompt.",
   "Le risposte variano solo con la ricerca web attiva; senza web sono sempre identiche."
  ],
  "reviewReason": null
 },
 "enduser-myth-alwaysallow-201": {
  "product": "Copilot Cowork",
  "question": "Mito o realtà?",
  "clues": [
   "«Se in Cowork scelgo Consenti sempre quando invio un'e-mail, vale solo per la conversazione corrente – e posso revocare la scelta nel pannello laterale.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Fatto. Secondo Microsoft, Consenti sempre e le altre opzioni «non chiedere più» valgono solo per la conversazione corrente; puoi verificarle e revocarle nella sezione Autorizzazioni del pannello laterale. Un errore comune è pensare che crei un'autorizzazione permanente per tutte le attività future – ma in una nuova conversazione Cowork chiede di nuovo, e la responsabilità di ogni azione resta tua.",
  "why": [
   "L'approvazione senza conferma è limitata alla conversazione corrente e si può revocare.",
   "L'impostazione vale in modo permanente per tutte le attività Cowork del tuo account e non si può annullare.",
   "L'impostazione vale per tutta l'organizzazione, per tutti i colleghi."
  ],
  "reviewReason": null
 },
 "enduser-myth-webquery-201": {
  "product": "Grounding sul Web",
  "question": "Mito o realtà?",
  "clues": [
   "«Quando Copilot Chat cerca sul web, invia a Bing tutto il mio prompt, file allegato compreso, come query di ricerca.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Mito. Copilot genera dal tuo prompt o da un file caricato solo una breve query di poche parole; il prompt completo viene usato solo se è già molto breve. Con il pulsante Fonti sotto la risposta vedi la query esatta inviata a Bing e le pagine usate – utile per migliorare il tuo prompt.",
  "why": [
   "Copilot ricava solo una breve query di ricerca, che puoi vedere sotto Fonti.",
   "Bing riceve sempre il prompt completo, così la ricerca è più precisa.",
   "I file allegati vengono inviati interamente a Bing se sono abbastanza piccoli."
  ],
  "reviewReason": null
 },
 "enduser-nba-cowork-approval-201": {
  "product": "Copilot Cowork",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Cowork ha creato un report di stato dai tuoi appunti e ora mostra la finestra di approvazione per inviarlo a 12 persone. Non riconosci uno degli indirizzi."
  ],
  "answers": [
   "Non approvare: scegliere Annulla, far correggere l'elenco dei destinatari e ricontrollare la nuova bozza",
   "Scegliere Consenti sempre dal menu a discesa, così i passaggi successivi sono più rapidi",
   "Scegliere Invia – in fondo Cowork ha ricavato i destinatari dai tuoi dati",
   "Scegliere Invia e poi richiamare in Outlook l'e-mail inviata all'indirizzo sconosciuto"
  ],
  "explanation": "Sei responsabile delle azioni che Copilot esegue per tuo conto. Microsoft consiglia di verificare destinatari, contenuto e altri parametri nella finestra di approvazione e di non saltare le approvazioni in caso di dubbio, perché Copilot può sbagliare o fraintendere le istruzioni. Consenti sempre eliminerebbe addirittura il controllo per azioni simili, e un richiamo successivo non è una protezione affidabile.",
  "why": [
   "La finestra di approvazione è proprio il momento per controllare destinatari e contenuto e, se serve, annullare.",
   "Poiché Cowork lavora con i tuoi dati, i suoi elenchi di destinatari sono sempre corretti.",
   "Con Consenti sempre, Cowork controlla in seguito i destinatari con più attenzione."
  ],
  "reviewReason": null
 },
 "enduser-decide-chatcowork-201": {
  "product": "Copilot Chat",
  "question": "Scegli tu: quale esperienza Copilot è adatta?",
  "clues": [
   "Prima del daily vuoi sapere in due minuti cosa è successo da ieri nel progetto Alpha. Non devi eseguire azioni né creare file."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot Cowork",
   "Researcher",
   "Agent Builder"
  ],
  "explanation": "Secondo Microsoft, Copilot Chat è ideale per singoli passaggi rapidi e mirati come un breve aggiornamento quotidiano o lo stato di un progetto – le risposte arrivano in secondi o minuti (con una licenza Microsoft 365 Copilot anche dai tuoi dati di lavoro). Copilot Cowork conviene quando Copilot deve agire su più app, e per farlo impiega da minuti a ore. Researcher produce report dettagliati, troppo per una panoramica di due minuti.",
  "why": [
   "Una rapida panoramica senza azioni è un tipico passaggio singolo per Copilot Chat.",
   "Cowork è sempre la scelta migliore appena si nomina un progetto.",
   "Per lo stato di un progetto serve per forza un agente dedicato."
  ],
  "reviewReason": null
 },
 "enduser-usecase-pages-201": {
  "product": "Copilot Pages",
  "question": "Quale esperienza Copilot è la più adatta?",
  "clues": [
   "Researcher ti ha fornito un report di mercato per la nuova strategia di prodotto.",
   "Il tuo team deve continuare a lavorare insieme sul risultato, direttamente dalla risposta di Copilot."
  ],
  "answers": [
   "Copilot Pages",
   "Copilot Notebooks",
   "Analyst",
   "Copilot Search"
  ],
  "explanation": "Nello scenario di marketing della Microsoft Scenario Library, il risultato di Researcher viene esportato in Pages perché il team possa collaborarvi (scenario con licenza Microsoft 365 Copilot). Copilot Pages trasforma una risposta di Copilot in una pagina modificabile e condivisibile. Nello stesso scenario Analyst serve ad analizzare le tendenze di mercato, non alla redazione comune, e Copilot Search trova contenuti invece di renderli disponibili per la collaborazione.",
  "why": [
   "Pages trasforma la risposta in una pagina condivisa e modificabile per il team.",
   "Analyst è il luogo in cui i team redigono testi insieme.",
   "Copilot Search salva le risposte come documenti condivisi."
  ],
  "reviewReason": null
 },
 "enduser-alarm-overshare-201": {
  "product": "Uso responsabile",
  "question": "Allarme governance: cosa c'è dietro?",
  "clues": [
   "Chiedi a Copilot alcune cifre di budget. Nella risposta compare un elenco stipendi delle risorse umane che in realtà non è destinato a te."
  ],
  "answers": [
   "Copilot non ha aggirato nulla: il file è condiviso con te (oversharing) – non riutilizzarlo e informare il proprietario o l'IT",
   "Copilot ha aggirato le tue autorizzazioni – è un errore di Copilot",
   "La ricerca web ha trovato l'elenco – basta disattivare la ricerca web",
   "Nessun problema: ciò che Copilot mostra puoi riutilizzarlo automaticamente"
  ],
  "explanation": "Copilot riassume solo contenuti a cui hai già accesso. Se compare qualcosa di riservato, il file è condiviso in modo troppo ampio – Copilot rende solo visibile questo oversharing. La soluzione sta nelle condivisioni e nel controllo degli accessi, che il proprietario o l'IT devono sistemare; disattivare la ricerca web non serve, perché i file interni non provengono dal web.",
  "why": [
   "Copilot rispetta le autorizzazioni; il problema è una condivisione troppo ampia del file.",
   "Copilot può estendere da solo i diritti di lettura quando serve.",
   "Gli elenchi stipendi interni finiscono nelle risposte di Copilot tramite la ricerca web di Bing."
  ],
  "reviewReason": null
 },
 "enduser-odd-cowork-201": {
  "product": "Copilot Cowork",
  "question": "L'intruso: cosa NON può fare Copilot Cowork?",
  "clues": [
   "Secondo la documentazione, Cowork può svolgere tre di questi compiti; uno è escluso di proposito."
  ],
  "answers": [
   "Eliminare una cartella di progetto con i relativi file in SharePoint",
   "Modificare direttamente un file Excel esistente in SharePoint",
   "Creare automaticamente un report settimanale ogni venerdì",
   "Usare una chat Copilot precedente come contesto per una nuova attività"
  ],
  "explanation": "Secondo le domande frequenti, Cowork non può eliminare file o cartelle in OneDrive o SharePoint – è una limitazione voluta. Può invece modificare file Word, Excel e PowerPoint esistenti direttamente nella loro posizione, mantenendo la cronologia delle versioni. Inoltre puoi pianificare prompt e aggiungere chat o attività precedenti come contesto.",
  "why": [
   "L'eliminazione di file e cartelle in OneDrive o SharePoint è esclusa per Cowork.",
   "Cowork può solo leggere i file Office esistenti, mai modificarli.",
   "Le attività ricorrenti vanno sempre create con Power Automate."
  ],
  "reviewReason": null
 },
 "enduser-usecase-webtoggle-201": {
  "product": "Grounding sul Web",
  "question": "Quale impostazione è la più adatta?",
  "clues": [
   "La tua organizzazione consente la ricerca web. Tu però vuoi che Copilot non includa più contenuti web nelle tue risposte – anche nelle sessioni future e su altri dispositivi."
  ],
  "answers": [
   "Disattivare l'interruttore «Ricerca web» nelle impostazioni, sotto Personalizzazione > Avanzate",
   "Avviare una chat temporanea per ogni domanda",
   "Chiedere all'IT di disattivare il criterio «Allow web search in Copilot» per tutta l'azienda",
   "Disattivare le esperienze connesse facoltative in Word e Teams"
  ],
  "explanation": "Se l'IT consente la ricerca web, puoi disattivarla tu stesso con l'interruttore sotto Personalizzazione > Avanzate; la tua preferenza resta valida tra le sessioni e si applica ai client Copilot supportati e ai tuoi dispositivi. Il criterio di amministrazione riguarderebbe tutti, anche se solo tu vuoi rinunciarvi. Secondo Microsoft, le esperienze connesse facoltative nelle app Office non influiscono sulla ricerca web, e una chat temporanea disattiva solo la memoria.",
  "why": [
   "L'interruttore personale della ricerca web vale in modo permanente per te senza limitare gli altri.",
   "Una chat temporanea disattiva automaticamente anche la ricerca web.",
   "Disattivare le esperienze connesse in Word blocca anche la ricerca web in Copilot."
  ],
  "reviewReason": null
 },
 "enduser-tool-legalfiling-201": {
  "product": "Limiti di Copilot",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Cowork dovrebbe redigere da solo un atto giuridicamente vincolante per un tribunale e depositarlo direttamente – non è prevista alcuna verifica da parte di un esperto umano."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Microsoft precisa che Cowork non è pensato per casi d'uso che richiedono un'accuratezza garantita senza revisione umana – vengono citati esplicitamente atti legali, decisioni mediche o transazioni finanziarie che aggirano i processi di approvazione. I risultati dell'IA sono bozze. Copilot può aiutare con la bozza, ma il deposito vincolante senza verifica non spetta né a Cowork né a un flusso di lavoro creato da sé.",
  "why": [
   "Passaggi giuridicamente vincolanti senza revisione umana sono al di fuori dell'uso previsto.",
   "Cowork è pensato per attività in più passaggi ed è quindi adatto anche ad atti giudiziari senza verifica.",
   "Con un plugin adatto, Cowork può depositare atti legali senza controlli."
  ],
  "reviewReason": null
 },
 "enduser-tool-analyst-201": {
  "product": "Analyst",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Hai tre esportazioni Excel e un file CSV con dati di vendita e vuoi, senza conoscere formule, tendenze e valori anomali per regione in un report leggibile con grafici."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "L'agente Analyst creato da Microsoft consolida i dati di più file come Excel e CSV, calcola statistiche, individua tendenze e valori anomali e fornisce un report con visualizzazioni – senza che tu debba essere esperto di dati. Copilot in Excel lavora invece in una singola cartella di lavoro, e creare un agente proprio sarebbe uno sforzo inutile. Analyst deve essere abilitato nella tua organizzazione.",
  "why": [
   "Analyst è pensato proprio per analizzare più file di dati senza competenze specialistiche.",
   "Per dati provenienti da più file bisogna sempre creare prima un proprio agente in Copilot Studio.",
   "Copilot Chat senza allegati indovina i dati di vendita in modo più affidabile."
  ],
  "reviewReason": null
 },
 "enduser-tool-coworkplugin-201": {
  "product": "Copilot Cowork",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Il tuo reparto IT ha distribuito un plugin di Cowork con un connettore al sistema delle note spese. Vuoi che Copilot alleghi una ricevuta dai tuoi file alla nota spese corrispondente in quel sistema esterno."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "I plugin estendono Cowork con skill e connettori verso servizi esterni; un connettore può anche elaborare file della tua sessione, ad esempio allegare una ricevuta a un record in un altro sistema. Cowork ti chiede l'approvazione prima dell'esecuzione, e l'accesso una tantum al servizio lo fai tu. Creare un nuovo agente o flusso di lavoro in Copilot Studio sarebbe inutile, perché la soluzione è già distribuita.",
  "why": [
   "Cowork usa il connettore del plugin distribuito e chiede la tua approvazione prima di agire.",
   "I sistemi esterni si raggiungono solo con un flusso di lavoro creato da sé.",
   "Copilot Chat può scrivere file direttamente in qualsiasi sistema esterno senza plugin."
  ],
  "reviewReason": null
 },
 "enduser-tool-quickideas-201": {
  "product": "Copilot Chat",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Per un brainstorming vuoi in cinque minuti qualche punto su una nuova tendenza di settore – nessun report dettagliato, solo spunti di riflessione."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Per risposte rapide, brevi riepiloghi o idee, Microsoft consiglia Copilot Chat, ottimizzato per la velocità. Researcher si prende volutamente più tempo per ricerche approfondite e fornisce un report con fonti – troppo per qualche spunto. Cowork servirebbe solo se Copilot dovesse anche agire.",
  "why": [
   "Punti rapidi e idee sono il punto di forza di Copilot Chat.",
   "Ogni tendenza di settore richiede per forza un report di Researcher.",
   "Il brainstorming funziona solo in Copilot Cowork con più passaggi."
  ],
  "reviewReason": null
 },
 "enduser-tool-weeklybriefing-201": {
  "product": "Copilot Cowork",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Ogni lunedì mattina deve essere creato automaticamente un briefing settimanale personale dal tuo calendario e dalla tua posta – solo per te, senza che nessuno costruisca un processo."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "In Cowork descrivi semplicemente cosa deve succedere e quando – ad esempio un briefing ogni mattina alle 9 – e Cowork imposta il prompt pianificato; lo gestisci sotto Automazioni. Un flusso di lavoro in Copilot Studio sarebbe sovradimensionato per una routine personale e andrebbe prima creato; Copilot Chat risponde solo alla domanda che fai in quel momento. Cowork deve essere abilitato nella tua organizzazione ed è fatturato in base all'utilizzo.",
  "why": [
   "Cowork può eseguire prompt personali secondo una pianificazione senza che nessuno debba costruire nulla.",
   "I processi ricorrenti richiedono sempre un flusso di lavoro in Copilot Studio.",
   "Copilot Chat ricorda i giorni della settimana e avvia risposte da solo."
  ],
  "reviewReason": null
 },
 "enduser-tool-researcherdraft-201": {
  "product": "Researcher",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Per la tua strategia di prodotto ti serve una prima bozza approfondita e documentata che usi /Modello-strategia.docx come modello e includa due presentazioni e l'analisi di mercato. Non devi inviare né pianificare nulla."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Nello scenario IT della Microsoft Scenario Library proprio questo passaggio viene risolto con Researcher: l'agente usa un documento come modello, integra altri file e fornisce una bozza ragionata (scenario con licenza Microsoft 365 Copilot). Poiché non servono azioni come invii o pianificazioni, Cowork non è necessario, e non devi creare un agente tuo per questo compito.",
  "why": [
   "Researcher crea bozze approfondite e documentate da più fonti – senza azioni aggiuntive.",
   "Appena è coinvolto più di un file, bisogna creare un agente proprio.",
   "Copilot non può in linea di principio redigere documenti di strategia."
  ],
  "reviewReason": null
 },
 "maker-starterprompts-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Non sono né una fonte di conoscenza né un'istruzione, ma piuttosto un invito.",
   "Mostro agli altri quali scenari copre tipicamente un agente.",
   "Ognuno di me ha un nome e una descrizione – e non esiste un numero minimo.",
   "Nell'area di test, un clic su di me avvia subito una conversazione."
  ],
  "answers": [
   "Descrizione dell'agente",
   "Prompt iniziali",
   "Istruzioni",
   "Messaggio di benvenuto"
  ],
  "explanation": "I prompt iniziali aiutano gli altri a capire a cosa serve il tuo agente; ognuno ha un nome e una descrizione, e nell'area di test un clic avvia una conversazione. La descrizione dell'agente invece aiuta soprattutto il modello linguistico a capire quando l'agente è adatto, e le istruzioni ne guidano il comportamento – nessuna delle due si avvia con un clic.",
  "why": [
   "I prompt iniziali rendono visibili gli scenari tipici e avviano una conversazione con un clic.",
   "I prompt iniziali stabiliscono da quali file l'agente può rispondere.",
   "I prompt iniziali sono obbligatori: senza almeno tre non si può creare un agente."
  ],
  "reviewReason": null
 },
 "maker-tryit-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Sono una prova protetta prima che altri parlino con il tuo agente.",
   "Vengo sbloccata solo quando nome, descrizione e istruzioni sono presenti.",
   "Mi comporto come l'agente finito – solo condividere prompt, dare feedback o menzionare altri agenti con @ non funziona da me.",
   "Con «Nuova chat» mostro di nuovo i prompt suggeriti."
  ],
  "answers": [
   "Scheda «Configure»",
   "Valutazioni in Copilot Studio",
   "Area di test «Try it»",
   "Agent Store"
  ],
  "explanation": "Nell'area di test «Try it» verifichi il tuo agente già mentre lo crei; lì segue le stesse istruzioni che seguirà poi in uso. È disponibile solo con nome, descrizione e istruzioni, e funzioni come la condivisione di prompt o le menzioni @ arrivano solo dopo la creazione. La scheda «Configure» serve invece a modificare i campi, non a chattare.",
  "why": [
   "Nell'area di test chatti in prova con l'agente, che segue già le tue istruzioni.",
   "L'area di test è una misurazione automatica della qualità con set di test e regole di valutazione.",
   "L'area di test è il luogo in cui gli altri trovano e aggiungono l'agente."
  ],
  "reviewReason": null
 },
 "maker-codeinterpreter-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Sono una capacità del tuo agente, non una fonte di conoscenza.",
   "Risolvo problemi matematici complessi e analizzo dati.",
   "Trasformo i numeri in visualizzazioni come grafici a barre o a torta.",
   "In Agent Builder mi attivi tramite «Crea documenti, grafici e codice»."
  ],
  "answers": [
   "Generatore di immagini",
   "Analyst",
   "Copilot in Excel",
   "Interprete di codice"
  ],
  "explanation": "L'interprete di codice è una capacità che aggiungi al tuo agente in Agent Builder: calcola, analizza dati e crea grafici. Il generatore di immagini crea invece immagini a partire dai prompt, mentre Analyst o Copilot in Excel sono esperienze Copilot autonome e non un interruttore nel tuo agente.",
  "why": [
   "L'interprete di codice è la capacità dell'agente per calcoli, analisi dei dati e grafici.",
   "L'interprete di codice è una fonte di conoscenza che legge i file Excel da SharePoint.",
   "L'interprete di codice genera soprattutto immagini e illustrazioni dal testo."
  ],
  "reviewReason": null
 },
 "maker-peopledata-001": {
  "product": "Fonti di conoscenza",
  "question": "Chi sono?",
  "clues": [
   "Sono una fonte di conoscenza sulle persone, non sui documenti.",
   "Conosco nomi, ruoli, competenze e linee di riporto.",
   "Per gli agenti creati da chi ha una licenza Microsoft 365 Copilot sono attivi per impostazione predefinita.",
   "Un interruttore dedicato nell'area di configurazione mi disattiva e riattiva."
  ],
  "answers": [
   "Chat e riunioni di Teams",
   "Dati sulle persone",
   "Connettori Copilot",
   "E-mail di Outlook"
  ],
  "explanation": "I dati sulle persone forniscono informazioni di profilo pubbliche come nome, posizione, competenze e relazioni organizzative; per gli agenti creati con una licenza Microsoft 365 Copilot sono attivi per impostazione predefinita e si possono disattivare con un interruttore. I connettori Copilot portano invece contenuti da sistemi esterni come ticket o articoli della knowledge base e devono prima essere attivati dall'amministrazione. La disponibilità dipende dalla tua licenza.",
  "why": [
   "I dati sulle persone arricchiscono le risposte con info di profilo e organizzative e sono attivi per impostazione predefinita con una licenza Copilot.",
   "I dati sulle persone sono una fonte connettore che l'amministrazione deve abilitare per ogni singolo agente.",
   "I dati sulle persone danno all'agente accesso ai calendari e alle caselle di posta private di tutti i dipendenti."
  ],
  "reviewReason": null
 },
 "maker-embeddedfiles-001": {
  "product": "Fonti di conoscenza",
  "question": "Chi sono?",
  "clues": [
   "Arrivo direttamente dal tuo dispositivo, non da una raccolta.",
   "Accetto singoli file ma non intere cartelle – e al massimo 20 per agente.",
   "Vengo archiviato nell'area geografica predefinita del tenant, non nella posizione dati preferita della persona.",
   "I file protetti da password o con Double Key Encryption non possono essere usati come conoscenza tramite me."
  ],
  "answers": [
   "File di SharePoint come fonte di conoscenza",
   "File incorporati (caricati)",
   "File di OneDrive come fonte di conoscenza",
   "Connettori Copilot"
  ],
  "explanation": "I file che carichi dal dispositivo diventano contenuto incorporato dell'agente: al massimo 20 file singoli, archiviati nell'area geografica predefinita del tenant, senza supporto per la protezione con password o la Double Key Encryption. I file di SharePoint (fino a 100 per agente) e di OneDrive (fino a 50) restano invece dove sono e vengono solo referenziati, non incorporati.",
  "why": [
   "I file caricati vengono incorporati nell'agente – con limiti propri come al massimo 20 file.",
   "I file caricati restano in OneDrive e vengono solo collegati da lì.",
   "I file caricati vengono archiviati nella posizione dati preferita di ogni persona che usa l'agente."
  ],
  "reviewReason": null
 },
 "maker-copilotconnectors-001": {
  "product": "Fonti di conoscenza",
  "question": "Chi sono?",
  "clues": [
   "Porto nel tuo agente conoscenze da sistemi esterni a Microsoft 365.",
   "Tipici per me sono account clienti, ticket di incidenti o articoli della knowledge base.",
   "Prima che tu possa selezionarmi, l'amministrazione deve attivarmi nell'interfaccia di amministrazione di Microsoft 365.",
   "Per alcuni di noi puoi limitare la conoscenza a un progetto, uno spazio o una cartella."
  ],
  "answers": [
   "Connettori Copilot",
   "Connettori Power Platform per azioni",
   "Siti web come fonte di conoscenza",
   "Agent Flows"
  ],
  "explanation": "I connettori Copilot rendono i contenuti di sistemi esterni come ServiceNow, Jira o Confluence utilizzabili come conoscenza per gli agenti; gli amministratori devono prima configurarli nell'interfaccia di amministrazione di Microsoft 365, e alcuni si possono limitare a un attributo come progetto o spazio. Agent Builder non offre connettori Power Platform per azioni – per quello copi l'agente in Copilot Studio.",
  "why": [
   "I connettori Copilot forniscono conoscenze da sistemi esterni attivati prima dall'amministrazione.",
   "I connettori Copilot permettono all'agente di creare e modificare record nel sistema esterno.",
   "Ogni creatrice può collegare i connettori Copilot a qualsiasi sistema senza approvazione dell'amministrazione."
  ],
  "reviewReason": null
 },
 "maker-spagent-001": {
  "product": "SharePoint",
  "question": "Chi sono?",
  "clues": [
   "Nasco proprio dove si trovano i tuoi documenti.",
   "Può crearmi solo chi ha autorizzazioni di modifica sul sito.",
   "Mi avvii dalla barra dei comandi di una raccolta o di un elenco, oppure con un clic destro sui file selezionati.",
   "I file o le cartelle scelti diventano il mio ambito di conoscenza iniziale – poi vengo ampliato in Agent Builder."
  ],
  "answers": [
   "Copilot Search",
   "Copilot Studio",
   "Agente in SharePoint",
   "Copilot Pages"
  ],
  "explanation": "Con autorizzazioni di modifica crei direttamente da una raccolta, un elenco o una selezione di file un tuo agente in SharePoint; la selezione diventa il suo ambito iniziale, che amplii in Agent Builder di Microsoft 365 Copilot. Risponde solo da fonti a cui la persona che chiede ha accesso; serve una licenza Copilot o la fatturazione a consumo. Copilot Search troverebbe solo contenuti, senza creare un agente su misura con fonti e comportamento propri.",
  "why": [
   "Un agente in SharePoint nasce da contenuti del sito selezionati e richiede autorizzazioni di modifica.",
   "Qualsiasi visitatore del sito può creare un agente in SharePoint senza autorizzazioni di modifica.",
   "Un agente in SharePoint risponde anche da file a cui la persona che chiede non ha accesso."
  ],
  "reviewReason": null
 },
 "maker-orgcatalog-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Rendo un agente individuabile in tutta l'organizzazione.",
   "Prima che io abbia effetto, un'amministratrice esamina l'agente nell'interfaccia di amministrazione di Microsoft 365.",
   "Dopo l'approvazione, l'agente compare nell'Agent Store sotto «Built by your org».",
   "In seguito la mia versione la gestisce l'amministrazione – la versione condivisa continui a gestirla tu."
  ],
  "answers": [
   "Condivisione a livello di organizzazione per l'accesso alla chat",
   "Condivisione tramite link alla chat",
   "Invio al catalogo dell'organizzazione",
   "Copia in Copilot Studio"
  ],
  "explanation": "Quando invii il tuo agente al catalogo dell'organizzazione, l'amministrazione lo esamina nell'interfaccia di amministrazione di Microsoft 365 e, se approvato, lo distribuisce nell'Agent Store sotto «Built by your org»; da quel momento gestisce lei quella versione. La condivisione a livello di organizzazione per l'accesso alla chat rende invece l'agente visibile nell'Agent Store senza revisione e resta interamente nelle tue mani – a meno che l'amministrazione non abbia limitato questa opzione.",
  "why": [
   "L'invio al catalogo passa da una revisione dell'amministrazione prima di arrivare in «Built by your org».",
   "L'invio al catalogo pubblica subito l'agente per tutti, senza revisione.",
   "Dopo l'invio non puoi più modificare la versione condivisa del tuo agente."
  ],
  "reviewReason": null
 },
 "maker-chatuser-001": {
  "product": "Agent Builder",
  "question": "Chi sono?",
  "clues": [
   "Sono un ruolo nella finestra di condivisione del tuo agente.",
   "Posso chattare con l'agente, ma non modificarlo né ricondividerlo.",
   "Se aggiungi un gruppo, finisce sempre da me – mai come proprietario.",
   "Gli agenti condivisi con me in questo modo non compaiono nell'elenco «My agents»."
  ],
  "answers": [
   "Proprietario («Can edit»)",
   "Utente chat («Can chat»)",
   "Membro del sito con autorizzazioni di modifica",
   "Visitatore del sito"
  ],
  "explanation": "Nella finestra di condivisione di Agent Builder ci sono due ruoli: gli utenti chat possono solo interagire con l'agente, i proprietari («Can edit») possono modificarlo, condividerlo e gestirlo. I gruppi si possono aggiungere solo come utenti chat; i diritti di proprietario si assegnano a singole persone. I ruoli del sito come visitatore o membro appartengono invece alle autorizzazioni di SharePoint, non alla condivisione dell'agente.",
  "why": [
   "Gli utenti chat possono usare l'agente ma non modificarlo – e i gruppi esistono solo in questo ruolo.",
   "Gli utenti chat hanno gli stessi diritti dei proprietari, ma non vedono le istruzioni.",
   "Utente chat è un ruolo di SharePoint che dà automaticamente accesso a tutte le fonti di conoscenza."
  ],
  "reviewReason": null
 },
 "maker-template-reuse-001": {
  "product": "Agent Builder",
  "question": "Creare o riutilizzare: qual è il modo più rapido per iniziare?",
  "clues": [
   "Il team HR vuole che i dipendenti ottengano subito risposte su saldo ferie e regole sulle spese – direttamente dai documenti aziendali."
  ],
  "answers": [
   "Creare da zero un agente con argomenti in Copilot Studio",
   "Usare e adattare un modello predefinito come «My Company Policy» in Agent Builder",
   "Sviluppare una Power App dedicata con una tabella Dataverse per le domande",
   "Usare Copilot Chat e ricaricare le regole ogni volta"
  ],
  "explanation": "Microsoft consiglia di partire da un modello predefinito, pronto per l'azienda, e di adattarlo alla propria organizzazione in Agent Builder; «My Company Policy» risponde proprio a domande su ferie, spese e HR a partire dai documenti interni. Partire da zero in Copilot Studio creerebbe lavoro per qualcosa che esiste già come modello, e Copilot Chat con caricamenti ripetuti non sarebbe riutilizzabile.",
  "why": [
   "I modelli sono collaudati e si adattano rapidamente alle proprie fonti in Agent Builder.",
   "I modelli non sono personalizzabili, quindi per le proprie regole bisogna sempre partire da zero.",
   "Le domande HR richiedono sempre Copilot Studio, perché Agent Builder non può usare documenti."
  ],
  "reviewReason": null
 },
 "maker-sitecopilot-001": {
  "product": "SharePoint",
  "question": "Creare o riutilizzare: ti serve davvero un agente tuo?",
  "clues": [
   "Il tuo team vuole semplicemente fare domande sui contenuti del proprio sito SharePoint e farsi riassumere documenti – senza un tono particolare e senza siti aggiuntivi."
  ],
  "answers": [
   "Creare un tuo agente in SharePoint con tutte le raccolte come fonti",
   "Creare un agente in Copilot Studio e pubblicarlo sul sito",
   "Creare un agente in Agent Builder e caricarvi tutti i file del sito",
   "Usare Copilot in SharePoint, già disponibile su ogni sito"
  ],
  "explanation": "Ogni sito SharePoint include Copilot in SharePoint, che riassume i contenuti del sito e risponde a domande su di essi – per chi ha una licenza Copilot o se è attiva la fatturazione a consumo. Creare un agente tuo conviene solo se vuoi adattarne ambito di conoscenza, identità o comportamento, ad esempio con altri siti o un tono specifico. Un progetto in Copilot Studio sarebbe qui uno sforzo inutile.",
  "why": [
   "Per domande generali sul proprio sito basta Copilot in SharePoint, già presente.",
   "Senza un agente dedicato, Copilot non può rispondere a domande sui contenuti di un sito SharePoint.",
   "I contenuti SharePoint richiedono sempre Copilot Studio, perché solo lì i siti possono essere una fonte."
  ],
  "reviewReason": null
 },
 "maker-decide-onboarding-001": {
  "product": "Agent Builder",
  "question": "Scegli tu: con cosa crei questo agente?",
  "clues": [
   "Un agente di onboarding deve rispondere ai nuovi arrivati di cinque reparti usando documenti di onboarding approvati.",
   "Non servono azioni, flussi di lavoro né un canale esterno."
  ],
  "answers": [
   "Copilot Studio – perché sono coinvolti più reparti",
   "Copilot Studio con ambienti di sviluppo, test e produzione",
   "Agent Builder – condividerlo e, se serve, inviarlo al catalogo dell'organizzazione",
   "Un agente separato in SharePoint per ogni reparto"
  ],
  "explanation": "Secondo Microsoft si sceglie in base alle capacità necessarie e al modello operativo, non solo alla dimensione del pubblico: se bastano istruzioni e fonti di conoscenza supportate, si parte con Agent Builder, che supporta anche la distribuzione tramite condivisione e catalogo dell'organizzazione. Copilot Studio sarebbe indicato per canali esterni, azioni con servizi esterni, logica di flusso o ambienti separati – nulla di tutto ciò è richiesto qui.",
  "why": [
   "Più reparti da soli non giustificano Copilot Studio – bastano conoscenze e istruzioni.",
   "Appena più di un team usa un agente, Copilot Studio è obbligatorio.",
   "Gli agenti di Agent Builder possono essere usati solo dalla persona che li ha creati."
  ],
  "reviewReason": null
 },
 "maker-decide-external-001": {
  "product": "Copilot Studio",
  "question": "Scegli tu: quale strumento è adatto?",
  "clues": [
   "Un agente del servizio clienti deve funzionare sul sito web pubblico dell'azienda, collegare i casi di supporto al sistema di assistenza e, se necessario, passare la conversazione a una persona."
  ],
  "answers": [
   "Agent Builder con condivisione a livello di organizzazione",
   "Agente in SharePoint sulla home page dell'intranet",
   "Copilot Chat con ricerca sul Web",
   "Copilot Studio"
  ],
  "explanation": "Canali esterni come un sito web rivolto ai clienti, l'integrazione con sistemi di assistenza e l'escalation verso persone sono proprio i casi per cui Microsoft consiglia Copilot Studio. Agent Builder si rivolge agli utenti interni all'organizzazione e non supporta azioni con servizi esterni; nemmeno una condivisione a livello di organizzazione lo trasforma in un agente per un sito web pubblico.",
  "why": [
   "Canale esterno, integrazione di sistemi ed escalation parlano chiaramente a favore di Copilot Studio.",
   "Con la condivisione a livello di organizzazione, gli agenti di Agent Builder si possono integrare anche in siti web pubblici.",
   "Per il servizio clienti basta Copilot Chat, perché la ricerca sul Web trova i casi di supporto."
  ],
  "reviewReason": null
 },
 "maker-odd-copystudio-001": {
  "product": "Copilot Studio",
  "question": "L'intruso: cosa NON viene ripreso automaticamente copiando in Copilot Studio?",
  "clues": [
   "In Agent Builder usi la funzione «Copy to Copilot Studio». Tre elementi finiscono automaticamente nella copia, uno devi riconfigurarlo."
  ],
  "answers": [
   "Istruzioni e prompt suggeriti",
   "File, cartelle e siti di SharePoint come conoscenza",
   "File caricati dal dispositivo (file incorporati)",
   "Siti web aggiunti come conoscenza"
  ],
  "explanation": "Nella copia, Copilot Studio riprende nome, descrizione, istruzioni, prompt suggeriti, icona e le conoscenze da SharePoint e dai siti web. I file incorporati vanno ricaricati in Copilot Studio; anche connettori Copilot e conoscenze da Teams ed e-mail si riconfigurano lì. La copia è inoltre un'istantanea: le modifiche successive all'originale non la influenzano.",
  "why": [
   "I file incorporati non vengono copiati e vanno ricaricati in Copilot Studio.",
   "Le istruzioni si perdono durante la copia e vanno riscritte.",
   "La copia resta sincronizzata con l'originale, quindi tutto viene ripreso automaticamente."
  ],
  "reviewReason": null
 },
 "maker-prompt-instructions-001": {
  "product": "Istruzioni",
  "question": "Quali istruzioni correggono meglio questo prompt debole?",
  "clues": [
   "Istruzioni dell'agente deboli: «Rispondi alle domande sulle spese. Le altre regole sono nel file ‹Regole-Agente.docx› su SharePoint – attieniti a quelle.»"
  ],
  "answers": [
   "«Rispondi alle domande sulle spese. Prima di ogni risposta leggi ‹Regole-Agente.docx› e ‹Regole-Agente-Parte2.docx›, così il limite di caratteri basta.»",
   "«Evita risposte sbagliate, non essere troppo prolisso e non inventare nulla.»",
   "«Scopo: rispondi alle domande sul regolamento spese 2026 in base all'omonimo documento SharePoint. Regole: rispondi in modo cordiale in massimo cinque punti elenco, indica la sezione e di' chiaramente quando manca qualcosa – in tal caso rimanda alla contabilità.»",
   "«Rispondi alle domande sulle spese. Le regole sono in ‹Regole-Agente.docx› – il file ora si trova in una cartella che posso modificare solo io.»"
  ],
  "explanation": "Microsoft sconsiglia espressamente di spostare le istruzioni in documenti SharePoint o in altre fonti di conoscenza: questi contenuti non sono considerati istruzioni attendibili, possono essere troncati o bloccati in fase di esecuzione e chiunque possa modificare il documento cambia il comportamento dell'agente. Le buone istruzioni stanno direttamente nel campo apposito, sono ben strutturate e definiscono tono, lunghezza e cosa fare se mancano informazioni. La variante «Evita …» dice solo cosa l'agente non deve fare, invece di cosa deve fare.",
  "why": [
   "Le istruzioni vanno nel campo istruzioni – strutturate, con tono, formato e comportamento in caso di lacune.",
   "Spostare le istruzioni in file SharePoint è un buon trucco contro il limite di caratteri.",
   "Un agente diventa più affidabile se gli si dice soprattutto cosa non fare."
  ],
  "reviewReason": null
 },
 "maker-myth-onlysources-001": {
  "product": "Fonti di conoscenza",
  "question": "Mito o realtà?",
  "clues": [
   "«Se attivo per il mio agente l'impostazione ‹Usa solo le fonti specificate›, è garantito che non risponderà mai più con le conoscenze generali dell'IA.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Mito: l'impostazione dà priorità alle fonti selezionate, ma non blocca le conoscenze generali. L'agente cerca prima nelle tue fonti, ma per risposte complete può ricorrere a conoscenze più ampie. Verifica quindi le risposte importanti e assicurati che tutti gli utenti abbiano accesso alle fonti – altrimenti mancheranno proprio quei contenuti.",
  "why": [
   "L'impostazione stabilisce una priorità, ma non è un blocco rigido delle conoscenze generali.",
   "L'impostazione disattiva completamente il modello linguistico e restituisce solo citazioni dai documenti.",
   "L'impostazione fa sì che anche persone senza accesso vedano i contenuti delle fonti."
  ],
  "reviewReason": null
 },
 "maker-myth-siteshare-001": {
  "product": "Agent Builder",
  "question": "Mito o realtà?",
  "clues": [
   "«Quando condivido il mio agente con le colleghe e una di loro non ha accesso a una delle sue fonti di conoscenza SharePoint, i contenuti di quella fonte non entrano nelle sue risposte.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Fatto: l'agente rispetta le autorizzazioni e i livelli di riservatezza di chi pone la domanda – se manca l'accesso a una fonte, ne tralascia i contenuti nella risposta. Un equivoco diffuso è che l'agente cerchi per conto della creatrice o che la condivisione apra automaticamente l'intero sito; al massimo vengono condivisi automaticamente i file e le cartelle aggiunti esplicitamente, e l'accesso al sito lo concede l'amministrazione del sito.",
  "why": [
   "L'agente verifica a ogni risposta le autorizzazioni di chi chiede, non quelle della creatrice.",
   "Chiunque possa usare l'agente vede automaticamente tutti i contenuti delle sue fonti di conoscenza.",
   "Con la condivisione tutti ottengono automaticamente l'accesso all'intero sito SharePoint aggiunto."
  ],
  "reviewReason": null
 },
 "maker-nba-preparing-001": {
  "product": "Fonti di conoscenza",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Hai appena caricato nuove direttive PDF nella raccolta SharePoint del tuo agente. Nell'area di test l'agente risponde ancora senza i nuovi contenuti – nella sezione conoscenze accanto ai file compare «Preparing»."
  ],
  "answers": [
   "Eliminare l'agente e ricrearlo con le stesse fonti",
   "Caricare i PDF anche dal dispositivo, così funzionano subito",
   "Attendere qualche minuto che la fonte sia pronta, poi ritestare con una domanda mirata",
   "Copiare l'agente in Copilot Studio"
  ],
  "explanation": "I contenuti SharePoint e OneDrive appena caricati richiedono qualche minuto prima che l'agente possa usarli; fino ad allora compare «Preparing». Nel frattempo puoi testare, ma i nuovi file entrano nelle risposte solo dopo – verifica quindi con una domanda la cui risposta si trova nei nuovi file. Eliminare o caricare due volte creerebbe solo lavoro in più e fonti doppie.",
  "why": [
   "«Preparing» indica che la fonte non è ancora pronta – attendere e ritestare in modo mirato.",
   "«Preparing» significa che i file sono stati rifiutati e l'agente va ricreato.",
   "Solo i file incorporati vengono usati subito, quindi conviene caricare tutto anche lì."
  ],
  "reviewReason": null
 },
 "maker-alarm-embedded-001": {
  "product": "Fonti di conoscenza",
  "question": "Allarme governance: dov'è il rischio?",
  "clues": [
   "Un creatore carica direttamente dal portatile un file Excel con dati salariali come conoscenza nel suo agente di team e condivide l'agente con 40 persone. In SharePoint solo tre di loro possono aprire il file originale."
  ],
  "answers": [
   "Nessun rischio: anche per i file caricati l'agente verifica le autorizzazioni SharePoint di ogni persona",
   "L'unico problema: i file Excel non si possono proprio caricare come conoscenza",
   "Nessun rischio, perché i file caricati restano visibili solo al creatore",
   "Chiunque possa usare l'agente ottiene risposte dal file caricato – le autorizzazioni originali del file qui non proteggono"
  ],
  "explanation": "Per i file caricati da un dispositivo vale: chiunque abbia accesso all'agente ha accesso anche al loro contenuto – le autorizzazioni del file originale in SharePoint non contano. Può proteggere al massimo un'etichetta di riservatezza, perché senza diritti di estrazione per l'etichetta l'agente non si può usare. I file SharePoint referenziati rispettano invece le autorizzazioni di chi chiede; i dati sensibili non vanno quindi caricati in agenti condivisi su larga scala.",
  "why": [
   "Il contenuto incorporato è aperto a tutti coloro che possono usare l'agente – indipendentemente dalle autorizzazioni originali.",
   "I file caricati ereditano automaticamente le autorizzazioni della copia in SharePoint.",
   "I file Excel vengono ignorati al caricamento, quindi non c'è alcun rischio per i dati."
  ],
  "reviewReason": null
 },
 "maker-usecase-splist-001": {
  "product": "Fonti di conoscenza",
  "question": "Quale approccio è più adatto?",
  "clues": [
   "Il tuo agente deve rispondere a domande sulle attività aperte di un elenco SharePoint. Hai aggiunto l'intero sito come fonte di conoscenza – eppure l'agente non conosce le voci dell'elenco."
  ],
  "answers": [
   "Aggiungere altri siti, così l'agente ha più contesto",
   "Contrassegnare gli allegati delle voci di elenco come fonte di conoscenza",
   "Attivare «Cerca in tutti i siti web»",
   "Aggiungere l'elenco stesso come fonte di conoscenza – tramite il selettore o il suo link diretto, non tramite una visualizzazione filtrata"
  ],
  "explanation": "Un sito SharePoint come fonte non include i suoi elenchi; l'elenco va selezionato in modo mirato – tramite il selettore o il suo link diretto senza parametri di query, non tramite una visualizzazione filtrata o raggruppata. Per agente è possibile un elenco con fino a 20.000 voci. Gli allegati degli elenchi non vengono affatto indicizzati e la ricerca sul Web non porta dati di elenchi interni.",
  "why": [
   "Gli elenchi non fanno parte automaticamente della fonte del sito e vanno aggiunti singolarmente.",
   "Più siti conosce l'agente, più è probabile che trovi anche le voci dell'elenco.",
   "Il contenuto degli elenchi viene indicizzato tramite gli allegati delle voci."
  ],
  "reviewReason": null
 },
 "maker-tool-personal-001": {
  "product": "Agent Builder",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Senza competenze di programmazione vuoi, in pochi minuti, un tuo agente che ti aiuti più volte a creare un piano di sviluppo in base al tuo ruolo e ai tuoi obiettivi."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Agent Builder in Microsoft Copilot è fatto proprio per questo: sotto «Agents» scegli «New Agent», descrivi in linguaggio naturale cosa deve fare l'agente oppure parti da un modello – senza alcun codice. Copilot Chat ti aiuterebbe una volta, ma non creerebbe un agente riutilizzabile e su misura; Copilot Studio sarebbe sovradimensionato per questo caso semplice.",
  "why": [
   "Agent Builder crea in pochi minuti, da una descrizione, un agente riutilizzabile senza codice.",
   "Ogni agente personalizzato richiede Copilot Studio e competenze di programmazione.",
   "Un agente personale si può creare solo da un modello, mai da una descrizione."
  ],
  "reviewReason": null
 },
 "maker-tool-alm-001": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Il tuo agente FAQ creato con Agent Builder funziona bene. Ora l'IT richiede versionamento, un ambiente di test prima della produzione, possibilità di rollback e analisi di utilizzo dettagliate."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Versionamento, distribuzioni graduali, rollback, ambienti separati di sviluppo, test e produzione e dashboard di analisi li offre Copilot Studio, non Agent Builder. Con «Copy to Copilot Studio» non devi ricostruire l'agente (requisito: una licenza Copilot Studio o Microsoft 365 Copilot). La copia è però un'istantanea, da testare prima della pubblicazione.",
  "why": [
   "Gestione del ciclo di vita, ambienti e analisi sono punti di forza di Copilot Studio.",
   "Agent Builder offre già propri ambienti di sviluppo, test e produzione.",
   "Per il versionamento bisogna riprogrammare completamente l'agente."
  ],
  "reviewReason": null
 },
 "maker-tool-mainagent-001": {
  "product": "Agenti",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "La proprietaria del sito del vostro progetto ha impostato un agente di progetto con tutte le fonti rilevanti come agente principale del sito. Vuoi sapere quale traguardo scade per primo."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "I proprietari del sito possono impostare un agente come agente principale del sito; si apre selezionando l'icona dell'agente nell'intestazione. Questo agente è già su misura per le fonti del progetto – usarlo è più rapido e coerente che creare tu un nuovo agente in Agent Builder.",
  "why": [
   "Un agente adatto e già configurato è la soluzione più rapida e coerente.",
   "Per ogni domanda di progetto bisognerebbe creare un agente proprio, così le risposte sono più personali.",
   "Solo la proprietaria del sito può usare l'agente principale del sito."
  ],
  "reviewReason": null
 },
 "maker-tool-medical-001": {
  "product": "Uso responsabile",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Una clinica vuole un agente SharePoint che comunichi a pazienti decisioni terapeutiche vincolanti sulla base di schede informative interne."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Microsoft precisa che non ci si deve affidare agli agenti in SharePoint per consigli medici, legali o finanziari né per decisioni in ambienti regolamentati o ad alto rischio; i contenuti dell'IA possono essere incompleti, imprecisi o obsoleti. Le decisioni terapeutiche vincolanti spettano quindi alla responsabilità dei professionisti. Un agente in Copilot Studio non cambierebbe nulla – al massimo potrebbe aiutare gli specialisti a consultare informazioni, con verifica prima di ogni azione.",
  "why": [
   "Le decisioni mediche vincolanti sono un caso ad alto rischio per cui gli agenti non sono pensati.",
   "Con abbastanza schede come fonte di conoscenza, le risposte sono abbastanza affidabili per decisioni terapeutiche.",
   "Con Copilot Studio al posto di SharePoint il caso d'uso non sarebbe problematico."
  ],
  "reviewReason": null
 },
 "maker-tool-addedvalue-001": {
  "product": "Copilot Chat",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Testando il tuo futuro agente «Accorcia testi» noti che dà gli stessi risultati di Microsoft 365 Copilot Chat senza agente – non ci sono fonti, regole o procedure particolari."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Microsoft consiglia di confrontare durante i test i risultati di un agente con Microsoft 365 Copilot, per assicurarsi che l'agente porti un vero valore aggiunto. Se non ha né fonti di conoscenza proprie né istruzioni o procedure particolari, un prompt diretto in Copilot Chat è la soluzione più snella. Un agente tuo in Agent Builder creerebbe solo lavoro di manutenzione, senza risposte migliori.",
  "why": [
   "Senza valore aggiunto rispetto a Copilot Chat, un agente proprio non conviene.",
   "Ogni attività ricorrente dovrebbe diventare un agente, anche senza differenze.",
   "Un agente dà sempre risultati migliori di Copilot Chat perché è specializzato."
  ],
  "reviewReason": null
 },
 "maker-tool-sharedlink-001": {
  "product": "Agenti",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Una collega ti ha inviato il link all'agente che ha creato per il sito del prodotto. Ti servono risposte proprio da questi documenti di prodotto."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Gli agenti personalizzati in SharePoint si possono condividere tramite link; selezionando il link si apre direttamente l'agente. Poiché è già su misura per il sito del prodotto, lo usi invece di crearne uno tuo in Agent Builder. Nota: ottieni risposte solo da contenuti per cui hai tu stesso le autorizzazioni.",
  "why": [
   "Un agente condiviso e adatto si può usare subito – ricrearlo sarebbe lavoro doppio.",
   "Gli agenti condivisi vanno prima copiati in Copilot Studio per poterli usare.",
   "Tramite il link ottieni risposte anche da file a cui non hai accesso."
  ],
  "reviewReason": null
 },
 "maker-orchestration-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Lavoro dietro le quinte di un agente e decido come risponde a una richiesta.",
   "Per una sola domanda posso combinare in sequenza più argomenti, strumenti e fonti di conoscenza.",
   "Scelgo gli argomenti in base alla loro descrizione, non alle frasi trigger.",
   "Se per uno strumento mancano dati, formulo io stesso la domanda di chiarimento agli utenti."
  ],
  "answers": [
   "Orchestrazione classica",
   "Orchestrazione generativa",
   "Flusso dell'agente",
   "Argomento di sistema Conversational boosting"
  ],
  "explanation": "Con l'orchestrazione generativa l'agente sceglie da solo gli argomenti, gli strumenti, le fonti di conoscenza e gli altri agenti adatti, soprattutto in base alle loro descrizioni. Chiede automaticamente i dati mancanti. L'orchestrazione classica invece avvierebbe solo l'argomento con le frasi trigger più simili, e le domande di chiarimento dovresti costruirle tu con nodi domanda.",
  "why": [
   "L'orchestrazione generativa pianifica in base alle descrizioni e combina più elementi.",
   "Anche l'orchestrazione classica combina più argomenti per risposta.",
   "Un flusso dell'agente decide quale argomento risponde a una domanda in chat."
  ],
  "reviewReason": null
 },
 "maker-agentacademy-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Con me non crei nemmeno un agente, eppure i tuoi agenti migliorano.",
   "Mi segui al tuo ritmo.",
   "Mi rivolgo in modo mirato a chi crea in Copilot Studio.",
   "Mi trovi sulla pagina di adozione di Copilot Studio tra le risorse di apprendimento."
  ],
  "answers": [
   "Microsoft Champions Community",
   "Agent Academy",
   "Service Adoption Specialist",
   "Copilot Studio Community"
  ],
  "explanation": "Secondo la pagina Microsoft Adoption, l'Agent Academy è un programma di formazione in autoapprendimento rivolto specificamente a chi crea in Copilot Studio. La Champions Community invece mette in rete le persone che promuovono l'adozione in azienda, e Service Adoption Specialist attesta competenze di adozione: nessuno dei due è una formazione pratica per creare agenti.",
  "why": [
   "Un programma di formazione in autoapprendimento per chi crea in Copilot Studio.",
   "Una rete in cui i champion promuovono l'adozione in azienda.",
   "Una certificazione per specialisti dell'adozione dei servizi."
  ],
  "reviewReason": null
 },
 "maker-escalate-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Sono uno degli argomenti che un agente porta con sé di serie.",
   "Entro in azione quando qualcuno, a metà conversazione, vuole parlare con una persona.",
   "Di default mostro solo un messaggio semplice: puoi aggiungere un link al portale di supporto o al sistema di ticket.",
   "Solo con un nodo Trasferisci conversazione passo la conversazione, cronologia inclusa, a un hub di engagement."
  ],
  "answers": [
   "Argomento di sistema Fallback",
   "Argomento di sistema Start over",
   "Argomento di sistema Escalate",
   "Argomento di sistema Conversational boosting"
  ],
  "explanation": "Escalate è l'argomento di sistema per le richieste di parlare con una persona: di default mostra solo un messaggio, che puoi completare ad esempio con un link al supporto. Per un vero passaggio al personale, ad es. in Omnichannel for Customer Service, aggiungi un nodo Trasferisci conversazione. Conversational boosting invece cercherebbe solo una risposta nelle fonti di conoscenza.",
  "why": [
   "Escalate intercetta la richiesta di una persona e può trasferire a un hub di engagement.",
   "Fallback è l'argomento che trasferisce le conversazioni al personale dal vivo.",
   "Conversational boosting mette automaticamente in contatto gli utenti con il supporto."
  ],
  "reviewReason": null
 },
 "maker-solutions-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Sono un contenitore: mi chiamano anche il «vettore» dei tuoi agenti.",
   "Ogni nuovo agente finisce automaticamente in me, all'inizio in una versione predefinita.",
   "Se vuoi portare un agente dall'ambiente di test a quello di produzione, conviene creare una tua versione di me.",
   "Contengo i tuoi agenti e i loro componenti, così puoi esportarli e importarli altrove."
  ],
  "answers": [
   "Ambiente",
   "Soluzione",
   "Tabella Dataverse",
   "Modello di agente"
  ],
  "explanation": "In Copilot Studio gli agenti vengono sempre creati all'interno di una soluzione Power Platform. Per esportarli, importarli e spostarli tra ambienti ti serve una soluzione tua (personalizzata). Un ambiente invece è il luogo in cui si trovano le soluzioni: non viene trasportato esso stesso da un ambiente all'altro.",
  "why": [
   "La soluzione trasporta gli agenti tra ambienti, anche tramite pipeline.",
   "L'ambiente viene esportato e importato in un altro ambiente.",
   "Una tabella Dataverse raggruppa tutti i componenti di un agente per il trasporto."
  ],
  "reviewReason": null
 },
 "maker-datapolicy-201": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Chi sono?",
  "clues": [
   "Vengo configurata nell'interfaccia di amministrazione di Power Platform, ma come creatore mi senti direttamente in Copilot Studio.",
   "Classifico i connettori in gruppi come Business, Non-business e Bloccato.",
   "Posso impedire che un agente venga pubblicato senza autenticazione, con richieste HTTP o su determinati canali.",
   "Se il tuo agente mi viola, compare un banner di errore e Pubblica non è più disponibile."
  ],
  "answers": [
   "Etichetta di riservatezza in Microsoft Purview",
   "Moderazione dei contenuti dell'agente",
   "Ruolo di sicurezza nell'ambiente",
   "Criterio dati (DLP) di Power Platform"
  ],
  "explanation": "I criteri dati (DLP) di Power Platform controllano quali connettori e funzioni possono usare gli agenti, ad esempio canali, richieste HTTP, trigger di evento o chat senza accesso Entra ID. Copilot Studio li applica in tempo reale: i connettori bloccati appaiono disattivati e, in caso di violazione, Pubblica è bloccato. Un ruolo di sicurezza invece regola cosa può fare una persona nell'ambiente, non quali connettori può usare un agente.",
  "why": [
   "I criteri dati classificano i connettori e bloccano funzioni dell'agente fino alla pubblicazione.",
   "Le etichette Purview bloccano la pubblicazione in Teams.",
   "I ruoli di sicurezza suddividono i connettori in Business e Non-business."
  ],
  "reviewReason": null
 },
 "maker-monitor-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Ti mostro come se la cava il tuo agente nell'uso reale.",
   "Quello che provi nel riquadro di test volutamente non compare da me.",
   "Conto gli utenti attivi giornalieri e mensili solo se l'agente richiede l'autenticazione.",
   "Conservo dettagli di sessione e trascrizioni per 28 giorni; per gli agenti autonomi mostro esecuzioni invece di conversazioni."
  ],
  "answers": [
   "Valutazioni in Copilot Studio",
   "Pagina Monitor in Copilot Studio",
   "Copilot Analytics",
   "Mappa delle attività nel riquadro di test"
  ],
  "explanation": "La pagina Monitor riassume le metriche dell'uso in produzione: utenti attivi (solo con autenticazione), esiti delle sessioni, temi e, per gli agenti con trigger di evento, esecuzioni. L'attività del riquadro di test volutamente non viene conteggiata. Le valutazioni invece verificano in anticipo la qualità delle risposte con set di test e non forniscono dati d'uso quotidiano.",
  "why": [
   "La pagina Monitor misura l'uso reale, comprese le esecuzioni autonome.",
   "Le valutazioni contano gli utenti attivi giornalieri di un agente.",
   "La mappa delle attività conserva le trascrizioni per 28 giorni."
  ],
  "reviewReason": null
 },
 "maker-approvaltemplates-201": {
  "product": "Power Automate",
  "question": "Chi sono?",
  "clues": [
   "Evito al tuo team di reinserire sempre gli stessi campi.",
   "Mi trovi nell'hub Approvazioni di Microsoft Teams, ad esempio per richieste di sconto o note spese.",
   "I proprietari del team possono crearmi solo a livello di team; gli admin anche per tutta l'organizzazione o per persone specifiche.",
   "Porto con me un design del modulo e impostazioni del flusso di lavoro come ordine di approvazione e risposte personalizzate; il mio originale si trova sul sito di Forms."
  ],
  "answers": [
   "Modulo Microsoft Forms",
   "Modello nell'app Approvazioni",
   "Modello di elenco in Microsoft Lists",
   "Modello di flusso in Power Automate"
  ],
  "explanation": "I modelli in Approvazioni raccolgono campi predefiniti per approvazioni ricorrenti come richieste di sconto o spese direttamente in Teams. I proprietari del team li creano a livello di team, gli admin anche per tutta l'organizzazione o per persone specifiche; oltre al modulo definisci ordine, approvatori e risposte personalizzate. Un semplice modulo Forms invece raccoglierebbe solo risposte senza gestire un'approvazione; l'originale del modello deve però restare sul sito di Forms.",
  "why": [
   "I modelli di Approvazioni combinano campi del modulo e flusso di approvazione in Teams.",
   "I proprietari del team possono pubblicare modelli per tutta l'organizzazione.",
   "Un modulo Forms stabilisce ordine di approvazione e approvatori."
  ],
  "reviewReason": null
 },
 "maker-authmicrosoft-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Mi trovi nelle impostazioni del tuo agente, alla voce Sicurezza.",
   "In Teams gli utenti di solito non si accorgono nemmeno di essere autenticati.",
   "Configuro l'accesso Entra ID per Teams, SharePoint, Power Apps e Microsoft Copilot senza configurazione manuale.",
   "Sono la prima scelta per il canale Teams + Microsoft 365, ma da me non ottieni un token di accesso (User.AccessToken)."
  ],
  "answers": [
   "Authenticate manually",
   "No authentication",
   "Require users to sign in",
   "Authenticate with Microsoft"
  ],
  "explanation": "Authenticate with Microsoft configura automaticamente l'accesso Entra ID per Teams, SharePoint, Power Apps e Microsoft Copilot ed è pensato per il canale Teams + Microsoft 365. Se ti servono un token di accesso o l'accesso su altri canali, occorre Authenticate manually; No authentication invece lascerebbe chattare chiunque abbia il link.",
  "why": [
   "Questa opzione configura automaticamente Entra ID per i canali Microsoft.",
   "No authentication è l'opzione consigliata per Teams + Microsoft 365.",
   "Require users to sign in fornisce un token di accesso per gli strumenti."
  ],
  "reviewReason": null
 },
 "maker-ungrounded-201": {
  "product": "Copilot Studio",
  "question": "Chi sono?",
  "clues": [
   "Sono solo un interruttore, ma decido da dove possono provenire le risposte.",
   "Agisco solo se l'orchestrazione generativa è attiva.",
   "Se sono disattivato, l'agente blocca ogni risposta di un turno in cui non ha usato né fonti di conoscenza né strumenti, e scatta l'argomento Fallback.",
   "Se sono attivo, l'agente può rispondere anche con la conoscenza generale del modello."
  ],
  "answers": [
   "Use information from the web",
   "Allow ungrounded responses",
   "Official source",
   "Tenant graph grounding with semantic search"
  ],
  "explanation": "Allow ungrounded responses nelle impostazioni di IA generativa stabilisce se l'agente può rispondere solo con la conoscenza generale del modello. Se è disattivata, le risposte senza fonti di conoscenza o strumenti vengono bloccate, anche le domande di follow-up a cui l'agente risponderebbe dalla cronologia. Use information from the web invece cercherebbe in più sui siti pubblici indicizzati da Bing e non ha nulla a che fare con questo blocco.",
  "why": [
   "L'impostazione stabilisce se sono ammesse risposte non fondate sulla conoscenza del modello.",
   "Official source blocca tutte le risposte senza citazione.",
   "Tenant graph grounding disattiva la conoscenza generale del modello."
  ],
  "reviewReason": null
 },
 "maker-decide-201": {
  "product": "Agent Flows",
  "question": "Scegli tu: argomento o flusso dell'agente?",
  "clues": [
   "Dopo ogni ordine confermato deve partire in background, senza alcun dialogo, un processo fisso: scrivere i dati nell'ERP, archiviare un PDF, inviare una conferma via e-mail. Con gli stessi input deve succedere sempre la stessa cosa."
  ],
  "answers": [
   "Un argomento con nodi domanda e messaggio",
   "Un flusso dell'agente",
   "Una fonte di conoscenza con risposte generative",
   "L'argomento di sistema Conversational boosting"
  ],
  "explanation": "Argomenti e flussi dell'agente sono entrambi deterministici, ma gli argomenti sono ottimizzati per le conversazioni, i flussi dell'agente per processi aziendali non conversazionali con un'automazione ampia. Qui un argomento modellerebbe un percorso di chat anche se non avviene alcuna conversazione; le fonti di conoscenza forniscono risposte ma non eseguono azioni.",
  "why": [
   "I flussi dell'agente sono ottimizzati per processi aziendali non conversazionali.",
   "Gli argomenti non sono deterministici e quindi non adatti.",
   "Le fonti di conoscenza possono scrivere dati nell'ERP."
  ],
  "reviewReason": null
 },
 "maker-decide-202": {
  "product": "Power Automate",
  "question": "Scegli tu: flusso dell'agente o flusso cloud?",
  "clues": [
   "Un processo di approvazione per gli ordini di materiale deve essere gestito insieme da tre colleghe come comproprietarie. Altri team devono solo poterlo eseguire. Non è coinvolto alcun agente e ci sono licenze Power Automate."
  ],
  "answers": [
   "Flusso dell'agente in Copilot Studio",
   "Agente autonomo con trigger di evento",
   "Flusso cloud in Power Automate",
   "Argomento con nodo strumento"
  ],
  "explanation": "In Copilot Studio i flussi dell'agente non possono essere copiati, condivisi, avere comproprietari né autorizzazioni di sola esecuzione: proprio ciò che serve in questo caso. Un flusso cloud in Power Automate copre l'automazione generale e funziona con le licenze Power Automate esistenti; un flusso dell'agente invece verrebbe fatturato a consumo tramite Copilot Studio.",
  "why": [
   "Comproprietà e diritti di sola esecuzione esistono per i flussi cloud, non per quelli dell'agente.",
   "I flussi dell'agente si possono condividere liberamente e avere comproprietari.",
   "Senza agente le approvazioni si possono avviare solo con un trigger di evento."
  ],
  "reviewReason": null
 },
 "maker-buy-201": {
  "product": "Power Automate",
  "question": "Creare o riutilizzare: agente o flusso standard?",
  "clues": [
   "Ogni risposta a un modulo di iscrizione in Microsoft Forms deve finire automaticamente come nuova riga in un file Excel su SharePoint. Un creatore pianifica per questo un agente Copilot Studio autonomo con trigger di evento."
  ],
  "answers": [
   "Creare un agente autonomo con trigger di evento",
   "Usare un flusso cloud automatizzato con When a new response is submitted e Add a row into a table",
   "Far riassumere le risposte a un agente in SharePoint",
   "Esportare manualmente le risposte da Forms ogni settimana"
  ],
  "explanation": "Per questo processo fisso basta un flusso cloud automatizzato in Power Automate: trigger When a new response is submitted, poi Get response details e Add a row into a table in Excel Online (Business). Importante: in Excel i dati devono essere formattati come tabella. Un agente autonomo invece impiegherebbe l'orchestrazione IA per un trasferimento puramente deterministico.",
  "why": [
   "Un flusso standard trasferisce in modo affidabile le risposte di Forms in una tabella Excel.",
   "Le risposte di Forms si possono scrivere in Excel solo tramite un agente.",
   "Power Automate può aggiungere righe Excel solo in OneDrive, mai in SharePoint."
  ],
  "reviewReason": null
 },
 "maker-buy-202": {
  "product": "SharePoint",
  "question": "Creare o riutilizzare: agente o regola dell'elenco?",
  "clues": [
   "Se in un elenco di Microsoft Lists il prezzo d'acquisto supera i 5000 franchi, la persona che l'ha inserito deve ricevere un'e-mail. Un creatore pianifica per questo un agente autonomo con trigger di evento in Copilot Studio."
  ],
  "answers": [
   "Creare un agente autonomo con trigger di evento",
   "Creare una regola direttamente nell'elenco",
   "Creare un flusso dell'agente con trigger pianificato",
   "Creare una Power App con logica di modulo"
  ],
  "explanation": "Le regole di Microsoft Lists gestiscono proprio questo tipo di notifica: scegli una condizione (ad es. il valore di una colonna cambia ed è superiore a un importo) e stabilisci chi riceve l'e-mail; basta l'autorizzazione Collaborazione. Un agente autonomo sarebbe invece sovradimensionato e richiederebbe capacità e governance aggiuntiva.",
  "why": [
   "Le regole dell'elenco notificano le modifiche di valore senza sforzo aggiuntivo.",
   "Le regole dell'elenco si attivano solo per elementi eliminati.",
   "Le notifiche dagli elenchi richiedono sempre un agente."
  ],
  "reviewReason": null
 },
 "maker-nba-201": {
  "product": "Copilot Studio",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Il tuo agente usa l'orchestrazione generativa. Gli argomenti «Meteo attuale» e «Previsioni di domani» hanno descrizioni quasi identiche: l'agente sceglie ora l'uno ora l'altro, qualunque sia la domanda."
  ],
  "answers": [
   "Aggiungere altre frasi trigger a entrambi gli argomenti",
   "Affinare le descrizioni, delimitarle chiaramente (anche ciò che un argomento non fa) e testare di nuovo",
   "Attivare l'argomento di sistema Multiple Topics Matched perché l'agente chieda chiarimenti",
   "Tornare all'orchestrazione classica"
  ],
  "explanation": "Con l'orchestrazione generativa le descrizioni sono il fattore più importante per la scelta; descrizioni sovrapposte la rendono imprevedibile. Microsoft consiglia nomi e descrizioni univoci che indichino anche ciò che un argomento non fa, oltre a test approfonditi. Le frasi trigger contano solo con l'orchestrazione classica e Multiple Topics Matched attualmente non viene richiamato con l'orchestrazione generativa.",
  "why": [
   "Descrizioni chiare guidano la scelta con l'orchestrazione generativa.",
   "Le frasi trigger sono il criterio di scelta principale con l'orchestrazione generativa.",
   "Multiple Topics Matched risolve subito il problema con l'orchestrazione generativa."
  ],
  "reviewReason": null
 },
 "maker-nba-202": {
  "product": "Power Automate",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Una collega vuole creare un flusso per un elenco SharePoint, ma sotto Integra non trova alcuna opzione. Sul sito ha solo diritti di lettura."
  ],
  "answers": [
   "Richiedere una licenza Power Automate premium",
   "Chiedere ai proprietari del sito il diritto di aggiungere e modificare elementi",
   "Creare invece il flusso in OneDrive e collegarlo all'elenco",
   "Creare un agente Copilot Studio con trigger di evento"
  ],
  "explanation": "In SharePoint l'opzione per creare un flusso è disponibile solo per i membri del sito che possono aggiungere e modificare elementi. Con soli diritti di lettura la voce di menu manca, indipendentemente dalla licenza. Un agente con trigger di evento sarebbe una grande deviazione e non risolverebbe il problema di autorizzazioni.",
  "why": [
   "Solo i membri con diritti di aggiunta e modifica possono creare flussi per gli elenchi.",
   "L'opzione per i flussi compare solo con una licenza premium.",
   "Per gli elenchi SharePoint non si possono mai creare flussi."
  ],
  "reviewReason": null
 },
 "maker-odd-201": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "L'intruso: cosa NON si può bloccare con un criterio dati per gli agenti Copilot Studio?",
  "clues": [
   "I tuoi admin verificano quali funzioni degli agenti possono bloccare con i criteri dati nell'interfaccia di amministrazione di Power Platform."
  ],
  "answers": [
   "La pubblicazione senza autenticazione",
   "Le richieste HTTP dagli argomenti",
   "I trigger di evento",
   "Il livello di moderazione delle risposte"
  ],
  "explanation": "I criteri dati bloccano i connettori e le funzioni collegate: chat senza accesso Entra ID, connettore HTTP, trigger di evento (tramite il connettore Microsoft Copilot Studio), singoli canali o connettori usati come strumenti. Il livello di moderazione invece è un'impostazione che scegli tu come creatore nelle impostazioni di IA generativa dell'agente: non è un connettore di un criterio dati.",
  "why": [
   "Il livello di moderazione è un'impostazione dell'agente, non un connettore in un criterio dati.",
   "I trigger di evento si possono bloccare solo tramite le licenze.",
   "Le richieste HTTP si bloccano solo per singolo argomento, mai centralmente."
  ],
  "reviewReason": null
 },
 "maker-alarm-201": {
  "product": "Copilot Studio",
  "question": "Allarme governance: quale rischio si nasconde qui?",
  "clues": [
   "Un creatore pubblica un agente autonomo per tutto il reparto. Un trigger di evento reagisce alle nuove e-mail nella sua casella, e le azioni sono collegate al suo account personale. I colleghi possono anche affidare compiti all'agente via chat."
  ],
  "answers": [
   "Trigger e azioni vengono eseguiti con le credenziali del creatore: gli utenti possono così accedere ai suoi dati e sistemi",
   "L'agente non consuma Copilot Credits per gli eventi e sfugge al controllo dei costi",
   "I trigger di evento funzionano solo con l'orchestrazione classica",
   "La pagina Monitor non può mostrare le esecuzioni autonome"
  ],
  "explanation": "Attualmente i trigger di evento possono autenticarsi solo con le credenziali del creatore. Se un agente del genere viene pubblicato, gli utenti possono ottenere informazioni o avviare azioni che passano dal suo account; inoltre i payload possono contenere contenuti sensibili. Microsoft consiglia di limitare i trigger e testare i flussi di dati. Nemmeno i costi sono una via d'uscita: ogni payload viene fatturato come un messaggio in Copilot Credits.",
  "why": [
   "I trigger di evento usano l'identità del creatore, non quella degli utenti.",
   "I trigger di evento vengono sempre eseguiti con l'account di chi chiede.",
   "Gli agenti autonomi non compaiono in nessuna panoramica dei costi."
  ],
  "reviewReason": null
 },
 "maker-alarm-202": {
  "product": "Copilot Studio",
  "question": "Allarme governance: qual è il vero problema qui?",
  "clues": [
   "Un creatore imposta un agente per domande HR interne su No authentication, così nessuno deve accedere, e invia il link con un'e-mail a tutto il personale. In realtà solo il team HR dovrebbe usare l'agente."
  ],
  "answers": [
   "L'agente non si trova in una soluzione propria",
   "Senza autenticazione chiunque abbia il link può chattare: non si può controllare chi ha accesso",
   "L'e-mail avrebbe dovuto essere inviata tramite Teams",
   "L'agente ha troppe poche fonti di conoscenza"
  ],
  "explanation": "Con No authentication chiunque abbia o trovi il link può chattare con l'agente e non puoi controllare chi nell'organizzazione vi accede; inoltre l'agente raggiunge solo informazioni pubbliche. Per una cerchia interna è giusto Authenticate with Microsoft con una condivisione mirata al team HR. La soluzione in cui si trova l'agente non cambia nulla in questo problema di accesso.",
  "why": [
   "No authentication apre l'agente a chiunque abbia il link e impedisce una condivisione mirata.",
   "Con No authentication può chattare solo chi riceve il link tramite Teams.",
   "Le soluzioni stabiliscono chi può chattare con un agente."
  ],
  "reviewReason": null
 },
 "maker-myth-201": {
  "product": "Agent Flows",
  "question": "Mito o realtà?",
  "clues": [
   "«Se tutti i dipendenti hanno una licenza Microsoft 365 Copilot, i flussi dell'agente di un agente autonomo con trigger di evento non consumano Copilot Credits.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "L'inclusione vale solo se una persona autenticata con licenza Microsoft 365 Copilot interagisce con l'agente mentre questo avvia il flusso. Se l'agente funziona in modo autonomo, ad esempio dopo un trigger di evento, le esecuzioni dei suoi flussi vengono fatturate e possono essere bloccate se non ci sono Copilot Credits disponibili. Le esecuzioni di test nella finestra di progettazione o nella chat di test invece non consumano capacità.",
  "why": [
   "Le esecuzioni autonome dei flussi dell'agente vengono fatturate nonostante le licenze.",
   "Le licenze Microsoft 365 Copilot coprono ogni esecuzione dei flussi dell'agente.",
   "I flussi dell'agente non consumano mai Copilot Credits."
  ],
  "reviewReason": null
 },
 "maker-usecase-201": {
  "product": "Power Automate",
  "question": "Quale strumento è il più adatto?",
  "clues": [
   "Un team vuole configurare con pochi clic un processo direttamente da un canale standard di Teams, ad esempio elaborare automaticamente un messaggio importante del canale, senza uscire da Teams."
  ],
  "answers": [
   "App Workflows in Teams",
   "Agente Copilot Studio con trigger di evento",
   "Agente in SharePoint",
   "App Approvazioni in Teams"
  ],
  "explanation": "Aggiungi l'app Workflows direttamente in Teams e la apri da chat, canali, singoli messaggi o dalla casella di composizione per usare modelli o creare nuovi flussi di lavoro. Attenzione: i canali privati al momento non sono supportati. Un agente Copilot Studio sarebbe sovradimensionato per questo processo semplice.",
  "why": [
   "I flussi di lavoro partono direttamente da chat, canali e messaggi in Teams.",
   "I flussi di lavoro funzionano solo nei canali privati.",
   "Un agente in SharePoint elabora automaticamente i messaggi di Teams."
  ],
  "reviewReason": null
 },
 "maker-tool-201": {
  "product": "Power Apps",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Per un elenco delle note spese in SharePoint serve un modulo di inserimento personalizzato, con layout proprio e campi obbligatori, che compaia direttamente nell'elenco."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "È un caso di modulo, non di IA: con Power Apps > Personalizza moduli progetti il modulo dell'elenco direttamente in SharePoint o Lists. Un agente raccoglierebbe in modo macchinoso in chat dati obbligatori strutturati, mentre una Power App si collega ai tuoi dati e gestisce l'inserimento in modo affidabile.",
  "why": [
   "Un modulo dell'elenco personalizzato con Power Apps risolve il caso senza IA.",
   "Agent Builder sostituisce i moduli degli elenchi con una chat.",
   "Copilot Chat può ridisegnare in modo permanente i moduli degli elenchi."
  ],
  "reviewReason": null
 },
 "maker-tool-202": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "A ogni nuova riga in una tabella Dataverse, un agente deve verificare automaticamente se il nome dell'account esiste già e, in caso di duplicato, creare un'attività To Do con i dettagli, senza che nessuno chatti."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Un agente che reagisce a un evento senza chat ha bisogno di un trigger di evento in Copilot Studio (solo con l'orchestrazione generativa). Il payload fornisce i dati della riga e le istruzioni guidano la verifica e l'attività. Agent Builder invece non reagisce da solo agli eventi; tieni presente che ogni payload viene fatturato come un messaggio in Copilot Credits.",
  "why": [
   "I trigger di evento permettono agli agenti Copilot Studio di agire in autonomia senza chat.",
   "Agent Builder reagisce automaticamente alle nuove righe Dataverse.",
   "Copilot Chat monitora le tabelle in background."
  ],
  "reviewReason": null
 },
 "maker-tool-203": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un collaudato flusso Power Automate consulta lo stato di consegna nell'ERP. Il tuo agente Copilot Studio deve richiamarlo come strumento durante la conversazione e ricevere il risultato."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Un flusso si può aggiungere come strumento a un agente Copilot Studio se si trova in una soluzione e contiene il trigger When an agent calls the flow e l'azione Respond to the agent. I flussi creati in Power Automate non compaiono automaticamente nella pagina Flussi di Copilot Studio: li gestisci lì solo dopo averli convertiti in flussi dell'agente. Un argomento da solo non basterebbe: gli argomenti sono ottimizzati per la conversazione, mentre la logica aziendale sta nel flusso.",
  "why": [
   "Gli agenti Copilot Studio richiamano come strumenti i flussi di soluzione con trigger dell'agente.",
   "Agent Builder richiama qualsiasi flusso Power Automate come strumento.",
   "Il flusso deve trovarsi obbligatoriamente fuori da una soluzione."
  ],
  "reviewReason": null
 },
 "maker-tool-204": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Un agente interno deve rispondere a domande sui dati di prodotto provenienti da più tabelle Dataverse, mostrando a ciascuno solo i contenuti a cui ha accesso."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "In Copilot Studio aggiungi Dataverse come fonte di conoscenza; usa l'autenticazione Microsoft Entra ID degli utenti dell'agente, così ognuno vede solo i contenuti a cui può accedere. Con l'orchestrazione generativa il numero di fonti Dataverse non è limitato; con quella classica sono due fonti con fino a 15 tabelle ciascuna. Volutamente senza Copilot qui sarebbe superfluo: le autorizzazioni vengono rispettate.",
  "why": [
   "La conoscenza Dataverse in Copilot Studio rispetta le autorizzazioni degli utenti.",
   "La conoscenza Dataverse mostra a tutti i dati con i diritti del creatore.",
   "Dataverse non si può mai collegare come fonte di conoscenza."
  ],
  "reviewReason": null
 },
 "maker-tool-205": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Per i reclami complessi un agente del servizio clienti deve passare la conversazione a operatori umani in Omnichannel for Customer Service, con la cronologia e le variabili raccolte per l'instradamento."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Copilot Studio trasferisce le conversazioni a un hub di engagement tramite l'argomento di sistema Escalate o un nodo Trasferisci conversazione; la cronologia e variabili di contesto come va_LastTopic vengono passate per un instradamento corretto. Senza un hub di engagement collegato, invece, Escalate mostrerebbe solo un messaggio. Queste sessioni compaiono come riassegnate nelle analisi.",
  "why": [
   "Copilot Studio trasferisce le conversazioni con il contesto a un hub di engagement.",
   "Agent Builder inoltra le conversazioni direttamente a Omnichannel.",
   "Copilot Chat passa automaticamente al servizio clienti."
  ],
  "reviewReason": null
 },
 "maker-tool-206": {
  "product": "Copilot Studio",
  "question": "Con cosa andrebbe risolto questo caso?",
  "clues": [
   "Il team vendite vuole usare un agente nel proprio canale Teams tramite @menzione. Un agente adatto è già stato approvato dal team di amministrazione nella sezione Built for your org e il suo creatore ha attivato Users can add this agent to a team."
  ],
  "answers": [
   "Copilot Chat",
   "Copilot in un'app Microsoft 365",
   "Copilot Cowork",
   "Agent Builder",
   "Copilot Studio (agente o flusso di lavoro)",
   "Agente esistente",
   "Volutamente senza Copilot"
  ],
  "explanation": "Se per un agente approvato è consentita l'aggiunta a un team, il team lo installa dallo store app di Teams e lo aggiunge al canale; da quel momento tutti i membri possono menzionarlo con @ e vedono le sue risposte. Un nuovo agente in Copilot Studio duplicherebbe la stessa funzione e richiederebbe di nuovo l'approvazione dell'admin. Importante: l'agente deve restare condiviso con tutta l'organizzazione, altrimenti possono verificarsi errori di autorizzazione.",
  "why": [
   "L'agente approvato si può aggiungere direttamente a un team.",
   "Ogni canale Teams ha bisogno di un proprio agente.",
   "Gli agenti di Built for your org non si possono usare nei canali."
  ],
  "reviewReason": null
 },
 "admin-rcd-001": {
  "product": "SharePoint Advanced Management",
  "question": "Chi sono?",
  "clues": [
   "Sono un'impostazione a livello di sito e non modifico nessuna autorizzazione.",
   "Mentre i proprietari dei siti verificano le loro condivisioni, tengo i contenuti fuori dalla ricerca a livello di organizzazione e dalle risposte di Copilot.",
   "Chi ha già accesso continua ad aprire i file direttamente – ma dal sito spariscono il pulsante Copilot e le azioni di IA.",
   "Sui siti con più di 500.000 elementi possono servire più di una settimana prima che io sia pienamente attivo."
  ],
  "answers": [
   "Restricted Content Discovery",
   "Restricted SharePoint Search",
   "Restricted Access Control",
   "Site Access Review"
  ],
  "explanation": "Restricted Content Discovery è un'impostazione di sito di SharePoint Advanced Management pensata come misura temporanea: il contenuto del sito non compare più nella ricerca a livello di organizzazione né in Copilot, ma le autorizzazioni restano invariate. Restricted Access Control limiterebbe invece l'accesso stesso ai membri di gruppi specifici. Restricted SharePoint Search lavora con un elenco di siti consentiti e da fine luglio 2026 non può più essere attivato.",
  "why": [
   "Controllo la reperibilità, non l'accesso – e sono pensato per la durata di una verifica.",
   "Escludo dal sito tutti coloro che non fanno parte di un gruppo.",
   "Lavoro con un elenco di al massimo 100 siti consentiti."
  ],
  "reviewReason": null
 },
 "admin-dagreports-001": {
  "product": "SharePoint Advanced Management",
  "question": "Chi sono?",
  "clues": [
   "Rendo visibile dove in SharePoint si condivide troppo – io stesso non modifico nulla.",
   "Le mie istantanee ti mostrano la struttura delle autorizzazioni su tutti i siti SharePoint e OneDrive.",
   "I miei report di attività coprono gli ultimi 28 giorni, ad esempio nuovi link di condivisione o condivisioni con \"Tutti tranne gli utenti esterni\".",
   "Mi trovi nell'interfaccia di amministrazione di SharePoint, sotto Report."
  ],
  "answers": [
   "Report di governance dell'accesso ai dati",
   "Valutazione dei rischi dei dati in DSPM for AI",
   "Report sull'utilizzo di Copilot",
   "Report della cronologia delle modifiche"
  ],
  "explanation": "I report di governance dell'accesso ai dati di SharePoint Advanced Management combinano istantanee (ad esempio autorizzazioni dei siti o etichette di riservatezza nei file) con report di attività degli ultimi 28 giorni su link di condivisione e \"Tutti tranne gli utenti esterni\". La valutazione dei rischi in DSPM for AI controlla invece per impostazione predefinita solo i 100 siti più usati. Il report della cronologia delle modifiche aiuta solo dopo, a trovare la causa di un cambio di autorizzazioni.",
  "why": [
   "Fornisco istantanee e report di attività su 28 giorni sulle condivisioni, nell'interfaccia di amministrazione di SharePoint.",
   "Valuto automaticamente ogni settimana solo i primi 100 siti.",
   "Misuro quanti utenti usano attivamente Copilot."
  ],
  "reviewReason": null
 },
 "admin-sitelifecycle-001": {
  "product": "SharePoint Advanced Management",
  "question": "Chi sono?",
  "clues": [
   "Faccio in modo che i siti non vengano semplicemente dimenticati.",
   "Conosco tre tipi di criteri: proprietà, inattività e attestazione periodica.",
   "Contatto i proprietari dei siti con messaggi interattivi di Outlook e posso partire in modalità simulazione.",
   "Se nessuno risponde, imposto il sito in sola lettura o lo archivio – non lo elimino mai direttamente."
  ],
  "answers": [
   "Gestione del ciclo di vita dei siti",
   "Criterio di conservazione in Microsoft Purview",
   "Restricted Content Discovery",
   "Report di governance dell'accesso ai dati"
  ],
  "explanation": "La gestione del ciclo di vita dei siti in SharePoint Advanced Management automatizza i criteri di proprietà, inattività e attestazione e, dopo diverse notifiche senza risposta, può impostare i siti in sola lettura o archiviarli. Così si riduce la quantità di contenuti orfani su cui altrimenti si baserebbe Copilot. Un criterio di conservazione di Purview conserverebbe o eliminerebbe invece i contenuti dopo un periodo, senza interpellare i proprietari.",
  "why": [
   "Automatizzo i controlli di proprietà, inattività e attestazione con notifiche e applicazione.",
   "Elimino i contenuti a scadenza dopo un periodo di conservazione.",
   "Nascondo soltanto i siti da Copilot e dalla ricerca."
  ],
  "reviewReason": null
 },
 "admin-semanticindex-001": {
  "product": "Indice semantico",
  "question": "Chi sono?",
  "clues": [
   "Lavoro in modo invisibile in background e non ho bisogno di essere attivato dagli amministratori.",
   "Capisco i significati, non solo le parole esatte – grazie ai vettori.",
   "A livello di tenant nasco dai file SharePoint testuali, ma mostro solo ciò a cui l'utente ha già accesso.",
   "Non puoi disattivarmi; se nascondi un sito dai risultati di ricerca, sparisce contemporaneamente da Microsoft Search e da me."
  ],
  "answers": [
   "Indice semantico",
   "Connettore Copilot",
   "Restricted SharePoint Search",
   "Item insights"
  ],
  "explanation": "L'indice semantico viene creato automaticamente da Microsoft, non può essere disattivato e rispetta le autorizzazioni dell'utente a ogni richiesta. L'unico modo per escludere un sito è impostare \"Consenti la visualizzazione di questo sito nei risultati della ricerca\" su No – il che agisce sempre insieme su Microsoft Search e sull'indice. Un connettore Copilot porterebbe invece ulteriori contenuti esterni in Microsoft Graph.",
  "why": [
   "Sono un indice vettoriale creato automaticamente, che rispetta le autorizzazioni e non si può disattivare.",
   "Porto dati da sistemi di terze parti in Microsoft Graph.",
   "Limito Copilot a un elenco di siti consentiti."
  ],
  "reviewReason": null
 },
 "admin-commcompliance-001": {
  "product": "Microsoft Purview",
  "question": "Chi sono?",
  "clues": [
   "Faccio attenzione a come si comunica nella tua organizzazione – anche con l'IA.",
   "Molestie, minacce o informazioni riservate nei prompt e nelle risposte attirano la mia attenzione.",
   "Per impostazione predefinita mostro i nomi utente in forma pseudonimizzata, e i revisori devono essere assegnati esplicitamente.",
   "Per Copilot ho un modello dedicato: \"Detect Microsoft Copilot interactions\"."
  ],
  "answers": [
   "Communication Compliance",
   "Insider Risk Management",
   "Audit (Standard)",
   "Data Loss Prevention"
  ],
  "explanation": "Communication Compliance in Microsoft Purview analizza prompt e risposte alla ricerca di contenuti inappropriati o rischiosi e offre a questo scopo il modello \"Detect Microsoft Copilot interactions\"; per Microsoft 365 Copilot non ci sono costi a consumo. Le corrispondenze arrivano ai revisori assegnati. La DLP bloccherebbe invece i prompt con dati sensibili, ma non indaga violazioni di comportamento come le molestie.",
  "why": [
   "Rilevo violazioni di comportamento e di regole in prompt e risposte e le passo ai revisori.",
   "Blocco i prompt in tempo reale prima che Copilot risponda.",
   "Registro solo chi ha usato Copilot e quando."
  ],
  "reviewReason": null
 },
 "admin-insiderrisk-001": {
  "product": "Microsoft Purview",
  "question": "Chi sono?",
  "clues": [
   "Mi occupo dei rischi che vengono dall'interno – non degli attaccanti esterni.",
   "Collego molti segnali e valuto il rischio dei singoli utenti.",
   "Il mio modello \"Risky AI usage\" rileva ad esempio tentativi di prompt injection e accessi a materiale protetto.",
   "Le mie informazioni sui rischi legati all'IA confluiscono anche in Microsoft Defender XDR."
  ],
  "answers": [
   "Insider Risk Management",
   "Communication Compliance",
   "Data Loss Prevention",
   "Microsoft Defender for Cloud Apps"
  ],
  "explanation": "Insider Risk Management usa il modello \"Risky AI usage\" per rilevare un uso rischioso dell'IA, come la prompt injection o l'accesso a materiale protetto, e lo include nel rischio dei singoli utenti; i segnali compaiono anche in Defender XDR. Communication Compliance controlla invece il contenuto dei messaggi alla ricerca di violazioni di comportamento, senza calcolare un rischio utente. La DLP blocca dati sensibili, ma non valuta il comportamento nel tempo.",
  "why": [
   "Trasformo i segnali dell'IA in un rischio utente – con un modello dedicato all'uso rischioso dell'IA.",
   "Controllo i messaggi solo per molestie e minacce.",
   "Blocco i dati sensibili direttamente nel prompt."
  ],
  "reviewReason": null
 },
 "admin-dspmai-001": {
  "product": "Microsoft Purview",
  "question": "Chi sono?",
  "clues": [
   "Sono il punto di accesso centrale per rendere visibile e sicuro l'uso dell'IA.",
   "Da me attivi criteri preconfigurati con un clic – i risultati arrivano al più presto dopo 24 ore.",
   "Senza che tu debba fare nulla, ogni settimana controllo i 100 siti SharePoint più usati per individuare possibili condivisioni eccessive.",
   "Nel mio Esplora attività vedi perfino i termini di ricerca web usati da Copilot."
  ],
  "answers": [
   "DSPM for AI",
   "Report di governance dell'accesso ai dati",
   "Compliance Manager",
   "Copilot Analytics"
  ],
  "explanation": "DSPM for AI (Data Security Posture Management for AI) riunisce in Microsoft Purview criteri con un clic, report, Esplora attività e valutazioni dei rischi dei dati; la valutazione predefinita viene eseguita ogni settimana per i 100 siti SharePoint più usati. Questa versione è ora contrassegnata come \"classic\" e viene sostituita dalla nuova esperienza DSPM. Anche i report di governance dell'accesso ai dati mostrano condivisioni eccessive, ma solo dal punto di vista di SharePoint e senza le interazioni con l'IA.",
  "why": [
   "Sono il punto centrale di Purview per informazioni sull'IA, criteri con un clic e valutazioni settimanali dei rischi.",
   "Valuto solo la conformità a modelli normativi.",
   "Misuro l'adozione di Copilot per reparto."
  ],
  "reviewReason": null
 },
 "admin-aisecdashboard-001": {
  "product": "Microsoft Security Dashboard for AI",
  "question": "Chi sono?",
  "clues": [
   "Mi rivolgo ai CISO e ai responsabili dei rischi legati all'IA.",
   "Riunisco in un'unica vista i segnali di Microsoft Defender, Microsoft Entra e Microsoft Purview.",
   "Vedo non solo Copilot, ma anche gli agenti di Copilot Studio, le app Foundry e l'IA ombra non gestita.",
   "Mi raggiungi su ai.security.microsoft.com – attualmente in anteprima e senza un ruolo dedicato."
  ],
  "answers": [
   "Microsoft Security Dashboard for AI",
   "Dashboard di sicurezza di Copilot nell'interfaccia di amministrazione di Microsoft 365",
   "DSPM for AI",
   "Copilot Analytics"
  ],
  "explanation": "Il Microsoft Security Dashboard for AI (in anteprima) offre una vista trasversale dei rischi legati all'IA a partire da Defender, Entra e Purview – inclusi agenti, app Foundry e IA non gestita – e usa le autorizzazioni esistenti. La dashboard di sicurezza di Copilot nell'interfaccia di amministrazione di Microsoft 365 si concentra invece su protezione dei dati, condivisione eccessiva e conformità di Microsoft Copilot ed è pensata per la governance quotidiana dei dati di Copilot.",
  "why": [
   "Sono la vista trasversale dei rischi dell'IA costruita da Defender, Entra e Purview.",
   "Mostro solo segnali di Purview relativi a Microsoft Copilot.",
   "Misuro l'utilizzo e il valore aziendale di Copilot."
  ],
  "reviewReason": null
 },
 "admin-alarm-rss-001": {
  "product": "SharePoint Advanced Management",
  "question": "Allarme governance: qual è il vero problema qui?",
  "clues": [
   "Il team di progetto vuole distribuire Copilot a dicembre 2026 e, come protezione contro la condivisione eccessiva, attivare Restricted SharePoint Search con un elenco dei 100 siti più importanti."
  ],
  "answers": [
   "Strumento in dismissione: Restricted SharePoint Search non può più essere attivato dal 31 luglio 2026 – puntare su Restricted Content Discovery e su una vera pulizia",
   "L'elenco dei siti consentiti è troppo corto – con 500 siti la protezione sarebbe completa",
   "Restricted SharePoint Search toglie in modo permanente le autorizzazioni agli utenti – questo disturba l'operatività",
   "Nessun problema – Restricted SharePoint Search è un limite di sicurezza e la soluzione a lungo termine consigliata"
  ],
  "explanation": "Restricted SharePoint Search è in dismissione: dal 31 luglio 2026 non è più possibile una nuova attivazione e Microsoft rimanda a Restricted Content Discovery. Inoltre RSS non è mai stato un limite di sicurezza – i contenuti usati di recente o condivisi direttamente compaiono comunque – ed è limitato a 100 siti. Un elenco più lungo non risolverebbe quindi nulla; la soluzione duratura è la pulizia con SharePoint Advanced Management e la protezione con Microsoft Purview.",
  "why": [
   "RSS è una soluzione provvisoria in dismissione, senza limite di sicurezza; il suo successore è Restricted Content Discovery.",
   "Più siti nell'elenco chiuderebbero la falla.",
   "RSS modifica le autorizzazioni SharePoint degli utenti."
  ],
  "reviewReason": null
 },
 "admin-alarm-audittext-001": {
  "product": "Microsoft Purview",
  "question": "Allarme governance: qual è il vero problema qui?",
  "clues": [
   "Il reparto compliance segnala: \"Purview Audit è guasto – vediamo le interazioni con Copilot con ora, app e file usati, ma da nessuna parte il testo dei prompt.\""
  ],
  "answers": [
   "Nessun guasto: le voci di audit non contengono il testo dei prompt – per quello usa eDiscovery o DSPM for AI",
   "L'audit non è attivo – altrimenti il testo del prompt sarebbe nella voce",
   "Per il testo dei prompt serve prima un criterio di conservazione di almeno un anno",
   "Copilot non salva mai i prompt – non sono recuperabili da nessuna parte"
  ],
  "explanation": "Purview Audit registra automaticamente le interazioni con Copilot – chi, quando, dove e quali risorse sono state usate – ma non il testo di prompt e risposte. Quel testo si trova in una cartella nascosta della cassetta postale dell'utente ed è consultabile tramite eDiscovery o Esplora attività in DSPM for AI. L'idea che i prompt non vengano salvati affatto è sbagliata: si possono persino gestire in modo mirato con un criterio di conservazione.",
  "why": [
   "L'audit fornisce metadati; il testo lo mostrano eDiscovery o DSPM for AI.",
   "Solo con l'audit attivo il testo del prompt viene scritto nel log.",
   "I prompt esistono solo durante la sessione in corso."
  ],
  "reviewReason": null
 },
 "admin-alarm-extract-001": {
  "product": "Microsoft Purview",
  "question": "Allarme governance: qual è il vero problema qui?",
  "clues": [
   "Dopo la distribuzione, alcuni dipendenti si lamentano: per i documenti con l'etichetta \"Riservato – Sola lettura\" Copilot non riassume nulla e mostra solo un link. Quando un documento del genere è aperto, Copilot non è utilizzabile nell'app."
  ],
  "answers": [
   "Non è un errore: l'etichetta crittografa senza il diritto EXTRACT (copia) – Copilot lo rispetta",
   "Agli utenti manca una licenza aggiuntiva per i contenuti crittografati",
   "L'indice semantico non ha ancora elaborato questi documenti",
   "Restricted Content Discovery è attivo per il sito"
  ],
  "explanation": "Per i contenuti crittografati l'utente ha bisogno, oltre a VIEW, del diritto di utilizzo EXTRACT (nel portale Purview \"Copy and extract content\") perché Copilot ne restituisca del testo. Senza EXTRACT Copilot fornisce solo un link, e nel documento aperto Copilot non è disponibile. Restricted Content Discovery impedirebbe invece al file di comparire nei risultati di Copilot – non ci sarebbe nemmeno un link.",
  "why": [
   "Senza il diritto EXTRACT, Copilot restituisce solo un link invece di un riassunto.",
   "I documenti crittografati richiedono una propria licenza Copilot.",
   "I nuovi documenti impiegano settimane prima che Copilot li veda."
  ],
  "reviewReason": null
 },
 "admin-decide-rcdrac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Scegli tu: limitare la reperibilità o bloccare l'accesso?",
  "clues": [
   "Un sito HR è condiviso in modo ampio. Durante la verifica, il suo contenuto non deve più comparire nelle risposte di Copilot né nella ricerca a livello di organizzazione.",
   "Chi oggi lavora direttamente nel sito tramite link deve poter continuare senza interruzioni."
  ],
  "answers": [
   "Restricted Content Discovery per il sito",
   "Restricted Access Control con un gruppo di sicurezza HR",
   "Far eliminare manualmente il sito dall'indice semantico",
   "Togliere la licenza Copilot a tutti gli utenti fino alla fine della verifica"
  ],
  "explanation": "Restricted Content Discovery limita la reperibilità in Copilot e nella ricerca a livello di organizzazione senza modificare le autorizzazioni – l'accesso diretto resta. Restricted Access Control limita invece l'accesso stesso ai membri dei gruppi definiti; tutti gli altri sarebbero esclusi anche tramite i loro link. Togliere le licenze nasconderebbe solo il problema invece di risolverlo.",
  "why": [
   "Il requisito riguarda meno reperibilità, non meno diritti di accesso.",
   "Solo un blocco dell'accesso impedisce a Copilot di trovare i contenuti.",
   "L'indice semantico si può svuotare in modo mirato per ogni sito."
  ],
  "reviewReason": null
 },
 "admin-decide-websearch-001": {
  "product": "Copilot Controls (Copilot Control System)",
  "question": "Scegli tu: quale impostazione per la ricerca web è adatta?",
  "clues": [
   "L'ufficio legale chiede: nessun contenuto web nella modalità Lavoro (Work) di Microsoft Copilot – nella modalità Web e in Copilot Chat la ricerca web va bene.",
   "Il team di ricerca chiede se Researcher potrà ancora cercare sul web dopo la modifica."
  ],
  "answers": [
   "Impostare \"Allow web search in Copilot\" su \"Disattivata in modalità Lavoro, attiva in modalità Web e in Copilot Chat\" – e dire al team che Researcher e Cowork non avranno più la ricerca web",
   "Scegliere la stessa opzione – Researcher mantiene la ricerca web grazie al proprio interruttore",
   "Disattivare le \"esperienze connesse facoltative aggiuntive\" – riguarda solo la ricerca web",
   "Non configurare il criterio e chiedere agli utenti di disattivare da soli l'interruttore Web"
  ],
  "explanation": "Il criterio \"Allow web search in Copilot\" nel Cloud Policy service offre proprio l'opzione \"Disabled in Microsoft Copilot Work mode; Enabled in Web mode and Copilot Chat\". Secondo la documentazione, però, così si disattiva anche la ricerca web in Researcher e Cowork – devi dirlo apertamente al team. Disattivare le esperienze connesse facoltative limiterebbe invece molte altre funzioni di Microsoft 365, e un interruttore lasciato alla scelta degli utenti non garantisce un requisito vincolante.",
  "why": [
   "L'opzione adatta soddisfa il requisito, ma toglie la ricerca web a Researcher e Cowork.",
   "Researcher ignora il criterio dell'amministratore grazie al proprio interruttore.",
   "Le esperienze connesse riguardano solo la ricerca web di Copilot."
  ],
  "reviewReason": null
 },
 "admin-nba-dagreview-001": {
  "product": "SharePoint Advanced Management",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Il report \"Site permissions across your organization\" mostra 40 siti condivisi con \"Tutti tranne gli utenti esterni\". I proprietari dei siti conoscono meglio di chiunque i loro contenuti, e l'operatività deve essere disturbata il meno possibile."
  ],
  "answers": [
   "Avviare una revisione dell'accesso ai siti, così i proprietari verificano e adeguano le autorizzazioni",
   "Eliminare subito tutti i 40 siti",
   "Attivare Restricted SharePoint Search con un elenco di siti consentiti",
   "Ripetere il report ogni mese e per ora non fare nulla"
  ],
  "explanation": "Per una correzione collaborativa la documentazione consiglia la revisione dell'accesso ai siti: i proprietari verificano e aggiornano da sé le autorizzazioni, bilanciando sicurezza e produttività. Per i casi urgenti con contenuti molto sensibili, la misura immediata sarebbe Restricted Access Control. Eliminare i siti o limitarsi a osservare distruggerebbe lavoro o lascerebbe il rischio invariato.",
  "why": [
   "Coinvolgere i proprietari è la via prevista per una pulizia poco invasiva.",
   "Solo un'eliminazione immediata rimuove il rischio con certezza.",
   "Servono un mese di osservazione e più dati prima di agire."
  ],
  "reviewReason": null
 },
 "admin-nba-blueprint-001": {
  "product": "Condivisione eccessiva",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "State avviando l'introduzione di Copilot secondo il piano \"Secure and Govern Microsoft 365 Copilot\". Non c'è ancora una panoramica dei siti e dei contenuti particolarmente a rischio."
  ],
  "answers": [
   "Individuare siti e contenuti ad alto rischio e poi applicare protezioni temporanee per Copilot",
   "Compilare prima i modelli di Compliance Manager per le normative sull'IA",
   "Assegnare licenze Copilot in modo ampio e attendere i riscontri",
   "Nascondere subito tutti i siti con Restricted Content Discovery"
  ],
  "explanation": "Il piano inizia con il pilastro \"Correggere la condivisione eccessiva\": individuare siti e contenuti ad alto rischio, applicare protezioni temporanee per Copilot e poi correggere accessi e autorizzazioni – così l'esposizione cala ancora prima che la pulizia sia completa. Le normative sull'IA arrivano solo nel terzo pilastro. Nascondere tutti i siti in blocco toglierebbe invece a Copilot molte conoscenze utili, invece di ridurre il rischio in modo mirato.",
  "why": [
   "Prima sapere dove si trova il rischio, poi contenerlo in modo mirato.",
   "I modelli normativi vengono sempre prima della pulizia.",
   "Una distribuzione ampia fa emergere i rischi più rapidamente."
  ],
  "reviewReason": null
 },
 "admin-odd-copilotdlp-001": {
  "product": "Microsoft Purview",
  "question": "L'intruso: cosa NON può fare la DLP per Copilot?",
  "clues": [
   "Stai pianificando un criterio DLP per la posizione \"Microsoft Copilot, Copilot Chat e Copilot Cowork\". Tre di queste opzioni esistono, una no."
  ],
  "answers": [
   "Analizzare il contenuto dei file che gli utenti caricano direttamente nel prompt",
   "Bloccare i prompt che contengono tipi di informazioni sensibili",
   "Impedire la ricerca web quando il prompt contiene tipi di informazioni sensibili",
   "Escludere dall'elaborazione file ed e-mail con determinate etichette di riservatezza"
  ],
  "explanation": "La DLP per Copilot può bloccare i prompt con tipi di informazioni sensibili, impedire la ricerca web per tali prompt ed escludere dall'elaborazione file ed e-mail etichettati. Non può però analizzare i file caricati direttamente nel prompt – viene controllato solo il testo digitato. Inserisci questa lacuna nella tua valutazione dei rischi invece di affidarti solo alla DLP.",
  "why": [
   "La DLP non analizza i file caricati, solo il testo del prompt.",
   "La DLP non può influire sulla ricerca web di Copilot.",
   "Le etichette si applicano solo tramite crittografia, non con la DLP."
  ],
  "reviewReason": null
 },
 "admin-myth-containerlabel-001": {
  "product": "Microsoft Purview",
  "question": "Mito o realtà?",
  "clues": [
   "\"Un'etichetta di riservatezza applicata a un team non viene ereditata dai suoi file e messaggi di canale – quando Copilot Chat riassume messaggi di canale di un team etichettato come Riservato, non mostra alcuna etichetta per essi.\""
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "È vero: secondo la documentazione di Purview, le etichette applicate a contenitori come Teams, siti SharePoint o gruppi non vengono ereditate dagli elementi che contengono; Copilot quindi non mostra alcuna etichetta per questi messaggi di canale e non la trasmette ai nuovi contenuti. Un equivoco diffuso è che l'etichetta del contenitore protegga automaticamente tutto ciò che contiene. Per proteggere i singoli file bisogna etichettarli direttamente.",
  "why": [
   "Le etichette dei contenitori proteggono il contenitore, non i singoli elementi.",
   "Le etichette dei contenitori vengono copiate automaticamente su tutti i contenuti dopo 24 ore.",
   "Copilot legge e mostra sempre l'etichetta del sito superiore."
  ],
  "reviewReason": null
 },
 "admin-myth-bingquery-001": {
  "product": "Protezione dei dati",
  "question": "Mito o realtà?",
  "clues": [
   "\"Le query Bing che Copilot Chat ricava dai prompt sono composte solo da poche parole e non sono collegate all'account né all'organizzazione.\""
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Secondo il Supporto Microsoft, le query Bing avviate da Copilot Chat sono composte da poche parole ricavate dal prompt e non sono collegate all'account né all'organizzazione. Prompt, query di ricerca e risposte vengono comunque registrati, così l'IT può consultarli con strumenti di ricerca e audit. Sarebbe quindi sbagliato pensare che a Bing arrivi il prompt completo insieme all'account utente.",
  "why": [
   "Bing riceve solo brevi termini di ricerca, non associati a nessuno.",
   "Bing riceve il prompt completo, nome utente compreso.",
   "Le query di ricerca non vengono registrate da nessuna parte."
  ],
  "reviewReason": null
 },
 "admin-usecase-teamsmeeting-001": {
  "product": "Copilot in Teams",
  "question": "Quale impostazione è la più adatta?",
  "clues": [
   "La direzione vuole usare Copilot nelle riunioni Teams riservate per appunti e attività – ma senza che venga creata una trascrizione o una registrazione."
  ],
  "answers": [
   "Opzione riunione di Copilot \"Solo durante la riunione\"",
   "Opzione Copilot \"Durante e dopo la riunione\" con trascrizione",
   "Disattivare Copilot per queste riunioni",
   "Attivare la trascrizione ed eliminarla dopo la riunione"
  ],
  "explanation": "Con \"Solo durante la riunione\" Copilot crea appunti e attività in tempo reale senza trascrizione né registrazione; al termine, Copilot non è disponibile nel riepilogo. Importante per gli amministratori: a seconda dei criteri di conservazione di Purview, prompt e risposte possono comunque essere conservati e rintracciabili tramite eDiscovery. Disattivare del tutto Copilot impedirebbe invece proprio il supporto desiderato.",
  "why": [
   "Copilot lavora in tempo reale durante la riunione – senza trascrizione.",
   "Copilot funziona nelle riunioni solo con una trascrizione salvata.",
   "Senza trascrizione non c'è nulla che Purview possa conservare."
  ],
  "reviewReason": null
 },
 "admin-usecase-externalmail-001": {
  "product": "Microsoft Purview",
  "question": "Quale controllo è il più adatto?",
  "clues": [
   "Il team di sicurezza teme che le e-mail esterne contengano istruzioni nascoste (prompt injection). Copilot deve basarsi solo su fonti interne – ma gli utenti devono poter continuare a leggere le proprie e-mail."
  ],
  "answers": [
   "Criterio DLP per Copilot con la condizione \"E-mail ricevuta da utenti esterni\"",
   "Regola di trasporto che sposta in quarantena le e-mail esterne",
   "Etichetta di riservatezza \"Esterno\" con crittografia su tutte le e-mail in arrivo",
   "Restricted Content Discovery per le cassette postali"
  ],
  "explanation": "La condizione DLP \"Email is received from > External users\" (in anteprima) esclude dal grounding, dai riassunti e dalle citazioni di Copilot le e-mail di mittenti esterni ai domini accettati – l'accesso dell'utente all'e-mail stessa non cambia. Vengono valutati solo i metadati del mittente, non il contenuto. Una regola di trasporto con quarantena bloccherebbe invece la consegna stessa, e Restricted Content Discovery vale solo per i siti SharePoint.",
  "why": [
   "L'esclusione agisce solo su Copilot, non sulla cassetta postale.",
   "Solo la quarantena impedisce in modo affidabile la prompt injection.",
   "La crittografia rimuove le istruzioni nascoste dalle e-mail."
  ],
  "reviewReason": null
 },
 "admin-tool-connector-001": {
  "product": "Interfaccia di amministrazione di Microsoft 365",
  "question": "Dove intervieni?",
  "clues": [
   "Tramite un connettore arrivano in Copilot Chat dati da una fonte esterna. Copilot non riconosce lì le loro etichette di riservatezza né la crittografia – finché la questione non è chiarita, la fonte deve essere disattivata per gli utenti."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Copilot Chat non riconosce etichette di riservatezza e crittografia dei dati che arrivano da fonti esterne tramite plug-in o connettori. Secondo la documentazione di Purview, questi plug-in si disattivano per gli utenti nell'interfaccia di amministrazione di Microsoft 365 e si scollega la connessione del connettore. Un criterio di Purview qui non servirebbe, perché le etichette di questi dati non vengono proprio riconosciute.",
  "why": [
   "Plug-in e connettori si disattivano nell'interfaccia di amministrazione di Microsoft 365.",
   "Purview riconosce le etichette esterne e le blocca automaticamente.",
   "SharePoint Advanced Management controlla tutte le fonti di dati di Copilot."
  ],
  "reviewReason": null
 },
 "admin-tool-usagetrend-001": {
  "product": "Report sull'utilizzo di Copilot",
  "question": "Dove intervieni?",
  "clues": [
   "La direzione vuole vedere ogni mese come evolvono l'utilizzo di Copilot e l'uso delle licenze, per ridistribuire le licenze – senza valutare singole persone. Un collega propone di analizzare i log di audit."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "La guida all'adozione per gli amministratori IT consiglia di monitorare utilizzo e licenze nel tempo e di ricavarne decisioni su licenze e formazione, senza valutare singole persone – proprio a questo servono il report sull'utilizzo di Copilot e Copilot Analytics. I log di audit di Purview servono invece a sicurezza e conformità; i numeri di utilizzo costruiti su di essi possono differire dai report ufficiali.",
  "why": [
   "Le tendenze di utilizzo e licenze vengono dai report di Copilot, non dal log di audit.",
   "I log di audit sono la fonte ufficiale dei numeri di utilizzo.",
   "Le decisioni sulle licenze si prendono nell'interfaccia di amministrazione di Power Platform."
  ],
  "reviewReason": null
 },
 "admin-tool-promptdlp-001": {
  "product": "Microsoft Purview",
  "question": "Dove intervieni?",
  "clues": [
   "Alcuni dipendenti incollano numeri di carte di credito nei prompt di Copilot. In questi casi Copilot non deve rispondere né usare i dati per il grounding o la ricerca web."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "La prevenzione della perdita dei dati (DLP) di Microsoft Purview protegge le interazioni con Copilot rilevando informazioni sensibili nel prompt e impedendo a Copilot o agli agenti di rispondere, fare grounding o cercare sul web. Disattivare semplicemente la ricerca web nelle impostazioni di Copilot non impedirebbe invece la risposta al prompt sensibile.",
  "why": [
   "La DLP per Copilot rileva i dati sensibili nel prompt e ne blocca l'elaborazione.",
   "I prompt si possono controllare solo togliendo le licenze.",
   "SharePoint Advanced Management controlla il contenuto dei prompt."
  ],
  "reviewReason": null
 },
 "admin-tool-departinguser-001": {
  "product": "Microsoft Purview",
  "question": "Dove intervieni?",
  "clues": [
   "Una dipendente lascia l'azienda e il suo account verrà eliminato. L'ufficio legale chiede che i suoi prompt e le risposte di Copilot restino rintracciabili per un procedimento in corso."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Le interazioni con Copilot sono salvate in una cartella nascosta della cassetta postale di Exchange. Se l'account viene eliminato, finiscono in una cassetta postale inattiva, restano soggette ai criteri di conservazione applicati in precedenza e sono ricercabili con eDiscovery – entrambe le cose si gestiscono in Microsoft Purview. Una modifica delle licenze nell'interfaccia di amministrazione di Microsoft 365 non metterebbe invece al sicuro i dati per il procedimento.",
  "why": [
   "Conservazione ed eDiscovery delle interazioni con Copilot passano da Purview.",
   "I prompt di Copilot sono salvati in SharePoint e protetti lì.",
   "Una licenza che resta assegnata protegge automaticamente i dati."
  ],
  "reviewReason": null
 },
 "admin-tool-rac-001": {
  "product": "SharePoint Advanced Management",
  "question": "Dove intervieni?",
  "clues": [
   "Nel sito del reparto ricerca ci sono cartelle con ereditarietà interrotta e vecchi link di condivisione. A prescindere da questo, solo i membri del gruppo di ricerca devono poter accedere al sito – anche tramite Copilot."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Restricted Access Control (RAC) di SharePoint Advanced Management si imposta a livello di sito: anche se singoli file o cartelle sono condivisi in modo eccessivo, ottengono accesso solo gli utenti dei gruppi consentiti, e Copilot rispetta il criterio. Un criterio DLP di Purview limiterebbe invece solo l'elaborazione da parte di Copilot, non l'accesso al sito.",
  "why": [
   "RAC limita l'accesso al sito a determinati gruppi – e Copilot lo rispetta.",
   "Le etichette di Purview sostituiscono automaticamente i vecchi link di condivisione.",
   "Senza ripulire ogni singola cartella non è possibile alcuna restrizione."
  ],
  "reviewReason": null
 },
 "admin-tool-webtoggle-001": {
  "product": "Formazione",
  "question": "Dove intervieni?",
  "clues": [
   "Un utente segnala che Copilot Chat non fornisce più informazioni web aggiornate. L'organizzazione consente la ricerca web; parlandone emerge che ha cambiato qualcosa nelle impostazioni di personalizzazione."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Se l'organizzazione consente la ricerca web, ogni utente può attivarla o disattivarla da sé in Copilot Chat in Impostazioni > Personalizzazione > Avanzate. Qui basta mostrare all'utente questo interruttore – non serve alcuna misura amministrativa. Solo se l'organizzazione avesse disattivato la ricerca web bisognerebbe modificare il criterio.",
  "why": [
   "L'utente ha disattivato il proprio interruttore della ricerca web.",
   "La ricerca web va abilitata per ogni utente nell'interfaccia di amministrazione.",
   "La licenza Copilot dell'utente è scaduta."
  ],
  "reviewReason": null
 },
 "admin-copilotdashboard-201": {
  "product": "Copilot Analytics",
  "question": "Chi sono?",
  "clues": [
   "Aiuto i dirigenti a rendere visibile il valore dell'IA nel lavoro quotidiano.",
   "Organizzo le mie metriche in preparazione, adozione, impatto e percezione.",
   "Stimo quante ore Copilot ha fatto risparmiare e per impostazione predefinita le converto in un valore a 72 dollari USA all'ora.",
   "Per consultarmi nessuno ha bisogno di una licenza Viva Insights a pagamento né di una licenza Copilot."
  ],
  "answers": [
   "Microsoft Copilot Dashboard (Viva Insights)",
   "Report sull'utilizzo di Copilot",
   "AI Adoption Score",
   "Report di preparazione di Copilot"
  ],
  "explanation": "Il Copilot Dashboard in Viva Insights copre preparazione, adozione, impatto e percezione e, con le «Copilot assisted hours», stima il tempo assistito e il relativo valore economico (tariffa oraria modificabile). Per consultarlo non servono né una licenza Viva Insights a pagamento né una licenza Copilot; le funzionalità visibili dipendono però dal numero di licenze assegnate. Il report sull'utilizzo di Copilot nell'interfaccia di amministrazione mostra invece utenti attivi e con licenza, ma nessuna stima dell'impatto.",
  "why": [
   "Solo il Copilot Dashboard combina l'utilizzo con dati su impatto e percezione e stima le ore assistite.",
   "Il report sull'utilizzo fornisce gli stessi valori economici, solo che si trova nell'interfaccia di amministrazione invece che in Viva Insights.",
   "L'AI Adoption Score converte direttamente i giorni attivi di Copilot in franchi risparmiati."
  ],
  "reviewReason": null
 },
 "admin-advancedreporting-201": {
  "product": "Copilot Analytics",
  "question": "Chi sono?",
  "clues": [
   "Sono pensato per le domande a cui un report standard non risponde.",
   "Offro modelli Power BI preconfigurati e oltre 100 metriche di Copilot.",
   "Se carichi dati aziendali come il valore dei contratti o i tempi di risoluzione dei ticket, li metto in relazione con l'utilizzo di Copilot.",
   "Solo chi ha il ruolo Insights Analyst può creare query personalizzate in me."
  ],
  "answers": [
   "Agent Dashboard",
   "Advanced Reporting in Viva Insights",
   "Microsoft Copilot Dashboard",
   "Report sull'utilizzo di Copilot"
  ],
  "explanation": "Advanced Reporting in Viva Insights fa parte di Copilot Analytics e offre modelli Power BI preconfigurati, oltre 100 metriche di Copilot e il caricamento di dati aziendali, ad esempio per il Copilot business impact report. Solo il ruolo Insights Analyst può creare query personalizzate. Il Copilot Dashboard fornisce invece analisi pronte, ma nessuna query liberamente personalizzabile con le tue metriche aziendali.",
  "why": [
   "Advanced Reporting combina metriche di Copilot liberamente selezionabili con dati aziendali caricati.",
   "Il Copilot Dashboard consente a tutti i manager di creare qualsiasi query Power BI.",
   "Il report sull'utilizzo importa le metriche aziendali direttamente dal CRM."
  ],
  "reviewReason": null
 },
 "admin-consumptiondashboard-201": {
  "product": "Copilot Analytics",
  "question": "Chi sono?",
  "clues": [
   "Mi interessa meno quanto spesso qualcuno usa Copilot e più quanto costa.",
   "Mostro come vengono consumati i Copilot Credits tra agenti, servizi e utenti.",
   "Rendo visibile quali team fanno crescere i consumi.",
   "Ti avviso degli utenti e dei criteri di spesa che stanno per raggiungere il loro limite."
  ],
  "answers": [
   "AI Adoption Score",
   "Report di preparazione di Copilot",
   "Consumption Dashboard",
   "Agent Dashboard"
  ],
  "explanation": "Il Consumption Dashboard di Copilot Analytics mostra come vengono consumati i Copilot Credits tra agenti, servizi e utenti ed evidenzia utenti e criteri di spesa vicini al limite. Vi accedono gli Insights Analyst con accesso globale, i manager e gli amministratori globali. L'Agent Dashboard mostra invece come gli agenti vengono usati e adottati – non in primo luogo i costi.",
  "why": [
   "Il Consumption Dashboard è focalizzato sul consumo di Copilot Credits e sui limiti di spesa in avvicinamento.",
   "L'Agent Dashboard è il punto centrale per monitorare i limiti di spesa per utente.",
   "Il report di preparazione mostra quali team consumano più crediti."
  ],
  "reviewReason": null
 },
 "admin-champions-201": {
  "product": "Copilot Champions",
  "question": "Chi sono?",
  "clues": [
   "Non sono né uno strumento né un'impostazione dell'interfaccia di amministrazione.",
   "Unisco competenze tecniche e capacità di relazione.",
   "Alleggerisco il team di progetto principale e do feedback al team di progetto e agli sponsor.",
   "Microsoft mi offre una community dedicata con accesso a esperti – e non mi serve una laurea in informatica."
  ],
  "answers": [
   "AI Administrator",
   "Copilot Success Kit",
   "Helpdesk",
   "Copilot Champions"
  ],
  "explanation": "I Champions promuovono coinvolgimento e cambiamento unendo competenze tecniche e capacità di relazione, aiutando i colleghi e dando feedback al team di progetto. Tramite la Microsoft Champions Community accedono a esperti e materiali; non serve una laurea in informatica. L'AI Administrator è invece un ruolo amministrativo per le impostazioni – non una rete di promotori nei team.",
  "why": [
   "I Champions sono persone che portano avanti l'adozione nei loro team e alleggeriscono il team di progetto.",
   "L'AI Administrator si assume automaticamente questo compito appena ha i diritti su Copilot.",
   "Il Success Kit è una community con accesso diretto agli esperti Microsoft."
  ],
  "reviewReason": null
 },
 "admin-successkit-201": {
  "product": "Copilot Success Kit",
  "question": "Chi sono?",
  "clues": [
   "Sono un pacchetto da scaricare, non un portale.",
   "Per i professionisti IT contengo una guida alla preparazione tecnica.",
   "Per la formazione porto uno User Enablement Guide e una checklist per la pianificazione dell'adozione.",
   "Contengo perfino una guida all'assegnazione delle licenze."
  ],
  "answers": [
   "Copilot Success Kit",
   "Agent Success Kit",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery"
  ],
  "explanation": "Il Copilot Success Kit su adoption.microsoft.com raccoglie risorse per ruolo: Technical Readiness Guide e guida all'assegnazione delle licenze per l'IT, User Enablement Guide e checklist per la pianificazione dell'adozione per la formazione. L'Agent Success Kit si concentra invece sulla preparazione agli agenti. La Scenario Library è una raccolta interattiva di casi d'uso, non un pacchetto di rollout.",
  "why": [
   "Il Success Kit riunisce guide per preparazione tecnica, formazione, pianificazione dell'adozione e assegnazione delle licenze.",
   "L'Agent Success Kit è l'unico posto con una guida all'assegnazione delle licenze.",
   "La Prompt Gallery contiene la checklist per la pianificazione dell'adozione."
  ],
  "reviewReason": null
 },
 "admin-scenariolibrary-201": {
  "product": "Microsoft Scenario Library",
  "question": "Chi sono?",
  "clues": [
   "Offro ispirazione invece di impostazioni.",
   "Mi consulti per funzione – ad esempio finanza, risorse umane o ufficio legale.",
   "Settori come sanità, industria manifatturiera o pubblica amministrazione hanno da me sezioni dedicate.",
   "Da scaricare offro kit di scenari per funzione e guide «Day in the Life»."
  ],
  "answers": [
   "Microsoft Copilot Dashboard",
   "Microsoft Scenario Library",
   "Copilot Prompt Gallery",
   "Copilot Success Kit"
  ],
  "explanation": "La Microsoft Scenario Library su adoption.microsoft.com aiuta a tradurre l'IA in scenari aziendali concreti: filtri per funzione o settore e scarichi kit di scenari, guide agli scenari e guide «Day in the Life». La Prompt Gallery offre invece singoli prompt pronti all'uso, ma nessuno scenario elaborato per settore.",
  "why": [
   "La Scenario Library ordina gli scenari di IA per funzione e settore e offre download relativi.",
   "La Prompt Gallery è organizzata per settori come manifattura o sanità.",
   "Il Copilot Dashboard suggerisce scenari adatti per ogni settore."
  ],
  "reviewReason": null
 },
 "admin-envrouting-201": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Chi sono?",
  "clues": [
   "Sono una funzionalità di governance premium dell'interfaccia di amministrazione di Power Platform.",
   "Faccio in modo che non tutti i maker costruiscano più nell'ambiente predefinito.",
   "Grazie a me, chi apre Copilot Studio, Power Apps o Power Automate arriva nel proprio ambiente di sviluppo.",
   "I miei ambienti sono gestiti e all'inizio consentono la condivisione con al massimo cinque persone, senza gruppi di sicurezza."
  ],
  "answers": [
   "Criteri dei dati (DLP)",
   "Registro degli agenti",
   "Routing degli ambienti",
   "Gruppi di ambienti"
  ],
  "explanation": "Il routing degli ambienti indirizza automaticamente i maker, nuovi o esistenti, che aprono Copilot Studio, Power Apps o Power Automate verso un ambiente di sviluppo personale e gestito invece che nell'ambiente predefinito. Questo è preconfigurato con limiti di condivisione (nessun gruppo di sicurezza, cinque persone) e può essere assegnato direttamente a un gruppo di ambienti. I gruppi di ambienti da soli organizzano e regolano gli ambienti, ma non mandano automaticamente nessuno in uno spazio proprio.",
  "why": [
   "Il routing degli ambienti manda automaticamente i maker nei propri ambienti di sviluppo gestiti.",
   "I gruppi di ambienti creano automaticamente un ambiente separato per ogni maker.",
   "I criteri dei dati determinano in quale ambiente arriva un maker."
  ],
  "reviewReason": null
 },
 "admin-agent365-201": {
  "product": "Agent 365",
  "question": "Chi sono?",
  "clues": [
   "Sono una piattaforma per avere una panoramica degli agenti IA, non un singolo report.",
   "Mi baso su quattro pilastri: gestione, governance, sicurezza e valore aziendale.",
   "Mostro agenti di Microsoft, dei partner e dei tuoi team – anche quelli creati su altre piattaforme.",
   "Sono concesso in licenza per utente; almeno una persona deve avere una licenza idonea perché io possa essere attivato."
  ],
  "answers": [
   "Copilot Studio",
   "Microsoft Purview",
   "Agent Store",
   "Microsoft Agent 365"
  ],
  "explanation": "Microsoft Agent 365 offre una visione comune di tutti gli agenti dell'organizzazione – che provengano da Microsoft, dai partner o dai tuoi team – e si basa su gestione, governance, sicurezza e valore aziendale. È concesso in licenza per utente; almeno un utente deve avere una licenza Agent 365 idonea. Copilot Studio è invece uno strumento per creare agenti, e nell'Agent Store gli utenti trovano e installano agenti.",
  "why": [
   "Agent 365 è la piattaforma complessiva per gestire, governare e proteggere tutti gli agenti e vederne il valore.",
   "Copilot Studio mostra anche gli agenti creati su altre piattaforme, con i relativi rischi.",
   "L'Agent Store è lo strumento amministrativo per governance e sicurezza."
  ],
  "reviewReason": null
 },
 "admin-pilotkit-201": {
  "product": "Misure di adozione",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "La prossima settimana parte il primo gruppo pilota di Copilot. Finora esiste solo un elenco Excel di chi riceve una licenza."
  ],
  "answers": [
   "Creare un pacchetto di distribuzione con controlli preliminari, assegnazione graduale delle licenze, test sulla protezione dei dati, guida per l'helpdesk, passaggio di consegne ai Champions e criteri go/no-go",
   "Assegnare una licenza a tutti i dipendenti contemporaneamente, così nessuno è svantaggiato",
   "Avviare semplicemente il pilota ed eseguire i test sulla protezione dei dati solo in caso di reclami",
   "Rinunciare ai criteri di successo, perché il valore dell'IA tanto non si può misurare"
  ],
  "explanation": "La pagina per gli amministratori IT su adoption.microsoft.com raccomanda per l'implementazione un pacchetto di distribuzione passo dopo passo: controlli preliminari, assegnazione graduale delle licenze, test sulla protezione dei dati, guida per l'helpdesk, passaggio di consegne ai Champions e criteri go/no-go chiari – ogni attività con un responsabile. Un semplice elenco di licenze copre solo una piccola parte. Assegnare le licenze a tutti in una volta comprometterebbe invece un rollout controllato e graduale.",
  "why": [
   "Oltre alle licenze, un pilota ha bisogno di test, supporto, Champions e criteri decisionali chiari.",
   "Un pilota è più equo se tutti partono contemporaneamente.",
   "I test sulla protezione dei dati valgono la pena solo quando viene segnalato un problema."
  ],
  "reviewReason": null
 },
 "admin-deploytracking-201": {
  "product": "Misure di adozione",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Dopo tre mesi di rollout, la direzione vuole sapere se acquistare altre licenze. Un caposquadra propone di elencare per nome i dipendenti che usano poco Copilot."
  ],
  "answers": [
   "Revocare subito tutte le licenze inutilizzate e fermare il rollout",
   "Valutare nel tempo utilizzo, licenze, supporto e governance e ricavarne raccomandazioni su licenze e formazione – senza valutare le singole persone",
   "Inviare a tutti i capisquadra una classifica nominativa di chi usa poco Copilot",
   "Contare i prompt per persona dal log di controllo di Purview e usarli come indicatore di prestazione"
  ],
  "explanation": "Adoption.microsoft.com raccomanda di monitorare la distribuzione nel tempo tramite utilizzo, licenze, supporto e governance, per capire cosa funziona e dove restano lacune – e di ricavarne decisioni su licenze e formazione senza valutare le singole persone. Una classifica nominativa farebbe esattamente questo e costerebbe fiducia. Anche contare i prompt per persona sarebbe una valutazione delle prestazioni anziché una base decisionale per il rollout.",
  "why": [
   "Decidi su licenze e formazione in base a tendenze e lacune, non valutando le singole persone.",
   "Le classifiche nominative motivano più in fretta e sono il metodo raccomandato.",
   "Le licenze inutilizzate dimostrano che Copilot ha fallito."
  ],
  "reviewReason": null
 },
 "admin-community-201": {
  "product": "Copilot Champions",
  "question": "Qual è il prossimo passo sensato?",
  "clues": [
   "Dopo il lancio emergono molte domande e i buoni esempi si perdono nelle chat private. La tua organizzazione usa già Viva Engage."
  ],
  "answers": [
   "Inviare un unico messaggio dell'organizzazione con un link alla documentazione e chiudere l'argomento",
   "Acquistare altre licenze così più persone possono fare domande",
   "Creare una community di adozione con il modello di community Copilot in Viva Engage e raccogliere e condividere lì le storie di successo",
   "Introdurre un sistema di ticket separato solo per le domande su Copilot"
  ],
  "explanation": "La pagina dei Champions su adoption.microsoft.com raccomanda una community di apprendimento: genera entusiasmo, rende condivisibili le conoscenze e sostiene i futuri Champions. Per le aziende che usano Viva Engage è consigliato il modello di community Copilot; le organizzazioni più piccole possono usare anche Teams. Un singolo messaggio o un sistema di ticket risponde sì a domande isolate, ma non crea uno scambio duraturo.",
  "why": [
   "Una community raccoglie domande e storie di successo e mantiene vivo l'apprendimento.",
   "Un sistema di ticket sostituisce una community perché ogni domanda riceve una risposta individuale.",
   "Basta un solo messaggio perché gli utenti studiano la documentazione da soli."
  ],
  "reviewReason": null
 },
 "admin-sentiment-201": {
  "product": "Copilot Analytics",
  "question": "Scegli tu: come porti la percezione dei dipendenti su Copilot nel Copilot Dashboard?",
  "clues": [
   "Oltre ai dati di utilizzo, la direzione vuole vedere come i dipendenti vivono l'impatto di Copilot – nello stesso posto delle altre analisi su Copilot."
  ],
  "answers": [
   "Un modulo Forms i cui risultati vengono distribuiti via e-mail",
   "Filtrare il report sull'utilizzo di Copilot per prompt per utente",
   "Usare il numero di utenti attivi giornalieri come indicatore della percezione",
   "Un sondaggio Viva Pulse che confluisce nel Microsoft Copilot Dashboard"
  ],
  "explanation": "Secondo il Supporto Microsoft, Viva Pulse è integrato con il Microsoft Copilot Dashboard affinché i dirigenti vedano come Copilot influisce sul personale; il dashboard stesso fornisce analisi rispettose della privacy sull'impatto sulle attività lavorative chiave. Un modulo separato raccoglie sì opinioni, ma queste non finiscono accanto alle analisi del dashboard. I dati di utilizzo come utenti attivi o prompt dicono poco su come le persone percepiscono il valore.",
  "why": [
   "Viva Pulse è collegato al Copilot Dashboard e porta la percezione dove la direzione guarda già.",
   "Un modulo Forms confluisce automaticamente nel Copilot Dashboard.",
   "Molti prompt dimostrano che i dipendenti sono soddisfatti."
  ],
  "reviewReason": null
 },
 "admin-payg-201": {
  "product": "Copilot Chat",
  "question": "Scegli tu: cosa ti serve perché i dipendenti senza licenza Copilot possano usare questo agente?",
  "clues": [
   "Copilot Chat è disponibile per tutti. Un agente deve rispondere a domande sulle direttive HR archiviate in un sito SharePoint interno – anche per i dipendenti senza licenza Copilot."
  ],
  "answers": [
   "Configurare la fatturazione a consumo (pay-as-you-go) affinché l'utilizzo di questi agenti venga addebitato",
   "Niente – tutti gli agenti sono inclusi in Copilot Chat senza costi aggiuntivi",
   "Pubblicare l'agente solo in Teams, così non ci sono costi",
   "Creare un criterio DLP nell'interfaccia di amministrazione di Power Platform"
  ],
  "explanation": "Gli agenti basati solo su istruzioni e siti web pubblici sono inclusi in Copilot Chat. Gli agenti che usano dati condivisi del tenant come SharePoint vengono fatturati a consumo per gli utenti senza licenza Copilot e sono disattivati per impostazione predefinita; per questo configuri il pay-as-you-go nell'interfaccia di amministrazione di Microsoft 365 o in quella di Power Platform. Un criterio DLP regola invece i connettori, non la fatturazione.",
  "why": [
   "Gli agenti con dati del tenant come SharePoint sono utilizzabili dagli utenti senza licenza Copilot solo con fatturazione a consumo.",
   "Tutti gli agenti di Copilot Chat sono gratuiti indipendentemente dalle fonti dati.",
   "Il canale di pubblicazione determina se un agente ha un costo."
  ],
  "reviewReason": null
 },
 "admin-frontier-201": {
  "product": "Interfaccia di amministrazione di Microsoft 365",
  "question": "Quale impostazione è la più adatta?",
  "clues": [
   "Un team innovazione di 30 persone deve testare presto le nuove funzionalità in anteprima di Copilot. Il resto dell'organizzazione non deve ancora vederle."
  ],
  "answers": [
   "Creare un gruppo di ambienti nell'interfaccia di amministrazione di Power Platform",
   "Abilitare Copilot Frontier per un gruppo nelle impostazioni di Copilot",
   "Consentire a tutti gli acquisti self-service di Copilot",
   "Aggiungere Copilot Chat in tutte le app di Microsoft 365"
  ],
  "explanation": "In Copilot > Impostazioni nell'interfaccia di amministrazione di Microsoft 365, con «Copilot Frontier» scegli quali utenti o gruppi ottengono l'accesso alle funzionalità in anteprima idonee (in anteprima) – ideale per un piccolo gruppo di test. Gli acquisti self-service controllano invece solo se gli utenti possono acquistare da soli licenze o versioni di prova. Un gruppo di ambienti agisce solo sugli ambienti Power Platform, non su Copilot in Microsoft 365.",
  "why": [
   "Copilot Frontier sblocca le funzionalità in anteprima in modo mirato per utenti o gruppi selezionati.",
   "Gli acquisti self-service danno automaticamente accesso alle anteprime.",
   "Aggiungere Copilot Chat attiva nuove funzionalità in anteprima."
  ],
  "reviewReason": null
 },
 "admin-agentkit-201": {
  "product": "Agent Success Kit",
  "question": "Quale offerta di adoption.microsoft.com è la più adatta?",
  "clues": [
   "Vuoi preparare il tuo tenant agli agenti e mettere i dipendenti in grado di creare e usare agenti – incluse informazioni su controlli amministrativi, modelli di licenza e pagamento e modelli di e-mail di onboarding."
  ],
  "answers": [
   "Microsoft Scenario Library",
   "Microsoft Champions Community",
   "Agent Success Kit",
   "Copilot Prompt Gallery"
  ],
  "explanation": "L'Agent Success Kit su adoption.microsoft.com è fatto proprio per questo: prepara il tenant agli agenti e mette gli utenti in grado di crearli e usarli – con un IT controls guide, informazioni su licenze e metodi di pagamento, materiale formativo e modelli di e-mail di onboarding. Una raccolta di prompt o una libreria di scenari fornisce invece idee d'uso, ma nessuna informazione su controlli amministrativi o fatturazione.",
  "why": [
   "L'Agent Success Kit unisce controlli amministrativi, informazioni su licenze e pagamenti e materiale formativo.",
   "La Prompt Gallery contiene un IT controls guide per gli agenti.",
   "La Champions Community fornisce modelli di pagamento per gli agenti."
  ],
  "reviewReason": null
 },
 "admin-scoremyth-201": {
  "product": "AI Adoption Score",
  "question": "Mito o realtà?",
  "clues": [
   "«Un AI adoption score di 50 significa che metà degli utenti con licenza usa Copilot regolarmente.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "L'AI adoption score è una media: ogni utente con licenza ottiene un valore dato dai giorni attivi negli ultimi 28 giorni diviso 12, e il punteggio del tenant è la media di tutti. Un punteggio di 50 significa quindi che gli utenti con licenza sono attivi in media 6 giorni su 28 (circa 1,5 giorni a settimana). Lo stesso valore può risultare se tutti usano Copilot un po' e nessuno regolarmente – non è una quota di utenti regolari.",
  "why": [
   "Il punteggio fa la media dei progressi di tutti gli utenti con licenza verso tre giorni attivi a settimana.",
   "Il punteggio conta solo gli utenti che hanno raggiunto la soglia dei tre giorni.",
   "Il punteggio indica la quota di utenti con almeno un prompt."
  ],
  "reviewReason": null
 },
 "admin-coworkbilling-201": {
  "product": "Copilot Cowork",
  "question": "Mito o realtà?",
  "clues": [
   "«Per Copilot Cowork non basta una licenza Microsoft Copilot: l'utilizzo viene inoltre fatturato a consumo tramite Copilot Credits.»"
  ],
  "answers": [
   "Mito",
   "Fatto"
  ],
  "explanation": "Secondo la pagina Copilot su adoption.microsoft.com, Cowork è disponibile per account aziendali e scolastici con licenza Microsoft Copilot e fatturazione a consumo; l'utilizzo viene addebitato in Copilot Credits e la disponibilità varia in base all'organizzazione e alla regione. Un'idea sbagliata diffusa è che Cowork sia semplicemente incluso nella licenza Copilot – chi lo introduce deve quindi pianificare anche budget e controlli dei costi. Copilot Chat è invece già utilizzabile con una licenza Microsoft 365.",
  "why": [
   "Oltre alla licenza Copilot, Cowork richiede una fatturazione a consumo tramite Copilot Credits.",
   "Come Copilot Chat, Cowork è incluso in ogni licenza Microsoft 365 senza costi aggiuntivi.",
   "I Copilot Credits riguardano solo gli agenti di Copilot Studio, non Cowork."
  ],
  "reviewReason": null
 },
 "admin-championcharter-201": {
  "product": "Copilot Champions",
  "question": "L'intruso: quale attività non fa parte del ruolo di un Champion di Copilot?",
  "clues": [
   "Stai scrivendo una descrizione di ruolo di una pagina per i tuoi Champions. Tre attività ne fanno parte, una è esplicitamente esclusa."
  ],
  "answers": [
   "Concedere le approvazioni di sicurezza e conformità",
   "Dare l'esempio di un uso responsabile di Copilot",
   "Condividere esempi pratici e prompt riutilizzabili",
   "Raccogliere feedback e mettere in contatto i colleghi con le risorse"
  ],
  "explanation": "Secondo adoption.microsoft.com, tra i compiti dei Champions rientrano dare l'esempio di un uso responsabile, condividere esempi di flussi di lavoro, raccogliere feedback e mettere in contatto i colleghi con le risorse. Sono esplicitamente esclusi il supporto IT, le licenze, le approvazioni di sicurezza e conformità, la formazione formale e la strategia di adozione – i Champions integrano questi team invece di sostituirli. La descrizione del ruolo dovrebbe quindi prevedere anche percorsi di escalation per questi temi.",
  "why": [
   "Le approvazioni di sicurezza e conformità sono fuori dal ruolo di Champion.",
   "Condividere prompt non è compito dei Champions, ma solo dell'IT.",
   "Raccogliere feedback è compito del team licenze, non dei Champions."
  ],
  "reviewReason": null
 },
 "admin-sharinglimits-201": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Allarme governance: qual è il problema e come lo risolvi?",
  "clues": [
   "Negli ambienti di sviluppo dei reparti, i maker condividono agenti Copilot Studio non finiti, che richiedono l'accesso, con interi gruppi di sicurezza."
  ],
  "answers": [
   "Mancano le etichette di riservatezza – crittografare gli agenti con Purview",
   "Mancano licenze – revocare ai maker la licenza Copilot Studio",
   "Mancano limiti di condivisione – nei Managed Environments (o tramite un gruppo di ambienti) limitare la condivisione alle singole persone e il numero di visualizzatori",
   "Manca un criterio dei dati – bloccare tutti i connettori in questi ambienti"
  ],
  "explanation": "I limiti di condivisione per gli agenti si configurano come controllo dei Managed Environments nell'interfaccia di amministrazione di Power Platform – per singolo ambiente o su larga scala tramite gruppi di ambienti e regole. Con «Condividi solo con singole persone» la condivisione con gruppi di sicurezza è bloccata e puoi limitare il numero di visualizzatori. Le regole si applicano alla condivisione successiva (fino a un'ora di ritardo), ma non revocano gli accessi esistenti e valgono solo per gli agenti con autenticazione. Un criterio dei dati regola invece i connettori, non la cerchia dei destinatari.",
  "why": [
   "Il rischio sta nella condivisione troppo ampia – i limiti di condivisione dei Managed Environments agiscono proprio lì.",
   "Bloccare tutti i connettori impedisce di condividere gli agenti.",
   "Le etichette di riservatezza limitano con quante persone si può condividere un agente."
  ],
  "reviewReason": null
 },
 "admin-ownerless-201": {
  "product": "Agent 365",
  "question": "Allarme governance: qual è il problema e come procedi?",
  "clues": [
   "Dopo una riorganizzazione sono stati eliminati molti account utente. Da allora restano disponibili decine di agenti condivisi di cui nessuno è più responsabile."
  ],
  "answers": [
   "Manca un criterio dei dati – bloccare i connettori degli agenti nell'interfaccia di amministrazione di Power Platform",
   "Utilizzo troppo basso – inviare un messaggio dell'organizzazione su questi agenti",
   "Problema di licenze – riassegnare una licenza agli account eliminati",
   "Agenti senza proprietario – filtrarli tramite «Agenti senza proprietario» nel registro degli agenti, verificarli e bloccarli o eliminarli"
  ],
  "explanation": "Gli agenti condivisi restano senza proprietario quando l'account del loro creatore viene eliminato. Il registro degli agenti nell'interfaccia di amministrazione di Microsoft 365 conta gli agenti senza proprietario, li filtra con un clic e consente poi di bloccarli o eliminarli. Un messaggio dell'organizzazione ne favorirebbe addirittura l'uso invece di risolvere il problema di responsabilità.",
  "why": [
   "Gli agenti senza proprietario sono un rischio di governance che il registro degli agenti evidenzia in modo mirato.",
   "Gli agenti senza proprietario scompaiono automaticamente appena l'account viene eliminato.",
   "Riassegnare licenze ad account eliminati li rende di nuovo proprietari validi."
  ],
  "reviewReason": null
 },
 "admin-selfservice-201": {
  "product": "Interfaccia di amministrazione di Microsoft 365",
  "question": "Da dove parti?",
  "clues": [
   "I dipendenti acquistano da soli licenze Copilot tramite self-service. D'ora in poi devono essere possibili solo le versioni di prova, niente acquisti."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "In Copilot > Impostazioni > Accesso utenti nell'interfaccia di amministrazione di Microsoft 365 controlli gli acquisti self-service di Microsoft Copilot: consentire prove e acquisti, consentire solo le prove o impedire del tutto il self-service. Per farlo basta un ruolo amministrativo adeguato come AI Administrator. Purview o l'interfaccia di amministrazione di Power Platform non hanno nulla a che fare con gli acquisti di licenze da parte degli utenti.",
  "why": [
   "Gli acquisti self-service sono un'impostazione di Copilot nell'interfaccia di amministrazione di Microsoft 365.",
   "Gli acquisti di licenze si bloccano tramite criteri dei dati nell'interfaccia di amministrazione di Power Platform.",
   "Si può risolvere solo con una formazione sul processo delle licenze."
  ],
  "reviewReason": null
 },
 "admin-auditkpi-201": {
  "product": "Report sull'utilizzo di Copilot",
  "question": "Da dove parti?",
  "clues": [
   "Il team di sicurezza propone di calcolare i KPI di adozione per la direzione dal log di controllo di Purview – ad esempio prompt e utenti attivi al mese."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Microsoft sottolinea espressamente che i dati del log di controllo servono a sicurezza e conformità e non come base per i report sull'utilizzo; metriche costruite in proprio, come il numero di prompt o di utenti attivi, possono discostarsi dai valori ufficiali. Per dati di utilizzo affidabili usa il report sull'utilizzo di Copilot nell'interfaccia di amministrazione di Microsoft 365 o il Copilot Dashboard in Viva Insights. Purview resta lo strumento giusto per audit ed eDiscovery – non per i KPI di adozione.",
  "why": [
   "I dati di utilizzo ufficiali provengono dal report sull'utilizzo o dal Copilot Dashboard, non dai log di controllo.",
   "Il log di controllo è la fonte più precisa per i KPI di adozione perché contiene ogni interazione.",
   "SharePoint Advanced Management fornisce il numero mensile di prompt."
  ],
  "reviewReason": null
 },
 "admin-envgroups-201": {
  "product": "Interfaccia di amministrazione di Power Platform",
  "question": "Da dove parti?",
  "clues": [
   "Gli stessi limiti di condivisione e le stesse impostazioni di IA devono valere per 40 ambienti di reparto – definiti centralmente e non modificabili dagli amministratori locali."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "I gruppi di ambienti nell'interfaccia di amministrazione di Power Platform raggruppano ambienti gestiti come cartelle; le regole di gruppo pubblicate, ad esempio su condivisione o funzionalità di IA, valgono per tutti i membri e sono di sola lettura a livello locale. Le eccezioni per singolo ambiente al momento non sono possibili, e possono essere membri solo ambienti gestiti. L'interfaccia di amministrazione di Microsoft 365 controlla invece le impostazioni di Copilot e degli agenti in Microsoft 365, non gli ambienti Power Platform.",
  "why": [
   "I gruppi di ambienti con regole pubblicate impostano i valori centralmente e li bloccano localmente.",
   "Le impostazioni di Copilot nell'interfaccia di amministrazione di Microsoft 365 valgono automaticamente per tutti gli ambienti Power Platform.",
   "I criteri di Purview definiscono i limiti di condivisione degli ambienti."
  ],
  "reviewReason": null
 },
 "admin-agentaudit-201": {
  "product": "Microsoft Purview",
  "question": "Da dove parti?",
  "clues": [
   "L'audit interno richiede che le attività degli agenti nel tenant vengano registrate in modo tracciabile, così da essere pronti per i controlli."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "In Microsoft Agent 365, Microsoft Purview si occupa della parte di governance che registra l'attività degli agenti, così l'organizzazione è pronta per gli audit; Purview aiuta inoltre a prevenire la condivisione eccessiva e la fuga di dati da parte degli agenti. Il registro degli agenti nell'interfaccia di amministrazione di Microsoft 365 mostra proprietà, utilizzo e rischi, ma non è un log di controllo. I report sull'utilizzo contano l'attività, ma non forniscono una prova verificabile.",
  "why": [
   "Purview registra l'attività degli agenti per gli audit.",
   "Il report sull'utilizzo è un log verificabile di tutte le azioni degli agenti.",
   "L'interfaccia di amministrazione di Power Platform registra tutti gli agenti di Microsoft 365 per l'audit."
  ],
  "reviewReason": null
 },
 "admin-satisfaction-201": {
  "product": "Copilot Analytics",
  "question": "Da dove parti?",
  "clues": [
   "Nel Copilot Dashboard il reparto finanze mostra un utilizzo elevato ma un tasso di soddisfazione basso (pollice su/giù). Licenze e impostazioni sono corrette."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Secondo la documentazione del Copilot Dashboard, un utilizzo elevato con bassa soddisfazione indica che i dipendenti usano attivamente Copilot ma incontrano difficoltà – un caso di formazione mirata per questo gruppo. Il tasso di soddisfazione compare solo con almeno 30 feedback da almeno cinque persone in 28 giorni. Una nuova impostazione nell'interfaccia di amministrazione non risolverebbe nulla, perché tecnicamente è tutto corretto.",
  "why": [
   "Un utilizzo elevato con bassa soddisfazione segnala difficoltà d'uso – quindi formazione invece di configurazione.",
   "Una bassa soddisfazione significa che un'impostazione di Copilot è configurata male.",
   "Purview deve verificare se le risposte contengono dati riservati."
  ],
  "reviewReason": null
 },
 "admin-chatenable-201": {
  "product": "Copilot Chat",
  "question": "Da dove parti?",
  "clues": [
   "Copilot Chat è disponibile per tutti da settimane ed è aggiunto nelle app, ma viene usato pochissimo. Molti non sanno per cosa usarlo."
  ],
  "answers": [
   "Interfaccia di amministrazione di Microsoft 365 – impostazioni e licenze",
   "Report sull'utilizzo di Copilot / Copilot Analytics",
   "Interfaccia di amministrazione di Power Platform",
   "Microsoft Purview",
   "SharePoint Advanced Management",
   "Nessuna misura amministrativa – formazione"
  ],
  "explanation": "Quando la tecnica funziona, di solito manca la formazione. Il Copilot Chat Success Kit su adoption.microsoft.com fornisce modelli di e-mail di onboarding, un kit per formatori, un volantino «4 steps to adoption» e scenari per funzione come finanza, HR o vendite. Altre impostazioni nell'interfaccia di amministrazione non colmerebbero invece la lacuna di conoscenze.",
  "why": [
   "L'ostacolo è la scarsa conoscenza dei casi d'uso – onboarding, formazione e scenari aiutano proprio lì.",
   "Copilot Chat deve essere abilitato anche in Purview.",
   "Senza licenza Copilot, Copilot Chat non può essere usato affatto."
  ],
  "reviewReason": null
 }
};
