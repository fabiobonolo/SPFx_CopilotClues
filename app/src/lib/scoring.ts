import {
  FAMILIES,
  MODES,
  SKILL_ORDER,
  SKILLS,
  shuffle,
  type Family,
  type ModeChoice,
  type Question,
  type Role,
  type RoleChoice,
  type Skill,
} from "@/data/questions";
import type { Attempt, RegistryOverride } from "@/lib/progress";
import { addMonths } from "@/lib/learn";
import { allQuestions, catalogMeta } from "@/data/catalog";
import { m, type Lang, type Msg } from "@/lib/i18n";

/** Baut eine Meldung in allen Sprachen aus einer Funktion. */
function msgOf(fn: (lang: Lang) => string): Msg {
  return { de: fn("de"), en: fn("en"), fr: fn("fr"), it: fn("it") };
}

// ── Punkte ──────────────────────────────────────────────
export const CLUE_POINTS = [100, 75, 50, 25] as const;
export const WRONG_PENALTY = 10;
export const WHY_BONUS = 25;
export const PROMPT_CHECK_POINTS = 5;
export const ROUND_SIZE = 5;

export function decisionPoints(difficulty: 1 | 2 | 3): number {
  return 50 + 25 * (difficulty - 1);
}

// ── Registry ────────────────────────────────────────────
export function effectiveQuestions(overrides: Record<string, RegistryOverride>): Question[] {
  const base = allQuestions().map((q) => {
    const o = overrides[q.id];
    if (!o) return q;
    let next = o.status ? { ...q, status: o.status, reviewReason: o.reviewReason } : q;
    // Bestätigter Learn-Abgleich aktualisiert Prüfdatum und verlängert die Gültigkeit um 3 Monate.
    if (o.learnConfirmedAt && o.learnConfirmedAt > next.sourceLastChecked) {
      next = { ...next, sourceLastChecked: o.learnConfirmedAt, validUntil: addMonths(o.learnConfirmedAt, 3) };
    }
    return next;
  });
  // Neufassungen: Eine freigegebene Frage mit «Ersetzt» nimmt die alte Fassung aus dem Spiel.
  const replacedBy = new Map<string, string>();
  for (const q of base) {
    const old = catalogMeta(q.id).replaces;
    if (old && q.status === "approved") replacedBy.set(old, q.id);
  }
  if (replacedBy.size === 0) return base;
  return base.map((q) => {
    const by = replacedBy.get(q.id);
    return by && q.status !== "retired" ? { ...q, status: "retired" as const, reviewReason: `Ersetzt durch ${by}` } : q;
  });
}


const DEV_TERMS = [
  "SDK",
  "Graph API",
  "Azure Functions",
  "C#",
  "JavaScript",
  "TypeScript",
  "Python",
  "Adaptive-Card",
  "JSON",
  "Manifest",
  "GitHub",
  "Visual Studio Code",
  "Copilot CLI",
  "Semantic Kernel",
  "LangChain",
  "Custom Engine",
  "Pipeline",
];

const PRODUCT_TERMS = [
  "Copilot Chat",
  "Cowork",
  "Copilot in Word",
  "Word",
  "Outlook",
  "Teams",
  "Excel",
  "PowerPoint",
  "OneNote",
  "Agent Builder",
  "Copilot Studio",
  "Power Automate",
  "Purview",
  "Usage Report",
  "Adoption Score",
  "Admin Center",
  "Organizational Messages",
  "Web Grounding",
  "Work Grounding",
  "Work IQ",
  "Sensitivity Labels",
  "Instructions",
  "Tools",
  "Topics",
  "Wissensquellen",
  "Analytics",
  "Agent",
  "Rundmail",
  "Lizenz",
  "Workflow",
  "Prompt",
];

const CONTRAST_MARKERS = ["dagegen", "hingegen", "während", "würde", "eher", "sondern", "Irrtum", "Variante", "hilft nicht", "ist kein", "liefert nur", "Anders als", "anders als", "statt", "wäre", "Im Unterschied", "ersetzt", "Umweg", "allein"];

export interface QualityCheck {
  key: string;
  label: Msg;
  passed: boolean;
  /** Regel nicht automatisch erfüllt, aber von einer Admin-Person manuell bestätigt. */
  overridden?: boolean;
}

// ── Übersteuerung der Qualitätsregeln ──────────────────
// Wird im Prüfgrund der Fragenprüfungs-Liste festgehalten, z. B.
// "[override:contrast,valid] Abgrenzung steht in Hinweis 3; Quelle erneut geprüft".
// So bleibt die Entscheidung in SharePoint sichtbar und nachvollziehbar.
const OVERRIDE_RE = /^\[override:([a-z,\s]*)\]\s*/i;

export interface QualityOverride {
  keys: string[];
  note: string;
}

export function parseOverride(reason: string | null | undefined): QualityOverride | null {
  if (!reason) return null;
  const m = OVERRIDE_RE.exec(reason);
  if (!m) return null;
  const keys = m[1].split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
  return keys.length ? { keys, note: reason.slice(m[0].length).trim() } : null;
}

export function formatOverride(keys: string[], note: string): string {
  return `[override:${keys.join(",")}] ${note.trim()}`;
}

/** Prüfgrund ohne Übersteuerungs-Marker, für die Anzeige. */
export function stripOverride(reason: string | null | undefined): string {
  return (reason ?? "").replace(OVERRIDE_RE, "").trim();
}

export function applyOverride(checks: QualityCheck[], keys: readonly string[] | null | undefined): QualityCheck[] {
  if (!keys?.length) return checks;
  return checks.map((c) => (!c.passed && keys.includes(c.key) ? { ...c, passed: true, overridden: true } : c));
}

export function qualityChecks(q: Question, today = new Date()): QualityCheck[] {
  const hits = q.answers.filter((a) => a === q.correctAnswer).length;
  const others = q.answers.filter((a) => a !== q.correctAnswer);
  const expl = q.explanation;
  const contrasts =
    CONTRAST_MARKERS.some((m) => expl.includes(m)) ||
    others.some((a) => a.length < 60 && expl.includes(a)) ||
    PRODUCT_TERMS.some((t) => expl.includes(t) && !q.correctAnswer.includes(t) && !q.product.includes(t));
  const text = [q.question, ...q.clues, ...q.answers, q.explanation, q.product].join(" ");
  const devHit = DEV_TERMS.some((t) => text.includes(t));
  const todayIso = today.toISOString().slice(0, 10);
  return [
    {
      key: "unique",
      label: m("Genau eine beste Antwort", "Exactly one best answer", "Une seule meilleure réponse", "Una sola risposta migliore"),
      passed: hits === 1 && others.length >= 1,
    },
    {
      key: "contrast",
      label: m(
        "Erklärung grenzt zu einer Alternative ab",
        "Explanation contrasts with an alternative",
        "L'explication se distingue d'une alternative",
        "La spiegazione si distingue da un'alternativa",
      ),
      passed: contrasts,
    },
    {
      key: "source",
      label: m("Offizielle Microsoft-Quelle", "Official Microsoft source", "Source Microsoft officielle", "Fonte Microsoft ufficiale"),
      passed: /^https:\/\/(learn\.microsoft\.com|support\.microsoft\.com|adoption\.microsoft\.com|www\.microsoft\.com|techcommunity\.microsoft\.com)\//.test(q.sourceUrl),
    },
    {
      key: "nodev",
      label: m("Keine Entwicklerinhalte", "No developer content", "Aucun contenu pour développeurs", "Nessun contenuto per sviluppatori"),
      passed: !q.developerContent && !devHit,
    },
    {
      key: "meta",
      label: m(
        "Zielgruppe und Schwierigkeit gesetzt",
        "Audience and difficulty set",
        "Public cible et difficulté définis",
        "Destinatari e difficoltà impostati",
      ),
      passed: q.audience.length > 0 && !!q.difficulty,
    },
    {
      key: "valid",
      label: m("Gültigkeit nicht abgelaufen", "Not expired", "Validité non expirée", "Validità non scaduta"),
      passed: q.validUntil > todayIso,
    },
  ];
}

export function reviewDue(q: Question, today = new Date()): boolean {
  const soon = new Date(today.getTime() + 30 * 86400000).toISOString().slice(0, 10);
  return q.validUntil <= soon;
}

// ── Runden zusammenstellen ─────────────────────────────
export interface RoundConfig {
  role: RoleChoice;
  mode: ModeChoice;
  family: Family | "all";
  difficulty: 1 | 2 | 3 | "all";
}

export function poolFor(cfg: RoundConfig, questions: Question[], relax = 0): Question[] {
  return questions.filter((q) => {
    if (q.status !== "approved" || q.developerContent) return false;
    if (cfg.role !== "mixed" && !q.audience.includes(cfg.role)) return false;
    if (cfg.mode !== "mission" && q.mode !== cfg.mode) return false;
    if (relax < 1 && cfg.family !== "all" && q.category !== cfg.family) return false;
    if (relax < 2 && cfg.difficulty !== "all" && q.difficulty !== cfg.difficulty) return false;
    return true;
  });
}

export function buildRound(cfg: RoundConfig, questions: Question[], attempts: Attempt[]): Question[] {
  let pool = poolFor(cfg, questions);
  if (pool.length < ROUND_SIZE) pool = poolFor(cfg, questions, 1);
  if (pool.length < ROUND_SIZE) pool = poolFor(cfg, questions, 2);
  const lastPlayed = new Map<string, number>();
  for (const a of attempts) lastPlayed.set(a.qid, Math.max(lastPlayed.get(a.qid) ?? 0, a.ts));
  // Noch nie gespielte Fragen zuerst, danach die am längsten nicht gespielten.
  const ordered = shuffle(pool).sort((a, b) => (lastPlayed.get(a.id) ?? 0) - (lastPlayed.get(b.id) ?? 0));
  let picked = ordered.slice(0, ROUND_SIZE);
  if (cfg.mode === "mission") {
    const order = { "who-am-i": 0, "use-case": 1, "tool-or-task": 2 } as const;
    picked = [...picked].sort((a, b) => order[a.mode] - order[b.mode]);
  }
  return picked;
}

// ── Kompetenzprofil ─────────────────────────────────────
export function latestByQuestion(attempts: Attempt[]): Map<string, Attempt> {
  const m = new Map<string, Attempt>();
  for (const a of attempts) {
    const prev = m.get(a.qid);
    if (!prev || prev.ts <= a.ts) m.set(a.qid, a);
  }
  return m;
}

export interface SkillStat {
  skill: Skill;
  label: Msg;
  attempted: number;
  solved: number;
  ratio: number | null;
}

export function skillStats(attempts: Attempt[]): SkillStat[] {
  const latest = [...latestByQuestion(attempts).values()];
  return SKILL_ORDER.map((skill) => {
    const xs = latest.filter((a) => a.skill === skill);
    const solved = xs.filter((a) => a.solved).length;
    return { skill, label: SKILLS[skill], attempted: xs.length, solved, ratio: xs.length ? solved / xs.length : null };
  });
}

export function totalXp(attempts: Attempt[]): number {
  return Math.max(0, attempts.reduce((s, a) => s + a.points, 0));
}

export const LEVELS: readonly { name: Msg; meaning: Msg; xp: number }[] = [
  {
    name: m("Entdecker", "Explorer", "Explorateur", "Esploratore"),
    meaning: m("Grundlegende Copilot-Begriffe", "Basic Copilot terms", "Notions de base de Copilot", "Concetti base di Copilot"),
    xp: 0,
  },
  {
    name: m("Navigator", "Navigator", "Navigateur", "Navigatore"),
    meaning: m("Passende Werkzeuge auswählen", "Choosing the right tools", "Choisir les bons outils", "Scegliere gli strumenti giusti"),
    xp: 3000,
  },
  {
    name: m("Praktiker", "Practitioner", "Praticien", "Professionista"),
    meaning: m("Realistische Anwendungsfälle lösen", "Solving realistic use cases", "Résoudre des cas d'usage réalistes", "Risolvere casi d'uso realistici"),
    xp: 8000,
  },
  {
    name: m("Stratege", "Strategist", "Stratège", "Stratega"),
    meaning: m(
      "Komplexe Szenarien und Abwägungen",
      "Complex scenarios and trade-offs",
      "Scénarios complexes et arbitrages",
      "Scenari complessi e compromessi",
    ),
    xp: 16000,
  },
  {
    name: m("Copilot-Meister", "Copilot Champion", "Champion Copilot", "Campione Copilot"),
    meaning: m(
      "Rollenübergreifende Herausforderungen",
      "Cross-role challenges",
      "Défis multi-rôles",
      "Sfide trasversali ai ruoli",
    ),
    xp: 24000,
  },
];

export const CHAMPION_ROLE_MIN = 5;

export function solvedPerRole(attempts: Attempt[]): Record<Role, number> {
  const out: Record<Role, number> = { enduser: 0, maker: 0, admin: 0 };
  for (const a of latestByQuestion(attempts).values()) {
    if (!a.solved) continue;
    for (const r of a.audience) out[r] += 1;
  }
  return out;
}

export function levelInfo(attempts: Attempt[]) {
  const xp = totalXp(attempts);
  const perRole = solvedPerRole(attempts);
  const crossRole = (Object.values(perRole) as number[]).every((n) => n >= CHAMPION_ROLE_MIN);
  let index = 0;
  LEVELS.forEach((l, i) => {
    if (xp >= l.xp && (i < 4 || crossRole)) index = i;
  });
  const next = LEVELS[index + 1] ?? null;
  const progress = next ? Math.min(1, (xp - LEVELS[index].xp) / (next.xp - LEVELS[index].xp)) : 1;
  return { xp, index, level: LEVELS[index], next, progress, crossRole, perRole };
}

// ── Badges ──────────────────────────────────────────────
export interface BadgeDef {
  id: string;
  icon: string;
  name: Msg;
  criterion: Msg;
  match?: (a: Attempt) => boolean;
  poolMatch?: (q: Question) => boolean;
}

export const BADGES: BadgeDef[] = [
  {
    id: "information-finder", icon: "🔎",
    name: m("Informationsfinder", "Information Finder", "Chercheur d'infos", "Cercatore di informazioni"),
    criterion: FAMILIES["ask-find"].label,
    match: (a) => a.category === "ask-find", poolMatch: (q) => q.category === "ask-find",
  },
  {
    id: "content-creator", icon: "✍️",
    name: m("Inhaltsgestalter", "Content Creator", "Créateur de contenu", "Creatore di contenuti"),
    criterion: FAMILIES["create-edit"].label,
    match: (a) => a.category === "create-edit", poolMatch: (q) => q.category === "create-edit",
  },
  {
    id: "prompt-thinker", icon: "🧠",
    name: m("Prompt-Denker", "Prompt Thinker", "Penseur de prompts", "Pensatore di prompt"),
    criterion: FAMILIES["prompt-trust"].label,
    match: (a) => a.category === "prompt-trust" || a.skill === "prompting",
    poolMatch: (q) => q.category === "prompt-trust" || q.skill === "prompting",
  },
  {
    id: "agent-maker", icon: "🧩",
    name: m("Agenten-Bauer", "Agent Maker", "Bâtisseur d'agents", "Costruttore di agenti"),
    criterion: SKILLS["agent-knowledge"],
    match: (a) => a.skill === "agent-knowledge", poolMatch: (q) => q.skill === "agent-knowledge",
  },
  {
    id: "governance-guardian", icon: "🛡️",
    name: m("Hüter der Kontrolle", "Governance Guardian", "Gardien de la gouvernance", "Custode della governance"),
    criterion: m("Kontrollrisiken", "governance risks", "risques de gouvernance", "rischi di governance"),
    match: (a) => a.skill === "governance", poolMatch: (q) => q.skill === "governance",
  },
  {
    id: "adoption-analyst", icon: "📊",
    name: m("Einführungsanalyst", "Adoption Analyst", "Analyste de l'adoption", "Analista dell'adozione"),
    criterion: SKILLS.adoption,
    match: (a) => a.skill === "adoption", poolMatch: (q) => q.skill === "adoption",
  },
  {
    id: "process-designer", icon: "⚙️",
    name: m("Prozessgestalter", "Process Designer", "Concepteur de processus", "Progettista di processi"),
    criterion: MODES["tool-or-task"].label,
    match: (a) => a.mode === "tool-or-task", poolMatch: (q) => q.mode === "tool-or-task",
  },
  {
    id: "copilot-champion", icon: "🏆",
    name: m("Copilot-Meister", "Copilot Champion", "Champion Copilot", "Campione Copilot"),
    criterion: m("Rollenübergreifend", "Cross-role", "Multi-rôles", "Trasversale"),
  },
];

export interface BadgeStatus {
  def: BadgeDef;
  earned: boolean;
  required: number;
  needed: number;
  attempted: number;
  solved: number;
  description: Msg;
}

export function badgeStatuses(attempts: Attempt[], questions: Question[]): BadgeStatus[] {
  const latest = [...latestByQuestion(attempts).values()];
  const approved = questions.filter((q) => q.status === "approved");
  const base = BADGES.filter((b) => b.match).map((def) => {
    const poolSize = approved.filter(def.poolMatch!).length;
    const required = Math.min(10, poolSize);
    const needed = Math.ceil(required * 0.8);
    const xs = latest.filter(def.match!).sort((a, b) => b.ts - a.ts).slice(0, required);
    const solved = xs.filter((a) => a.solved).length;
    return {
      def,
      earned: xs.length >= required && solved >= needed,
      required,
      needed,
      attempted: xs.length,
      solved,
      description: msgOf((l) =>
        ({
          de: `Mindestens ${needed} von ${required} verschiedenen Herausforderungen im Bereich «${def.criterion.de}» korrekt gelöst`,
          en: `At least ${needed} of ${required} different challenges in "${def.criterion.en}" solved correctly`,
          fr: `Au moins ${needed} défis sur ${required} réussis dans le domaine « ${def.criterion.fr} »`,
          it: `Almeno ${needed} sfide su ${required} risolte correttamente nell'ambito «${def.criterion.it}»`,
        })[l],
      ),
    };
  });
  const earnedCount = base.filter((b) => b.earned).length;
  const perRole = solvedPerRole(attempts);
  const rolesOk = (Object.values(perRole) as number[]).filter((n) => n >= CHAMPION_ROLE_MIN).length;
  const champ: BadgeStatus = {
    def: BADGES[BADGES.length - 1],
    earned: earnedCount >= 4 && rolesOk === 3,
    required: 7,
    needed: 7,
    attempted: Math.min(4, earnedCount) + rolesOk,
    solved: Math.min(4, earnedCount) + rolesOk,
    description: m(
      `Mindestens 4 weitere Abzeichen und je ${CHAMPION_ROLE_MIN} gelöste Herausforderungen als Endanwender, Ersteller und Administrator`,
      `At least 4 other badges and ${CHAMPION_ROLE_MIN} solved challenges each as end user, maker and administrator`,
      `Au moins 4 autres badges et ${CHAMPION_ROLE_MIN} défis réussis comme utilisateur final, créateur et administrateur`,
      `Almeno altri 4 badge e ${CHAMPION_ROLE_MIN} sfide risolte come utente finale, creatore e amministratore`,
    ),
  };
  return [...base, champ];
}

// ── Empfehlungen ────────────────────────────────────────
export interface Recommendation {
  text: Msg;
  config: Pick<RoundConfig, "mode" | "family">;
  label: Msg;
}

const RECOMMEND: Record<Skill, Recommendation> = {
  "tool-selection": {
    label: MODES["tool-or-task"].label,
    text: m(
      "Trainiere die Werkzeugwahl: Chat, App-Copilot, Cowork, Agent oder Arbeitsablauf.",
      "Practise choosing the tool: chat, app Copilot, Cowork, agent or workflow.",
      "Entraîne-toi à choisir l'outil : chat, Copilot dans l'app, Cowork, agent ou flux de travail.",
      "Allenati a scegliere lo strumento: chat, Copilot nell'app, Cowork, agente o flusso di lavoro.",
    ),
    config: { mode: "tool-or-task", family: "all" },
  },
  "use-case-design": {
    label: m("Chat oder Cowork?", "Chat or Cowork?", "Chat ou Cowork ?", "Chat o Cowork?"),
    text: m(
      "Unterscheide einzelne Antworten von mehrstufigen Arbeitsaufträgen.",
      "Tell single answers apart from multi-step work assignments.",
      "Distingue les réponses ponctuelles des missions en plusieurs étapes.",
      "Distingui le singole risposte dagli incarichi in più fasi.",
    ),
    config: { mode: "use-case", family: "plan-execute" },
  },
  prompting: {
    label: FAMILIES["prompt-trust"].label,
    text: m(
      "Übe Prompts mit Ziel, Kontext, Quelle und Format – und das Prüfen der Ergebnisse.",
      "Practise prompts with goal, context, source and format – and checking the results.",
      "Entraîne-toi aux prompts avec objectif, contexte, source et format – et à vérifier les résultats.",
      "Esercitati con prompt che hanno obiettivo, contesto, fonte e formato – e con la verifica dei risultati.",
    ),
    config: { mode: "mission", family: "prompt-trust" },
  },
  "data-grounding": {
    label: FAMILIES["ask-find"].label,
    text: m(
      "Vertiefe, woher Copilot seine Antworten nimmt: Web, Arbeitsdaten und Berechtigungen.",
      "Learn more about where Copilot gets its answers: web, work data and permissions.",
      "Approfondis l'origine des réponses de Copilot : web, données professionnelles et autorisations.",
      "Approfondisci da dove Copilot prende le risposte: Web, dati di lavoro e autorizzazioni.",
    ),
    config: { mode: "mission", family: "ask-find" },
  },
  "agent-knowledge": {
    label: FAMILIES["build-extend"].label,
    text: m(
      "Ordne Wissen, Anweisungen, Werkzeuge und Auslöser sicher zu.",
      "Confidently match knowledge, instructions, tools and triggers.",
      "Associe avec assurance connaissances, instructions, outils et déclencheurs.",
      "Abbina con sicurezza conoscenze, istruzioni, strumenti e trigger.",
    ),
    config: { mode: "who-am-i", family: "build-extend" },
  },
  governance: {
    label: FAMILIES["govern-measure"].label,
    text: m(
      "Trainiere Steuerungsentscheidungen: Daten, Konnektoren, Agents und Richtlinien.",
      "Practise governance decisions: data, connectors, agents and policies.",
      "Entraîne-toi aux décisions de gouvernance : données, connecteurs, agents et stratégies.",
      "Allenati sulle decisioni di governance: dati, connettori, agenti e criteri.",
    ),
    config: { mode: "use-case", family: "govern-measure" },
  },
  adoption: {
    label: SKILLS.adoption,
    text: m(
      "Leite Massnahmen zur Einführung aus Nutzungsdaten ab.",
      "Derive adoption measures from usage data.",
      "Déduis des mesures d'adoption à partir des données d'utilisation.",
      "Ricava misure di adozione dai dati di utilizzo.",
    ),
    config: { mode: "who-am-i", family: "govern-measure" },
  },
};

export function profileSummary(stats: SkillStat[]) {
  const rated = stats.filter((s) => s.ratio !== null);
  if (rated.length === 0) return null;
  const strongest = [...rated].sort((a, b) => (b.ratio! - a.ratio!) || b.attempted - a.attempted)[0];
  const weakest = [...rated].sort((a, b) => (a.ratio! - b.ratio!) || b.attempted - a.attempted)[0];
  const untried = stats.find((s) => s.ratio === null);
  const focus = weakest.ratio! < 1 || !untried ? weakest : untried;
  return { strongest, weakest: focus, recommendation: RECOMMEND[focus.skill] };
}

export function percent(r: number | null): string {
  return r === null ? "–" : `${Math.round(r * 100)} %`;
}
