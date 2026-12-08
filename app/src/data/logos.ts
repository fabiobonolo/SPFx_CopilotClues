// Produktlogos aus Fabios Logo-Sammlung ("Microsoft Logos", Stand 24.11.2026), lokal in der App gebündelt.
// Externe Bildquellen blockiert die veröffentlichte App aus Sicherheitsgründen, deshalb
// liegen die Dateien in src/assets/logos. Alle Logos sind Eigentum der Microsoft Corporation.
import agent365 from "@/assets/logos/agent365.svg";
import agentBuilder from "@/assets/logos/agent-builder.png.svg";
import aiBuilder from "@/assets/logos/ai-builder.svg";
import analyst from "@/assets/logos/analyst-agent.png.svg";
import copilot from "@/assets/logos/copilot.png.svg";
import copilotPages from "@/assets/logos/copilot-pages.png.svg";
import notebooks from "@/assets/logos/copilot-notebooks.svg";
import cowork from "@/assets/logos/cowork.png.svg";
import dataverse from "@/assets/logos/dataverse.svg";
import entra from "@/assets/logos/entra.png.svg";
import excel from "@/assets/logos/excel.png.svg";
import loop from "@/assets/logos/loop.png.svg";
import m365 from "@/assets/logos/m365.png.svg";
import onedrive from "@/assets/logos/onedrive.png.svg";
import onenote from "@/assets/logos/onenote.png.svg";
import outlook from "@/assets/logos/outlook.png.svg";
import planner from "@/assets/logos/planner.png.svg";
import powerApps from "@/assets/logos/power-apps.svg";
import automate from "@/assets/logos/power-automate.svg";
import platform from "@/assets/logos/power-platform.svg";
import powerpoint from "@/assets/logos/powerpoint.png.svg";
import prompting from "@/assets/logos/prompting.png.svg";
import purview from "@/assets/logos/purview.png.svg";
import researcher from "@/assets/logos/researcher.png.svg";
import sharepoint from "@/assets/logos/sharepoint.png.svg";
import studio from "@/assets/logos/copilot-studio.svg";
import teams from "@/assets/logos/teams.png.svg";
import vivaInsights from "@/assets/logos/viva-insights.png.svg";
import word from "@/assets/logos/word.png.svg";

export interface ProductLogo {
  name: string;
  src: string;
}

const L = (name: string, src: string): ProductLogo => ({ name, src });

export const LOGOS = {
  copilot: L("Microsoft 365 Copilot", copilot),
  cowork: L("Copilot Cowork", cowork),
  studio: L("Copilot Studio", studio),
  agentbuilder: L("Agent Builder", agentBuilder),
  agent365: L("Agent 365", agent365),
  researcher: L("Researcher", researcher),
  analyst: L("Analyst", analyst),
  pages: L("Copilot Pages", copilotPages),
  notebooks: L("Copilot Notebooks", notebooks),
  prompting: L("Prompting", prompting),
  automate: L("Power Automate", automate),
  powerapps: L("Power Apps", powerApps),
  aibuilder: L("AI Builder", aiBuilder),
  dataverse: L("Dataverse", dataverse),
  platform: L("Power Platform", platform),
  purview: L("Microsoft Purview", purview),
  entra: L("Microsoft Entra", entra),
  sharepoint: L("SharePoint", sharepoint),
  onedrive: L("OneDrive", onedrive),
  admin: L("Microsoft 365 Admin Center", m365),
  viva: L("Viva Insights / Copilot Analytics", vivaInsights),
  word: L("Word", word),
  excel: L("Excel", excel),
  powerpoint: L("PowerPoint", powerpoint),
  outlook: L("Outlook", outlook),
  teams: L("Teams", teams),
  onenote: L("OneNote", onenote),
  loop: L("Loop", loop),
  planner: L("Planner", planner),
} as const;

export type LogoKey = keyof typeof LOGOS;

// Reihenfolge zählt: spezifische Produkte vor allgemeinen Begriffen und vor dem Copilot-Logo.
const RULES: [RegExp, LogoKey][] = [
  [/cowork/i, "cowork"],
  [/\bin Word\b|^Word\b/i, "word"],
  [/\bExcel\b/i, "excel"],
  [/PowerPoint/i, "powerpoint"],
  [/\bOutlook\b/i, "outlook"],
  [/\bTeams\b/i, "teams"],
  [/OneNote/i, "onenote"],
  [/\bLoop\b/i, "loop"],
  [/Planner/i, "planner"],
  [/OneDrive/i, "onedrive"],
  [/Copilot Pages/i, "pages"],
  [/Notebooks?/i, "notebooks"],
  [/Researcher/i, "researcher"],
  [/Analyst/i, "analyst"],
  [/Copilot Studio|Agent Flows?|^Topics?$|^Harness|^Evaluations|Adaptive Card/i, "studio"],
  [/Agent Inventory|Agent 365/i, "agent365"],
  [/Agent Builder/i, "agentbuilder"],
  [/Power Automate/i, "automate"],
  [/Power Apps/i, "powerapps"],
  [/AI Builder/i, "aibuilder"],
  [/Dataverse/i, "dataverse"],
  [/Power Platform|PPAC|Umgebung|Environment Strategy|Connector Governance/i, "platform"],
  [/Purview|Sensitivity Label|DSPM|eDiscovery|Datenschutz/i, "purview"],
  [/SharePoint|Restricted Content Discovery|Oversharing/i, "sharepoint"],
  [/Administrator$/i, "entra"],
  [/Copilot Analytics|^Analytics$/i, "viva"],
  [/Admin Center|Integrated Apps|Organizational Message|Usage Report|Adoption Score|Copilot Controls|Lizenzzuweisung/i, "admin"],
  [/^Prompting$/i, "prompting"],
  [/Copilot Chat|Microsoft 365 Copilot|Copilot in einer Microsoft-365-App|Copilot Search|Work IQ|Web Grounding|Work Grounding/i, "copilot"],
];

/**
 * Logo zu einem Produkt- oder Werkzeugnamen. Ganze Sätze (Antwortoptionen mit Begründung,
 * Prompt-Varianten, Mythos/Fakt) erhalten bewusst kein Logo.
 */
export function logoFor(text: string): ProductLogo | null {
  const t = text.trim();
  if (!t || t.endsWith(".") || t.split(/\s+/).length > 9) return null;
  for (const [re, key] of RULES) if (re.test(t)) return LOGOS[key];
  return null;
}

/** Symbol für Antworten ohne eigenes Produktlogo (z. B. "Bestehender Agent"). */
export type OptionSymbol = "agent" | "none" | "enablement";

export function symbolFor(text: string): OptionSymbol | null {
  const t = text.trim();
  if (/^Bestehende[rn]? (HR-)?Agent$/i.test(t)) return "agent";
  if (/^Bewusst nicht mit Copilot$/i.test(t)) return "none";
  if (/^Keine Admin-Massnahme/i.test(t)) return "enablement";
  return null;
}

/** Zeigt eine Frage Logos? Nur, wenn mindestens zwei Antworten ein Produkt benennen. */
export function optionsHaveLogos(options: string[]): boolean {
  return options.filter((o) => logoFor(o) !== null).length >= 2;
}

/** Logos je Capability Family für die Themenkarte. */
export const FAMILY_LOGOS: Record<string, LogoKey[]> = {
  "ask-find": ["copilot", "researcher", "analyst"],
  "create-edit": ["word", "powerpoint", "excel", "outlook", "teams", "onenote"],
  "plan-execute": ["cowork", "pages", "notebooks"],
  "build-extend": ["agentbuilder", "studio", "automate", "dataverse"],
  "govern-measure": ["admin", "purview", "platform", "entra", "viva"],
  "prompt-trust": ["prompting", "copilot"],
};

/** Logos je Rolle für die Rollenkarten auf der Startseite. */
export const ROLE_LOGOS: Record<string, LogoKey[]> = {
  enduser: ["copilot", "cowork", "word", "teams"],
  maker: ["agentbuilder", "studio", "automate"],
  admin: ["admin", "purview", "platform", "entra"],
  mixed: ["copilot", "studio", "admin"],
};
