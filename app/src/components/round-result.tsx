import { useEffect, useMemo, useRef } from "react";
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SkillRadar, radarSummary } from "@/components/skill-radar";
import { FAMILIES, MODES, ROLES } from "@/data/questions";
import {
  badgeStatuses,
  buildRound,
  effectiveQuestions,
  levelInfo,
  percent,
  profileSummary,
  skillStats,
  type RoundConfig,
} from "@/lib/scoring";
import { challengeTotal, useRoundStore, type ActiveRound } from "@/lib/round";
import { useProgressStore } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { QuestionLogo } from "@/components/tool-logo";
import { TYPE_LABELS } from "@/data/questions";
import { fmtNum, useLang, useT } from "@/lib/i18n";
import { useLocalizer } from "@/lib/localize";

export function RoundResult({ round }: { round: ActiveRound }) {
  const data = useProgressStore((s) => s.data);
  const saveError = useProgressStore((s) => s.saveError);
  const start = useRoundStore((s) => s.start);
  const abandon = useRoundStore((s) => s.abandon);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const t = useT();
  const lang = useLang();
  const loc = useLocalizer();

  useEffect(() => headingRef.current?.focus(), []);

  const questions = useMemo(() => effectiveQuestions(data.registry), [data.registry]);
  const stats = useMemo(() => skillStats(data.attempts), [data.attempts]);
  const summary = profileSummary(stats);
  const level = levelInfo(data.attempts);
  const before = data.attempts.filter((a) => a.ts < startTs(round));
  const badgesNow = badgeStatuses(data.attempts, questions);
  const badgesBefore = badgeStatuses(before, questions);
  const newBadges = badgesNow.filter((b, i) => b.earned && !badgesBefore[i].earned);

  const correct = round.challenges.filter((c) => c.solved).length;
  const total = round.questions.reduce((s, q, i) => s + challengeTotal(q, round.challenges[i]), 0);
  const roundStats = useMemo(() => {
    const m = new Map<string, { solved: number; n: number }>();
    round.questions.forEach((q, i) => {
      const e = m.get(q.skill) ?? { solved: 0, n: 0 };
      e.n += 1;
      if (round.challenges[i].solved) e.solved += 1;
      m.set(q.skill, e);
    });
    return m;
  }, [round]);

  const verdict =
    correct === round.questions.length
      ? t(
          "Stark: Du hast jede Herausforderung dieser Runde gelöst.",
          "Great: you solved every challenge in this round.",
          "Excellent : tu as réussi tous les défis de cette manche.",
          "Ottimo: hai risolto tutte le sfide di questo round.",
        )
      : correct >= round.questions.length - 1
        ? t(
            "Du erkennst die Szenarien dieser Runde zuverlässig.",
            "You reliably recognise the scenarios in this round.",
            "Tu reconnais de manière fiable les scénarios de cette manche.",
            "Riconosci in modo affidabile gli scenari di questo round.",
          )
        : correct >= Math.ceil(round.questions.length / 2)
          ? t(
              "Solide Basis – bei einigen Abgrenzungen lohnt sich noch Übung.",
              "Solid foundation – some distinctions are worth more practice.",
              "Bonne base – certaines distinctions méritent encore de l'entraînement.",
              "Buona base – su alcune distinzioni conviene ancora esercitarsi.",
            )
          : t(
              "Hier steckt noch Lernpotenzial – die Erklärungen helfen beim nächsten Mal.",
              "There is still room to learn – the explanations will help next time.",
              "Il reste de la marge de progression – les explications t'aideront la prochaine fois.",
              "C'è ancora margine di crescita – le spiegazioni ti aiuteranno la prossima volta.",
            );

  function replay(cfg: RoundConfig) {
    const qs = buildRound(cfg, questions, data.attempts);
    if (qs.length) start(cfg, qs);
  }

  const recCfg: RoundConfig | null = summary
    ? { ...round.config, mode: summary.recommendation.config.mode, family: summary.recommendation.config.family, difficulty: "all" }
    : null;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">
      <section id="work" tabIndex={-1} aria-labelledby="result-heading" className="space-y-6 outline-none">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium">
              {t(ROLES[round.config.role].label)} · {t(MODES[round.config.mode].label)}
              {round.config.family !== "all" && ` · ${t(FAMILIES[round.config.family].label)}`}
            </p>
            <h2 id="result-heading" ref={headingRef} tabIndex={-1} className="text-3xl font-bold tracking-tight text-brand-navy outline-none">
              {t("{c} von {n} richtig", "{c} of {n} correct", "{c} sur {n} réussis", "{c} su {n} corrette", { c: correct, n: round.questions.length })}
            </h2>
            <p className="mt-1 text-lg">{verdict}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{t("Punkte", "Points", "Points", "Punti")}</p>
            <p className="text-4xl font-bold tabular-nums text-brand-navy">{fmtNum(total, lang)}</p>
            <p className="text-sm">{t("Beste Serie {n}", "Best streak {n}", "Meilleure série {n}", "Serie migliore {n}", { n: round.bestStreak })}</p>
          </div>
        </div>

        {saveError && (
          <p role="alert" className="rounded-xl border border-red-700 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-400 dark:text-red-400">
            {t(
              "Dein Fortschritt konnte nicht in SharePoint gespeichert werden. Lass diese Seite geöffnet, um ihn nicht zu verlieren.",
              "Your progress could not be saved to SharePoint. Keep this page open so you don't lose it.",
              "Ta progression n'a pas pu être enregistrée dans SharePoint. Garde cette page ouverte pour ne pas la perdre.",
              "Non è stato possibile salvare i progressi in SharePoint. Tieni aperta questa pagina per non perderli.",
            )}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          {/* Skill Radar */}
          <div className="rounded-2xl border bg-card p-5">
            <h3 className="text-lg font-semibold text-brand-navy">{t("Kompetenzprofil", "Skills profile", "Profil de compétences", "Profilo delle competenze")}</h3>
            <SkillRadar stats={stats} summary={radarSummary(stats, lang)} className="mx-auto max-w-[520px]" />
            <table className="mt-2 w-full text-sm">
              <caption className="sr-only">
                {t("Kompetenzwerte: gesamt und in dieser Runde", "Skill scores: overall and this round", "Scores de compétences : au total et dans cette manche", "Punteggi delle competenze: totali e in questo round")}
              </caption>
              <thead>
                <tr className="border-b text-left">
                  <th scope="col" className="py-1.5 font-medium">{t("Kompetenz", "Skill", "Compétence", "Competenza")}</th>
                  <th scope="col" className="py-1.5 text-right font-medium">{t("Gesamt", "Overall", "Total", "Totale")}</th>
                  <th scope="col" className="py-1.5 text-right font-medium">{t("Diese Runde", "This round", "Cette manche", "Questo round")}</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s) => {
                  const r = roundStats.get(s.skill);
                  return (
                    <tr key={s.skill} className="border-b last:border-0">
                      <th scope="row" className="py-1.5 text-left font-normal">{t(s.label)}</th>
                      <td className="py-1.5 text-right tabular-nums">
                        {percent(s.ratio)} <span className="text-xs">({s.solved}/{s.attempted})</span>
                      </td>
                      <td className="py-1.5 text-right tabular-nums">{r ? `${r.solved}/${r.n}` : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="space-y-6">
            {summary && recCfg && (
              <div className="rounded-2xl border-2 border-primary bg-card p-5">
                <dl className="space-y-3">
                  <div>
                    <dt className="text-sm font-medium">{t("Dein stärkster Bereich", "Your strongest area", "Ton point fort", "Il tuo punto di forza")}</dt>
                    <dd className="text-lg font-semibold text-brand-navy">{t(summary.strongest.label)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium">{t("Entwicklungspotenzial", "Room to grow", "Axe de progression", "Margine di miglioramento")}</dt>
                    <dd className="text-lg font-semibold text-brand-navy">{t(summary.weakest.label)}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium">{t("Empfehlung", "Recommendation", "Recommandation", "Consiglio")}</dt>
                    <dd>
                      {t(
                        "Spiele als Nächstes «{l}».",
                        "Play “{l}” next.",
                        "Joue ensuite « {l} ».",
                        "Gioca poi «{l}».",
                        { l: t(summary.recommendation.label) },
                      )}{" "}
                      {t(summary.recommendation.text)}
                    </dd>
                  </div>
                </dl>
                <Button className="mt-4" onClick={() => replay(recCfg)}>
                  <Sparkles aria-hidden="true" />
                  {t("Empfohlene Runde starten", "Start recommended round", "Lancer la manche recommandée", "Inizia il round consigliato")}
                </Button>
              </div>
            )}

            <div className="rounded-2xl border bg-card p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-semibold text-brand-navy">
                  {t("Rang {n}", "Level {n}", "Niveau {n}", "Livello {n}", { n: level.index + 1 })}: {t(level.level.name)}
                </h3>
                <span className="text-sm tabular-nums">
                  {fmtNum(level.xp, lang)} {t("Punkte", "XP", "XP", "XP")}
                </span>
              </div>
              <Progress value={level.progress * 100} className="mt-3" aria-label={t("Fortschritt zum nächsten Rang", "Progress to the next level", "Progression vers le niveau suivant", "Progresso verso il livello successivo")} />
              <p className="mt-2 text-sm">
                {level.next
                  ? t("{name} ab {xp} Punkten", "{name} from {xp} XP", "{name} dès {xp} XP", "{name} da {xp} XP", {
                      name: t(level.next.name),
                      xp: fmtNum(level.next.xp, lang),
                    }) +
                    (level.index + 1 === 4
                      ? t(
                          " und gelösten Herausforderungen in allen drei Rollen",
                          " and solved challenges in all three roles",
                          " et des défis réussis dans les trois rôles",
                          " e sfide risolte in tutti e tre i ruoli",
                        )
                      : "")
                  : t("Höchster Rang erreicht", "Highest level reached", "Niveau maximal atteint", "Livello massimo raggiunto")}
              </p>
              {newBadges.length > 0 && (
                <div className="mt-4 border-t pt-4" aria-live="polite">
                  <p className="font-semibold">{t("Neue Abzeichen", "New badges", "Nouveaux badges", "Nuovi badge")}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {newBadges.map((b) => (
                      <li key={b.def.id} className="rounded-full border-2 border-brand-magenta px-3 py-1 text-sm font-medium">
                        <span aria-hidden="true">{b.def.icon}</span> {t(b.def.name)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="rounded-2xl border bg-card p-5">
              <h3 className="mb-3 text-lg font-semibold text-brand-navy">
                {t("Herausforderungen dieser Runde", "Challenges this round", "Défis de cette manche", "Sfide di questo round")}
              </h3>
              <ol className="space-y-2">
                {round.questions.map((q, i) => {
                  const c = round.challenges[i];
                  const lq = loc(q);
                  return (
                    <li key={q.id} className="flex items-start gap-3 text-sm">
                      {c.solved ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label={t("Gelöst", "Solved", "Réussi", "Risolta")} />
                      ) : (
                        <XCircle className="mt-0.5 size-4 shrink-0 text-red-700 dark:text-red-400" aria-label={t("Nicht gelöst", "Not solved", "Non réussi", "Non risolta")} />
                      )}
                      <QuestionLogo answer={q.correctAnswer} product={q.product} className="-my-0.5 size-6" />
                      <span className="min-w-0 flex-1">
                        <span className="font-medium">{t(TYPE_LABELS[q.type])}</span> – {q.correctAnswer.length > 70 ? lq.product : lq.correctAnswer}
                      </span>
                      <span className={cn("tabular-nums", challengeTotal(q, c) < 0 && "text-red-700 dark:text-red-400")}>
                        {fmtNum(challengeTotal(q, c), lang)}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button size="lg" onClick={() => replay(round.config)}>
            <RotateCcw aria-hidden="true" />
            {t("Gleiche Einstellungen, neue Runde", "Same settings, new round", "Mêmes réglages, nouvelle manche", "Stesse impostazioni, nuovo round")}
          </Button>
          <Button size="lg" variant="outline" onClick={abandon}>
            {t("Zur Rollenauswahl", "Back to role selection", "Retour au choix du rôle", "Torna alla scelta del ruolo")}
          </Button>
        </div>
      </section>
    </div>
  );
}

function startTs(round: ActiveRound): number {
  const t = Number.parseInt(round.id.slice(2), 36);
  return Number.isFinite(t) ? t : 0;
}
