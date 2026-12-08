// Rangliste mit Zustimmung: Nur wer zustimmt, erscheint in der Rangliste – mit eigenem
// Anzeige- oder Spielernamen. Die Person veröffentlicht dafür eine kompakte Zusammenfassung
// ihrer Spielstände in der Liste «CopilotClues-Rangliste» und kann sie jederzeit wieder löschen.
// Die Rohdaten (Spielerdaten, Runden) sieht jede Person nur für sich selbst.
import { create } from "zustand";
import { RanglisteService } from "@/data-access/services";
import type { RanglisteRead } from "@/data-access/models";
import type { Attempt, RoundRecord } from "@/lib/progress";
import { useProgressStore } from "@/lib/progress";
import { useInstallStore } from "@/lib/installation";
import type { Family, Mode, ModeChoice, Role, RoleChoice, Skill } from "@/data/questions";

const MAX_CHARS = 60000;
const FORMAT = 1;

type PackedAttempt = [string, number, 0 | 1, number, -1 | 0 | 1, number, string, string, string, string];
type PackedRound = [string, number, string, string, string, number, number, number];

export interface PublishedData {
  v: number;
  a: PackedAttempt[];
  r: PackedRound[];
}

export function packAttempts(attempts: Attempt[]): PackedAttempt[] {
  return attempts.map((a) => [
    a.qid,
    a.ts,
    a.solved ? 1 : 0,
    a.points,
    a.whyCorrect === null ? -1 : a.whyCorrect ? 1 : 0,
    a.promptChecks,
    a.skill,
    a.category,
    a.mode,
    a.audience.join(","),
  ]);
}

export function packRounds(rounds: RoundRecord[]): PackedRound[] {
  return rounds.map((r) => [r.id, r.ts, r.role, r.mode, r.family, r.total, r.correct, r.count]);
}

export function unpack(json: string | undefined): { attempts: Attempt[]; rounds: RoundRecord[] } {
  try {
    const d = JSON.parse(json ?? "") as PublishedData;
    if (!d || d.v !== FORMAT) return { attempts: [], rounds: [] };
    const attempts: Attempt[] = (d.a ?? []).map((x) => ({
      qid: String(x[0]),
      ts: Number(x[1]),
      solved: x[2] === 1,
      points: Number(x[3]),
      whyCorrect: x[4] === -1 ? null : x[4] === 1,
      promptChecks: Number(x[5]),
      skill: x[6] as Skill,
      category: x[7] as Family,
      mode: x[8] as Mode,
      audience: String(x[9] ?? "")
        .split(",")
        .filter((s): s is Role => s === "enduser" || s === "maker" || s === "admin"),
    }));
    const rounds: RoundRecord[] = (d.r ?? []).map((x) => ({
      id: String(x[0]),
      ts: Number(x[1]),
      role: x[2] as RoleChoice,
      mode: x[3] as ModeChoice,
      family: x[4] as Family | "all",
      total: Number(x[5]),
      correct: Number(x[6]),
      count: Number(x[7]),
    }));
    return { attempts, rounds };
  } catch {
    return { attempts: [], rounds: [] };
  }
}

/** Kompakt serialisieren; bei sehr vielen Einträgen fallen die ältesten Herausforderungen weg. */
function serialize(attempts: Attempt[], rounds: RoundRecord[]): string {
  let a = packAttempts(attempts);
  const r = packRounds(rounds);
  let s = JSON.stringify({ v: FORMAT, a, r });
  while (s.length > MAX_CHARS && a.length > 0) {
    a = a.slice(Math.ceil(a.length * 0.1));
    s = JSON.stringify({ v: FORMAT, a, r });
  }
  return s;
}

interface ConsentState {
  loaded: boolean;
  rowId: number | null;
  alias: string;
  busy: boolean;
  load: () => Promise<void>;
  optIn: (alias: string) => Promise<boolean>;
  optOut: () => Promise<boolean>;
  publish: () => Promise<void>;
}

const myId = () => useProgressStore.getState().identity?.objectId.toLowerCase() ?? "";

export const useConsentStore = create<ConsentState>((set, get) => ({
  loaded: false,
  rowId: null,
  alias: "",
  busy: false,

  load: async () => {
    const id = myId();
    if (!id) return;
    const r = await RanglisteService.getAll({ filter: `SpielerId eq '${id.replaceAll("'", "''")}'`, maxPageSize: 5 });
    const row = r.success ? (r.data ?? [])[0] : undefined;
    set({ loaded: true, rowId: row?.ID ?? null, alias: row?.Title ?? "" });
  },

  optIn: async (alias) => {
    const id = myId();
    const name = alias.trim() || useProgressStore.getState().identity?.name || "Spieler";
    if (!id) return false;
    set({ busy: true });
    try {
      const { attempts, rounds } = useProgressStore.getState().data;
      const fields = { Title: name.slice(0, 255), SpielerId: id, Daten: serialize(attempts, rounds), Aktualisiert: Date.now() };
      const rowId = get().rowId;
      const r = rowId !== null ? await RanglisteService.update(String(rowId), fields) : await RanglisteService.create(fields);
      if (!r.success) return false;
      set({ rowId: (r.data as RanglisteRead | undefined)?.ID ?? rowId, alias: name, loaded: true });
      return true;
    } finally {
      set({ busy: false });
    }
  },

  optOut: async () => {
    const rowId = get().rowId;
    if (rowId === null) return true;
    set({ busy: true });
    try {
      await RanglisteService.delete(String(rowId));
      set({ rowId: null, alias: "" });
      return true;
    } catch {
      return false;
    } finally {
      set({ busy: false });
    }
  },

  publish: async () => {
    const { rowId, alias } = get();
    if (rowId === null || !useInstallStore.getState().settings.leaderboardEnabled) return;
    const { attempts, rounds } = useProgressStore.getState().data;
    await RanglisteService.update(String(rowId), { Title: alias, Daten: serialize(attempts, rounds), Aktualisiert: Date.now() });
  },
}));

let timer: ReturnType<typeof setTimeout> | undefined;
/** Nach neuen Spielständen den eigenen Ranglisten-Eintrag verzögert aktualisieren. */
export function schedulePublish() {
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => void useConsentStore.getState().publish().catch(() => undefined), 3000);
}
