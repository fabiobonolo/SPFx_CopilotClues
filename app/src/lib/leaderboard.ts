import { RanglisteService } from "@/data-access/services";
import { unpack } from "@/lib/leaderboard-consent";
import type { Role, RoleChoice } from "@/data/questions";
import {
  fetchAll,
  loadPlayers,
  str,
  type Attempt,
  type PlayerType,
  type RegistryPlayer,
  type RoundRecord,
} from "@/lib/progress";
import { levelInfo } from "@/lib/scoring";
import { LOCALE, type Lang } from "@/lib/i18n";

// Rangliste: liest nur die Einträge von Personen, die der Teilnahme zugestimmt haben
// (Liste «CopilotClues-Rangliste»), und aggregiert sie nach Zeitraum.

const PAGE_SIZE = 500;
const MAX_ROWS = 5000;
const DAY = 24 * 60 * 60 * 1000;

export interface PlayerAttempt extends Attempt {
  playerId: string;
  playerName: string;
}

export interface PlayerRound extends RoundRecord {
  playerId: string;
  playerName: string;
}

export interface LeaderboardSource {
  players: RegistryPlayer[];
  registryOk: boolean;
  attempts: PlayerAttempt[];
  rounds: PlayerRound[];
  truncated: boolean;
}

export async function loadLeaderboard(): Promise<LeaderboardSource> {
  const [rows, players] = await Promise.all([
    fetchAll("RanglisteService.getAll", (t) => RanglisteService.getAll({ maxPageSize: PAGE_SIZE, skipToken: t }), MAX_ROWS),
    loadPlayers().then(
      (p) => ({ ok: true, p }),
      () => ({ ok: false, p: [] as RegistryPlayer[] }),
    ),
  ]);
  const attempts: PlayerAttempt[] = [];
  const rounds: PlayerRound[] = [];
  const visible = new Set<string>();
  for (const r of rows) {
    const pid = str(r.SpielerId).trim().toLowerCase();
    if (!pid) continue;
    visible.add(pid);
    const name = str(r.Title).trim();
    const d = unpack(r.Daten);
    for (const a of d.attempts) attempts.push({ ...a, playerId: pid, playerName: name });
    for (const x of d.rounds) rounds.push({ ...x, playerId: pid, playerName: name });
  }
  attempts.sort((a, b) => a.ts - b.ts);
  rounds.sort((a, b) => a.ts - b.ts);
  // Registry nur für Personen in der Rangliste (Typ und Aktiv-Status), Name aus der Rangliste.
  const names = new Map(rows.map((r) => [str(r.SpielerId).trim().toLowerCase(), str(r.Title).trim()]));
  return {
    players: players.p.filter((p) => visible.has(p.userId)).map((p) => ({ ...p, name: names.get(p.userId) || p.name })),
    registryOk: players.ok,
    attempts,
    rounds,
    truncated: rows.length >= MAX_ROWS,
  };
}

// ── Zeiträume ───────────────────────────────────────────

export type PeriodKind = "all" | "week" | "month";

export interface Period {
  kind: PeriodKind;
  key: string;
  start: number;
  /** exklusiv */
  end: number;
}

export function startOfWeek(ts: number): Date {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  const dow = (d.getDay() + 6) % 7; // Montag = 0
  d.setDate(d.getDate() - dow);
  return d;
}

function startOfMonth(ts: number): Date {
  const d = new Date(ts);
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

/** ISO-Kalenderwoche. */
export function isoWeek(date: Date): { week: number; year: number } {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return { week: Math.ceil(((d.getTime() - yearStart.getTime()) / DAY + 1) / 7), year: d.getUTCFullYear() };
}

export const ALL_TIME: Period = { kind: "all", key: "all", start: 0, end: Number.MAX_SAFE_INTEGER };

/** Alle Wochen bzw. Monate vom ersten Spiel bis heute, neueste zuerst (mindestens der aktuelle Zeitraum). */
export function periodsOf(kind: "week" | "month", firstTs: number | null, now = Date.now()): Period[] {
  const out: Period[] = [];
  const from = firstTs ?? now;
  if (kind === "week") {
    let s = startOfWeek(now);
    const stop = startOfWeek(from).getTime();
    for (let i = 0; i < 104; i++) {
      const e = new Date(s);
      e.setDate(e.getDate() + 7);
      const { week, year } = isoWeek(s);
      out.push({ kind, key: `${year}-W${String(week).padStart(2, "0")}`, start: s.getTime(), end: e.getTime() });
      if (s.getTime() <= stop) break;
      s = new Date(s);
      s.setDate(s.getDate() - 7);
    }
  } else {
    let s = startOfMonth(now);
    const stop = startOfMonth(from).getTime();
    for (let i = 0; i < 60; i++) {
      const e = new Date(s.getFullYear(), s.getMonth() + 1, 1);
      out.push({ kind, key: `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}`, start: s.getTime(), end: e.getTime() });
      if (s.getTime() <= stop) break;
      s = new Date(s.getFullYear(), s.getMonth() - 1, 1);
    }
  }
  return out;
}

export function periodLabel(p: Period, lang: Lang, allLabel: string, weekWord: string): string {
  if (p.kind === "all") return allLabel;
  const loc = LOCALE[lang];
  if (p.kind === "month") return new Date(p.start).toLocaleDateString(loc, { month: "long", year: "numeric" });
  const s = new Date(p.start);
  const e = new Date(p.end - 1);
  const { week } = isoWeek(s);
  const fmt = (d: Date, y: boolean) => d.toLocaleDateString(loc, y ? { day: "2-digit", month: "2-digit", year: "numeric" } : { day: "2-digit", month: "2-digit" });
  return `${weekWord} ${week} · ${fmt(s, false)} – ${fmt(e, true)}`;
}

// ── Aggregation ────────────────────────────────────────

export interface LeaderRow {
  playerId: string;
  name: string;
  type: PlayerType | null;
  registered: boolean;
  points: number;
  rounds: number;
  challenges: number;
  solved: number;
  accuracy: number | null;
  lastTs: number | null;
  /** Rang über die gesamte Spielzeit (unabhängig vom Filter). */
  levelIndex: number;
  totalXp: number;
  place: number | null;
}

export interface LeaderboardView {
  rows: LeaderRow[];
  /** Spielende mit Aktivität im Zeitraum */
  activeCount: number;
  registeredCount: number;
  rounds: number;
  challenges: number;
  solved: number;
  points: number;
}

export interface LeaderFilter {
  period: Period;
  role: Role | "all";
}

function inPeriod(ts: number, p: Period) {
  return ts >= p.start && ts < p.end;
}

function roundMatches(role: RoleChoice, f: Role | "all") {
  return f === "all" || role === f;
}

export function buildLeaderboard(src: LeaderboardSource, filter: LeaderFilter): LeaderboardView {
  const byPlayer = new Map<string, PlayerAttempt[]>();
  for (const a of src.attempts) {
    const list = byPlayer.get(a.playerId);
    if (list) list.push(a);
    else byPlayer.set(a.playerId, [a]);
  }
  const hidden = new Set(src.players.filter((p) => !p.active).map((p) => p.userId));
  const reg = new Map(src.players.filter((p) => p.active).map((p) => [p.userId, p]));
  const ids = new Set<string>([...reg.keys(), ...byPlayer.keys(), ...src.rounds.map((r) => r.playerId)]);

  const rows: LeaderRow[] = [];
  for (const id of ids) {
    if (hidden.has(id)) continue;
    const all = byPlayer.get(id) ?? [];
    const xs = all.filter((a) => inPeriod(a.ts, filter.period) && (filter.role === "all" || a.audience.includes(filter.role)));
    const rs = src.rounds.filter((r) => r.playerId === id && inPeriod(r.ts, filter.period) && roundMatches(r.role, filter.role));
    const lvl = levelInfo(all);
    const p = reg.get(id);
    const lastName = all.at(-1)?.playerName || src.rounds.filter((r) => r.playerId === id).at(-1)?.playerName || "";
    const solved = xs.filter((a) => a.solved).length;
    const lastTs = Math.max(xs.at(-1)?.ts ?? 0, rs.at(-1)?.ts ?? 0);
    rows.push({
      playerId: id,
      name: p?.name || lastName || "Unbekannt",
      type: p?.type ?? null,
      registered: !!p,
      points: xs.reduce((s, a) => s + a.points, 0),
      rounds: rs.length,
      challenges: xs.length,
      solved,
      accuracy: xs.length ? solved / xs.length : null,
      lastTs: lastTs > 0 ? lastTs : null,
      levelIndex: lvl.index,
      totalXp: lvl.xp,
      place: null,
    });
  }

  rows.sort(
    (a, b) =>
      b.points - a.points ||
      b.solved - a.solved ||
      (b.accuracy ?? -1) - (a.accuracy ?? -1) ||
      a.name.localeCompare(b.name),
  );
  // Gleiche Punktzahl = gleicher Platz (1, 1, 3 …). Ohne Aktivität kein Platz.
  let place = 0;
  let prev: number | null = null;
  rows.forEach((r, i) => {
    if (r.challenges === 0 && r.rounds === 0) return;
    if (prev === null || r.points !== prev) place = i + 1;
    prev = r.points;
    r.place = place;
  });

  const active = rows.filter((r) => r.place !== null);
  return {
    rows,
    activeCount: active.length,
    registeredCount: reg.size,
    rounds: active.reduce((s, r) => s + r.rounds, 0),
    challenges: active.reduce((s, r) => s + r.challenges, 0),
    solved: active.reduce((s, r) => s + r.solved, 0),
    points: active.reduce((s, r) => s + r.points, 0),
  };
}

export interface ActivityBucket {
  key: string;
  label: string;
  points: number;
  rounds: number;
  players: number;
}

/** Verlauf im Zeitraum: Tage bei Woche/Monat, Wochen bei „Gesamt“ (letzte 12). */
export function activitySeries(src: LeaderboardSource, filter: LeaderFilter, lang: Lang, weekWord: string): ActivityBucket[] {
  const hidden = new Set(src.players.filter((p) => !p.active).map((p) => p.userId));
  const loc = LOCALE[lang];
  const buckets: { start: number; end: number; key: string; label: string }[] = [];
  if (filter.period.kind === "all") {
    const now = Date.now();
    let s = startOfWeek(now);
    for (let i = 0; i < 12; i++) {
      const e = new Date(s);
      e.setDate(e.getDate() + 7);
      buckets.unshift({ start: s.getTime(), end: e.getTime(), key: String(s.getTime()), label: `${weekWord} ${isoWeek(s).week}` });
      s = new Date(s);
      s.setDate(s.getDate() - 7);
    }
  } else {
    let d = new Date(filter.period.start);
    while (d.getTime() < filter.period.end) {
      const e = new Date(d);
      e.setDate(e.getDate() + 1);
      buckets.push({
        start: d.getTime(),
        end: e.getTime(),
        key: String(d.getTime()),
        label:
          filter.period.kind === "week"
            ? d.toLocaleDateString(loc, { weekday: "short", day: "2-digit" })
            : d.toLocaleDateString(loc, { day: "2-digit", month: "2-digit" }),
      });
      d = e;
    }
  }
  return buckets.map((b) => {
    const xs = src.attempts.filter(
      (a) => !hidden.has(a.playerId) && a.ts >= b.start && a.ts < b.end && (filter.role === "all" || a.audience.includes(filter.role)),
    );
    const rs = src.rounds.filter((r) => !hidden.has(r.playerId) && r.ts >= b.start && r.ts < b.end && roundMatches(r.role, filter.role));
    return {
      key: b.key,
      label: b.label,
      points: xs.reduce((s, a) => s + a.points, 0),
      rounds: rs.length,
      players: new Set(xs.map((a) => a.playerId)).size,
    };
  });
}

/** Rollenverteilung der gelösten Herausforderungen einer Person im Zeitraum. */
export function playerDetail(src: LeaderboardSource, playerId: string, filter: LeaderFilter) {
  const all = src.attempts.filter((a) => a.playerId === playerId);
  const xs = all.filter((a) => inPeriod(a.ts, filter.period));
  const perRole: Record<Role, { solved: number; total: number; points: number }> = {
    enduser: { solved: 0, total: 0, points: 0 },
    maker: { solved: 0, total: 0, points: 0 },
    admin: { solved: 0, total: 0, points: 0 },
  };
  for (const a of xs) {
    for (const r of a.audience) {
      perRole[r].total += 1;
      perRole[r].points += a.points;
      if (a.solved) perRole[r].solved += 1;
    }
  }
  const rounds = src.rounds.filter((r) => r.playerId === playerId && inPeriod(r.ts, filter.period)).slice(-5).reverse();
  return { level: levelInfo(all), perRole, rounds };
}
