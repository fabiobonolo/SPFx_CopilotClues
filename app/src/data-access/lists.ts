// Datenmodell: alle SharePoint-Listen von Copilot Clues an einer Stelle.
// Der Einrichtungs-Assistent legt sie genau so an, der Datenzugriff liest und schreibt nur diese Felder.

export type FieldType = "Text" | "Note" | "Number" | "Boolean" | "Choice";

export interface FieldDef {
  name: string;
  type: FieldType;
  indexed?: boolean;
  choices?: string[];
}

export type ListKey =
  | "spielerdaten"
  | "runden"
  | "fragenpruefung"
  | "fragenkatalog"
  | "admins"
  | "spielerregistry"
  | "rangliste"
  | "einstellungen";

export interface ListDef {
  key: ListKey;
  title: string;
  description: string;
  fields: FieldDef[];
  /**
   * own       = Spielende sehen und bearbeiten nur eigene Einträge (Elementberechtigungen der Liste)
   * own-write = alle lesen, bearbeiten nur eigene Einträge
   * read-only = Spielende lesen nur, schreiben dürfen Website-Besitzer (Copilot-Clues-Admins)
   */
  security: "own" | "own-write" | "read-only";
}

const T = (name: string, extra: Partial<FieldDef> = {}): FieldDef => ({ name, type: "Text", ...extra });
const N = (name: string): FieldDef => ({ name, type: "Number" });
const NOTE = (name: string): FieldDef => ({ name, type: "Note" });
const B = (name: string): FieldDef => ({ name, type: "Boolean" });

export const LISTS: Record<ListKey, ListDef> = {
  spielerdaten: {
    key: "spielerdaten",
    title: "CopilotClues-Spielerdaten",
    description: "Copilot Clues: beantwortete Herausforderungen (jede Person sieht nur ihre eigenen Einträge).",
    security: "own",
    fields: [
      T("SpielerId", { indexed: true }),
      T("SpielerName"),
      B("Geloest"),
      N("Punkte"),
      T("WarumKorrekt"),
      N("PromptChecks"),
      T("Skill"),
      T("Kategorie"),
      T("Modus"),
      T("Zielgruppe"),
      N("Zeitpunkt"),
    ],
  },
  runden: {
    key: "runden",
    title: "CopilotClues-Runden",
    description: "Copilot Clues: gespielte Runden (jede Person sieht nur ihre eigenen Einträge).",
    security: "own",
    fields: [
      T("SpielerId", { indexed: true }),
      T("SpielerName"),
      T("Rolle"),
      T("Modus"),
      T("Familie"),
      N("Punkte"),
      N("Richtig"),
      N("Anzahl"),
      N("Zeitpunkt"),
    ],
  },
  fragenpruefung: {
    key: "fragenpruefung",
    title: "CopilotClues-Fragenpruefung",
    description: "Copilot Clues: Prüfstatus und Quellen-Abgleich des Fragekatalogs (nur Admins schreiben).",
    security: "read-only",
    fields: [
      T("Status"),
      NOTE("Pruefgrund"),
      T("LearnErgebnis"),
      NOTE("LearnNotiz"),
      T("LearnGeprueftAm"),
      T("Produkt"),
      NOTE("KorrekteAntwort"),
      NOTE("QuelleUrl"),
      NOTE("Kernaussage"),
      N("GeaendertAm"),
      T("GeaendertVon"),
      // ab 1.2: für die Lückenanalyse der monatlichen Automatisierung
      T("Zielgruppe"),
      T("Modus"),
      T("Familie"),
    ],
  },
  fragenkatalog: {
    key: "fragenkatalog",
    title: "CopilotClues-Fragenkatalog",
    description:
      "Copilot Clues: Erweiterung des Fragekatalogs – neue Fragen und Neufassungen (z. B. aus der monatlichen Automatisierung). Neue Zeilen sind Entwürfe; freigegeben wird in der App.",
    security: "read-only",
    fields: [
      T("Status"),
      NOTE("FrageJson"),
      T("Ersetzt"),
      T("Herkunft"),
      NOTE("Notiz"),
      T("Produkt"),
      T("Zielgruppe"),
      T("Modus"),
      NOTE("QuelleUrl"),
      T("GueltigBis"),
    ],
  },
  admins: {
    key: "admins",
    title: "CopilotClues-Admins",
    description: "Copilot Clues: zusätzliche Admins (ergänzend zur Admin-Gruppe in Entra ID).",
    security: "read-only",
    fields: [T("BenutzerId", { indexed: true }), T("HinzugefuegtVon")],
  },
  spielerregistry: {
    key: "spielerregistry",
    title: "CopilotClues-Spielerregistry",
    description: "Copilot Clues: bekannte Spielende (Selbstregistrierung, manuell oder aus Entra ID).",
    security: "own-write",
    fields: [
      T("SpielerId", { indexed: true }),
      T("Email"),
      { name: "Typ", type: "Choice", choices: ["intern", "gast"] },
      B("Aktiv"),
      { name: "Quelle", type: "Choice", choices: ["entra", "manuell", "selbst"] },
      T("HinzugefuegtVon"),
    ],
  },
  rangliste: {
    key: "rangliste",
    title: "CopilotClues-Rangliste",
    description: "Copilot Clues: Ranglisten-Einträge nur von Personen, die der Teilnahme zugestimmt haben.",
    security: "own-write",
    fields: [T("SpielerId", { indexed: true }), NOTE("Daten"), N("Aktualisiert")],
  },
  einstellungen: {
    key: "einstellungen",
    title: "CopilotClues-Einstellungen",
    description: "Copilot Clues: Einstellungen dieser Installation (nur Admins schreiben).",
    security: "read-only",
    fields: [NOTE("Wert")],
  },
};

export const LIST_ORDER: ListKey[] = [
  "einstellungen",
  "admins",
  "spielerregistry",
  "spielerdaten",
  "runden",
  "fragenpruefung",
  "fragenkatalog",
  "rangliste",
];

/** Listen, die erst mit einem späteren Update dazukamen: Fehlen sie, läuft die App weiter (Admins sehen einen Update-Hinweis). */
export const OPTIONAL_LISTS: ListKey[] = ["fragenkatalog"];

/** Spalten, die beim Lesen angefordert werden. */
export function selectFields(def: ListDef): string[] {
  return ["ID", "Title", "Created", "Modified", "AuthorId", ...def.fields.map((f) => f.name)];
}
