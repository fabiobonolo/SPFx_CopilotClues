// Erweiterbarer Fragekatalog.
//
// Der Grundkatalog steht im Code (questions.ts, questions-extra.ts und community-questions.json).
// Zusätzlich liest die App die SharePoint-Liste «CopilotClues-Fragenkatalog». Dort legen die optionale
// monatliche Automatisierung oder Admins neue Fragen und Neufassungen als Entwurf ab. Freigegeben wird
// immer in der App (Fragenprüfung) – eine Zeile in der Liste allein bringt keine Frage ins Spiel.
//
// Neufassungen: Eine Frage mit «Ersetzt» = <alte ID> nimmt die alte Frage aus dem Spiel, sobald sie
// freigegeben ist. Bis dahin bleibt die alte Fassung spielbar.
import { create } from "zustand";
import {
  FAMILIES,
  MODES,
  QUESTIONS,
  SKILLS,
  TYPE_LABELS,
  type ChallengeType,
  type Family,
  type Mode,
  type Question,
  type QuestionStatus,
  type Role,
  type Skill,
} from "@/data/questions";
import type { QText } from "@/i18n/questions";
import type { Lang } from "@/lib/i18n";
import COMMUNITY from "./community-questions.json";

export const CATALOG_FORMAT_VERSION = 1;
const LANGS: Lang[] = ["de", "en", "fr", "it"];
const ID_RE = /^[a-z0-9][a-z0-9-]{2,79}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DEFAULT_TYPE: Record<Mode, ChallengeType> = {
  "who-am-i": "Wer bin ich?",
  "use-case": "Use-Case Match",
  "tool-or-task": "Entscheide dich",
};

/** Austauschformat einer Frage (Feld FrageJson in der Liste, Einträge in community-questions.json). */
export interface CatalogEntry {
  formatVersion?: number;
  id?: string;
  replaces?: string | null;
  status?: QuestionStatus;
  audience: Role[];
  mode: Mode;
  type?: ChallengeType;
  category: Family;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  preview?: boolean;
  sourceUrl: string;
  sourceLastChecked?: string;
  validUntil?: string;
  /** Position der richtigen Antwort in texts.<lang>.answers (0-basiert) */
  correct: number;
  texts: Partial<Record<Lang, Omit<QText, "reviewReason">>> & { de: Omit<QText, "reviewReason"> };
}

export type CatalogOrigin = "code" | "list";

export interface CatalogMeta {
  origin: CatalogOrigin;
  replaces: string | null;
  /** Herkunft laut Liste, z. B. "automatisierung", "manuell" */
  source: string | null;
  rowId?: number;
}

export interface CatalogIssue {
  id: string;
  rowId?: number;
  error: string;
}

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const strArr = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string" && x.trim().length > 0);

function addMonths(iso: string, n: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + n);
  return d.toISOString().slice(0, 10);
}

export interface ParsedEntry {
  question: Question;
  texts: Partial<Record<Lang, QText>>;
  replaces: string | null;
}

/** Prüft einen Eintrag streng. Wirft einen verständlichen Fehler, wenn etwas fehlt. */
export function parseEntry(raw: unknown, opts: { id: string; status: QuestionStatus; reviewReason: string | null; created?: string }): ParsedEntry {
  if (!raw || typeof raw !== "object") throw new Error("FrageJson ist leer oder kein JSON-Objekt");
  const e = raw as Partial<CatalogEntry>;
  const id = opts.id.trim().toLowerCase();
  if (!ID_RE.test(id)) throw new Error("ID ungültig (erlaubt: a–z, 0–9 und Bindestrich, 3–80 Zeichen)");
  const audience = Array.isArray(e.audience) ? e.audience.filter((r): r is Role => r === "enduser" || r === "maker" || r === "admin") : [];
  if (audience.length === 0) throw new Error("audience fehlt (enduser, maker und/oder admin)");
  if (!e.mode || !(e.mode in MODES) || e.mode === ("mission" as Mode)) throw new Error("mode ungültig (who-am-i, use-case oder tool-or-task)");
  if (!e.category || !(e.category in FAMILIES)) throw new Error(`category ungültig (${Object.keys(FAMILIES).join(", ")})`);
  if (!e.skill || !(e.skill in SKILLS)) throw new Error(`skill ungültig (${Object.keys(SKILLS).join(", ")})`);
  if (e.difficulty !== 1 && e.difficulty !== 2 && e.difficulty !== 3) throw new Error("difficulty muss 1, 2 oder 3 sein");
  const type = e.type && e.type in TYPE_LABELS ? e.type : DEFAULT_TYPE[e.mode];
  if (!isStr(e.sourceUrl) || !/^https:\/\//.test(e.sourceUrl)) throw new Error("sourceUrl fehlt oder ist keine https-Adresse");
  const de = e.texts?.de;
  if (!de) throw new Error("texts.de fehlt");
  if (!isStr(de.product) || !isStr(de.question) || !isStr(de.explanation)) throw new Error("texts.de: product, question oder explanation fehlt");
  if (!strArr(de.clues) || de.clues.length < 1 || de.clues.length > 6) throw new Error("texts.de.clues: 1 bis 6 Hinweise nötig");
  if (e.mode === "who-am-i" && de.clues.length !== 4) throw new Error("«Wer bin ich?» braucht genau 4 Hinweise");
  if (!strArr(de.answers) || de.answers.length < 2 || de.answers.length > 6) throw new Error("texts.de.answers: 2 bis 6 Antworten nötig");
  if (new Set(de.answers).size !== de.answers.length) throw new Error("texts.de.answers enthält doppelte Antworten");
  if (!strArr(de.why) || de.why.length !== 3) throw new Error("texts.de.why: genau 3 Begründungen nötig (richtig, falsch, falsch)");
  if (typeof e.correct !== "number" || !Number.isInteger(e.correct) || e.correct < 0 || e.correct >= de.answers.length)
    throw new Error("correct muss die Position der richtigen Antwort sein (0-basiert)");
  const today = new Date().toISOString().slice(0, 10);
  const checked = isStr(e.sourceLastChecked) && DATE_RE.test(e.sourceLastChecked) ? e.sourceLastChecked : (opts.created ?? today).slice(0, 10);
  const validUntil = isStr(e.validUntil) && DATE_RE.test(e.validUntil) ? e.validUntil : addMonths(checked, 3);
  const replaces = isStr(e.replaces) ? e.replaces.trim().toLowerCase() : null;

  const question: Question = {
    id,
    status: opts.status,
    audience,
    mode: e.mode,
    type,
    category: e.category,
    product: de.product.trim(),
    skill: e.skill,
    difficulty: e.difficulty,
    question: de.question.trim(),
    clues: de.clues,
    answers: de.answers,
    correctAnswer: de.answers[e.correct],
    explanation: de.explanation.trim(),
    why: [de.why[0], de.why[1], de.why[2]],
    sourceUrl: e.sourceUrl.trim(),
    sourceLastChecked: checked,
    validUntil,
    reviewReason: opts.reviewReason,
    developerContent: false,
    ...(e.preview ? { preview: true } : {}),
  };
  const texts: Partial<Record<Lang, QText>> = {};
  for (const lang of LANGS) {
    const t = e.texts?.[lang];
    if (!t || !isStr(t.product) || !isStr(t.question) || !isStr(t.explanation)) continue;
    if (!strArr(t.clues) || !strArr(t.answers) || !strArr(t.why)) continue;
    // Positionen müssen zum deutschen Original passen, sonst wird die Übersetzung ignoriert.
    if (t.clues.length !== de.clues.length || t.answers.length !== de.answers.length || t.why.length !== 3) continue;
    texts[lang] = { ...t, reviewReason: opts.reviewReason };
  }
  return { question, texts, replaces };
}

/** Wandelt eine Frage zurück ins Austauschformat (für den Export ins Repo). */
export function toEntry(q: Question, texts: Partial<Record<Lang, QText>>, replaces: string | null): CatalogEntry {
  const out: CatalogEntry = {
    formatVersion: CATALOG_FORMAT_VERSION,
    id: q.id,
    replaces,
    status: "approved",
    audience: q.audience,
    mode: q.mode,
    type: q.type,
    category: q.category,
    skill: q.skill,
    difficulty: q.difficulty,
    ...(q.preview ? { preview: true } : {}),
    sourceUrl: q.sourceUrl,
    sourceLastChecked: q.sourceLastChecked,
    validUntil: q.validUntil,
    correct: Math.max(0, q.answers.indexOf(q.correctAnswer)),
    texts: { de: { product: q.product, question: q.question, clues: q.clues, answers: q.answers, explanation: q.explanation, why: [...q.why] } },
  };
  for (const lang of LANGS) {
    if (lang === "de") continue;
    const t = texts[lang];
    if (!t) continue;
    out.texts[lang] = { product: t.product, question: t.question, clues: t.clues, answers: t.answers, explanation: t.explanation, why: t.why };
  }
  return out;
}

// ---------- Grundkatalog aus dem Code ----------

const BUILTIN_IDS = new Set(QUESTIONS.map((q) => q.id));
const codeTexts: Partial<Record<Lang, Record<string, QText>>> = {};
const codeMeta = new Map<string, CatalogMeta>();
const communityQuestions: Question[] = [];
const communityIssues: CatalogIssue[] = [];

function storeTexts(target: Partial<Record<Lang, Record<string, QText>>>, id: string, texts: Partial<Record<Lang, QText>>) {
  for (const [lang, t] of Object.entries(texts) as [Lang, QText][]) {
    (target[lang] ??= {})[id] = t;
  }
}

for (const raw of COMMUNITY as unknown[]) {
  const id = String((raw as { id?: unknown })?.id ?? "").trim().toLowerCase();
  try {
    if (BUILTIN_IDS.has(id)) continue; // doppelt: erster Eintrag gewinnt
    const st = (raw as { status?: unknown }).status;
    const status: QuestionStatus = st === "retired" ? "retired" : "approved";
    const p = parseEntry(raw, { id, status, reviewReason: null });
    communityQuestions.push(p.question);
    BUILTIN_IDS.add(id);
    storeTexts(codeTexts, id, p.texts);
    codeMeta.set(id, { origin: "code", replaces: p.replaces, source: "community" });
  } catch (e) {
    communityIssues.push({ id: id || "(ohne ID)", error: e instanceof Error ? e.message : String(e) });
  }
}

const BUILTIN: Question[] = [...QUESTIONS, ...communityQuestions];

// ---------- Erweiterung aus der SharePoint-Liste ----------

export interface CatalogRow {
  ID?: number;
  Title: string;
  Created?: string;
  Status?: string;
  FrageJson?: string;
  Ersetzt?: string;
  Herkunft?: string;
  Notiz?: string;
}

let listQuestions: Question[] = [];
let listTexts: Partial<Record<Lang, Record<string, QText>>> = {};
let listMeta = new Map<string, CatalogMeta>();
let merged: Question[] = BUILTIN;

interface CatalogState {
  /** null = noch nicht geladen, false = Liste fehlt (Update der Einrichtung nötig) */
  listAvailable: boolean | null;
  rows: number;
  issues: CatalogIssue[];
  /** Wird bei jeder Änderung hochgezählt, damit abhängige Ansichten neu rechnen. */
  version: number;
}

export const useCatalogStore = create<CatalogState>(() => ({
  listAvailable: null,
  rows: 0,
  issues: communityIssues,
  version: 0,
}));

export function setCatalogRows(rows: CatalogRow[] | null): void {
  const issues: CatalogIssue[] = [...communityIssues];
  const qs: Question[] = [];
  const texts: Partial<Record<Lang, Record<string, QText>>> = {};
  const meta = new Map<string, CatalogMeta>();
  const seen = new Set<string>();
  for (const r of rows ?? []) {
    const id = (r.Title ?? "").trim().toLowerCase();
    try {
      if (!id) throw new Error("Titel (Frage-ID) fehlt");
      if (BUILTIN_IDS.has(id)) throw new Error("Diese ID gibt es bereits im Grundkatalog – für eine Neufassung eine neue ID verwenden und «Ersetzt» setzen");
      if (seen.has(id)) throw new Error("ID kommt in der Liste mehrfach vor");
      const st = (r.Status ?? "").trim().toLowerCase();
      // Freigaben passieren nur in der App (Fragenprüfung). Aus der Liste zählen nur Entwurf und Zurückgezogen.
      const status: QuestionStatus = st === "retired" ? "retired" : "draft";
      let raw: unknown;
      try {
        raw = JSON.parse(r.FrageJson ?? "");
      } catch {
        throw new Error("FrageJson ist kein gültiges JSON");
      }
      const note = (r.Notiz ?? "").trim();
      const p = parseEntry(raw, { id, status, reviewReason: note || "Neu im Fragenkatalog – bitte prüfen und freigeben", created: r.Created });
      const replaces = (r.Ersetzt ?? "").trim().toLowerCase() || p.replaces;
      seen.add(id);
      qs.push(p.question);
      storeTexts(texts, id, p.texts);
      meta.set(id, { origin: "list", replaces, source: (r.Herkunft ?? "").trim() || null, rowId: r.ID });
    } catch (e) {
      issues.push({ id: id || "(ohne ID)", rowId: r.ID, error: e instanceof Error ? e.message : String(e) });
    }
  }
  listQuestions = qs;
  listTexts = texts;
  listMeta = meta;
  merged = qs.length ? [...BUILTIN, ...qs] : BUILTIN;
  useCatalogStore.setState((s) => ({ listAvailable: rows !== null, rows: rows?.length ?? 0, issues, version: s.version + 1 }));
}

/** Alle bekannten Fragen: Code-Katalog plus gültige Zeilen aus der Liste (mit ihrem Grundstatus). */
export function allQuestions(): Question[] {
  return merged;
}

export function catalogMeta(id: string): CatalogMeta {
  return listMeta.get(id) ?? codeMeta.get(id) ?? { origin: "code", replaces: null, source: null };
}

/** Übersetzter Text einer Frage aus der Liste oder aus community-questions.json. */
export function catalogText(lang: Lang, id: string): QText | undefined {
  return listTexts[lang]?.[id] ?? codeTexts[lang]?.[id];
}

/** Freigegebene Fragen aus der Liste im Austauschformat – zum Übernehmen in community-questions.json. */
export function exportApproved(effective: Question[]): CatalogEntry[] {
  return effective
    .filter((q) => q.status === "approved" && listMeta.has(q.id))
    .map((q) => {
      const texts: Partial<Record<Lang, QText>> = {};
      for (const lang of LANGS) {
        const t = listTexts[lang]?.[q.id];
        if (t) texts[lang] = t;
      }
      return toEntry(q, texts, listMeta.get(q.id)?.replaces ?? null);
    });
}

export const listQuestionCount = () => listQuestions.length;
