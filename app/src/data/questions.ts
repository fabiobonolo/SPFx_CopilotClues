// Question Registry – geprüfte Lernfragen für "Copilot Clues: Who am AI?"
// Jede Frage trägt Zielgruppe, Modus, Themenfamilie, Kompetenz, Quelle und Gültigkeit.
// Der Katalog ist deutsch; Übersetzungen liegen in src/i18n/questions und werden nur für die Anzeige verwendet.

import { m, type Msg } from "@/lib/i18n";
import { EXTRA_QUESTIONS } from "./questions-extra";

export type Role = "enduser" | "maker" | "admin";
export type RoleChoice = Role | "mixed";
export type Mode = "who-am-i" | "use-case" | "tool-or-task";
export type ModeChoice = Mode | "mission";
export type Family =
  | "ask-find"
  | "create-edit"
  | "plan-execute"
  | "build-extend"
  | "govern-measure"
  | "prompt-trust";
export type Skill =
  | "tool-selection"
  | "use-case-design"
  | "prompting"
  | "data-grounding"
  | "agent-knowledge"
  | "governance"
  | "adoption";
export type ChallengeType =
  | "Wer bin ich?"
  | "Use-Case Match"
  | "Entscheide dich"
  | "Odd One Out"
  | "Governance Alarm"
  | "Prompt Repair"
  | "Escalation Path"
  | "Myth or Fact"
  | "Build or Buy"
  | "Next Best Action";
export type QuestionStatus = "approved" | "review" | "draft" | "retired";

export interface Question {
  id: string;
  status: QuestionStatus;
  audience: Role[];
  mode: Mode;
  type: ChallengeType;
  category: Family;
  product: string;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  question: string;
  clues: string[];
  answers: string[];
  correctAnswer: string;
  explanation: string;
  /** [korrekte Begründung, falsche Begründung, falsche Begründung] */
  why: [string, string, string];
  sourceUrl: string;
  sourceLastChecked: string;
  validUntil: string;
  reviewReason: string | null;
  developerContent: boolean;
  preview?: boolean;
}

export const ROLES: Record<RoleChoice, { label: Msg; focus: Msg }> = {
  enduser: {
    label: m("Endanwender", "End user", "Utilisateur final", "Utente finale"),
    focus: m(
      "Persönliche Produktivität, Informationssuche, Erstellen von Inhalten und alltägliche Aufgaben",
      "Personal productivity, finding information, creating content and everyday tasks",
      "Productivité personnelle, recherche d'informations, création de contenu et tâches quotidiennes",
      "Produttività personale, ricerca di informazioni, creazione di contenuti e attività quotidiane",
    ),
  },
  maker: {
    label: m("Ersteller", "Maker", "Créateur", "Creatore"),
    focus: m(
      "Agents, Arbeitsabläufe, Wissensquellen, Werkzeuge und Automatisierung – ohne Programmierung",
      "Agents, workflows, knowledge sources, tools and automation – no coding required",
      "Agents, flux de travail, sources de connaissances, outils et automatisation – sans programmation",
      "Agenti, flussi di lavoro, fonti di conoscenza, strumenti e automazione – senza programmazione",
    ),
  },
  admin: {
    label: m("Administrator", "Administrator", "Administrateur", "Amministratore"),
    focus: m(
      "Bereitstellung, Steuerung, Sicherheit, Einführung, Auswertungen und Kontrolle",
      "Deployment, governance, security, adoption, analytics and control",
      "Déploiement, gouvernance, sécurité, adoption, analyses et contrôle",
      "Distribuzione, governance, sicurezza, adozione, analisi e controllo",
    ),
  },
  mixed: {
    label: m("Gemischtes Team", "Mixed team", "Équipe mixte", "Squadra mista"),
    focus: m(
      "Fragen aus allen drei Rollen – ideal für Schulungen und den grossen Bildschirm",
      "Questions from all three roles – ideal for training sessions and the big screen",
      "Questions des trois rôles – idéal pour les formations et le grand écran",
      "Domande da tutti e tre i ruoli – ideale per formazioni e grande schermo",
    ),
  },
};

export const MODES: Record<ModeChoice, { label: Msg; short: Msg }> = {
  "who-am-i": {
    label: m("Wer bin ich?", "Who am I?", "Qui suis-je ?", "Chi sono?"),
    short: m(
      "Produkt oder Funktion anhand von Hinweisen erkennen",
      "Recognise a product or capability from clues",
      "Reconnaître un produit ou une fonction grâce à des indices",
      "Riconoscere un prodotto o una funzionalità dagli indizi",
    ),
  },
  "use-case": {
    label: m("Welcher Anwendungsfall bin ich?", "Which use case am I?", "Quel cas d'usage suis-je ?", "Quale caso d'uso sono?"),
    short: m(
      "Arbeitssituation lesen und das passende Copilot-Erlebnis wählen",
      "Read a work situation and pick the right Copilot experience",
      "Analyser une situation de travail et choisir la bonne expérience Copilot",
      "Leggere una situazione di lavoro e scegliere l'esperienza Copilot giusta",
    ),
  },
  "tool-or-task": {
    label: m("Werkzeug oder Aufgabe?", "Tool or task?", "Outil ou tâche ?", "Strumento o attività?"),
    short: m(
      "Chat, App, Cowork, Agent, Arbeitsablauf – oder bewusst ohne Copilot",
      "Chat, app, Cowork, agent, workflow – or deliberately without Copilot",
      "Chat, app, Cowork, agent, flux de travail – ou volontairement sans Copilot",
      "Chat, app, Cowork, agente, flusso di lavoro – o volutamente senza Copilot",
    ),
  },
  mission: {
    label: m("Gemischte Mission", "Mixed mission", "Mission mixte", "Missione mista"),
    short: m(
      "Alle Aufgabentypen in einer Runde",
      "All challenge types in one round",
      "Tous les types de défis en une manche",
      "Tutti i tipi di sfida in un solo round",
    ),
  },
};

export const FAMILIES: Record<Family, { code: string; label: Msg; items: (string | Msg)[] }> = {
  "ask-find": {
    code: "A",
    label: m("Fragen & Finden", "Ask & find", "Demander & trouver", "Chiedere & trovare"),
    items: ["Copilot Chat", m("Webquellen", "Web grounding", "Ancrage web", "Grounding sul Web"), "Work IQ", "Copilot Search"],
  },
  "create-edit": {
    code: "B",
    label: m("Erstellen & Bearbeiten", "Create & edit", "Créer & modifier", "Creare & modificare"),
    items: ["Word", "PowerPoint", "Excel", "Outlook", "Teams", "OneNote"],
  },
  "plan-execute": {
    code: "C",
    label: m("Planen & Ausführen", "Plan & execute", "Planifier & exécuter", "Pianificare & eseguire"),
    items: ["Copilot Cowork", m("Projekte", "Projects", "Projets", "Progetti"), m("Freigaben", "Approvals", "Approbations", "Approvazioni")],
  },
  "build-extend": {
    code: "D",
    label: m("Bauen & Erweitern", "Build & extend", "Construire & étendre", "Costruire & estendere"),
    items: ["Agent Builder", "Copilot Studio", "Agent Flows", m("Konnektoren", "Connectors", "Connecteurs", "Connettori")],
  },
  "govern-measure": {
    code: "E",
    label: m("Steuern & Messen", "Govern & measure", "Gouverner & mesurer", "Governare & misurare"),
    items: [
      m("Copilot-Steuerung", "Copilot controls", "Contrôles Copilot", "Controlli Copilot"),
      "Purview",
      "Adoption Score",
      m("Power Platform Admin Center", "Power Platform admin center", "Centre d'admin Power Platform", "Admin Power Platform"),
    ],
  },
  "prompt-trust": {
    code: "F",
    label: m("Prompts & Vertrauen", "Prompts & trust", "Prompts & confiance", "Prompt & fiducia"),
    items: [
      m("Prompts formulieren", "Prompting", "Rédiger des prompts", "Scrivere prompt"),
      m("Prüfen", "Checking", "Vérifier", "Verificare"),
      m("Mythen", "Myths", "Mythes", "Miti"),
      m("Grenzen", "Limits", "Limites", "Limiti"),
    ],
  },
};

export const SKILLS: Record<Skill, Msg> = {
  "tool-selection": m("Werkzeugwahl", "Tool selection", "Choix de l'outil", "Scelta dello strumento"),
  "use-case-design": m("Anwendungsfälle gestalten", "Use case design", "Conception de cas d'usage", "Progettazione dei casi d'uso"),
  prompting: m("Prompts formulieren", "Prompting", "Rédaction de prompts", "Scrittura di prompt"),
  "data-grounding": m("Daten & Quellenbezug", "Data & grounding", "Données & ancrage", "Dati & grounding"),
  "agent-knowledge": m("Agenten-Wissen", "Agent knowledge", "Connaissance des agents", "Conoscenza degli agenti"),
  governance: m("Steuerung & Kontrolle", "Governance awareness", "Sens de la gouvernance", "Consapevolezza della governance"),
  adoption: m("Einführung & Messung", "Adoption & measurement", "Adoption & mesure", "Adozione & misurazione"),
};

export const SKILL_ORDER: Skill[] = [
  "tool-selection",
  "use-case-design",
  "prompting",
  "data-grounding",
  "agent-knowledge",
  "governance",
  "adoption",
];

export const DIFFICULTY_LABEL: Record<1 | 2 | 3, Msg> = {
  1: m("Einsteiger", "Beginner", "Débutant", "Principiante"),
  2: m("Fortgeschritten", "Advanced", "Avancé", "Avanzato"),
  3: m("Profi", "Expert", "Expert", "Esperto"),
};

/** Anzeigenamen der Aufgabentypen (interne Schlüssel bleiben unverändert). */
export const TYPE_LABELS: Record<ChallengeType, Msg> = {
  "Wer bin ich?": m("Wer bin ich?", "Who am I?", "Qui suis-je ?", "Chi sono?"),
  "Use-Case Match": m("Passender Anwendungsfall", "Use case match", "Le bon cas d'usage", "Il caso d'uso giusto"),
  "Entscheide dich": m("Entscheide dich", "Make a choice", "À toi de choisir", "Scegli tu"),
  "Odd One Out": m("Wer passt nicht?", "Odd one out", "L'intrus", "L'intruso"),
  "Governance Alarm": m("Kontroll-Alarm", "Governance alert", "Alerte gouvernance", "Allarme governance"),
  "Prompt Repair": m("Prompt-Reparatur", "Prompt repair", "Réparer le prompt", "Ripara il prompt"),
  "Escalation Path": m("Der richtige Weg", "Escalation path", "Le bon chemin", "La strada giusta"),
  "Myth or Fact": m("Mythos oder Fakt", "Myth or fact", "Mythe ou réalité", "Mito o realtà"),
  "Build or Buy": m("Bauen oder nutzen", "Build or reuse", "Créer ou réutiliser", "Creare o riutilizzare"),
  "Next Best Action": m("Nächster Schritt", "Next best action", "Prochaine étape", "Prossimo passo"),
};

/** Antwortoptionen für "Tool oder Aufgabe?" (Endanwender und Maker) */
export const TOOL_OPTIONS = [
  "Copilot Chat",
  "Copilot in einer Microsoft-365-App",
  "Copilot Cowork",
  "Agent Builder",
  "Copilot Studio (Agent oder Workflow)",
  "Bestehender Agent",
  "Bewusst nicht mit Copilot",
];

/** Antwortoptionen für "Tool oder Aufgabe?" (Administratoren) */
export const ADMIN_OPTIONS = [
  "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
  "Copilot Usage Report / Copilot Analytics",
  "Power Platform Admin Center",
  "Microsoft Purview",
  "SharePoint Advanced Management",
  "Keine Admin-Massnahme – Enablement",
];

export const SOURCES = {
  overview: "https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-overview",
  privacy: "https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy",
  studio: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio",
  controls: "https://learn.microsoft.com/en-us/copilot/implement/copilot-controls-overview",
  purview: "https://learn.microsoft.com/en-us/purview/ai-microsoft-purview",
  dlp: "https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention",
  agentBuilder: "https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder",
  adoptionScore: "https://learn.microsoft.com/en-us/microsoft-365/admin/adoption/ai-adoption-score?view=o365-worldwide",
  trackAdoption: "https://learn.microsoft.com/en-us/copilot/adopt/track-copilot-adoption",
  coworkNew: "https://learn.microsoft.com/en-us/copilot/cowork/whats-new",
  coworkBlog:
    "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/whats-new-in-copilot-cowork-at-ignite-2026/4572242",
  ignite:
    "https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/",
} as const;

type QInput = Omit<
  Question,
  "status" | "sourceLastChecked" | "validUntil" | "reviewReason" | "developerContent" | "question" | "type"
> &
  Partial<Pick<Question, "status" | "sourceLastChecked" | "validUntil" | "reviewReason" | "developerContent" | "question" | "type">>;

function q(input: QInput): Question {
  return {
    status: "approved",
    sourceLastChecked: "2026-11-24",
    validUntil: "2027-02-24",
    reviewReason: null,
    developerContent: false,
    question: input.mode === "who-am-i" ? "Wer bin ich?" : "Welches Copilot-Erlebnis eignet sich am besten?",
    type: input.mode === "who-am-i" ? "Wer bin ich?" : input.mode === "tool-or-task" ? "Escalation Path" : "Use-Case Match",
    ...input,
  };
}

const EU: Role[] = ["enduser"];
const MK: Role[] = ["maker"];
const AD: Role[] = ["admin"];
const S = SOURCES;

const BASE_QUESTIONS: Question[] = [
  // ───────────── Endanwender · Wer bin ich? ─────────────
  q({
    id: "enduser-chat-001", audience: EU, mode: "who-am-i", category: "ask-find", product: "Copilot Chat",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich beantworte Fragen auf Basis öffentlicher Webinformationen.",
      "Mit der passenden Lizenz kann ich zusätzlich deine Arbeitsdaten verstehen.",
      "Ich eigne mich besonders für Recherche, Zusammenfassungen und erste Entwürfe.",
      "Du erreichst mich in der Microsoft Copilot App, im Browser und in Edge.",
    ],
    answers: ["Copilot Chat", "Copilot in Word", "Copilot Cowork", "Copilot Studio"],
    correctAnswer: "Copilot Chat",
    explanation:
      "Copilot Chat ist der Einstiegspunkt für Fragen, Recherche und Entwürfe. Anders als Copilot in Word arbeitet es nicht in einem einzelnen Dokument, sondern app-übergreifend im Chat. Ohne Premium-Lizenz ist es webbasiert; Arbeitsinhalte musst du dann selbst hochladen.",
    why: [
      "Copilot Chat ist das zentrale Chat-Erlebnis – webbasiert und mit Premium-Lizenz zusätzlich in Arbeitsdaten verankert.",
      "Copilot Chat arbeitet ausschliesslich mit Arbeitsdaten und hat nie Webzugriff.",
      "Copilot Chat ist in erster Linie ein Werkzeug zum Bauen eigener Agents.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-word-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in Word",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich helfe dir direkt dort, wo dein Dokument entsteht.",
      "Ich kann Text überarbeiten, zusammenfassen und neu strukturieren.",
      "Ich erstelle auf Wunsch einen ersten Entwurf – auch auf Basis anderer Dateien.",
      "Mein Ergebnis ist bearbeitbarer Fliesstext mit Überschriften und Absätzen.",
    ],
    answers: ["Copilot in Word", "Copilot in OneNote", "Copilot Chat", "Copilot in Outlook"],
    correctAnswer: "Copilot in Word",
    explanation:
      "Copilot in Word entwirft, überarbeitet und fasst Dokumente zusammen – direkt im Dokument. Copilot Chat kann ebenfalls Text liefern, aber das Weiterarbeiten im Dokument mit Struktur und Formatierung gelingt in Word besser.",
    why: [
      "Die Aufgabe findet im Dokument selbst statt – der App-Copilot hat den Dokumentkontext direkt zur Hand.",
      "Word ist die einzige App, in der Copilot überhaupt Text erzeugen kann.",
      "Copilot in Word arbeitet nur mit Webdaten und nie mit Dateien.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-teams-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in Teams",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich bin dabei, wenn ihr gemeinsam sprecht.",
      "Ich kann Besprechungen transkribieren und zusammenfassen.",
      "Ich halte Aufgaben und offene Punkte fest.",
      "Wer zu spät kommt, erfährt von mir, was bisher besprochen wurde.",
    ],
    answers: ["Copilot in Teams", "Copilot in Outlook", "Copilot in OneNote", "Copilot Cowork"],
    correctAnswer: "Copilot in Teams",
    explanation:
      "Copilot in Teams fasst Meetings zusammen, transkribiert sie und hält Action Items fest. Copilot in Outlook hilft eher vor und nach dem Meeting bei der Kommunikation – nicht während des Gesprächs.",
    why: [
      "Copilot in Teams hat den Meeting-Kontext inklusive Transkript und kann deshalb live und danach zusammenfassen.",
      "Copilot in Teams liest automatisch alle E-Mails der Teilnehmenden mit.",
      "Meetings können nur mit Copilot Cowork zusammengefasst werden.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-outlook-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in Outlook",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich lebe in deinem Posteingang.",
      "Ich fasse lange Threads zusammen.",
      "Ich entwerfe Antworten in passendem Ton.",
      "Mit Coaching-Tipps verbessere ich Klarheit und Wirkung deiner Nachricht.",
    ],
    answers: ["Copilot in Outlook", "Copilot in Teams", "Copilot Chat", "Copilot in Word"],
    correctAnswer: "Copilot in Outlook",
    explanation:
      "Copilot in Outlook entwirft E-Mails, fasst Threads zusammen und gibt Coaching-Tipps zu Klarheit, Stimmung und Ton. Copilot Chat könnte einen Entwurf schreiben, kennt aber nicht automatisch den Thread, in dem du gerade antwortest.",
    why: [
      "Der App-Copilot kennt den geöffneten Thread und kann direkt im Antwortfenster arbeiten.",
      "Nur Outlook darf E-Mails lesen, alle anderen Copilots sind davon ausgeschlossen.",
      "Coaching-Tipps gibt es ausschliesslich in Copilot Studio.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-excel-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in Excel",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich arbeite gern mit Zahlen in Tabellen.",
      "Ich erkläre Trends und Auffälligkeiten in deinen Daten.",
      "Ich schlage Formeln vor und erkläre sie.",
      "Ich erstelle Diagramme und Visualisierungen.",
    ],
    answers: ["Copilot in Excel", "Copilot in PowerPoint", "Copilot Chat", "Copilot Studio"],
    correctAnswer: "Copilot in Excel",
    explanation:
      "Copilot in Excel analysiert Daten, erzeugt Erkenntnisse, Formeln und Visualisierungen. PowerPoint kann Diagramme zeigen, aber die eigentliche Analyse gehört in die Tabelle.",
    why: [
      "Die Analyse braucht die Tabellenstruktur – genau dort arbeitet Copilot in Excel.",
      "Copilot in Excel funktioniert nur mit Daten aus dem Internet.",
      "Formeln kann Copilot nicht erklären, nur ausrechnen.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-ppt-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in PowerPoint",
    skill: "tool-selection", difficulty: 1,
    clues: [
      "Ich denke in Folien.",
      "Ich erstelle eine Präsentation aus einem Prompt oder einem bestehenden Dokument.",
      "Ich fasse lange Präsentationen zusammen.",
      "Ich ändere Formatierungen auf allen Folien auf einmal.",
    ],
    answers: ["Copilot in PowerPoint", "Copilot in Word", "Copilot Cowork", "Copilot in OneNote"],
    correctAnswer: "Copilot in PowerPoint",
    explanation:
      "Copilot in PowerPoint erstellt Präsentationen aus Prompts oder vorhandenen Inhalten, fasst sie zusammen und ändert Formatierungen deckweit. Cowork lohnt sich erst, wenn vor der Präsentation mehrere Analyse- und Rechercheschritte nötig sind.",
    why: [
      "Für eine Präsentation aus einer klaren Vorlage reicht der App-Copilot – Cowork wäre ein Umweg.",
      "Präsentationen kann nur Copilot Cowork erzeugen.",
      "Copilot in PowerPoint kann keine bestehenden Dokumente als Grundlage nutzen.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-onenote-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in OneNote",
    skill: "tool-selection", difficulty: 2,
    clues: [
      "Ich bin in deinem digitalen Notizbuch zu Hause.",
      "Ich entwerfe Pläne, Ideen und Listen.",
      "Ich fasse deine Notizen zusammen.",
      "Ich helfe, lose Gedanken aus Seiten und Abschnitten zu ordnen.",
    ],
    answers: ["Copilot in OneNote", "Copilot in Word", "Copilot in Teams", "Copilot in Loop"],
    correctAnswer: "Copilot in OneNote",
    explanation:
      "Copilot in OneNote hilft beim Entwerfen von Plänen, Ideen und Listen und beim Zusammenfassen von Notizen. Word ist stärker, wenn daraus ein formales Dokument werden soll.",
    why: [
      "Die Inhalte liegen als Notizen vor – Copilot in OneNote arbeitet direkt auf diesen Seiten.",
      "OneNote-Notizen sind für Copilot grundsätzlich unsichtbar.",
      "Copilot in OneNote ist nur für Administratoren verfügbar.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-cowork-001", audience: EU, mode: "who-am-i", category: "plan-execute", product: "Copilot Cowork",
    skill: "tool-selection", difficulty: 2,
    clues: [
      "Ich beantworte nicht nur eine Frage, sondern übernehme einen ganzen Arbeitsauftrag.",
      "Ich plane mehrere Schritte und arbeite sie nacheinander ab.",
      "Ich kann Projects, frühere Chats und Tasks als Kontext nutzen.",
      "Bevor ich etwas verändere, hole ich deine Freigabe ein.",
    ],
    answers: ["Copilot Cowork", "Copilot Chat", "Agent Builder", "Copilot Studio"],
    correctAnswer: "Copilot Cowork",
    explanation:
      "Copilot Cowork ist auf mehrstufige Aufgaben ausgelegt: Es plant, arbeitet über mehrere Schritte und führt zu einem fertigen Ergebnis. Copilot Chat liefert Antworten auf einzelne Fragen; Agent Builder baut wiederverwendbare Agents.",
    why: [
      "Cowork übernimmt ganze Aufträge über mehrere Schritte und Quellen hinweg – nicht nur einzelne Antworten.",
      "Cowork ist ein Low-Code-Werkzeug zum Bauen von Agents.",
      "Cowork ersetzt die Microsoft-365-Apps und braucht keine Freigaben.",
    ],
    sourceUrl: S.coworkNew,
  }),
  q({
    id: "enduser-workiq-001", audience: EU, mode: "who-am-i", category: "ask-find", product: "Work IQ",
    skill: "data-grounding", difficulty: 3,
    clues: [
      "Ich bin kein Programm, das du öffnest, sondern eine Intelligenzschicht.",
      "Ich bringe Kontext aus E-Mails, Dateien, Meetings und Chats in Copilot-Antworten.",
      "Ich kann ein- und ausgeschaltet werden.",
      "Ich respektiere deine Berechtigungen: Ich nutze nur, worauf du Zugriff hast.",
    ],
    answers: ["Work IQ", "Web Grounding", "Copilot Search", "Copilot Studio"],
    correctAnswer: "Work IQ",
    explanation:
      "Work IQ reichert Copilot-Antworten mit Arbeitskontext an – E-Mails, Dateien, Meetings, Kalender und Beziehungen. Web Grounding liefert dagegen öffentliche Informationen aus dem Internet.",
    why: [
      "Work IQ ist die Schicht, die Copilot mit deinem Arbeitskontext verankert – im Rahmen deiner Berechtigungen.",
      "Work IQ durchsucht ausschliesslich öffentliche Webseiten.",
      "Work IQ ist eine eigene App, die du statt Copilot öffnest.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-search-001", audience: EU, mode: "who-am-i", category: "ask-find", product: "Copilot Search",
    skill: "data-grounding", difficulty: 2,
    clues: [
      "Ich bin die Suche – aber mit KI.",
      "Ich finde Inhalte über alle Microsoft-365-Anwendungen hinweg.",
      "Ich kann auch verbundene Datenquellen ausserhalb von Microsoft einbeziehen.",
      "Aus meinen Ergebnissen wechselst du nahtlos in den Chat.",
    ],
    answers: ["Copilot Search", "Copilot Chat", "Work IQ", "SharePoint Advanced Management"],
    correctAnswer: "Copilot Search",
    explanation:
      "Copilot Search ist die KI-gestützte, universelle Suche über Microsoft 365 und verbundene Quellen. Wer nach dem Finden weiterdenken will, wechselt in Copilot Chat.",
    why: [
      "Copilot Search findet zuerst – der Chat vertieft danach. Beides greift ineinander.",
      "Copilot Search kann nur Dateien auf dem lokalen PC finden.",
      "Copilot Search ist ein Admin-Werkzeug zur Bereinigung von Sites.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-web-001", audience: EU, mode: "who-am-i", category: "ask-find", product: "Web Grounding",
    skill: "data-grounding", difficulty: 2,
    clues: [
      "Ich verbinde Copilot mit aktuellen Informationen aus dem öffentlichen Internet.",
      "Dafür formuliert Copilot im Hintergrund eine Suchanfrage an Bing.",
      "Ich bin ideal für Marktrecherche, News und öffentliche Fakten.",
      "Administratoren können mich per Richtlinie zulassen oder deaktivieren.",
    ],
    answers: ["Web Grounding", "Work IQ", "Copilot Search", "Microsoft Graph Connectors"],
    correctAnswer: "Web Grounding",
    explanation:
      "Mit Web Grounding generiert Copilot eine Suchanfrage an Bing, um Antworten mit öffentlichen Informationen anzureichern. Work IQ liefert dagegen Arbeitskontext aus deiner Organisation.",
    why: [
      "Web Grounding holt öffentliches Wissen dazu – für interne Fakten braucht es Work Grounding.",
      "Web Grounding schickt deine Dateien an öffentliche Websites.",
      "Web Grounding ist nur in Copilot Studio verfügbar.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-loop-001", audience: EU, mode: "who-am-i", category: "create-edit", product: "Copilot in Loop",
    skill: "tool-selection", difficulty: 3,
    clues: [
      "Ich arbeite in einem gemeinsamen Arbeitsbereich.",
      "Mehrere Personen bearbeiten meine Ergebnisse gleichzeitig weiter.",
      "Ich helfe beim Brainstorming und Strukturieren auf gemeinsamen Seiten.",
      "Meine Inhalte lassen sich als Komponenten in Teams oder Outlook teilen.",
    ],
    answers: ["Copilot in Loop", "Copilot in OneNote", "Copilot in Word", "Copilot in Teams"],
    correctAnswer: "Copilot in Loop",
    explanation:
      "Copilot in Loop unterstützt gemeinsames Brainstorming und Strukturieren in Loop-Seiten und -Komponenten, die in Teams und Outlook geteilt werden. OneNote ist eher das persönliche oder Team-Notizbuch.",
    why: [
      "Loop ist auf gleichzeitige Zusammenarbeit an teilbaren Komponenten ausgelegt.",
      "Loop-Inhalte können nicht geteilt werden.",
      "Copilot in Loop ersetzt Teams-Meetings.",
    ],
    sourceUrl: S.privacy,
  }),

  // ───────────── Endanwender · Welcher Use Case bin ich? ─────────────
  q({
    id: "enduser-usecase-001", audience: EU, mode: "use-case", category: "plan-execute", product: "Copilot Cowork",
    skill: "use-case-design", difficulty: 2,
    clues: [
      "Ich habe fünf längere E-Mail-Threads, drei Besprechungsprotokolle und mehrere Dateien zu einem Kunden.",
      "Ich möchte daraus einen konsolidierten Projektstatus mit Risiken, Entscheidungen und nächsten Schritten erstellen.",
    ],
    answers: ["Copilot Chat", "Copilot in Outlook", "Copilot Cowork", "Agent Builder"],
    correctAnswer: "Copilot Cowork",
    explanation:
      "Die Aufgabe umfasst mehrere Informationsquellen, Analyseschritte und ein definiertes Endergebnis. Für eine einzelne Zusammenfassung wäre Copilot Chat ausreichend. Für den gesamten Arbeitsauftrag ist Cowork geeigneter.",
    why: [
      "Mehrere Quellen, mehrere Schritte und ein fertiges Artefakt sprechen für Cowork.",
      "Weil E-Mails beteiligt sind, muss es Copilot in Outlook sein.",
      "Für jeden Kunden braucht man zuerst einen eigenen Agent.",
    ],
    sourceUrl: S.coworkBlog,
  }),
  q({
    id: "enduser-usecase-002", audience: EU, mode: "use-case", category: "ask-find", product: "Copilot Chat",
    skill: "data-grounding", difficulty: 1,
    clues: ["Du möchtest wissen, welche Projektentscheidungen in E-Mails, Meetings und Dateien getroffen wurden."],
    answers: ["Copilot Chat mit Work Grounding", "Copilot Chat nur mit Webdaten", "Copilot in Excel", "Copilot Studio"],
    correctAnswer: "Copilot Chat mit Work Grounding",
    explanation:
      "Die Antwort steckt in deinen Arbeitsdaten. Copilot Chat mit Work Grounding (Microsoft Graph und Work IQ) findet sie über E-Mails, Meetings und Dateien hinweg. Webdaten allein kennen deine Projektentscheidungen nicht.",
    why: [
      "Die gesuchte Information liegt in Arbeitsdaten – also braucht es Work Grounding.",
      "Webdaten enthalten alle internen Entscheidungen, sobald sie gefallen sind.",
      "Entscheidungen lassen sich nur mit einem selbst gebauten Agent finden.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-decide-001", audience: EU, mode: "use-case", type: "Entscheide dich", category: "plan-execute",
    product: "Copilot Cowork", skill: "tool-selection", difficulty: 2,
    question: "Entscheide dich: Welche Lösung passt besser?",
    clues: ["Du möchtest aus mehreren Quellen eine komplette Management-Präsentation samt Analyse und Handlungsempfehlungen erstellen."],
    answers: ["Copilot in PowerPoint", "Copilot Cowork"],
    correctAnswer: "Copilot Cowork",
    explanation:
      "Copilot in PowerPoint ist stark, wenn die Inhalte schon vorliegen. Hier müssen zuerst mehrere Quellen analysiert und Empfehlungen abgeleitet werden – das ist ein mehrstufiger Auftrag für Cowork, das am Ende auch die Präsentation erstellt.",
    why: [
      "Analyse aus mehreren Quellen plus fertiges Deck ist ein mehrstufiger Auftrag.",
      "PowerPoint kann grundsätzlich keine Präsentationen erstellen.",
      "Management-Präsentationen dürfen nicht mit Copilot erstellt werden.",
    ],
    sourceUrl: S.coworkBlog,
  }),
  q({
    id: "enduser-myth-001", audience: EU, mode: "use-case", type: "Myth or Fact", category: "prompt-trust",
    product: "Verantwortungsvolle Nutzung", skill: "prompting", difficulty: 1,
    question: "Mythos oder Fakt?",
    clues: ["„Wenn eine Copilot-Antwort überzeugend klingt, muss sie nicht mehr kontrolliert werden.“"],
    answers: ["Mythos", "Fakt"],
    correctAnswer: "Mythos",
    explanation:
      "Antworten generativer KI sind nicht garantiert zu 100 % korrekt. Microsoft empfiehlt ausdrücklich, Ergebnisse zu prüfen, bevor sie weitergegeben werden – Quellenangaben helfen dabei. Ein überzeugender Ton ersetzt keine Prüfung der Fakten.",
    why: [
      "Generative KI kann überzeugend und trotzdem falsch formulieren – Prüfen bleibt Pflicht.",
      "Copilot prüft jede Antwort selbst gegen das Internet, daher ist sie immer korrekt.",
      "Nur Antworten aus Word müssen geprüft werden.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-usecase-003", audience: EU, mode: "use-case", category: "plan-execute", product: "Copilot Cowork",
    skill: "use-case-design", difficulty: 3,
    clues: ["Ich vergleiche drei Excel-Dateien, identifiziere Abweichungen und erstelle einen erklärenden Management-Text."],
    answers: ["Copilot in Excel", "Copilot Cowork", "Copilot in Word", "Bestehender HR-Agent"],
    correctAnswer: "Copilot Cowork",
    explanation:
      "Ein Analyse- und Reporting-Use-Case mit mehreren Arbeitsschritten: Dateien vergleichen, Abweichungen erkennen, Text formulieren. Für eine einzelne Tabelle wäre Copilot in Excel ideal – über drei Dateien plus Management-Text ist Cowork die bessere Wahl.",
    why: [
      "Mehrere Dateien plus ein zweites Artefakt machen daraus einen mehrstufigen Auftrag.",
      "Excel-Dateien können nur von Copilot in Word gelesen werden.",
      "Abweichungen erkennt nur ein HR-Agent.",
    ],
    sourceUrl: S.coworkBlog,
  }),
  q({
    id: "enduser-prompt-001", audience: EU, mode: "use-case", type: "Prompt Repair", category: "prompt-trust",
    product: "Prompting", skill: "prompting", difficulty: 1,
    question: "Welcher Prompt repariert den schwachen Prompt am besten?",
    clues: ["Schwacher Prompt: „Mach mir eine Zusammenfassung.“"],
    answers: [
      "Fasse den E-Mail-Thread „Angebot Brunner AG“ der letzten zwei Wochen in fünf Punkten zusammen: Entscheidungen, offene Fragen, nächste Schritte mit Verantwortlichen.",
      "Mach mir bitte eine richtig gute Zusammenfassung.",
      "Zusammenfassung. Schnell. Alles.",
      "Fasse alles zusammen, was du im Internet über Angebote findest.",
    ],
    correctAnswer:
      "Fasse den E-Mail-Thread „Angebot Brunner AG“ der letzten zwei Wochen in fünf Punkten zusammen: Entscheidungen, offene Fragen, nächste Schritte mit Verantwortlichen.",
    explanation:
      "Ein guter Prompt nennt Ziel, Quelle, Zeitraum und gewünschtes Format. Höflichkeit oder Dringlichkeit allein verbessern das Ergebnis nicht.",
    why: [
      "Er nennt Quelle, Zeitraum, Struktur und Umfang – Copilot weiss, was „fertig“ bedeutet.",
      "Er ist am kürzesten, und kurze Prompts liefern immer die besten Ergebnisse.",
      "Er nutzt das Internet und ist daher vollständiger.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-myth-002", audience: EU, mode: "use-case", type: "Myth or Fact", category: "ask-find",
    product: "Berechtigungen", skill: "data-grounding", difficulty: 2,
    question: "Mythos oder Fakt?",
    clues: ["„Copilot zeigt mir nur Inhalte meiner Organisation, auf die ich mindestens Leserechte habe.“"],
    answers: ["Fakt", "Mythos"],
    correctAnswer: "Fakt",
    explanation:
      "Copilot zeigt nur Organisationsdaten, auf die die jeweilige Person mindestens Leserechte hat. Deshalb sind saubere Berechtigungen so wichtig: Zu weit geteilte Inhalte werden auch für Copilot auffindbar. Copilot hat dagegen keinen Sonderzugriff über deine eigenen Rechte hinaus.",
    why: [
      "Copilot nutzt dieselben Berechtigungsmodelle wie die übrigen Microsoft-365-Dienste.",
      "Copilot hat Administratorrechte und sieht alles.",
      "Copilot sieht nur Inhalte, die als „Copilot-freigegeben“ markiert sind.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-odd-001", audience: EU, mode: "use-case", type: "Odd One Out", category: "create-edit",
    product: "Copilot in Outlook", skill: "tool-selection", difficulty: 1,
    question: "Odd One Out: Welche Aufgabe passt NICHT zu Copilot in Outlook?",
    clues: ["Drei Aufgaben gehören typischerweise zu Copilot in Outlook, eine nicht."],
    answers: [
      "Einen langen Thread zusammenfassen",
      "Einen Antwortentwurf im passenden Ton schreiben",
      "Coaching-Tipps zur Klarheit einer Nachricht erhalten",
      "Einen Folienmaster für eine Präsentation gestalten",
    ],
    correctAnswer: "Einen Folienmaster für eine Präsentation gestalten",
    explanation:
      "Zusammenfassen, Entwerfen und Coaching sind typische Outlook-Aufgaben. Folien und deckweite Formatierungen gehören zu Copilot in PowerPoint.",
    why: [
      "Folien gestalten ist eine PowerPoint-Aufgabe – Outlook ist für E-Mail-Kommunikation gedacht.",
      "Outlook kann keine Threads zusammenfassen.",
      "Coaching-Tipps gibt es nur in Teams.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-nba-001", audience: EU, mode: "use-case", type: "Next Best Action", category: "prompt-trust",
    product: "Verantwortungsvolle Nutzung", skill: "prompting", difficulty: 1,
    question: "Was ist der nächste sinnvolle Schritt?",
    clues: ["Copilot hat einen Vertragsentwurf zusammengefasst. Du willst die Zusammenfassung an die Geschäftsleitung schicken."],
    answers: [
      "Zitierte Quellen öffnen und Kernaussagen gegen das Original prüfen",
      "Sofort senden – Copilot hat das Dokument ja gelesen",
      "Den gleichen Prompt fünfmal wiederholen, bis die Antwort gefällt",
      "Die Zusammenfassung ohne Kontext an einen anderen Agent weitergeben",
    ],
    correctAnswer: "Zitierte Quellen öffnen und Kernaussagen gegen das Original prüfen",
    explanation:
      "Copilot liefert Entwürfe und Zusammenfassungen, die du vor dem Weitergeben prüfst. Zitate machen die Prüfung schnell; die Verantwortung für den Inhalt bleibt bei dir. Den Prompt bloss zu wiederholen ersetzt diese Prüfung nicht.",
    why: [
      "Bei Entscheidungsvorlagen bleibt die inhaltliche Verantwortung beim Menschen.",
      "Zusammenfassungen von Verträgen sind rechtsverbindlich und müssen nicht geprüft werden.",
      "Wiederholen ersetzt das Prüfen, weil sich Fehler herausmitteln.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-decide-002", audience: EU, mode: "use-case", type: "Entscheide dich", category: "create-edit",
    product: "Copilot in Outlook", skill: "tool-selection", difficulty: 1,
    question: "Entscheide dich: Welche Lösung passt besser?",
    clues: ["Du willst eine einzelne lange E-Mail an einen Kunden kürzer und freundlicher formulieren."],
    answers: ["Copilot in Outlook", "Copilot Cowork"],
    correctAnswer: "Copilot in Outlook",
    explanation:
      "Eine einzelne E-Mail umformulieren ist eine klassische In-App-Aufgabe. Cowork lohnt sich für mehrstufige Aufträge – hier wäre es ein Umweg.",
    why: [
      "Ein Schritt, ein Artefakt, direkt in der App – der App-Copilot ist am schnellsten.",
      "Cowork darf keine E-Mails formulieren.",
      "Outlook kann den Ton einer E-Mail nicht verändern.",
    ],
    sourceUrl: S.overview,
  }),

  // ───────────── Endanwender · Tool oder Aufgabe? ─────────────
  q({
    id: "enduser-tool-001", audience: EU, mode: "tool-or-task", category: "build-extend", product: "Copilot Studio",
    skill: "use-case-design", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Prozess muss bei jeder neuen SharePoint-Listenzeile automatisch starten, eine Genehmigung einholen und anschliessend eine Teams-Nachricht senden."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Studio (Agent oder Workflow)",
    explanation:
      "Kein klassischer Chat-Use-Case. Hier braucht es einen ereignisgesteuerten Workflow, beispielsweise über Copilot Studio oder Power Automate. Ein Prompt startet nicht bei jeder neuen Listenzeile von selbst.",
    why: [
      "Trigger, Genehmigung und Benachrichtigung sind ein automatisierter Prozess – kein Prompt.",
      "Copilot Chat kann jede Listenänderung dauerhaft überwachen.",
      "Genehmigungen dürfen nur per E-Mail eingeholt werden.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "enduser-tool-002", audience: EU, mode: "tool-or-task", category: "ask-find", product: "Copilot Chat",
    skill: "tool-selection", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du brauchst eine schnelle Erklärung, was ein Fachbegriff aus einem Branchenartikel bedeutet."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Chat",
    explanation:
      "Eine schnelle Wissensfrage mit öffentlichem Hintergrund ist ein typischer Chat-Fall. Weder ein Agent noch ein mehrstufiger Auftrag ist nötig.",
    why: [
      "Eine einzelne Frage mit Webwissen – genau dafür ist Copilot Chat da.",
      "Für Begriffe braucht man immer einen eigenen Agent.",
      "Fachbegriffe sollte man grundsätzlich nicht mit Copilot klären.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-tool-003", audience: EU, mode: "tool-or-task", category: "create-edit", product: "Copilot in Word",
    skill: "tool-selection", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du willst ein Word-Dokument, das du gerade bearbeitest, in einfachere Sprache umschreiben."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot in einer Microsoft-365-App",
    explanation:
      "Das Dokument ist offen, die Aufgabe ist klar umrissen: Copilot in Word schreibt direkt im Dokument um. Ein Umweg über den Chat kostet nur Kopierarbeit.",
    why: [
      "Arbeit am geöffneten Dokument gehört zum App-Copilot.",
      "Umschreiben ist nur mit Cowork möglich.",
      "Word-Dokumente dürfen nicht mit Copilot verändert werden.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "enduser-tool-004", audience: EU, mode: "tool-or-task", category: "build-extend", product: "Agents",
    skill: "agent-knowledge", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Deine Firma hat einen IT-Helpdesk-Agent bereitgestellt. Du willst wissen, wie du dein VPN-Profil neu einrichtest."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Bestehender Agent",
    explanation:
      "Wenn die Organisation einen passenden, freigegebenen Agent bereitstellt, ist er die erste Wahl: Er kennt die internen Anleitungen. Einen eigenen Agent zu bauen wäre doppelte Arbeit.",
    why: [
      "Ein freigegebener Agent bündelt genau dieses Wissen – nutzen statt nachbauen.",
      "Bestehende Agents sind nur für Administratoren gedacht.",
      "VPN-Fragen beantwortet nur Copilot in Excel.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-tool-005", audience: EU, mode: "tool-or-task", category: "prompt-trust", product: "Grenzen von Copilot",
    skill: "use-case-design", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du sollst die Lohnabrechnung eines Mitarbeitenden verbindlich freigeben."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Bewusst nicht mit Copilot",
    explanation:
      "Verbindliche Freigaben mit rechtlicher oder finanzieller Wirkung gehören zu verantwortlichen Personen und den dafür vorgesehenen Systemen. Copilot kann vorbereiten oder erklären, die Entscheidung bleibt beim Menschen. Ein Workflow in Copilot Studio wäre hier ebenfalls falsch, solange die Entscheidung selbst verantwortet werden muss.",
    why: [
      "Verantwortung für verbindliche Entscheidungen lässt sich nicht an KI delegieren.",
      "Copilot Cowork darf jede Freigabe eigenständig erteilen.",
      "Lohnabrechnungen sind für Copilot unsichtbar, deshalb ist es egal.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "enduser-tool-006", audience: EU, mode: "tool-or-task", category: "plan-execute", product: "Copilot Cowork",
    skill: "use-case-design", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du willst eine Kundenrecherche, einen Angebotsentwurf und die Vorbereitung für den Termin morgen in einem Auftrag erledigt haben."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Cowork",
    explanation:
      "Drei verbundene Arbeitsschritte mit einem gemeinsamen Ziel – das ist ein typischer Cowork-Auftrag. Copilot Chat würde jeden Schritt einzeln von dir angestossen bekommen.",
    why: [
      "Mehrere zusammenhängende Schritte mit Ergebnis – Cowork plant und führt sie aus.",
      "Recherche ist nur mit Copilot Studio möglich.",
      "Angebote dürfen nicht mit Copilot erstellt werden.",
    ],
    sourceUrl: S.coworkNew,
  }),
  q({
    id: "enduser-tool-007", audience: EU, mode: "tool-or-task", category: "build-extend", product: "Agent Builder",
    skill: "agent-knowledge", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du möchtest einen kleinen Assistenten, der Fragen zu den Team-Richtlinien aus einem SharePoint-Ordner beantwortet – ohne Aktionen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Agent Builder",
    explanation:
      "Agent Builder eignet sich für einfache, fokussierte Agents mit Wissensquellen wie SharePoint. Für Aktionen, Connectors oder Workflows verweist Microsoft auf Copilot Studio.",
    why: [
      "Fokussiert, wissensbasiert, ohne Aktionen – das ist der Sweet Spot von Agent Builder.",
      "Jeder Agent muss in Copilot Studio mit Code gebaut werden.",
      "SharePoint-Ordner können nicht als Wissen dienen.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "enduser-tool-008", audience: EU, mode: "tool-or-task", category: "create-edit", product: "Copilot in Teams",
    skill: "tool-selection", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Du willst aus dem Teams-Meeting von gestern die vereinbarten Aufgaben herausziehen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot in einer Microsoft-365-App",
    explanation:
      "Copilot in Teams fasst Meetings zusammen und hält Action Items fest – direkt im Meeting-Kontext. Ein mehrstufiger Auftrag ist das nicht. Copilot Cowork wäre für diesen einzelnen Schritt ein Umweg.",
    why: [
      "Meeting-Kontext und Aufgaben stecken direkt in Teams.",
      "Aufgaben aus Meetings erkennt nur ein eigener Agent.",
      "Meetings sind für Copilot nicht zugänglich.",
    ],
    sourceUrl: S.overview,
  }),

  // ───────────── Maker · Wer bin ich? ─────────────
  q({
    id: "maker-agentbuilder-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Agent Builder",
    skill: "agent-knowledge", difficulty: 2,
    clues: [
      "Ich erstelle einen fokussierten Agent – ganz ohne Programmierkenntnisse.",
      "Ich kann SharePoint-Inhalte als Wissen verwenden.",
      "Ich eigne mich für einfache, fokussierte Agents.",
      "Für Aktionen, Connectors oder Workflows wirst du an Copilot Studio verwiesen.",
    ],
    answers: ["Agent Builder", "Copilot Studio", "Copilot Chat", "Copilot Cowork"],
    correctAnswer: "Agent Builder",
    explanation:
      "Agent Builder eignet sich für einfache, fokussierte Agents. Für Low-Code-Aktionen, Connectors oder Workflows verweist Microsoft auf Copilot Studio.",
    why: [
      "Agent Builder ist der schnelle Weg zu einfachen, wissensbasierten Agents.",
      "Agent Builder ist für komplexe, mehrstufige Unternehmensprozesse gedacht.",
      "Agent Builder ist ein Admin-Portal zur Lizenzvergabe.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "maker-studio-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Copilot Studio",
    skill: "agent-knowledge", difficulty: 1,
    clues: [
      "Ich bin ein grafisches Low-Code-Studio.",
      "In mir entstehen Agents, Workflows und Agent Flows.",
      "Ich verbinde Lösungen über vorgefertigte oder eigene Connectors mit Unternehmenssystemen.",
      "Ich veröffentliche Agents in Kanälen wie Teams, Microsoft Copilot oder Websites.",
    ],
    answers: ["Copilot Studio", "Agent Builder", "Power Automate", "Copilot Cowork"],
    correctAnswer: "Copilot Studio",
    explanation:
      "Copilot Studio ist das Low-Code-Studio für Agents, Workflows und Agent Flows inklusive Connectors und Publishing. Agent Builder ist der einfachere Einstieg für fokussierte Agents.",
    why: [
      "Agents, Workflows, Connectors und Publishing in einem Studio – das ist Copilot Studio.",
      "Copilot Studio ist nur für Pro-Developer mit Code nutzbar.",
      "Copilot Studio ist ein Reporting-Tool für Lizenzen.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-knowledge-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Knowledge Sources",
    skill: "agent-knowledge", difficulty: 1,
    clues: [
      "Ich bin das, woraus ein Agent sein Wissen bezieht.",
      "Ich kann eine SharePoint-Site, ein Ordner oder eine öffentliche Website sein.",
      "Je besser ich kuratiert bin, desto besser werden die Antworten.",
      "Ich bestimme nicht, wie der Agent sich verhält – nur, worauf er sich stützt.",
    ],
    answers: ["Knowledge Sources", "Instructions", "Tools", "Trigger"],
    correctAnswer: "Knowledge Sources",
    explanation:
      "Knowledge Sources liefern den Inhalt, auf den sich ein Agent stützt. Instructions steuern dagegen das Verhalten, Tools ermöglichen Aktionen.",
    why: [
      "Wissen = worauf der Agent sich stützt; Instructions = wie er sich verhält.",
      "Knowledge Sources legen Ton und Rolle des Agents fest.",
      "Knowledge Sources starten Flows zeitgesteuert.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-instructions-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Instructions",
    skill: "agent-knowledge", difficulty: 1,
    clues: [
      "Ich bin Text, kein Code.",
      "Ich beschreibe Rolle, Ton und Grenzen eines Agents.",
      "Ich lege fest, wie der Agent mit unklaren Fragen umgehen soll.",
      "Ohne mich weiss ein Agent nicht, wie er sich verhalten soll.",
    ],
    answers: ["Instructions", "Knowledge Sources", "Tools", "Topics"],
    correctAnswer: "Instructions",
    explanation:
      "Instructions beschreiben Rolle, Ton, Grenzen und Vorgehen eines Agents. Sie ersetzen weder Wissen noch Aktionen, sondern steuern, wie beides genutzt wird.",
    why: [
      "Instructions steuern das Verhalten – Wissen und Tools werden dadurch gezielt eingesetzt.",
      "Instructions sind Dateien, aus denen der Agent Fakten zitiert.",
      "Instructions sind nur für Administratoren sichtbare Richtlinien.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-tools-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Tools",
    skill: "agent-knowledge", difficulty: 2,
    clues: [
      "Ich gebe einem Agent Hände statt nur Wissen.",
      "Mit mir kann ein Agent etwas tun, zum Beispiel einen Eintrag anlegen.",
      "Ich basiere oft auf einem Connector oder einem Flow.",
      "Der Agent entscheidet anhand von Kontext und Anweisungen, wann er mich nutzt.",
    ],
    answers: ["Tools", "Knowledge Sources", "Instructions", "Publishing"],
    correctAnswer: "Tools",
    explanation:
      "Tools ermöglichen Agents, Aktionen auszuführen – etwa über Connectors oder Flows. Knowledge Sources liefern nur Inhalte.",
    why: [
      "Aktionen statt Antworten: Dafür braucht ein Agent Tools.",
      "Tools sind eine andere Bezeichnung für Wissensquellen.",
      "Tools werden nur beim Veröffentlichen benötigt.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-agentflows-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Agent Flows",
    skill: "agent-knowledge", difficulty: 3,
    clues: [
      "Ich bin das etablierte Flow-Format in Copilot Studio.",
      "Mein Designer erinnert an Power Automate.",
      "Ich laufe eigenständig oder gebe einem Agent als Tool Ergebnisse zurück.",
      "Ich kann Prompts ausführen, Agents aufrufen und menschliche Prüfschritte enthalten.",
    ],
    answers: ["Agent Flows", "Topics", "Knowledge Sources", "Organizational Messages"],
    correctAnswer: "Agent Flows",
    explanation:
      "Agent Flows sind das etablierte Flow-Format in Copilot Studio: eigenständig oder als Tool eines Agents, mit Prompts, Agent-Aufrufen und Human Review. Topics strukturieren dagegen Gespräche.",
    why: [
      "Agent Flows automatisieren Abläufe und können einem Agent als Tool dienen.",
      "Agent Flows sind Gesprächsabschnitte mit Fragen und Antworten.",
      "Agent Flows sind Admin-Nachrichten an inaktive Benutzer.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-connectors-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Connectors",
    skill: "agent-knowledge", difficulty: 2,
    clues: [
      "Ich bin eine typisierte Brücke zu einer Schnittstelle.",
      "Es gibt mich zertifiziert oder benutzerdefiniert.",
      "Administratoren können mich per Datenrichtlinie erlauben oder blockieren.",
      "Über mich greifen Power Apps, Power Automate und Copilot Studio auf Daten zu.",
    ],
    answers: ["Connectors", "Knowledge Sources", "Instructions", "Umgebungen"],
    correctAnswer: "Connectors",
    explanation:
      "Connectors verbinden Power Apps, Power Automate und Copilot Studio mit Diensten und Daten. Weil sie Daten bewegen, unterliegen sie den Datenrichtlinien im Power Platform Admin Center.",
    why: [
      "Connectors bewegen Daten zwischen Systemen – deshalb werden sie governt.",
      "Connectors sind Textanweisungen für das Verhalten eines Agents.",
      "Connectors lassen sich nicht einschränken.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "maker-trigger-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Trigger",
    skill: "agent-knowledge", difficulty: 1,
    clues: [
      "Ich bin der Startschuss.",
      "Ich kann ein Zeitplan, ein Ereignis oder eine manuelle Auslösung sein.",
      "Ohne mich läuft ein automatisierter Flow nie los.",
      "Beispiel: Eine neue Zeile in einer SharePoint-Liste.",
    ],
    answers: ["Trigger", "Tools", "Instructions", "Knowledge Sources"],
    correctAnswer: "Trigger",
    explanation:
      "Trigger starten Flows – manuell, ereignisbasiert oder nach Zeitplan. Tools sind dagegen Aktionen, die ein Agent während einer Aufgabe nutzt.",
    why: [
      "Der Trigger entscheidet, wann ein Ablauf startet.",
      "Trigger sind Wissensquellen mit Datum.",
      "Trigger gibt es nur in Copilot Chat.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-publishing-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Publishing",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich bin der Moment, in dem ein Agent für andere verfügbar wird.",
      "Vor mir sollte getestet werden.",
      "Ich bestimme, in welchen Kanälen ein Agent erscheint.",
      "Administratoren können steuern, welche Agents in der Organisation erlaubt sind.",
    ],
    answers: ["Publishing", "Trigger", "Knowledge Sources", "Agent Flows"],
    correctAnswer: "Publishing",
    explanation:
      "Publishing macht einen Agent in Kanälen wie Teams, Microsoft Copilot oder Websites verfügbar. Vorher testen – und Governance früh mitdenken, denn Admins entscheiden, welche Agents erlaubt sind.",
    why: [
      "Veröffentlichen öffnet den Agent für andere – deshalb gehören Test und Governance davor.",
      "Publishing löscht alle Testdaten des Agents.",
      "Nach dem Publishing ist ein Agent nicht mehr änderbar.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-powerautomate-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Power Automate",
    skill: "use-case-design", difficulty: 1,
    clues: [
      "Ich automatisiere wiederkehrende Abläufe zwischen Apps und Diensten.",
      "Ich arbeite mit Triggern und Aktionen.",
      "Ich bin Teil der Power Platform.",
      "Datenrichtlinien meiner Plattform regeln, welche Connectors ich kombinieren darf.",
    ],
    answers: ["Power Automate", "Copilot Chat", "Agent Builder", "Copilot Cowork"],
    correctAnswer: "Power Automate",
    explanation:
      "Power Automate automatisiert wiederkehrende Abläufe mit Triggern, Aktionen und Connectors. Ein Chat-Prompt startet dagegen nicht von allein bei jedem Ereignis.",
    why: [
      "Wiederkehrend und ereignisgesteuert – das ist Workflow-Automatisierung.",
      "Power Automate ist ein Chat für Webrecherche.",
      "Power Automate ersetzt Copilot in Word.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "maker-evaluations-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Evaluations in Copilot Studio",
    skill: "agent-knowledge", difficulty: 3,
    clues: [
      "Ich prüfe die Qualität eines Agents mit Testsets.",
      "Ich nutze eine gemeinsame Grader-Bibliothek.",
      "Ich komme vor und nach dem Veröffentlichen zum Einsatz.",
      "Ich zeige, ob die Antworten eines Agents stabil gut sind.",
    ],
    answers: ["Evaluations", "Analytics", "AI Adoption Score", "Purview Audit"],
    correctAnswer: "Evaluations",
    explanation:
      "Evaluations in Copilot Studio validieren die Qualität mit Testsets und einer gemeinsamen Grader-Bibliothek. Analytics zeigen dagegen, wie ein Agent im Betrieb genutzt wird.",
    why: [
      "Qualität vor dem Rollout messen – nicht erst die Nutzung danach.",
      "Evaluations messen, wie viele Lizenzen aktiv sind.",
      "Evaluations ersetzen das Testen vor dem Publishing.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-topics-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Topics",
    skill: "agent-knowledge", difficulty: 3,
    clues: [
      "Ich bin ein gestalteter Gesprächsabschnitt.",
      "Ich bestehe aus verbundenen Schritten, Fragen und Bedingungen.",
      "Agents auf dem Standard-Harness ordnen Anfragen mir zu.",
      "Ich sorge für vorhersehbare, strukturierte Dialoge.",
    ],
    answers: ["Topics", "Instructions", "Knowledge Sources", "Trigger"],
    correctAnswer: "Topics",
    explanation:
      "Topics sind gestaltete Gesprächsabschnitte mit Schritten, Fragen und Bedingungen. Liegt eine Anfrage ausserhalb der Topics, kann der Agent aus Wissensquellen antworten.",
    why: [
      "Topics geben strukturierten Dialogen einen festen Ablauf.",
      "Topics sind die Datenrichtlinien für Connectors.",
      "Topics sind Nutzungsberichte pro Thema.",
    ],
    sourceUrl: S.studio,
  }),

  // ───────────── Maker · Welcher Use Case bin ich? ─────────────
  q({
    id: "maker-build-001", audience: MK, mode: "use-case", type: "Build or Buy", category: "build-extend",
    product: "Agent Builder", skill: "agent-knowledge", difficulty: 1,
    question: "Wo sollte ich gebaut werden?",
    clues: [
      "Ich soll Fragen zu einer internen HR-Richtlinie beantworten.",
      "Meine Wissensbasis sind ausgewählte SharePoint-Dateien.",
      "Ich brauche keine externen Aktionen und keinen komplexen Workflow.",
    ],
    answers: ["Agent Builder", "Copilot Studio", "Copilot Cowork", "Copilot in Word"],
    correctAnswer: "Agent Builder",
    explanation:
      "Ein fokussierter, wissensbasierter Agent ohne Aktionen ist der typische Agent-Builder-Fall. Copilot Studio wäre für diesen Umfang unnötig komplex.",
    why: [
      "Nur Wissen, keine Aktionen, klarer Fokus – Agent Builder genügt.",
      "HR-Themen dürfen nur in Copilot Studio gebaut werden.",
      "SharePoint-Dateien lassen sich nur mit Code anbinden.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "maker-build-002", audience: MK, mode: "use-case", type: "Build or Buy", category: "build-extend",
    product: "Copilot Studio", skill: "use-case-design", difficulty: 2,
    question: "Wo sollte ich gebaut werden?",
    clues: [
      "Ich soll nicht nur eine HR-Richtlinie erklären,",
      "sondern einen Abwesenheitsantrag erfassen, die Führungskraft um Freigabe bitten und den Status aktualisieren.",
    ],
    answers: ["Agent Builder", "Copilot Studio", "Copilot Cowork", "Copilot Chat"],
    correctAnswer: "Copilot Studio",
    explanation:
      "Sobald Aktionen, Freigaben und Statusänderungen dazukommen, braucht es Copilot Studio beziehungsweise einen angebundenen Workflow. Agent Builder ist für einfache, wissensbasierte Agents gedacht.",
    why: [
      "Aktionen, Genehmigung und Status-Update erfordern Tools und Workflows.",
      "Weil es um HR geht, reicht ein wissensbasierter Agent.",
      "Freigaben lassen sich nur per Teams-Chat einholen.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "maker-decide-001", audience: MK, mode: "use-case", type: "Entscheide dich", category: "build-extend",
    product: "Agent Builder", skill: "agent-knowledge", difficulty: 1,
    question: "Entscheide dich: Welche Lösung passt besser?",
    clues: ["Ein Team will Fragen zu fünf internen PDF-Handbüchern beantwortet bekommen. Nur das Team nutzt den Agent, Aktionen sind nicht nötig."],
    answers: ["Agent Builder", "Copilot Studio"],
    correctAnswer: "Agent Builder",
    explanation:
      "Kleiner Nutzerkreis, reine Wissensfragen, keine Aktionen – Agent Builder ist schneller gebaut und leichter zu pflegen. Copilot Studio wäre erst bei Aktionen oder Workflows nötig.",
    why: [
      "Für reine Wissensfragen ohne Aktionen ist der einfachere Builder ausreichend.",
      "PDF-Dateien kann nur Copilot Studio lesen.",
      "Agent Builder darf nur von Administratoren genutzt werden.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "maker-odd-001", audience: MK, mode: "use-case", type: "Odd One Out", category: "build-extend",
    product: "Agent-Konfiguration", skill: "agent-knowledge", difficulty: 1,
    question: "Odd One Out: Was gehört NICHT zur Konfiguration eines Agents?",
    clues: ["Drei Elemente konfigurierst du als Maker direkt im Agent, eines nicht."],
    answers: ["Instructions", "Knowledge Sources", "Tools", "Lizenzzuweisung im Microsoft 365 Admin Center"],
    correctAnswer: "Lizenzzuweisung im Microsoft 365 Admin Center",
    explanation:
      "Instructions, Wissen und Tools sind die Bausteine eines Agents. Lizenzen weisen Administratoren im Microsoft 365 Admin Center zu – das ist keine Maker-Aufgabe.",
    why: [
      "Lizenzen sind eine Admin-Entscheidung, keine Agent-Eigenschaft.",
      "Instructions sind optional und gehören nicht zum Agent.",
      "Tools werden nur von Administratoren konfiguriert.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-alarm-001", audience: MK, mode: "use-case", type: "Governance Alarm", category: "govern-measure",
    product: "Connector Governance", skill: "governance", difficulty: 2,
    question: "Governance Alarm: Welches Risiko steckt dahinter?",
    clues: ["Ein Maker hat einen Agent gebaut, der Kundendaten über einen nicht freigegebenen Drittanbieter-Connector an ein externes System sendet."],
    answers: [
      "Datenabfluss über einen nicht geregelten Connector – Datenrichtlinien prüfen",
      "Der Agent antwortet zu langsam",
      "Die Instructions sind zu kurz",
      "Kein Risiko – Connectors sind immer sicher",
    ],
    correctAnswer: "Datenabfluss über einen nicht geregelten Connector – Datenrichtlinien prüfen",
    explanation:
      "Datenrichtlinien im Power Platform Admin Center sind Leitplanken, die das unbeabsichtigte Offenlegen von Organisationsdaten über Connectors reduzieren. Maker sollten solche Anforderungen früh klären.",
    why: [
      "Connectors bewegen Daten – ungeregelte Kombinationen sind ein Abflussrisiko.",
      "Das Risiko liegt allein in der Antwortgeschwindigkeit.",
      "Externe Systeme sind grundsätzlich vertrauenswürdig.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "maker-nba-001", audience: MK, mode: "use-case", type: "Next Best Action", category: "build-extend",
    product: "Knowledge Sources", skill: "data-grounding", difficulty: 1,
    question: "Was ist der nächste sinnvolle Schritt?",
    clues: ["Dein Agent liefert zu einer Richtlinie veraltete Antworten."],
    answers: [
      "Wissensquelle prüfen und veraltete Dokumente entfernen oder aktualisieren",
      "Mehr Emojis in die Instructions schreiben",
      "Einen zweiten Trigger hinzufügen",
      "Den Agent sofort an alle Mitarbeitenden veröffentlichen",
    ],
    correctAnswer: "Wissensquelle prüfen und veraltete Dokumente entfernen oder aktualisieren",
    explanation:
      "Ein Agent ist nur so aktuell wie seine Wissensquellen. Veraltete Dokumente führen zu veralteten Antworten – Kuratieren ist Teil des Agent-Betriebs.",
    why: [
      "Antwortqualität hängt direkt an der Qualität der Wissensquellen.",
      "Trigger bestimmen, welche Dokumente aktuell sind.",
      "Mehr Nutzer verbessern die Aktualität automatisch.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-buy-001", audience: MK, mode: "use-case", type: "Build or Buy", category: "create-edit",
    product: "Copilot in Outlook", skill: "use-case-design", difficulty: 2,
    question: "Build or Buy: Bestehende Funktion oder eigener Agent?",
    clues: ["Mitarbeitende wollen E-Mail-Threads schneller zusammenfassen. Ein Maker schlägt vor, dafür einen eigenen Agent zu bauen."],
    answers: [
      "Bestehende Funktion nutzen: Copilot in Outlook",
      "Eigenen Agent in Copilot Studio bauen",
      "Agent Flow mit täglichem Trigger",
      "Eigenen Agent im Agent Builder",
    ],
    correctAnswer: "Bestehende Funktion nutzen: Copilot in Outlook",
    explanation:
      "Copilot in Outlook fasst Threads bereits zusammen. Einen eigenen Agent für eine vorhandene Standardfunktion zu bauen erzeugt Pflegeaufwand ohne Mehrwert.",
    why: [
      "Was der Standard schon kann, muss man nicht nachbauen.",
      "Nur eigene Agents dürfen E-Mails lesen.",
      "Zusammenfassungen sind nur mit Agent Flows möglich.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "maker-prompt-001", audience: MK, mode: "use-case", type: "Prompt Repair", category: "prompt-trust",
    product: "Instructions", skill: "prompting", difficulty: 2,
    question: "Welche Instructions reparieren die schwache Vorgabe am besten?",
    clues: ["Schwache Instructions für einen Reiserichtlinien-Agent: „Sei hilfreich.“"],
    answers: [
      "Beantworte Fragen zur Reiserichtlinie nur auf Basis der hinterlegten Dokumente, nenne die Quelle und sage klar, wenn die Antwort nicht enthalten ist – verweise dann auf das HR-Serviceportal.",
      "Sei sehr, sehr hilfreich und freundlich.",
      "Beantworte alle Fragen zu allen Themen so gut du kannst.",
      "Erfinde eine plausible Antwort, wenn du nichts findest.",
    ],
    correctAnswer:
      "Beantworte Fragen zur Reiserichtlinie nur auf Basis der hinterlegten Dokumente, nenne die Quelle und sage klar, wenn die Antwort nicht enthalten ist – verweise dann auf das HR-Serviceportal.",
    explanation:
      "Gute Instructions legen Zweck, Wissensgrundlage, Quellenangabe und den Umgang mit Wissenslücken fest. „Hilfreich sein“ allein steuert nichts.",
    why: [
      "Klarer Scope, Quellenpflicht und ein Fallback verhindern erfundene Antworten.",
      "Freundlichkeit ist die wichtigste Eigenschaft von Instructions.",
      "Ein breiter Scope macht Agents zuverlässiger.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-usecase-001", audience: MK, mode: "use-case", category: "build-extend", product: "Agent Flows",
    skill: "use-case-design", difficulty: 2,
    clues: ["Jeden Montag um 8 Uhr soll eine Zusammenfassung neuer Einträge einer SharePoint-Liste per Teams an ein Team gehen."],
    answers: [
      "Agent Flow oder Workflow in Copilot Studio mit Zeitplan-Trigger",
      "Agent Builder mit SharePoint als Wissen",
      "Copilot Chat mit einer Kalender-Erinnerung",
      "Copilot in Teams",
    ],
    correctAnswer: "Agent Flow oder Workflow in Copilot Studio mit Zeitplan-Trigger",
    explanation:
      "Zeitgesteuert, wiederkehrend, mit Aktion (Teams-Nachricht): Das ist ein Flow mit Zeitplan-Trigger. Agent Flows können dabei auch Prompts für die Zusammenfassung ausführen.",
    why: [
      "Ein Zeitplan-Trigger startet den Ablauf ohne menschliches Zutun.",
      "Agent Builder verschickt automatisch wöchentliche Berichte.",
      "Copilot in Teams liest SharePoint-Listen jeden Montag von selbst.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-myth-001", audience: MK, mode: "use-case", type: "Myth or Fact", category: "prompt-trust",
    product: "Knowledge Sources", skill: "data-grounding", difficulty: 2,
    question: "Mythos oder Fakt?",
    clues: ["„Je mehr Wissensquellen ein Agent hat, desto besser werden automatisch seine Antworten.“"],
    answers: ["Mythos", "Fakt"],
    correctAnswer: "Mythos",
    explanation:
      "Masse ersetzt keine Qualität: Widersprüchliche, veraltete oder thematisch fremde Quellen verschlechtern Antworten. Kuratierte, fokussierte Quellen passen zum Zweck des Agents.",
    why: [
      "Antwortqualität hängt an Relevanz und Aktualität der Quellen, nicht an ihrer Anzahl.",
      "Jede zusätzliche Quelle erhöht die Genauigkeit linear.",
      "Agents ignorieren Quellen ohnehin.",
    ],
    sourceUrl: S.studio,
  }),

  // ───────────── Maker · Tool oder Aufgabe? ─────────────
  q({
    id: "maker-tool-001", audience: MK, mode: "tool-or-task", category: "build-extend", product: "Agent Builder",
    skill: "agent-knowledge", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Agent soll Fragen zur Reisekostenrichtlinie aus einer SharePoint-Bibliothek beantworten. Aktionen sind nicht nötig."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Agent Builder",
    explanation:
      "Wissensbasiert, fokussiert, ohne Aktionen: Agent Builder. Copilot Studio wird erst nötig, wenn Aktionen, Connectors oder Workflows dazukommen.",
    why: [
      "Nur Wissen, kein Prozess – der einfache Builder reicht.",
      "Richtlinien-Agents müssen immer in Copilot Studio entstehen.",
      "Richtlinienfragen beantwortet man besser ohne Copilot.",
    ],
    sourceUrl: S.agentBuilder,
  }),
  q({
    id: "maker-tool-002", audience: MK, mode: "tool-or-task", category: "build-extend", product: "Copilot Studio",
    skill: "agent-knowledge", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Agent soll Bestellungen über einen Connector im ERP-System anlegen und den Status zurückmelden."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Studio (Agent oder Workflow)",
    explanation:
      "Aktionen in Fremdsystemen über Connectors sind ein Fall für Copilot Studio. Agent Builder ist für einfache, wissensbasierte Agents gedacht.",
    why: [
      "Schreibende Aktionen über Connectors brauchen Tools in Copilot Studio.",
      "Bestellungen kann Copilot Chat direkt im ERP anlegen.",
      "ERP-Systeme lassen sich grundsätzlich nicht anbinden.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-tool-003", audience: MK, mode: "tool-or-task", category: "ask-find", product: "Copilot Chat",
    skill: "tool-selection", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Marketing-Team möchte einmalig fünf Varianten eines Produkttexts für Social Media."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Chat",
    explanation:
      "Einmalige Kreativarbeit braucht keinen Agent und keinen Workflow. Ein guter Prompt in Copilot Chat liefert die Varianten sofort.",
    why: [
      "Einmalig und ohne Prozess – ein Agent wäre Overengineering.",
      "Texte für Social Media erfordern einen Connector.",
      "Kreativtexte sind nur mit Agent Flows möglich.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "maker-tool-004", audience: MK, mode: "tool-or-task", category: "build-extend", product: "Copilot Studio",
    skill: "use-case-design", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Jede neue Rechnung im Gruppenpostfach soll automatisch abgelegt werden; ab einem festgelegten Betrag braucht es eine Freigabe."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Studio (Agent oder Workflow)",
    explanation:
      "Ereignis-Trigger, Ablage und Freigabe mit Human-in-the-Loop: ein Workflow in Copilot Studio (oder Power Automate). Kein Prompt läuft bei jeder neuen E-Mail von selbst.",
    why: [
      "Wiederkehrender, ereignisgesteuerter Prozess mit Freigabeschritt = Workflow.",
      "Rechnungen dürfen nur manuell abgelegt werden.",
      "Copilot in Outlook legt Rechnungen automatisch nach Betrag ab.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-tool-005", audience: MK, mode: "tool-or-task", category: "build-extend", product: "Agents",
    skill: "use-case-design", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Für IT-Fragen existiert bereits ein freigegebener Helpdesk-Agent. Ein Team will einen fast identischen eigenen Agent bauen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Bestehender Agent",
    explanation:
      "Doppelte Agents erzeugen Wildwuchs, widersprüchliche Antworten und Pflegeaufwand. Besser: den bestehenden Agent nutzen und Verbesserungen bei dessen Ownern einbringen. Ein neuer Agent im Agent Builder wäre hier nur eine Kopie.",
    why: [
      "Wiederverwenden verhindert Wildwuchs und doppelte Pflege.",
      "Jedes Team braucht aus Sicherheitsgründen einen eigenen Agent.",
      "Bestehende Agents dürfen nicht von anderen Teams genutzt werden.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "maker-tool-006", audience: MK, mode: "tool-or-task", category: "plan-execute", product: "Copilot Cowork",
    skill: "tool-selection", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Maker soll einmalig drei Projektordner analysieren und daraus einen Statusbericht samt Präsentation erstellen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot Cowork",
    explanation:
      "Einmaliger, mehrstufiger Arbeitsauftrag: Cowork. Ein Agent lohnt sich erst, wenn derselbe Ablauf wiederkehrend von mehreren Personen gebraucht wird.",
    why: [
      "Einmalig, aber mehrstufig – dafür ist Cowork gemacht, nicht ein neuer Agent.",
      "Für jede Analyse muss zuerst ein Agent gebaut werden.",
      "Präsentationen lassen sich nur ohne Copilot erstellen.",
    ],
    sourceUrl: S.coworkNew,
  }),
  q({
    id: "maker-tool-007", audience: MK, mode: "tool-or-task", category: "create-edit", product: "Copilot in Excel",
    skill: "tool-selection", difficulty: 1,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Eine Abteilungsleiterin möchte eine Budgettabelle bereinigen und Formeln ergänzen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Copilot in einer Microsoft-365-App",
    explanation:
      "Arbeit an einer konkreten Tabelle gehört zu Copilot in Excel: Formeln vorschlagen, erklären, Daten analysieren. Weder Agent noch Workflow sind nötig.",
    why: [
      "Die Tabelle ist das Arbeitsobjekt – der App-Copilot arbeitet direkt darin.",
      "Formeln kann nur ein Agent in Copilot Studio erstellen.",
      "Budgetdaten dürfen nie in Excel bearbeitet werden.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "maker-tool-008", audience: MK, mode: "tool-or-task", category: "prompt-trust", product: "Grenzen von Copilot",
    skill: "governance", difficulty: 2,
    question: "Womit sollte dieser Fall gelöst werden?",
    clues: ["Ein Agent soll aus Chatverläufen die Leistung einzelner Mitarbeitender bewerten und Kündigungsempfehlungen aussprechen."],
    answers: TOOL_OPTIONS,
    correctAnswer: "Bewusst nicht mit Copilot",
    explanation:
      "Bewertungen und Urteile über Mitarbeitende auf Basis ihrer Kommunikation gelten als Workplace Harms. Microsoft schränkt solche Nutzungen ein – Personalentscheidungen gehören zu Menschen und HR-Prozessen. Auch ein Agent in Copilot Studio ändert daran nichts – er wäre dafür das falsche Werkzeug.",
    why: [
      "Leistungsurteile über Personen aus Kommunikation sind ein eingeschränkter Einsatzzweck.",
      "Mit genug Wissensquellen ist das ein idealer Agent.",
      "Solange der Agent freundlich formuliert, ist es unproblematisch.",
    ],
    sourceUrl: S.privacy,
  }),

  // ───────────── Administrator · Wer bin ich? ─────────────
  q({
    id: "admin-orgmessages-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Organizational Messages",
    skill: "adoption", difficulty: 2,
    clues: [
      "Ich erreiche Benutzer direkt im Arbeitsfluss.",
      "Ich spreche gezielt Gruppen an statt alle Mitarbeitenden.",
      "Ich werde oft aus Nutzungsberichten heraus angestossen.",
      "500 Lizenzen, viele in den letzten 28 Tagen ungenutzt – genau diese Gruppe erreiche ich.",
    ],
    answers: ["Organizational Messages", "AI Adoption Score", "Microsoft Purview", "Agent Inventory"],
    correctAnswer: "Organizational Messages",
    explanation:
      "Im Copilot Usage Report lassen sich inaktive Benutzer erkennen und über Organizational Messages gezielt ansprechen. Der Adoption Score misst – er kommuniziert nicht.",
    why: [
      "Organizational Messages verwandeln Nutzungs-Insights in gezielte Massnahmen.",
      "Organizational Messages sind Sicherheitswarnungen von Purview.",
      "Organizational Messages gehen technisch immer an alle Mitarbeitenden.",
    ],
    sourceUrl: S.trackAdoption,
  }),
  q({
    id: "admin-adoptionscore-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "AI Adoption Score",
    skill: "adoption", difficulty: 2,
    clues: [
      "Ich messe, wie verankert KI-Nutzung im Alltag ist.",
      "Mich interessiert nicht, ob jemand Copilot einmal ausprobiert hat.",
      "Ich betrachte Nutzung an durchschnittlich mindestens drei Tagen pro Woche.",
      "Alternativ zählen 12 der letzten 28 Tage.",
    ],
    answers: ["AI Adoption Score", "Copilot Usage Report", "Purview Audit", "Power Platform Admin Center"],
    correctAnswer: "AI Adoption Score",
    explanation:
      "Der AI Adoption Score orientiert sich daran, ob lizenzierte Benutzer Copilot durchschnittlich an mindestens drei Tagen pro Woche beziehungsweise an 12 der letzten 28 Tage verwenden. Der Usage Report zeigt dagegen detaillierte Trends und inaktive Benutzer.",
    why: [
      "Der Score misst regelmässige Nutzung – nicht bloss Aktivierung.",
      "Der Score zählt nur zugewiesene Lizenzen.",
      "Der Score bewertet die Qualität einzelner Prompts.",
    ],
    sourceUrl: S.adoptionScore,
  }),
  q({
    id: "admin-usagereport-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Copilot Usage Report",
    skill: "adoption", difficulty: 1,
    clues: [
      "Ich zeige Nutzungstrends über die Zeit.",
      "Ich mache inaktive lizenzierte Benutzer sichtbar.",
      "Ich unterscheide Nutzung in Apps wie Teams, Outlook, Word, Excel und PowerPoint.",
      "Aus mir heraus kannst du Organizational Messages anstossen.",
    ],
    answers: ["Copilot Usage Report", "AI Adoption Score", "DSPM for AI", "Agent Inventory"],
    correctAnswer: "Copilot Usage Report",
    explanation:
      "Der Copilot Usage Report zeigt Nutzungstrends und inaktive Benutzer in den Microsoft-365-Apps. Der Copilot Chat Usage Report ergänzt die Sicht auf die Chat-Nutzung.",
    why: [
      "Trends und Inaktive pro App – dafür ist der Usage Report da.",
      "Der Usage Report schützt sensible Daten vor Copilot.",
      "Der Usage Report listet alle Agents im Tenant.",
    ],
    sourceUrl: S.trackAdoption,
  }),
  q({
    id: "admin-controls-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Copilot Controls (Copilot Control System)",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich bin ein Rahmenwerk, kein einzelnes Portal.",
      "Ich habe drei Säulen.",
      "Sicherheit und Governance, Management-Controls, Messung und Reporting.",
      "Meine Einstellungen findest du im Microsoft 365 Admin Center, im Power Platform Admin Center und in Copilot Studio.",
    ],
    answers: ["Copilot Controls (Copilot Control System)", "Microsoft Purview", "Copilot Analytics", "Power Platform Admin Center"],
    correctAnswer: "Copilot Controls (Copilot Control System)",
    explanation:
      "Copilot Controls bilden den integrierten Rahmen, um Daten zu schützen, Copilot und Agents zu verwalten und Adoption und Wirkung zu messen. Purview und Copilot Analytics sind Bausteine darin.",
    why: [
      "Ein Rahmen über Sicherheit, Management und Messung – nicht ein einzelnes Werkzeug.",
      "Copilot Controls sind ein einzelner Schalter, der Copilot ein- oder ausschaltet.",
      "Copilot Controls gelten nur für Copilot Studio.",
    ],
    sourceUrl: S.controls,
  }),
  q({
    id: "admin-analytics-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Copilot Analytics",
    skill: "adoption", difficulty: 2,
    clues: [
      "Ich bin die Säule für Messung und Reporting.",
      "Ich helfe, Adoption und Geschäftsnutzen zu verstehen.",
      "Ich betrachte Readiness, Produktivitätswirkung und ROI.",
      "In mir laufen die Messfunktionen rund um Copilot zusammen.",
    ],
    answers: ["Copilot Analytics", "AI Adoption Score", "Copilot Usage Report", "Purview Audit"],
    correctAnswer: "Copilot Analytics",
    explanation:
      "Messung und Reporting der Copilot Controls kommen vor allem in Copilot Analytics zusammen: Readiness, Adoption, Produktivitätswirkung und ROI. Der Usage Report ist ein einzelner Bericht darin.",
    why: [
      "Copilot Analytics bündelt Adoption, Wirkung und Business Value.",
      "Copilot Analytics klassifiziert vertrauliche Dateien.",
      "Copilot Analytics ist nur ein anderer Name für den Usage Report.",
    ],
    sourceUrl: S.controls,
  }),
  q({
    id: "admin-purview-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Microsoft Purview",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich klassifiziere und kennzeichne Daten nach ihrer Sensibilität.",
      "Ich helfe, Oversharing und Datenabfluss bei KI zu verhindern.",
      "Ich erfasse Prompts und Antworten für Audit, eDiscovery und Aufbewahrung.",
      "Mein Einstiegspunkt für KI heisst Data Security Posture Management.",
    ],
    answers: ["Microsoft Purview", "SharePoint Advanced Management", "Power Platform Admin Center", "Microsoft 365 Admin Center"],
    correctAnswer: "Microsoft Purview",
    explanation:
      "Microsoft Purview schützt Daten mit Sensitivity Labels, DLP, Audit, eDiscovery und Aufbewahrung – auch für Copilot und Agents. DSPM ist der Einstieg für KI-Szenarien.",
    why: [
      "Purview ist die Daten-Sicherheits- und Compliance-Schicht für KI-Interaktionen.",
      "Purview misst den Adoption Score.",
      "Purview baut Agents für Compliance-Teams.",
    ],
    sourceUrl: S.purview,
  }),
  q({
    id: "admin-sam-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "SharePoint Advanced Management",
    skill: "data-grounding", difficulty: 2,
    clues: [
      "Ich helfe, Oversharing in SharePoint zu reduzieren.",
      "Ich räume inaktive Sites auf.",
      "Dadurch werden die Datenquellen von Copilot sauberer.",
      "Ich kann die Auffindbarkeit bestimmter Sites einschränken, während Prüfungen laufen.",
    ],
    answers: ["SharePoint Advanced Management", "Microsoft Purview", "Power Platform Admin Center", "Organizational Messages"],
    correctAnswer: "SharePoint Advanced Management",
    explanation:
      "SharePoint Advanced Management reduziert Oversharing und bereinigt inaktive Sites; Restricted Content Discovery begrenzt die Auffindbarkeit während Reviews. Das verbessert die Qualität von Copilot-Antworten. Microsoft Purview klassifiziert dagegen Inhalte, räumt aber keine Sites auf.",
    why: [
      "Saubere Berechtigungen und Sites sind die Datenbasis guter Copilot-Antworten.",
      "SAM verschlüsselt alle Dateien automatisch.",
      "SAM sendet Adoption-Nachrichten an Benutzer.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "admin-ppac-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Power Platform Admin Center",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich bin die Verwaltungszentrale für Power Apps, Power Automate und Copilot Studio.",
      "Hier werden Umgebungen verwaltet.",
      "Ich verwalte Datenrichtlinien für Connectors.",
      "Änderungen an meinen Richtlinien können bis zu 24 Stunden brauchen, bis sie überall greifen.",
    ],
    answers: ["Power Platform Admin Center", "Microsoft 365 Admin Center", "Microsoft Purview", "Copilot Studio"],
    correctAnswer: "Power Platform Admin Center",
    explanation:
      "Im Power Platform Admin Center verwalten Admins Umgebungen und Datenrichtlinien für Connectors. Die volle Durchsetzung dauert in Extremfällen bis zu 24 Stunden, meist unter einer Stunde. Lizenzen für Copilot werden dagegen im Microsoft 365 Admin Center verwaltet.",
    why: [
      "Umgebungen und Connector-Richtlinien sind Power-Platform-Governance.",
      "Lizenzen für Copilot weist man nur im Power Platform Admin Center zu.",
      "Das PPAC ist ein Maker-Werkzeug zum Bauen von Agents.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "admin-dlp-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Datenrichtlinien (DLP) im PPAC",
    skill: "governance", difficulty: 3,
    clues: [
      "Ich bin eine Leitplanke für Connectors.",
      "Ein Maker kann seinen Flow nicht speichern, wenn er einen von mir blockierten Connector nutzt.",
      "Bestehende Apps und Flows, die mich verletzen, werden ausgesetzt.",
      "Ich wirke in Power Apps, Power Automate und Copilot Studio.",
    ],
    answers: ["Datenrichtlinien (DLP) im PPAC", "Sensitivity Labels", "Restricted Content Discovery", "Organizational Messages"],
    correctAnswer: "Datenrichtlinien (DLP) im PPAC",
    explanation:
      "Datenrichtlinien im Power Platform Admin Center steuern Connectors zur Design- und Laufzeit. Sensitivity Labels schützen dagegen Inhalte, nicht Connector-Kombinationen.",
    why: [
      "Sie regeln, welche Connectors genutzt und kombiniert werden dürfen.",
      "Sie verschlüsseln Word-Dokumente.",
      "Sie wirken ausschliesslich in Copilot Chat.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "admin-inventory-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Agent Inventory",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich zeige, welche Agents in der Organisation existieren.",
      "Ich helfe, Agent-Erstellung und Agent-Nutzung auseinanderzuhalten.",
      "Ich bin Teil der Administration in Copilot Studio.",
      "Mit mir behältst du Wildwuchs im Blick, bevor er zum Risiko wird.",
    ],
    answers: ["Agent Inventory", "Copilot Usage Report", "Purview Audit", "Integrated Apps"],
    correctAnswer: "Agent Inventory",
    explanation:
      "Die Administration in Copilot Studio inventarisiert, sichert und verwaltet Agents organisationsweit. Der Usage Report zeigt dagegen die Nutzung von Copilot durch Benutzer.",
    why: [
      "Inventar = welche Agents gibt es; Nutzung = wer verwendet sie.",
      "Das Agent Inventory zeigt nur Agents von Microsoft.",
      "Das Agent Inventory ersetzt Datenrichtlinien.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "admin-integratedapps-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "Integrated Apps",
    skill: "governance", difficulty: 3,
    clues: [
      "Ich bin ein Bereich im Microsoft 365 Admin Center.",
      "Hier siehst du, welche Berechtigungen und Datenzugriffe ein Agent benötigt.",
      "Hier findest du Nutzungsbedingungen und Datenschutzerklärung eines Agents.",
      "Hier entscheidest du, welche Agents in der Organisation erlaubt sind.",
    ],
    answers: ["Integrated Apps", "Agent Inventory", "Power Platform Admin Center", "Microsoft Purview"],
    correctAnswer: "Integrated Apps",
    explanation:
      "Im Bereich Integrated Apps des Microsoft 365 Admin Centers prüfen Admins Berechtigungen, Nutzungsbedingungen und Datenschutzerklärungen von Agents und legen fest, welche erlaubt sind.",
    why: [
      "Hier wird über Zulassung und Zuweisung von Agents für Benutzer entschieden.",
      "Integrated Apps ist ein Power-Automate-Connector.",
      "Integrated Apps klassifiziert Dateien nach Sensibilität.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "admin-airole-001", audience: AD, mode: "who-am-i", category: "govern-measure", product: "AI Administrator",
    skill: "governance", difficulty: 2,
    clues: [
      "Ich bin eine Rolle, kein Portal.",
      "Ich verwalte Copilot- und KI-Funktionen.",
      "Ich folge dem Prinzip der minimalen Rechte.",
      "Mit mir braucht niemand Global-Administrator-Rechte, nur um Copilot zu verwalten.",
    ],
    answers: ["AI Administrator", "Global Administrator", "Copilot Studio Maker", "Compliance Administrator"],
    correctAnswer: "AI Administrator",
    explanation:
      "Die Rolle AI Administrator ermöglicht Least-Privilege-Verwaltung von Copilot- und KI-Funktionen ohne Global-Administrator-Rechte. Global Administrator wäre für diese Aufgabe zu weitreichend.",
    why: [
      "Least Privilege: genau die Rechte, die für Copilot-Verwaltung nötig sind.",
      "Für Copilot-Einstellungen braucht man immer Global Admin.",
      "Die Rolle ist für Maker gedacht, die Agents veröffentlichen.",
    ],
    sourceUrl: S.overview,
  }),

  // ───────────── Administrator · Welcher Use Case bin ich? ─────────────
  q({
    id: "admin-usecase-001", audience: AD, mode: "use-case", category: "govern-measure", product: "Organizational Messages",
    skill: "adoption", difficulty: 1,
    question: "Welche Massnahme passt am besten?",
    clues: [
      "500 Benutzer besitzen eine Copilot-Lizenz.",
      "Viele davon haben Copilot innerhalb der letzten 28 Tage nicht verwendet.",
      "Ich möchte diese Gruppe gezielt erreichen, ohne alle Mitarbeitenden anzuschreiben.",
    ],
    answers: [
      "Organizational Messages aus dem Copilot Usage Report",
      "Rundmail an alle Mitarbeitenden",
      "Lizenzen sofort entziehen",
      "Purview-Audit-Suche starten",
    ],
    correctAnswer: "Organizational Messages aus dem Copilot Usage Report",
    explanation:
      "Der Usage Report identifiziert inaktive Benutzer; Organizational Messages erreichen genau diese Gruppe im Arbeitsfluss. Eine Rundmail streut, ein Lizenzentzug ohne Enablement verschenkt Potenzial.",
    why: [
      "Daten zeigen die Zielgruppe, Organizational Messages erreichen sie gezielt.",
      "Inaktive Lizenzen sind immer ein Sicherheitsvorfall.",
      "Purview Audit versendet Adoption-Kampagnen.",
    ],
    sourceUrl: S.trackAdoption,
  }),
  q({
    id: "admin-alarm-001", audience: AD, mode: "use-case", type: "Governance Alarm", category: "govern-measure",
    product: "Oversharing", skill: "data-grounding", difficulty: 2,
    question: "Governance Alarm: Was ist hier das eigentliche Problem?",
    clues: ["Im Pilot findet Copilot vertrauliche Gehaltslisten, weil eine SharePoint-Site für alle internen Benutzer freigegeben ist."],
    answers: [
      "Oversharing durch zu weite Berechtigungen – Freigaben bereinigen, etwa mit SharePoint Advanced Management",
      "Copilot umgeht Berechtigungen und muss abgeschaltet werden",
      "Ein Fehler in Copilot – Ticket bei Microsoft eröffnen",
      "Kein Problem, solche Treffer sehen nur Administratoren",
    ],
    correctAnswer: "Oversharing durch zu weite Berechtigungen – Freigaben bereinigen, etwa mit SharePoint Advanced Management",
    explanation:
      "Copilot zeigt nur Inhalte, auf die Benutzer Leserechte haben. Wenn Copilot vertrauliche Inhalte findet, war die Datei bereits zu weit freigegeben – Copilot macht das Oversharing sichtbar. Ein Abschalten von Copilot würde dagegen nur das Symptom verstecken.",
    why: [
      "Copilot respektiert Berechtigungen – die Ursache liegt in der Freigabe.",
      "Copilot hat eigene Superuser-Rechte.",
      "Gehaltslisten sind für Copilot grundsätzlich gesperrt.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "admin-decide-001", audience: AD, mode: "use-case", type: "Entscheide dich", category: "govern-measure",
    product: "AI Adoption Score", skill: "adoption", difficulty: 1,
    question: "Entscheide dich: Welche Kennzahl passt besser?",
    clues: ["Du willst wissen, ob Copilot im Alltag verankert ist – nicht nur, ob es ausprobiert wurde."],
    answers: ["AI Adoption Score", "Anzahl zugewiesener Lizenzen"],
    correctAnswer: "AI Adoption Score",
    explanation:
      "Zugewiesene Lizenzen sagen nichts über Nutzung aus. Der AI Adoption Score betrachtet regelmässige Nutzung an mindestens drei Tagen pro Woche beziehungsweise 12 von 28 Tagen.",
    why: [
      "Adoption ist regelmässige Nutzung – nicht Verfügbarkeit.",
      "Jede zugewiesene Lizenz bedeutet automatisch aktive Nutzung.",
      "Der Score misst nur die Anzahl der Agents.",
    ],
    sourceUrl: S.adoptionScore,
  }),
  q({
    id: "admin-myth-001", audience: AD, mode: "use-case", type: "Myth or Fact", category: "govern-measure",
    product: "Datenschutz", skill: "governance", difficulty: 1,
    question: "Mythos oder Fakt?",
    clues: ["„Prompts und Antworten aus Microsoft Copilot werden zum Training der Foundation-Modelle verwendet.“"],
    answers: ["Mythos", "Fakt"],
    correctAnswer: "Mythos",
    explanation:
      "Prompts, Antworten und über Microsoft Graph abgerufene Daten werden nicht zum Training der Foundation-LLMs verwendet. Diese Frage taucht in fast jedem Rollout auf – gut, wenn Admins sie sicher beantworten.",
    why: [
      "Microsoft schliesst das Training von Foundation-Modellen mit Prompts und Graph-Daten aus.",
      "Alle Prompts fliessen direkt in das nächste Modell-Update.",
      "Nur Prompts aus Teams werden für das Training genutzt.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "admin-odd-001", audience: AD, mode: "use-case", type: "Odd One Out", category: "govern-measure",
    product: "Copilot Controls (Copilot Control System)", skill: "governance", difficulty: 1,
    question: "Odd One Out: Was gehört NICHT zu den drei Säulen der Copilot Controls?",
    clues: ["Drei Säulen strukturieren die Copilot Controls, eine Option ist erfunden."],
    answers: ["Sicherheit und Governance", "Management-Controls", "Messung und Reporting", "Quellcode-Verwaltung für Agents"],
    correctAnswer: "Quellcode-Verwaltung für Agents",
    explanation:
      "Die Copilot Controls bestehen aus Sicherheit und Governance, Management-Controls sowie Messung und Reporting. Quellcode-Verwaltung ist ein Entwicklerthema und gehört nicht dazu.",
    why: [
      "Die drei Säulen sind Schutz, Steuerung und Messung.",
      "Quellcode-Verwaltung ist die wichtigste Säule.",
      "Messung gehört nicht zu den Copilot Controls.",
    ],
    sourceUrl: S.controls,
  }),
  q({
    id: "admin-nba-001", audience: AD, mode: "use-case", type: "Next Best Action", category: "govern-measure",
    product: "Adoption-Massnahmen", skill: "adoption", difficulty: 2,
    question: "Was ist der nächste sinnvolle Schritt?",
    clues: ["Die Copilot-Nutzung im Vertrieb ist hoch, in der Buchhaltung kaum vorhanden. Technisch ist alles gleich konfiguriert."],
    answers: [
      "Nutzung nach Abteilung auswerten, Enablement für die Buchhaltung planen und per Organizational Message begleiten",
      "Allen Abteilungen dieselbe Rundmail schicken",
      "Buchhaltungslizenzen ohne Gespräch entziehen",
      "Abwarten – das regelt sich von selbst",
    ],
    correctAnswer: "Nutzung nach Abteilung auswerten, Enablement für die Buchhaltung planen und per Organizational Message begleiten",
    explanation:
      "Adoption-Massnahmen sollten aus Nutzungsdaten abgeleitet werden: Zielgruppe erkennen, passende Use Cases zeigen, gezielt kommunizieren. Gleich konfiguriert heisst: Es ist ein Enablement-, kein Technikproblem. Eine Rundmail an alle wäre dagegen zu unspezifisch.",
    why: [
      "Datenbasierte, zielgruppengenaue Massnahmen wirken besser als Gleichverteilung.",
      "Niedrige Nutzung ist immer ein technischer Fehler.",
      "Lizenzentzug steigert die Adoption in der Abteilung.",
    ],
    sourceUrl: S.trackAdoption,
  }),
  q({
    id: "admin-alarm-002", audience: AD, mode: "use-case", type: "Governance Alarm", category: "govern-measure",
    product: "Environment Strategy", skill: "governance", difficulty: 2,
    question: "Governance Alarm: Welche Kontrolle fehlt?",
    clues: ["In der Default-Umgebung entstehen Dutzende Agents mit unterschiedlichen Connectors, ohne dass jemand den Überblick hat."],
    answers: [
      "Umgebungsstrategie und Connector-Governance – Umgebungen, Datenrichtlinien und Agent Inventory nutzen",
      "Es gibt zu wenige Agents",
      "Copilot Chat ist falsch konfiguriert",
      "Keine – Wildwuchs ist ein Zeichen guter Adoption",
    ],
    correctAnswer: "Umgebungsstrategie und Connector-Governance – Umgebungen, Datenrichtlinien und Agent Inventory nutzen",
    explanation:
      "Ohne Umgebungsstrategie, Datenrichtlinien und Inventar entsteht Wildwuchs mit Datenrisiken. Agent-Erstellung braucht Leitplanken – ein pauschales Verbot von Copilot Studio wäre dagegen überzogen.",
    why: [
      "Sichtbarkeit und Leitplanken trennen gesunde Adoption von Wildwuchs.",
      "Mehr Agents lösen das Problem.",
      "Connectors in der Default-Umgebung sind automatisch gesperrt.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "admin-decide-002", audience: AD, mode: "use-case", type: "Entscheide dich", category: "govern-measure",
    product: "Sensitivity Labels", skill: "governance", difficulty: 2,
    question: "Entscheide dich: Welche Lösung passt besser?",
    clues: ["Ein Fachbereich will vertrauliche Vorstandsunterlagen besser schützen – auch in Copilot-Antworten."],
    answers: [
      "Berechtigungen prüfen und Sensitivity Labels mit Verschlüsselung anwenden",
      "Copilot Chat für alle Benutzer entfernen",
    ],
    correctAnswer: "Berechtigungen prüfen und Sensitivity Labels mit Verschlüsselung anwenden",
    explanation:
      "Copilot respektiert Berechtigungen und die Nutzungsrechte verschlüsselter Labels (VIEW und EXTRACT). Gezielter Schutz der Inhalte wirkt präziser als ein pauschales Abschalten von Copilot Chat.",
    why: [
      "Schutz gehört an die Daten – Copilot hält sich an Berechtigungen und Labels.",
      "Labels werden von Copilot ignoriert.",
      "Nur das Abschalten von Copilot schützt Daten zuverlässig.",
    ],
    sourceUrl: S.purview,
  }),
  q({
    id: "admin-usecase-002", audience: AD, mode: "use-case", category: "govern-measure", product: "Microsoft Purview",
    skill: "governance", difficulty: 2,
    question: "Welches Werkzeug passt am besten?",
    clues: ["Ein Compliance-Team muss in einem Rechtsfall nachvollziehen, welche Prompts ein Benutzer gestellt hat."],
    answers: ["Microsoft Purview eDiscovery und Audit", "Copilot Usage Report", "Organizational Messages", "Agent Inventory"],
    correctAnswer: "Microsoft Purview eDiscovery und Audit",
    explanation:
      "Prompts und Antworten werden im Audit-Log erfasst und sind über eDiscovery auffindbar. Der Usage Report zeigt dagegen aggregierte Nutzung, keine Inhalte.",
    why: [
      "Inhalte von KI-Interaktionen sind Compliance-Daten – dafür gibt es Purview.",
      "Der Usage Report zeigt den Wortlaut aller Prompts.",
      "Prompts werden nirgends gespeichert.",
    ],
    sourceUrl: S.purview,
  }),
  q({
    id: "admin-usecase-003", audience: AD, mode: "use-case", category: "govern-measure", product: "Copilot Controls (Copilot Control System)",
    skill: "governance", difficulty: 3,
    question: "Welche Massnahme passt am besten?",
    clues: ["Copilot Chat soll in deiner Organisation keine Websuche mehr verwenden; Antworten sollen sich auf Arbeitsdaten stützen."],
    answers: [
      "Richtlinie „Allow web search in Copilot“ in den Copilot Controls anpassen",
      "Datenrichtlinie für Connectors im PPAC",
      "Sensitivity Label auf alle Dateien",
      "Organizational Message mit der Bitte um Verzicht",
    ],
    correctAnswer: "Richtlinie „Allow web search in Copilot“ in den Copilot Controls anpassen",
    explanation:
      "Web Grounding wird über die Richtlinie „Allow web search in Copilot“ gesteuert; sie gilt für Copilot-Chat-Erlebnisse über alle Lizenzen hinweg. Eine Bitte per Nachricht ist keine Kontrolle.",
    why: [
      "Eine technische Richtlinie setzt die Vorgabe durch – Kommunikation allein nicht.",
      "Websuche ist an Sensitivity Labels gekoppelt.",
      "Websuche lässt sich nur über Connectors abschalten.",
    ],
    sourceUrl: S.overview,
  }),

  // ───────────── Administrator · Tool oder Aufgabe? ─────────────
  q({
    id: "admin-tool-001", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Microsoft 365 Admin Center",
    skill: "governance", difficulty: 1,
    question: "Wo setzt du an?",
    clues: ["Du willst Copilot-Lizenzen gezielt einer Pilotgruppe zuweisen."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
    explanation:
      "Lizenzierung und Bereitstellung gehören zu den Management-Controls, die vor allem im Microsoft 365 Admin Center liegen. Purview oder das Power Platform Admin Center sind dagegen für Daten- und Connector-Governance zuständig.",
    why: [
      "Lizenzen und Bereitstellung sind Microsoft-365-Verwaltung.",
      "Lizenzen werden in Purview zugewiesen.",
      "Lizenzen weist man über Organizational Messages zu.",
    ],
    sourceUrl: S.controls,
  }),
  q({
    id: "admin-tool-002", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Power Platform Admin Center",
    skill: "governance", difficulty: 2,
    question: "Wo setzt du an?",
    clues: ["Ein Social-Media-Connector darf in keiner Umgebung mit Connectors für Geschäftsdaten kombiniert werden."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Power Platform Admin Center",
    explanation:
      "Connector-Kombinationen regeln Datenrichtlinien im Power Platform Admin Center. Purview schützt Inhalte, nicht Connector-Kombinationen.",
    why: [
      "Connector-Governance ist Power-Platform-Governance.",
      "Connectors werden in SharePoint Advanced Management gesteuert.",
      "Das lässt sich nur per Enablement lösen.",
    ],
    sourceUrl: S.dlp,
  }),
  q({
    id: "admin-tool-003", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Copilot Usage Report",
    skill: "adoption", difficulty: 1,
    question: "Wo setzt du an?",
    clues: ["Du sollst dem Management zeigen, wie sich aktive Copilot-Nutzer über die letzten 90 Tage entwickelt haben."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Copilot Usage Report / Copilot Analytics",
    explanation:
      "Nutzungsberichte bieten Ansichten über 7, 30, 90 oder 180 Tage mit aktiven Benutzern und Trends. Lizenzzuweisungen zeigen dagegen nur die Verfügbarkeit, nicht die Nutzung.",
    why: [
      "Trends über Zeit sind Reporting – nicht Sicherheit oder Lizenzierung.",
      "Nutzertrends findet man nur in Purview.",
      "Trends lassen sich nicht messen.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "admin-tool-004", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Microsoft Purview",
    skill: "governance", difficulty: 2,
    question: "Wo setzt du an?",
    clues: ["Prompts und Antworten sollen nach einer festgelegten Frist automatisch gelöscht werden."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Microsoft Purview",
    explanation:
      "Aufbewahrungsrichtlinien in Purview Data Lifecycle Management bewahren Prompts und Antworten auf oder löschen sie automatisch.",
    why: [
      "Aufbewahrung und Löschung sind Compliance-Funktionen von Purview.",
      "Prompts lassen sich nur im PPAC löschen.",
      "Nur Benutzer selbst können Prompts entfernen.",
    ],
    sourceUrl: S.purview,
  }),
  q({
    id: "admin-tool-005", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "SharePoint Advanced Management",
    skill: "data-grounding", difficulty: 2,
    question: "Wo setzt du an?",
    clues: ["Viele SharePoint-Sites sind veraltet und zu weit freigegeben. Das verschlechtert die Copilot-Antworten."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "SharePoint Advanced Management",
    explanation:
      "SharePoint Advanced Management reduziert Oversharing und bereinigt inaktive Sites – das räumt die Datenbasis von Copilot auf. Sensitivity Labels in Purview schützen Inhalte, räumen aber keine veralteten Sites auf.",
    why: [
      "Saubere Sites verbessern direkt das Grounding von Copilot.",
      "Veraltete Sites löscht der Usage Report automatisch.",
      "Oversharing ist ein reines Enablement-Thema.",
    ],
    sourceUrl: S.overview,
  }),
  q({
    id: "admin-tool-006", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Enablement",
    skill: "adoption", difficulty: 2,
    question: "Wo setzt du an?",
    clues: ["Benutzer kennen Copilot, nutzen es aber kaum für Meetings. Technisch ist alles korrekt konfiguriert."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Keine Admin-Massnahme – Enablement",
    explanation:
      "Adoption und tatsächliche Nutzung sind nicht dasselbe: Wenn die Technik stimmt, helfen Trainings, Use-Case-Beispiele und Champions mehr als weitere Einstellungen im Admin Center.",
    why: [
      "Nicht jedes Adoption-Problem ist ein Konfigurationsproblem.",
      "Meetings lassen sich nur über das PPAC freischalten.",
      "Purview erhöht die Nutzung in Meetings.",
    ],
    sourceUrl: S.trackAdoption,
  }),
  q({
    id: "admin-tool-007", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Integrated Apps",
    skill: "governance", difficulty: 2,
    question: "Wo setzt du an?",
    clues: ["Du willst festlegen, welche Agents Benutzer in der Organisation verwenden dürfen."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Microsoft 365 Admin Center – Einstellungen und Lizenzen",
    explanation:
      "Im Bereich Integrated Apps des Microsoft 365 Admin Centers wählen Admins aus, welche Agents erlaubt sind, und prüfen deren Berechtigungen.",
    why: [
      "Zulassung von Agents für Benutzer ist Microsoft-365-Verwaltung.",
      "Agents werden ausschliesslich in Purview zugelassen.",
      "Agents dürfen alle Benutzer ohne Kontrolle nutzen.",
    ],
    sourceUrl: S.privacy,
  }),
  q({
    id: "admin-tool-008", audience: AD, mode: "tool-or-task", category: "govern-measure", product: "Microsoft Purview",
    skill: "governance", difficulty: 3,
    question: "Wo setzt du an?",
    clues: ["Du willst verhindern, dass Benutzer sensible Daten in KI-Websites von Drittanbietern einfügen."],
    answers: ADMIN_OPTIONS,
    correctAnswer: "Microsoft Purview",
    explanation:
      "Endpoint-DLP in Purview kann Benutzer warnen oder blockieren, wenn sie sensible Informationen in generative KI-Websites einfügen. DSPM liefert den Überblick über KI-Nutzung. Datenrichtlinien im Power Platform Admin Center regeln dagegen Connectors, nicht Browser-Websites.",
    why: [
      "Datenabfluss an externe KI-Dienste ist ein Fall für Purview-DLP.",
      "Das PPAC kontrolliert alle Browser-Websites.",
      "Eine Organizational Message blockiert das Einfügen technisch.",
    ],
    sourceUrl: S.purview,
  }),

  // ───────────── Review-Queue und ausgeschlossene Inhalte ─────────────
  q({
    id: "enduser-cowork-002", audience: EU, mode: "who-am-i", category: "plan-execute", product: "Copilot Cowork",
    skill: "tool-selection", difficulty: 3, status: "review",
    reviewReason: "Quelle aktualisiert (Funktionsumfang von Cowork nach Ignite 2026) – Hinweise 3 und 4 prüfen",
    clues: [
      "Ich arbeite mit Plugins und zusätzlichen Connectors.",
      "Ich übernehme mehrstufige Aufgaben.",
      "Ich nutze Projects als gemeinsamen Kontext.",
      "Ich frage nach, bevor ich etwas verändere.",
    ],
    answers: ["Copilot Cowork", "Copilot Chat", "Copilot Studio", "Agent Builder"],
    correctAnswer: "Copilot Cowork",
    explanation: "Copilot Cowork unterstützt mehrstufige Arbeiten, Projects sowie zusätzliche Plugins und Connectors.",
    why: [
      "Cowork führt mehrstufige Aufträge mit zusätzlichem Kontext aus.",
      "Cowork ist ein Admin-Portal.",
      "Cowork baut Agents für andere Benutzer.",
    ],
    sourceUrl: S.coworkNew,
    sourceLastChecked: "2026-11-20",
  }),
  q({
    id: "maker-harness-001", audience: MK, mode: "who-am-i", category: "build-extend", product: "Harness in Copilot Studio",
    skill: "agent-knowledge", difficulty: 3, status: "draft",
    reviewReason: "Neu generierter Entwurf – Zielgruppe und Schwierigkeit prüfen",
    clues: [
      "Ich bin die Engine hinter einem Agent oder Workflow.",
      "Ich beeinflusse, wie komplex eine Aufgabe sein darf.",
      "Ich beeinflusse auch die Abrechnung.",
      "Es gibt mich für Reasoning, für Kundengespräche und als Standard.",
    ],
    answers: ["Harness", "Topic", "Connector", "Trigger"],
    correctAnswer: "Harness",
    explanation: "Der Harness ist die Engine, auf der ein Agent oder Workflow läuft – er bestimmt Reasoning, Komplexität, Funktionen und Abrechnung.",
    why: [
      "Die Wahl des Harness prägt Fähigkeiten und Abrechnung.",
      "Ein Harness ist eine Wissensquelle.",
      "Ein Harness ist ein Admin-Bericht.",
    ],
    sourceUrl: S.studio,
  }),
  q({
    id: "enduser-chatapp-legacy-001", audience: EU, mode: "who-am-i", category: "ask-find", product: "Microsoft 365 Copilot Chat",
    skill: "tool-selection", difficulty: 1, status: "retired",
    reviewReason: "Produktname geändert: Die App heisst jetzt Microsoft Copilot Chat",
    clues: [
      "Ich bin die App für Chat-Erlebnisse.",
      "Ich heisse Microsoft 365 Copilot Chat.",
      "Ich bin unter copilot.cloud.microsoft erreichbar.",
      "Ich bin in Edge verfügbar.",
    ],
    answers: ["Microsoft 365 Copilot Chat", "Copilot Studio", "Copilot Cowork", "Agent Builder"],
    correctAnswer: "Microsoft 365 Copilot Chat",
    explanation: "Veraltet: Die App wurde in Microsoft Copilot Chat umbenannt.",
    why: ["Umbenannt in Microsoft Copilot Chat.", "Die App wurde eingestellt.", "Die App ist ein Admin-Tool."],
    sourceUrl: S.overview,
    sourceLastChecked: "2026-11-24",
    validUntil: "2026-11-24",
  }),
  q({
    id: "maker-adaptivecard-001", audience: MK, mode: "use-case", category: "build-extend", product: "Adaptive Cards",
    skill: "agent-knowledge", difficulty: 3, status: "draft", developerContent: true,
    reviewReason: "Dev-Inhalt erkannt (Adaptive-Card-JSON) – durch die Product Allowlist ausgeschlossen",
    clues: ["Ein Agent soll seine Antwort als Adaptive-Card-JSON mit eigenem Schema zurückgeben."],
    answers: ["Adaptive-Card-JSON im Manifest anpassen", "Agent Builder", "Copilot Chat", "Copilot Cowork"],
    correctAnswer: "Adaptive-Card-JSON im Manifest anpassen",
    explanation: "Entwickler-Thema – nicht Teil des Maker-Modus.",
    why: ["Code-Thema.", "Kein Code nötig.", "Nur für Admins."],
    sourceUrl: S.studio,
  }),
];

/** Gesamter Katalog: Grundkatalog plus Erweiterung aus Learn, Support und Adoption. */
export const QUESTIONS: Question[] = [...BASE_QUESTIONS, ...EXTRA_QUESTIONS];

export function shuffle<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
