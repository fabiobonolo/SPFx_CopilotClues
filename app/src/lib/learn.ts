import type { CheckRow, LearnResult } from "@/lib/progress";
import { m, type Msg } from "@/lib/i18n";

export const LEARN_LABEL: Record<LearnResult, Msg> = {
  ok: m("Bestätigt", "Confirmed", "Confirmé", "Confermato"),
  abweichung: m("Abweichung", "Deviation", "Écart", "Differenza"),
  "quelle-fehlt": m("Quelle fehlt", "Source missing", "Source manquante", "Fonte mancante"),
  offen: m("Offen", "Open", "Ouvert", "Aperto"),
};

/** Letzter Abgleich (YYYY-MM-DD) über alle Fragen. */
export function lastLearnCheck(checks: CheckRow[]): string | null {
  let max: string | null = null;
  for (const c of checks) if (c.learnCheckedAt && (!max || c.learnCheckedAt > max)) max = c.learnCheckedAt;
  return max;
}

/** Fälligkeit: einen Monat nach dem letzten Abgleich. */
export function nextLearnCheck(last: string | null): string | null {
  return last ? addMonths(last, 1) : null;
}

/** Monate zu einem Kalenderdatum (YYYY-MM-DD) addieren – reine Kalenderrechnung ohne Zeitzone. */
export function addMonths(day: string, months: number): string {
  const [y, m, d] = day.slice(0, 10).split("-").map(Number);
  const total = y * 12 + (m - 1) + months;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  const last = [31, ny % 4 === 0 && (ny % 100 !== 0 || ny % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][nm - 1];
  const nd = Math.min(d, last);
  return `${ny}-${String(nm).padStart(2, "0")}-${String(nd).padStart(2, "0")}`;
}

export const GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
