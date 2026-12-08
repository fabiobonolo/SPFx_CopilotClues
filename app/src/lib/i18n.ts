import { create } from "zustand";

// Mehrsprachigkeit: Deutsch (Standard), Englisch, Französisch, Italienisch.
// Interne Schlüssel und der Fragekatalog bleiben deutsch; übersetzt wird nur die Anzeige.

export type Lang = "de" | "en" | "fr" | "it";
export type Msg = Record<Lang, string>;

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "it", label: "Italiano", short: "IT" },
];

export const LOCALE: Record<Lang, string> = { de: "de-CH", en: "en-GB", fr: "fr-CH", it: "it-CH" };

const STORAGE_KEY = "copilot-clues-lang";

function isLang(v: unknown): v is Lang {
  return v === "de" || v === "en" || v === "fr" || v === "it";
}

function initialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* Speicher nicht verfügbar */
  }
  const nav = ((typeof navigator !== "undefined" && navigator.language) || "de").slice(0, 2).toLowerCase();
  return isLang(nav) ? nav : "de";
}

interface LangState {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const useLangStore = create<LangState>((set) => ({
  lang: initialLang(),
  setLang: (lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Speicher nicht verfügbar */
    }
    if (typeof document !== "undefined") document.documentElement.lang = LOCALE[lang];
    set({ lang });
  },
}));

if (typeof document !== "undefined") document.documentElement.lang = LOCALE[useLangStore.getState().lang];

export function useLang(): Lang {
  return useLangStore((s) => s.lang);
}

/** Ersetzt {name}-Platzhalter. */
export function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

export function pick(m: Msg | string, lang: Lang, vars?: Record<string, string | number>): string {
  const text = typeof m === "string" ? m : (m[lang] ?? m.de);
  return fill(text, vars);
}

type Vars = Record<string, string | number>;

export interface T {
  /** t(meldung, { n: 3 }) – Meldung in allen Sprachen. */
  (msg: Msg | string, vars?: Vars): string;
  /** t("Deutsch", "English", "Français", "Italiano", { n: 3 }) */
  (de: string, en: string, fr: string, it: string, vars?: Vars): string;
}

export function translator(lang: Lang): T {
  return ((a: Msg | string, b?: Vars | string, c?: string, d?: string, e?: Vars) => {
    if (typeof b === "string") return fill({ de: a as string, en: b, fr: c ?? b, it: d ?? b }[lang], e);
    return pick(a, lang, b);
  }) as T;
}

/** Übersetzungsfunktion für Komponenten. */
export function useT(): T {
  return translator(useLang());
}

export function fmtNum(n: number, lang: Lang): string {
  return n.toLocaleString(LOCALE[lang]);
}

export function fmtDate(iso: string | number | Date, lang: Lang, opts?: Intl.DateTimeFormatOptions): string {
  const d = iso instanceof Date ? iso : new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString(LOCALE[lang], opts ?? { day: "2-digit", month: "2-digit", year: "numeric" });
}

/** Kurzform für Inline-Texte: m("Deutsch", "English", "Français", "Italiano"). */
export function m(de: string, en: string, fr: string, it: string): Msg {
  return { de, en, fr, it };
}
