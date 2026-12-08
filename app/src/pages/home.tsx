import { useMemo, useState, type CSSProperties } from "react";
import { Play, Shuffle, ShieldCheck, Puzzle, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BrandGlow } from "@/components/brand";
import { ChallengeView } from "@/components/challenge-view";
import { RoundResult } from "@/components/round-result";
import {
  DIFFICULTY_LABEL,
  FAMILIES,
  MODES,
  ROLES,
  type Family,
  type ModeChoice,
  type RoleChoice,
} from "@/data/questions";
import {
  ROUND_SIZE,
  buildRound,
  effectiveQuestions,
  latestByQuestion,
  levelInfo,
  poolFor,
  type RoundConfig,
} from "@/lib/scoring";
import { useProgressStore } from "@/lib/progress";
import { LogoStrip } from "@/components/tool-logo";
import { FAMILY_LOGOS, ROLE_LOGOS } from "@/data/logos";
import { useRoundStore } from "@/lib/round";
import { cn } from "@/lib/utils";
import { fmtNum, pick, useLang, useT } from "@/lib/i18n";

const ROLE_ICONS: Record<RoleChoice, typeof User> = { enduser: User, maker: Puzzle, admin: ShieldCheck, mixed: Users };
const ROLE_ORDER: RoleChoice[] = ["enduser", "maker", "admin", "mixed"];
const MODE_ORDER: ModeChoice[] = ["who-am-i", "use-case", "tool-or-task", "mission"];
const FAMILY_ORDER: Family[] = ["ask-find", "create-edit", "plan-execute", "build-extend", "govern-measure", "prompt-trust"];
// Knotenpositionen der Capability Map (Prozent der Fläche)
const NODE_POS: [number, number][] = [
  [50, 11],
  [82, 30],
  [82, 70],
  [50, 89],
  [18, 70],
  [18, 30],
];

export function HomePage() {
  const round = useRoundStore((s) => s.round);
  if (round && round.finished) return <RoundResult round={round} />;
  if (round) return <ChallengeView round={round} />;
  return <SetupScreen />;
}

function SetupScreen() {
  const data = useProgressStore((s) => s.data);
  const loadState = useProgressStore((s) => s.loadState);
  const start = useRoundStore((s) => s.start);
  const [role, setRole] = useState<RoleChoice>("enduser");
  const [mode, setMode] = useState<ModeChoice>("who-am-i");
  const [family, setFamily] = useState<Family | "all">("all");
  const [difficulty, setDifficulty] = useState<1 | 2 | 3 | "all">("all");

  const questions = useMemo(() => effectiveQuestions(data.registry), [data.registry]);
  const cfg: RoundConfig = { role, mode, family, difficulty };
  const exact = poolFor(cfg, questions).length;
  const level = levelInfo(data.attempts);
  const latest = useMemo(() => latestByQuestion(data.attempts), [data.attempts]);
  const t = useT();
  const lang = useLang();

  const familyStats = useMemo(() => {
    const out = {} as Record<Family, { available: number; played: number; solved: number }>;
    for (const f of FAMILY_ORDER) {
      const pool = poolFor({ role, mode, family: f, difficulty }, questions);
      const played = pool.filter((q) => latest.has(q.id));
      out[f] = { available: pool.length, played: played.length, solved: played.filter((q) => latest.get(q.id)!.solved).length };
    }
    return out;
  }, [role, mode, difficulty, questions, latest]);

  function onStart() {
    const qs = buildRound(cfg, questions, data.attempts);
    if (qs.length) start(cfg, qs);
  }

  return (
    <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-4 py-6 lg:grid-cols-[300px_minmax(0,1fr)_300px] lg:px-8">
      <h1 className="sr-only">{t("Runde zusammenstellen", "Set up a round", "Préparer une manche", "Prepara un round")}</h1>

      {/* Rolle */}
      <section aria-labelledby="role-heading" className="rounded-3xl bg-primary p-5 text-primary-foreground lg:rounded-r-[72px] lg:pr-8">
        <h2 id="role-heading" className="text-lg font-bold">{t("Deine Perspektive", "Your perspective", "Ta perspective", "La tua prospettiva")}</h2>
        <div role="group" aria-labelledby="role-heading" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {ROLE_ORDER.map((r) => {
            const Icon = ROLE_ICONS[r];
            const active = role === r;
            return (
              <button
                key={r}
                type="button"
                aria-pressed={active}
                onClick={() => setRole(r)}
                className={cn(
                  "flex items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground",
                  active
                    ? "border-primary-foreground bg-primary-foreground text-primary"
                    : "border-primary-foreground/50 hover:border-primary-foreground hover:bg-primary-foreground/10",
                )}
              >
                <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-semibold">{t(ROLES[r].label)}</span>
                  <span className="mt-0.5 block text-sm leading-snug">{t(ROLES[r].focus)}</span>
                  <LogoStrip keys={ROLE_LOGOS[r] ?? []} className="mt-2" size="size-7" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Capability Map */}
      <section id="work" tabIndex={-1} aria-labelledby="map-heading" className="min-w-0 outline-none">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="map-heading" className="text-lg font-bold text-brand-navy">{t("Themenbereiche", "Capability families", "Domaines de compétences", "Aree tematiche")}</h2>
          <p className="text-sm">
            {family === "all" ? t("Alle Themen", "All topics", "Tous les thèmes", "Tutti i temi") : `${FAMILIES[family].code} · ${t(FAMILIES[family].label)}`} ·{" "}
            {t("{n} geprüfte Herausforderungen", "{n} reviewed challenges", "{n} défis vérifiés", "{n} sfide verificate", { n: exact })}
          </p>
        </div>
        <div className="relative mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 md:block md:h-[560px]">
          <BrandGlow className="inset-[14%] hidden md:block" />
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 hidden size-full md:block">
            {NODE_POS.map(([x, y], i) => (
              <line
                key={i}
                x1={50}
                y1={50}
                x2={x}
                y2={y}
                vectorEffect="non-scaling-stroke"
                strokeDasharray="4 5"
                className={cn("stroke-brand-navy/40", family === FAMILY_ORDER[i] && "stroke-primary")}
                strokeWidth={family === FAMILY_ORDER[i] ? 2.5 : 1.5}
              />
            ))}
          </svg>

          <button
            type="button"
            aria-pressed={family === "all"}
            onClick={() => setFamily("all")}
            style={{ "--x": "50%", "--y": "50%" } as CSSProperties}
            className={cn(
              "z-10 flex flex-col items-center justify-center rounded-full border-2 bg-card p-4 text-center shadow-lg transition-all sm:col-span-2",
              "md:absolute md:left-[var(--x)] md:top-[var(--y)] md:size-44 md:-translate-x-1/2 md:-translate-y-1/2",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              family === "all" ? "border-primary ring-4 ring-primary/25" : "border-brand-navy/25 hover:border-primary",
            )}
          >
            <Shuffle className="size-5 text-brand-magenta" aria-hidden="true" />
            <span className="mt-1 text-lg font-bold leading-tight text-brand-navy">Who am AI?</span>
            <span className="text-sm">{t("Alle Themen gemischt", "All topics mixed", "Tous les thèmes mélangés", "Tutti i temi misti")}</span>
          </button>

          {FAMILY_ORDER.map((f, i) => {
            const fam = FAMILIES[f];
            const st = familyStats[f];
            const ratio = st.played ? st.solved / st.played : 0;
            const active = family === f;
            const [x, y] = NODE_POS[i];
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                disabled={st.available === 0}
                onClick={() => setFamily(f)}
                style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
                className={cn(
                  "surface-light z-10 flex w-full items-start gap-3 rounded-2xl border-2 bg-card p-3 text-left text-brand-navy shadow-sm transition-all",
                  "md:absolute md:left-[var(--x)] md:top-[var(--y)] md:w-56 md:-translate-x-1/2 md:-translate-y-1/2",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active ? "border-primary ring-4 ring-primary/25" : "border-brand-navy/25 hover:border-primary",
                  st.available === 0 && "opacity-60",
                )}
              >
                <FamilyRing code={fam.code} ratio={ratio} played={st.played > 0} />
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{t(fam.label)}</span>
                  <span className="mt-0.5 block text-xs leading-snug">{fam.items.map((it) => pick(it, lang)).join(" · ")}</span>
                  <LogoStrip keys={FAMILY_LOGOS[f]} className="mt-1.5" />
                  <span className="mt-1 block text-xs font-medium">
                    {t("{n} Herausforderungen", "{n} challenges", "{n} défis", "{n} sfide", { n: st.available })}
                    {st.played > 0 && ` · ${t("{a}/{b} gelöst", "{a}/{b} solved", "{a}/{b} réussis", "{a}/{b} risolte", { a: st.solved, b: st.played })}`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Modus, Stufe, Start */}
      <section aria-label={t("Spielmodus und Start", "Game mode and start", "Mode de jeu et départ", "Modalità di gioco e avvio")} className="space-y-5">
        <div>
          <h2 id="mode-heading" className="text-lg font-bold text-brand-navy">{t("Spielmodus", "Game mode", "Mode de jeu", "Modalità di gioco")}</h2>
          <div role="group" aria-labelledby="mode-heading" className="mt-3 grid gap-2">
            {MODE_ORDER.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={cn(
                  "rounded-xl border-2 px-3.5 py-2.5 text-left transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  mode === m ? "border-primary bg-accent" : "border-border hover:border-primary",
                )}
              >
                <span className="block font-semibold">{t(MODES[m].label)}</span>
                <span className="block text-sm leading-snug">{t(MODES[m].short)}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 id="diff-heading" className="text-lg font-bold text-brand-navy">{t("Schwierigkeit", "Difficulty", "Difficulté", "Difficoltà")}</h2>
          <div role="group" aria-labelledby="diff-heading" className="mt-3 grid grid-cols-4 gap-1 rounded-xl border p-1">
            {(["all", 1, 2, 3] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={difficulty === d}
                title={d === "all" ? t("Alle Stufen", "All levels", "Tous les niveaux", "Tutti i livelli") : t(DIFFICULTY_LABEL[d])}
                onClick={() => setDifficulty(d)}
                className={cn(
                  "rounded-lg px-2 py-1.5 text-sm font-medium transition-colors",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  difficulty === d ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                )}
              >
                {d === "all" ? t("Alle", "All", "Tous", "Tutti") : t("Stufe {d}", "Level {d}", "Niveau {d}", "Livello {d}", { d })}
                {d !== "all" && <span className="sr-only"> {t(DIFFICULTY_LABEL[d])}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border bg-card p-4">
          <Button size="lg" className="w-full" onClick={onStart} disabled={poolFor(cfg, questions, 2).length === 0}>
            <Play aria-hidden="true" />
            {t("Runde starten", "Start round", "Lancer la manche", "Inizia il round")}
          </Button>
          <p className="mt-2 text-sm">
            {t("{n} Herausforderungen · ca. 5–8 Minuten", "{n} challenges · approx. 5–8 minutes", "{n} défis · env. 5 à 8 minutes", "{n} sfide · circa 5–8 minuti", { n: ROUND_SIZE })}
            {exact < ROUND_SIZE &&
              exact > 0 &&
              ` · ${t("ergänzt um Fragen aus verwandten Filtern", "topped up with questions from related filters", "complété par des questions de filtres voisins", "completato con domande da filtri affini")}`}
            {exact === 0 && ` · ${t("mit gelockerten Filtern", "with relaxed filters", "avec des filtres assouplis", "con filtri allentati")}`}
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-semibold text-brand-navy">
              {t("Rang {n}", "Level {n}", "Niveau {n}", "Livello {n}", { n: level.index + 1 })} · {t(level.level.name)}
            </p>
            <p className="text-sm tabular-nums">{fmtNum(level.xp, lang)} {t("Punkte", "XP", "XP", "XP")}</p>
          </div>
          <Progress value={level.progress * 100} className="mt-2" aria-label={t("Fortschritt zum nächsten Rang", "Progress to the next level", "Progression vers le niveau suivant", "Progresso verso il livello successivo")} />
          <p className="mt-2 text-sm">{t(level.level.meaning)}</p>
          {loadState === "loading" && (
            <p role="status" className="mt-2 text-sm">{t("Fortschritt wird aus SharePoint geladen …", "Loading progress from SharePoint …", "Chargement de la progression depuis SharePoint …", "Caricamento dei progressi da SharePoint …")}</p>
          )}
          {loadState === "error" && (
            <p role="alert" className="mt-2 text-sm font-medium text-red-700 dark:text-red-400">
              {t(
                "Dein Fortschritt konnte nicht aus SharePoint geladen werden. Du kannst trotzdem spielen; lade die Seite später neu.",
                "Your progress could not be loaded from SharePoint. You can still play; reload the page later.",
                "Ta progression n'a pas pu être chargée depuis SharePoint. Tu peux quand même jouer ; recharge la page plus tard.",
                "Non è stato possibile caricare i tuoi progressi da SharePoint. Puoi comunque giocare; ricarica la pagina più tardi.",
              )}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

function FamilyRing({ code, ratio, played }: { code: string; ratio: number; played: boolean }) {
  const r = 17;
  const circ = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 44 44" className="size-11 shrink-0" aria-hidden="true">
      <circle cx="22" cy="22" r={r} fill="none" className="stroke-brand-navy/20" strokeWidth="5" />
      {played && (
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          className="stroke-brand-magenta"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${circ * ratio} ${circ}`}
          transform="rotate(-90 22 22)"
        />
      )}
      <text x="22" y="22" textAnchor="middle" dominantBaseline="central" className="fill-current text-[15px] font-bold">
        {code}
      </text>
    </svg>
  );
}
