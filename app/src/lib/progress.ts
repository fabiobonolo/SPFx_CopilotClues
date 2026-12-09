import { create } from "zustand";
import type { IOperationResult } from "@/platform/managed-apps";
import { SpielerdatenService } from "@/data-access/services";
import { RundenService } from "@/data-access/services";
import { AdminsService } from "@/data-access/services";
import { FragenkatalogService, FragenpruefungService } from "@/data-access/services";
import { SpielerregistryService } from "@/data-access/services";
import type { SpielerregistryRead } from "@/data-access/models";
import type { SpielerdatenRead } from "@/data-access/models";
import type { RundenRead } from "@/data-access/models";
import type { AdminsRead } from "@/data-access/models";
import type { FragenpruefungRead, FragenpruefungWrite } from "@/data-access/models";
import {
  FAMILIES,
  MODES,
  ROLES,
  SKILLS,
  type Family,
  type Mode,
  type ModeChoice,
  type Question,
  type QuestionStatus,
  type Role,
  type RoleChoice,
  type Skill,
} from "@/data/questions";
import { escapeODataStringLiteral, logConnectorFailure } from "@/lib/connector-safety";
import { setSiteOwner, useInstallStore } from "@/lib/installation";
import { allQuestions, setCatalogRows, type CatalogRow } from "@/data/catalog";

// Spielfortschritt, Admins und Fragenprüfung – gespeichert in den SharePoint-Listen
// dieser App-Installation. Der Fragekatalog selbst bleibt im App-Code (Katalog-Owner).

/** Katalog-Owner: hat in jeder Installation Admin-Rechte, auch ohne Eintrag in der Admin-Liste. */
/** Fest hinterlegte Admin-ID: in der SharePoint-Ausgabe bewusst leer. Admins sind Website-Besitzer,
 *  Mitglieder der Admin-Gruppe in Entra ID oder Einträge der Admin-Liste. */
export const CATALOG_OWNER_ID = "";
const MAX_ROWS = 5000;
const PAGE_SIZE = 500;

export interface Attempt {
  qid: string;
  ts: number;
  solved: boolean;
  points: number;
  whyCorrect: boolean | null;
  promptChecks: number;
  skill: Skill;
  category: Family;
  mode: Mode;
  audience: Role[];
  rowId?: number;
}

export interface RoundRecord {
  id: string;
  ts: number;
  role: RoleChoice;
  mode: ModeChoice;
  family: Family | "all";
  total: number;
  correct: number;
  count: number;
  rowId?: number;
}

export interface RegistryOverride {
  /** Fehlt, wenn nur ein Learn-Abgleich vorliegt (Katalogstatus gilt weiter). */
  status?: QuestionStatus;
  reviewReason: string | null;
  updatedAt: number;
  /** Datum (YYYY-MM-DD) des letzten erfolgreichen Learn-Abgleichs ohne Abweichung. */
  learnConfirmedAt?: string;
}

export type LearnResult = "ok" | "abweichung" | "quelle-fehlt" | "offen";

export interface CheckRow {
  rowId: number;
  qid: string;
  status: QuestionStatus | null;
  reason: string | null;
  changedAt: number;
  changedBy: string | null;
  learnResult: LearnResult | null;
  learnNote: string | null;
  learnCheckedAt: string | null;
  product: string;
  correctAnswer: string;
  sourceUrl: string;
  summary: string;
  audience: string;
  mode: string;
  family: string;
}

export interface AdminEntry {
  rowId: number;
  name: string;
  userId: string;
  addedBy: string | null;
}

export type PlayerType = "intern" | "gast";
export type PlayerSource = "entra" | "manuell" | "selbst";

/** Eintrag der Spieler-Registry (Rangliste). */
export interface RegistryPlayer {
  rowId: number;
  name: string;
  userId: string;
  email: string;
  type: PlayerType | null;
  active: boolean;
  source: PlayerSource | null;
  addedBy: string | null;
}

export interface Identity {
  objectId: string;
  name: string;
  tenantId: string;
}

export interface SavedProgress {
  attempts: Attempt[];
  rounds: RoundRecord[];
  registry: Record<string, RegistryOverride>;
}

type LoadState = "loading" | "ok" | "error";

const STATUSES: QuestionStatus[] = ["approved", "review", "draft", "retired"];
const LEARN_RESULTS: LearnResult[] = ["ok", "abweichung", "quelle-fehlt", "offen"];

// ---------- Lesen ----------

export async function fetchAll<T>(
  operation: string,
  page: (skipToken: string | undefined) => Promise<IOperationResult<T[]>>,
  maxRows: number = MAX_ROWS,
): Promise<T[]> {
  const rows: T[] = [];
  let token: string | undefined = undefined;
  for (;;) {
    const result = await page(token);
    if (!result.success) {
      logConnectorFailure(operation, "table", result.error);
      throw result.error;
    }
    if (!Array.isArray(result.data)) throw new Error("Unerwartete Antwort von SharePoint.");
    rows.push(...result.data);
    const next: unknown = result.skipToken;
    if (next === null || next === undefined || next === "") break;
    if (typeof next !== "string" || !/\S/.test(next)) throw new Error("Ungültiges Fortsetzungs-Token.");
    if (rows.length >= maxRows) break;
    token = next;
  }
  return rows;
}

export const str = (v: unknown): string => (typeof v === "string" ? v : "");
export const num = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) ? v : 0);

export function toAttempt(r: SpielerdatenRead): Attempt | null {
  const skill = str(r.Skill) as Skill;
  const category = str(r.Kategorie) as Family;
  const mode = str(r.Modus) as Mode;
  if (!r.Title || !(skill in SKILLS) || !(category in FAMILIES) || !(mode in MODES) || mode === ("mission" as Mode)) return null;
  const audience = str(r.Zielgruppe)
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is Role => s === "enduser" || s === "maker" || s === "admin");
  const why = str(r.WarumKorrekt);
  return {
    qid: r.Title,
    ts: num(r.Zeitpunkt),
    solved: r.Geloest === true,
    points: num(r.Punkte),
    whyCorrect: why === "ja" ? true : why === "nein" ? false : null,
    promptChecks: num(r.PromptChecks),
    skill,
    category,
    mode,
    audience,
    rowId: r.ID,
  };
}

export function toRound(r: RundenRead): RoundRecord | null {
  const role = str(r.Rolle) as RoleChoice;
  const mode = str(r.Modus) as ModeChoice;
  const fam = str(r.Familie);
  if (!r.Title || !(role in ROLES) || !(mode in MODES)) return null;
  return {
    id: r.Title,
    ts: num(r.Zeitpunkt),
    role,
    mode,
    family: fam in FAMILIES ? (fam as Family) : "all",
    total: num(r.Punkte),
    correct: num(r.Richtig),
    count: num(r.Anzahl),
    rowId: r.ID,
  };
}

function toCheckRow(r: FragenpruefungRead): CheckRow | null {
  if (!r.Title || typeof r.ID !== "number") return null;
  const st = str(r.Status) as QuestionStatus;
  const lr = str(r.LearnErgebnis).toLowerCase() as LearnResult;
  return {
    rowId: r.ID,
    qid: r.Title,
    status: STATUSES.includes(st) ? st : null,
    reason: str(r.Pruefgrund).trim() || null,
    changedAt: num(r.GeaendertAm),
    changedBy: str(r.GeaendertVon).trim() || null,
    learnResult: LEARN_RESULTS.includes(lr) ? lr : null,
    learnNote: str(r.LearnNotiz).trim() || null,
    learnCheckedAt: /^\d{4}-\d{2}-\d{2}/.test(str(r.LearnGeprueftAm)) ? str(r.LearnGeprueftAm).slice(0, 10) : null,
    product: str(r.Produkt),
    correctAnswer: str(r.KorrekteAntwort),
    sourceUrl: str(r.QuelleUrl),
    summary: str(r.Kernaussage),
    audience: str(r.Zielgruppe),
    mode: str(r.Modus),
    family: str(r.Familie),
  };
}

function toAdmin(r: AdminsRead): AdminEntry | null {
  if (typeof r.ID !== "number" || !str(r.BenutzerId).trim()) return null;
  return { rowId: r.ID, name: r.Title || "Ohne Namen", userId: str(r.BenutzerId).trim(), addedBy: str(r.HinzugefuegtVon) || null };
}

export function toPlayer(r: SpielerregistryRead): RegistryPlayer | null {
  if (typeof r.ID !== "number" || !str(r.SpielerId).trim()) return null;
  const type = str(r.Typ?.Value);
  const source = str(r.Quelle?.Value);
  return {
    rowId: r.ID,
    name: str(r.Title).trim() || "Ohne Namen",
    userId: str(r.SpielerId).trim().toLowerCase(),
    email: str(r.Email).trim(),
    type: type === "intern" || type === "gast" ? type : null,
    // Ohne Angabe gilt ein Eintrag als aktiv.
    active: r.Aktiv !== false,
    source: source === "entra" || source === "manuell" || source === "selbst" ? source : null,
    addedBy: str(r.HinzugefuegtVon).trim() || null,
  };
}

export async function loadPlayers(): Promise<RegistryPlayer[]> {
  const rows = await fetchAll("SpielerregistryService.getAll", (t) =>
    SpielerregistryService.getAll({ maxPageSize: PAGE_SIZE, skipToken: t }),
  );
  return rows.map(toPlayer).filter((p): p is RegistryPlayer => p !== null);
}

/** Admin-Entscheid schlägt Learn-Befund nur, wenn er nach dem Abgleich getroffen wurde. */
export function buildRegistry(checks: CheckRow[]): Record<string, RegistryOverride> {
  const reg: Record<string, RegistryOverride> = {};
  for (const c of checks) {
    const checkedTs = c.learnCheckedAt ? Date.parse(c.learnCheckedAt) : 0;
    const flagged = (c.learnResult === "abweichung" || c.learnResult === "quelle-fehlt") && checkedTs > 0;
    const adminNewer = c.status !== null && c.changedAt >= checkedTs;
    if (flagged && !adminNewer) {
      const label = c.learnResult === "quelle-fehlt" ? "Quelle nicht mehr auffindbar" : "Abweichung zur Dokumentation";
      reg[c.qid] = {
        status: "review",
        reviewReason: `Learn-Abgleich ${c.learnCheckedAt}: ${label}${c.learnNote ? ` – ${c.learnNote}` : ""}`,
        updatedAt: checkedTs,
      };
      continue;
    }
    if (c.status !== null) {
      reg[c.qid] = { status: c.status, reviewReason: c.reason, updatedAt: c.changedAt };
    }
    if (c.learnResult === "ok" && c.learnCheckedAt) {
      reg[c.qid] = { ...(reg[c.qid] ?? { reviewReason: null, updatedAt: 0 }), learnConfirmedAt: c.learnCheckedAt };
    }
  }
  return reg;
}

export interface LoadedData {
  identity: Identity;
  attempts: Attempt[];
  rounds: RoundRecord[];
  checks: CheckRow[];
  admins: AdminEntry[];
  players: RegistryPlayer[];
}

async function currentIdentity(): Promise<Identity> {
  const { getUser } = await import("@/platform/managed-apps");
  const u = await getUser();
  return { objectId: u.objectId, name: u.fullName || "Unbekannt", tenantId: u.tenantId };
}

/** Erweiterung des Fragekatalogs. null = Liste fehlt oder nicht lesbar (die App läuft mit dem Grundkatalog). */
export async function loadCatalogRows(): Promise<CatalogRow[] | null> {
  try {
    return await fetchAll("FragenkatalogService.getAll", (t) => FragenkatalogService.getAll({ maxPageSize: PAGE_SIZE, skipToken: t }));
  } catch {
    return null;
  }
}

export async function loadAll(identity?: Identity): Promise<LoadedData> {
  const me = identity ?? (await currentIdentity());
  const filter = `SpielerId eq '${escapeODataStringLiteral(me.objectId)}'`;
  const [att, rnd, chk, adm, ply, cat] = await Promise.all([
    fetchAll("SpielerdatenService.getAll", (t) =>
      SpielerdatenService.getAll({ filter, maxPageSize: PAGE_SIZE, skipToken: t }),
    ),
    fetchAll("RundenService.getAll", (t) => RundenService.getAll({ filter, maxPageSize: PAGE_SIZE, skipToken: t })),
    fetchAll("FragenpruefungService.getAll", (t) => FragenpruefungService.getAll({ maxPageSize: PAGE_SIZE, skipToken: t })),
    // Die Admin-Liste darf für Spielende gesperrt sein (nur der Katalog-Besitzer sieht sie).
    // Fehlender Zugriff gilt dann als "keine zusätzlichen Admins", statt die ganze App zu blockieren.
    fetchAll("AdminsService.getAll", (t) => AdminsService.getAll({ maxPageSize: PAGE_SIZE, skipToken: t })).catch((): never[] => []),
    // Spieler-Registry: fehlt sie oder ist sie nicht lesbar, läuft das Spiel trotzdem.
    loadPlayers().catch((): RegistryPlayer[] => []),
    loadCatalogRows(),
  ]);
  // Vor dem Speichern im Store setzen, damit alle Ansichten die Erweiterung sofort sehen.
  setCatalogRows(cat);
  return {
    identity: me,
    attempts: att.map(toAttempt).filter((a): a is Attempt => a !== null).sort((a, b) => a.ts - b.ts),
    rounds: rnd.map(toRound).filter((r): r is RoundRecord => r !== null).sort((a, b) => a.ts - b.ts),
    checks: chk.map(toCheckRow).filter((c): c is CheckRow => c !== null),
    admins: adm.map(toAdmin).filter((a): a is AdminEntry => a !== null),
    players: ply,
  };
}

// ---------- Schreiben ----------

class SaveMismatch extends Error {}

function mismatch(op: string, fields: string[]) {
  console.error("SharePoint save mismatch", { operation: op, fields, kind: "dropped-or-changed" });
  return new SaveMismatch("Gespeicherte Werte weichen ab.");
}

function compare(op: string, sent: Record<string, unknown>, got: Record<string, unknown> | undefined) {
  if (!got) return; // ohne Rückgabe: gespeichert, aber unbestätigt
  const bad = Object.keys(sent).filter((k) => {
    const a = sent[k];
    const b = got[k];
    if (typeof a === "string") return a.trim() !== (typeof b === "string" ? b.trim() : "");
    if (a === undefined || a === null || a === "") return false;
    return a !== b;
  });
  if (bad.length) throw mismatch(op, bad);
}

async function writeAttempt(me: Identity, a: Attempt): Promise<number | undefined> {
  const rec = {
    Title: a.qid,
    SpielerId: me.objectId,
    SpielerName: me.name,
    Geloest: a.solved,
    Punkte: a.points,
    WarumKorrekt: a.whyCorrect === null ? "" : a.whyCorrect ? "ja" : "nein",
    PromptChecks: a.promptChecks,
    Skill: a.skill,
    Kategorie: a.category,
    Modus: a.mode,
    Zielgruppe: a.audience.join(","),
    Zeitpunkt: a.ts,
  };
  const r = await SpielerdatenService.create(rec);
  if (!r.success) {
    logConnectorFailure("SpielerdatenService.create", "table", r.error);
    throw r.error;
  }
  compare("SpielerdatenService.create", rec, r.data as unknown as Record<string, unknown>);
  return r.data?.ID;
}

async function writeRound(me: Identity, rd: RoundRecord): Promise<number | undefined> {
  const rec = {
    Title: rd.id,
    SpielerId: me.objectId,
    SpielerName: me.name,
    Rolle: rd.role,
    Modus: rd.mode,
    Familie: rd.family,
    Punkte: rd.total,
    Richtig: rd.correct,
    Anzahl: rd.count,
    Zeitpunkt: rd.ts,
  };
  const r = await RundenService.create(rec);
  if (!r.success) {
    logConnectorFailure("RundenService.create", "table", r.error);
    throw r.error;
  }
  compare("RundenService.create", rec, r.data as unknown as Record<string, unknown>);
  return r.data?.ID;
}

async function upsertCheck(
  existing: CheckRow | undefined,
  fields: Partial<Omit<FragenpruefungWrite, "ID">> & { Title: string },
): Promise<CheckRow> {
  if (existing) {
    const changed: Record<string, unknown> = {};
    const cur: Record<string, unknown> = {
      Status: existing.status ?? "",
      Pruefgrund: existing.reason ?? "",
      Produkt: existing.product,
      KorrekteAntwort: existing.correctAnswer,
      QuelleUrl: existing.sourceUrl,
      Kernaussage: existing.summary,
      Zielgruppe: existing.audience,
      Modus: existing.mode,
      Familie: existing.family,
      GeaendertAm: existing.changedAt,
      GeaendertVon: existing.changedBy ?? "",
    };
    for (const [k, v] of Object.entries(fields)) {
      if (k === "Title") continue;
      if (cur[k] !== v) changed[k] = v;
    }
    if (Object.keys(changed).length === 0) return existing;
    const r = await FragenpruefungService.update(String(existing.rowId), changed);
    if (!r.success) {
      logConnectorFailure("FragenpruefungService.update", "table", r.error);
      throw r.error;
    }
    compare("FragenpruefungService.update", changed, r.data as unknown as Record<string, unknown>);
    return (r.data && toCheckRow(r.data)) || { ...existing };
  }
  const r = await FragenpruefungService.create(fields);
  if (!r.success) {
    logConnectorFailure("FragenpruefungService.create", "table", r.error);
    throw r.error;
  }
  compare("FragenpruefungService.create", fields, r.data as unknown as Record<string, unknown>);
  const row = r.data ? toCheckRow(r.data) : null;
  if (!row) throw new Error("Gespeichert, aber nicht bestätigt.");
  return row;
}

// ---------- Store ----------

interface ProgressState {
  identity: Identity | null;
  data: SavedProgress;
  checks: CheckRow[];
  admins: AdminEntry[];
  players: RegistryPlayer[];
  loadState: LoadState;
  saveError: boolean;
  /** Fehlgeschlagene Schreibvorgänge, die erneut gesendet werden können. */
  failed: (() => Promise<void>)[];
  init: () => Promise<void>;
  recordAttempt: (a: Attempt) => void;
  recordRound: (r: RoundRecord) => void;
  retryFailed: () => Promise<void>;
  setRegistryStatus: (id: string, status: QuestionStatus, reviewReason: string | null) => Promise<boolean>;
  syncCatalog: (onProgress?: (done: number, total: number) => void) => Promise<{ created: number; updated: number }>;
  /** Liest die Liste «CopilotClues-Fragenkatalog» neu ein. */
  reloadCatalog: () => Promise<void>;
  addAdmin: (name: string, userId: string) => Promise<boolean>;
  removeAdmin: (rowId: number) => Promise<boolean>;
  addPlayer: (p: { name: string; userId: string; email: string; type: PlayerType; source?: PlayerSource }) => Promise<boolean>;
  setPlayerActive: (rowId: number, active: boolean) => Promise<boolean>;
  removePlayer: (rowId: number) => Promise<boolean>;
  resetProgress: () => Promise<boolean>;
}

const EMPTY: SavedProgress = { attempts: [], rounds: [], registry: {} };

export const useProgressStore = create<ProgressState>((set, get) => {
  const runWrite = (job: () => Promise<void>) => {
    job().catch(() => {
      set((s) => ({ saveError: true, failed: [...s.failed, job] }));
    });
  };

  return {
    identity: null,
    data: EMPTY,
    checks: [],
    admins: [],
    players: [],
    loadState: "loading",
    saveError: false,
    failed: [],

    init: async () => {
      set({ loadState: "loading" });
      // Identität zuerst und unabhängig von SharePoint laden: Die Admin-Sicht des
      // Katalog-Besitzers darf nicht verschwinden, nur weil eine Liste nicht lesbar ist.
      let me: Identity | null = get().identity;
      if (!me) {
        try {
          me = await currentIdentity();
          set({ identity: me });
        } catch {
          set({ loadState: "error" });
          return;
        }
      }
      try {
        const d = await loadAll(me);
        set({
          identity: d.identity,
          data: { attempts: d.attempts, rounds: d.rounds, registry: buildRegistry(d.checks) },
          checks: d.checks,
          admins: d.admins,
          players: d.players,
          loadState: "ok",
        });
        // Wer spielt, erscheint automatisch in der Spieler-Registry (z. B. neue Mitarbeitende).
        if (!d.players.some((p) => p.userId === d.identity.objectId.toLowerCase())) void selfRegister(d.identity);
      } catch {
        set({ loadState: "error" });
      }
    },

    recordAttempt: (a) => {
      set((s) => ({ data: { ...s.data, attempts: [...s.data.attempts, a] } }));
      const me = get().identity;
      if (!me) {
        set({ saveError: true });
        return;
      }
      const job = async () => {
        const id = await writeAttempt(me, a);
        if (id !== undefined) {
          set((s) => ({ data: { ...s.data, attempts: s.data.attempts.map((x) => (x === a ? { ...x, rowId: id } : x)) } }));
        }
      };
      runWrite(job);
    },

    recordRound: (rd) => {
      set((s) => ({ data: { ...s.data, rounds: [...s.data.rounds, rd] } }));
      const me = get().identity;
      if (!me) {
        set({ saveError: true });
        return;
      }
      const job = async () => {
        const id = await writeRound(me, rd);
        if (id !== undefined) {
          set((s) => ({ data: { ...s.data, rounds: s.data.rounds.map((x) => (x === rd ? { ...x, rowId: id } : x)) } }));
        }
      };
      runWrite(job);
    },

    retryFailed: async () => {
      const jobs = get().failed;
      set({ failed: [], saveError: false });
      for (const job of jobs) runWrite(job);
    },

    setRegistryStatus: async (id, status, reviewReason) => {
      const me = get().identity;
      if (!me) return false;
      const existing = get().checks.find((c) => c.qid === id);
      const q = allQuestions().find((x) => x.id === id);
      try {
        const row = await upsertCheck(existing, {
          Title: id,
          Status: status,
          Pruefgrund: reviewReason ?? "",
          GeaendertAm: Date.now(),
          GeaendertVon: me.name,
          ...(existing ? {} : q ? catalogFields(q) : {}),
        });
        const checks = existing ? get().checks.map((c) => (c.rowId === row.rowId ? row : c)) : [...get().checks, row];
        set((s) => ({ checks, data: { ...s.data, registry: buildRegistry(checks) }, saveError: false }));
        return true;
      } catch {
        set({ saveError: true });
        return false;
      }
    },

    reloadCatalog: async () => {
      setCatalogRows(await loadCatalogRows());
      // neues Registry-Objekt, damit alle Ansichten neu rechnen
      set((s) => ({ data: { ...s.data, registry: buildRegistry(s.checks) } }));
    },

    syncCatalog: async (onProgress) => {
      let created = 0;
      let updated = 0;
      let checks = [...get().checks];
      const catalog = allQuestions();
      const total = catalog.length;
      for (let i = 0; i < total; i++) {
        const q = catalog[i];
        const existing = checks.find((c) => c.qid === q.id);
        const row = await upsertCheck(existing, { Title: q.id, ...catalogFields(q) });
        if (!existing) {
          created += 1;
          checks = [...checks, row];
        } else if (row !== existing) {
          updated += 1;
          checks = checks.map((c) => (c.rowId === row.rowId ? row : c));
        }
        onProgress?.(i + 1, total);
      }
      set((s) => ({ checks, data: { ...s.data, registry: buildRegistry(checks) } }));
      return { created, updated };
    },

    addAdmin: async (name, userId) => {
      const me = get().identity;
      if (!me) return false;
      const rec = { Title: name.trim(), BenutzerId: userId.trim(), HinzugefuegtVon: me.name };
      const r = await AdminsService.create(rec);
      if (!r.success) {
        logConnectorFailure("AdminsService.create", "table", r.error);
        return false;
      }
      try {
        compare("AdminsService.create", rec, r.data as unknown as Record<string, unknown>);
      } catch {
        return false;
      }
      const entry = r.data ? toAdmin(r.data) : null;
      if (entry) set((s) => ({ admins: [...s.admins, entry] }));
      // Admins brauchen Besitzerrechte auf der Daten-Website (Admin-Listen, alle Spielstände).
      void setSiteOwner(rec.BenutzerId, true);
      return true;
    },

    removeAdmin: async (rowId) => {
      try {
        const removed = get().admins.find((a) => a.rowId === rowId);
        await AdminsService.delete(String(rowId));
        set((s) => ({ admins: s.admins.filter((a) => a.rowId !== rowId) }));
        if (removed) void setSiteOwner(removed.userId, false);
        return true;
      } catch (e) {
        logConnectorFailure("AdminsService.delete", "table", e);
        return false;
      }
    },

    addPlayer: async ({ name, userId, email, type, source = "manuell" }) => {
      const me = get().identity;
      if (!me) return false;
      const id = userId.trim().toLowerCase();
      if (get().players.some((p) => p.userId === id)) return false;
      const r = await SpielerregistryService.create({
        Title: name.trim(),
        SpielerId: id,
        Email: email.trim(),
        Typ: { Value: type },
        Aktiv: true,
        Quelle: { Value: source },
        HinzugefuegtVon: me.name,
      });
      if (!r.success) {
        logConnectorFailure("SpielerregistryService.create", "table", r.error);
        return false;
      }
      const p = r.data ? toPlayer(r.data) : null;
      if (!p || p.userId !== id) return false;
      set((s) => ({ players: [...s.players, p] }));
      return true;
    },

    setPlayerActive: async (rowId, active) => {
      const r = await SpielerregistryService.update(String(rowId), { Aktiv: active });
      if (!r.success) {
        logConnectorFailure("SpielerregistryService.update", "table", r.error);
        return false;
      }
      if (r.data && r.data.Aktiv !== active) return false;
      set((s) => ({ players: s.players.map((p) => (p.rowId === rowId ? { ...p, active } : p)) }));
      return true;
    },

    removePlayer: async (rowId) => {
      try {
        await SpielerregistryService.delete(String(rowId));
        set((s) => ({ players: s.players.filter((p) => p.rowId !== rowId) }));
        return true;
      } catch (e) {
        logConnectorFailure("SpielerregistryService.delete", "table", e);
        return false;
      }
    },

    resetProgress: async () => {
      const { attempts, rounds } = get().data;
      try {
        for (const a of attempts) if (a.rowId !== undefined) await SpielerdatenService.delete(String(a.rowId));
        for (const r of rounds) if (r.rowId !== undefined) await RundenService.delete(String(r.rowId));
        set((s) => ({ data: { ...s.data, attempts: [], rounds: [] }, failed: [], saveError: false }));
        return true;
      } catch (e) {
        logConnectorFailure("SpielerdatenService.delete", "table", e);
        await get().init();
        return false;
      }
    },
  };
});

async function selfRegister(me: Identity): Promise<void> {
  const r = await SpielerregistryService.create({
    Title: me.name,
    SpielerId: me.objectId.toLowerCase(),
    Aktiv: true,
    Quelle: { Value: "selbst" },
    HinzugefuegtVon: me.name,
  });
  if (!r.success) {
    // Ohne Schreibrecht auf die Registry bleibt die Person trotzdem spielfähig.
    logConnectorFailure("SpielerregistryService.create", "table", r.error);
    return;
  }
  const p = r.data ? toPlayer(r.data) : null;
  if (p) useProgressStore.setState((s) => ({ players: [...s.players, p] }));
}

function versionAtLeast(v: string, min: string): boolean {
  const a = v.split(".").map((x) => Number(x) || 0);
  const b = min.split(".").map((x) => Number(x) || 0);
  for (let i = 0; i < 3; i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) > (b[i] ?? 0);
  return true;
}

function catalogFields(q: Question) {
  const base = {
    Produkt: q.product,
    KorrekteAntwort: q.correctAnswer,
    QuelleUrl: q.sourceUrl,
    Kernaussage: q.explanation.slice(0, 4000),
  };
  // Die Spalten Zielgruppe/Modus/Familie legt erst die Einrichtung ab Version 1.2 an.
  if (!versionAtLeast(useInstallStore.getState().settings.version, "1.2.0")) return base;
  return { ...base, Zielgruppe: q.audience.join(","), Modus: q.mode, Familie: q.category };
}

/** Admin-Sicht: Website-Besitzer der Daten-Website, Mitglied der Admin-Gruppe oder Eintrag in der Admin-Liste. */
export function useIsAdmin(): boolean {
  const viaInstall = useInstallStore((s) => s.canManage || s.isGroupAdmin);
  const viaList = useProgressStore((s) => {
    const id = s.identity?.objectId;
    if (!id) return false;
    return (CATALOG_OWNER_ID !== "" && id === CATALOG_OWNER_ID) || s.admins.some((a) => a.userId.toLowerCase() === id.toLowerCase());
  });
  return viaInstall || viaList;
}
