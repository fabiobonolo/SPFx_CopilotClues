import { useEffect, useRef } from "react";
import { CheckCircle2, ExternalLink, Flame, Lightbulb, LockKeyhole, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ClueArrow } from "@/components/brand";
import { useConfirm } from "@/hooks/use-confirm";
import { DIFFICULTY_LABEL, FAMILIES, MODES, ROLES, TYPE_LABELS } from "@/data/questions";
import { CLUE_POINTS, PROMPT_CHECK_POINTS, WHY_BONUS, WRONG_PENALTY, decisionPoints } from "@/lib/scoring";
import { PROMPT_CRITERIA, challengeTotal, useRoundStore, type ActiveRound } from "@/lib/round";
import { useProgressStore } from "@/lib/progress";
import { OptionLogo, QuestionLogo } from "@/components/tool-logo";
import { optionsHaveLogos } from "@/data/logos";
import { cn } from "@/lib/utils";
import { fmtDate, fmtNum, useLang, useT, type Lang } from "@/lib/i18n";
import { useLocalizedQuestion } from "@/lib/localize";

function formatPoints(n: number, lang: Lang) {
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${fmtNum(Math.abs(n), lang)}`;
}

export function ChallengeView({ round }: { round: ActiveRound }) {
  const q = round.questions[round.index];
  const c = round.challenges[round.index];
  const answer = useRoundStore((s) => s.answer);
  const revealClue = useRoundStore((s) => s.revealClue);
  const pickWhy = useRoundStore((s) => s.pickWhy);
  const setPrompt = useRoundStore((s) => s.setPrompt);
  const toggleCheck = useRoundStore((s) => s.toggleCheck);
  const next = useRoundStore((s) => s.next);
  const abandon = useRoundStore((s) => s.abandon);
  const saveError = useProgressStore((s) => s.saveError);
  const confirm = useConfirm();
  const reviewRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const t = useT();
  const lang = useLang();
  const lq = useLocalizedQuestion(q);

  const isWho = q.mode === "who-am-i";
  const roundTotal = round.questions.reduce((s, qq, i) => s + challengeTotal(qq, round.challenges[i]), 0);
  const potential = isWho ? CLUE_POINTS[c.cluesShown - 1] - WRONG_PENALTY * c.wrong.length : decisionPoints(q.difficulty);
  const whyDone = c.whyPicked !== null;
  const whyRight = c.whyPicked === q.why[0];
  const showApply = whyDone && !(q.audience.length === 1 && q.audience[0] === "admin");
  const last = round.index === round.questions.length - 1;
  const roleTags = q.audience.map((r) => t(ROLES[r].label)).join(", ");

  useEffect(() => {
    headingRef.current?.focus();
  }, [round.index]);

  useEffect(() => {
    if (c.phase === "review") reviewRef.current?.focus();
  }, [c.phase]);

  async function onAbandon() {
    const ok = await confirm({
      title: t("Runde abbrechen?", "Abandon round?", "Abandonner la manche ?", "Interrompere il round?"),
      description: t(
        "Bereits abgeschlossene Herausforderungen bleiben im Kompetenzprofil. Die laufende Herausforderung wird nicht gewertet.",
        "Challenges you have already completed stay in your skills profile. The current challenge is not scored.",
        "Les défis déjà terminés restent dans ton profil de compétences. Le défi en cours n'est pas comptabilisé.",
        "Le sfide già completate restano nel profilo delle competenze. La sfida in corso non viene conteggiata.",
      ),
      confirmLabel: t("Runde abbrechen", "Abandon round", "Abandonner la manche", "Interrompi il round"),
      cancelLabel: t("Weiterspielen", "Keep playing", "Continuer", "Continua a giocare"),
      destructive: true,
    });
    if (ok) abandon();
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:px-8">
      <section id="work" tabIndex={-1} aria-labelledby="challenge-heading" className="min-w-0 space-y-5 outline-none">
        {/* Kopfzeile der Challenge */}
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge className="bg-brand-magenta text-brand-magenta-foreground">{t(TYPE_LABELS[q.type])}</Badge>
          <Badge variant="outline">{t(MODES[q.mode].label)}</Badge>
          <Badge variant="outline">
            {FAMILIES[q.category].code} · {t(FAMILIES[q.category].label)}
          </Badge>
          <Badge variant="outline">
            {t("Stufe {d}", "Level {d}", "Niveau {d}", "Livello {d}", { d: q.difficulty })} · {t(DIFFICULTY_LABEL[q.difficulty])}
          </Badge>
          {round.config.role === "mixed" && <Badge variant="outline">{roleTags}</Badge>}
          <span className="ml-auto font-medium tabular-nums">
            {t("Herausforderung {i} von {n}", "Challenge {i} of {n}", "Défi {i} sur {n}", "Sfida {i} di {n}", {
              i: round.index + 1,
              n: round.questions.length,
            })}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-primary" />
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="min-w-0 flex-1 space-y-4">
              <h2
                id="challenge-heading"
                ref={headingRef}
                tabIndex={-1}
                className="text-2xl font-bold tracking-tight text-brand-navy outline-none sm:text-[1.75rem]"
              >
                {lq.question}
              </h2>
              <ol className="space-y-3" aria-label={isWho ? t("Hinweise", "Clues", "Indices", "Indizi") : t("Szenario", "Scenario", "Scénario", "Scenario")}>
                {lq.clues.map((clue, i) => {
                  const shown = i < c.cluesShown || c.phase === "review";
                  return (
                    <li key={i} className="flex items-start gap-3">
                      {shown ? (
                        <>
                          <ClueArrow className="mt-1.5" />
                          <span className="text-base leading-relaxed sm:text-lg">{clue}</span>
                        </>
                      ) : (
                        <span className="flex items-center gap-2 text-sm text-muted-foreground">
                          <LockKeyhole className="size-4" aria-hidden="true" />
                          {t("Hinweis {n} – noch verdeckt", "Clue {n} – still hidden", "Indice {n} – encore masqué", "Indizio {n} – ancora nascosto", { n: i + 1 })}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {isWho && (
              <div className="shrink-0 md:w-36" aria-label={t("Punkte je Hinweis", "Points per clue", "Points par indice", "Punti per indizio")}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide">{t("Punkte", "Points", "Points", "Punti")}</p>
                <ol className="space-y-1.5">
                  {CLUE_POINTS.map((p, i) => {
                    const active = c.phase === "answer" && i === c.cluesShown - 1;
                    const past = i < c.cluesShown - 1;
                    return (
                      <li
                        key={p}
                        aria-current={active ? "step" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-lg border px-3 py-1.5 text-sm tabular-nums",
                          active && "border-primary bg-primary font-semibold text-primary-foreground",
                          past && "line-through",
                        )}
                      >
                        <span>{t("Hinweis {n}", "Clue {n}", "Indice {n}", "Indizio {n}", { n: i + 1 })}</span>
                        <span>{fmtNum(p, lang)}</span>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-2 text-xs">
                  {t("Falsche Antwort", "Wrong answer", "Mauvaise réponse", "Risposta errata")} −{WRONG_PENALTY}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Antworten */}
        <div>
          <p className="sr-only" id="answers-label">
            {t("Antwortmöglichkeiten", "Answer options", "Réponses possibles", "Opzioni di risposta")}
          </p>
          <div
            role="group"
            aria-labelledby="answers-label"
            className={cn(
              "grid gap-3",
              q.answers.length > 4 ? "sm:grid-cols-2 xl:grid-cols-3" : q.answers.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2",
            )}
          >
            {c.options.map((opt) => {
              const showLogos = optionsHaveLogos(c.options);
              const isWrong = c.wrong.includes(opt);
              const isCorrect = c.phase === "review" && opt === q.correctAnswer;
              const disabled = c.phase === "review" || isWrong;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={disabled}
                  onClick={() => answer(opt)}
                  className={cn(
                    "group flex min-h-16 items-start gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[0.95rem] font-medium leading-snug transition-all",
                    "border-brand-navy/25 bg-brand-tile text-brand-navy",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    !disabled && "hover:-translate-y-0.5 hover:border-primary hover:shadow-md",
                    isWrong && "border-red-700 bg-card text-foreground line-through decoration-2 dark:border-red-400",
                    isCorrect && "border-emerald-700 bg-emerald-700 text-white no-underline dark:border-emerald-400 dark:bg-emerald-800",
                    disabled && !isWrong && !isCorrect && "opacity-70",
                  )}
                >
                  {isCorrect && <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
                  {isWrong && <XCircle className="mt-0.5 size-5 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />}
                  {showLogos && <OptionLogo text={opt} className={cn("-my-0.5", isWrong && "opacity-50 grayscale")} />}
                  <span className="min-w-0 self-center">
                    {lq.answer(opt)}
                    {isWrong && <span className="sr-only"> – {t("falsch", "wrong", "faux", "errata")}</span>}
                    {isCorrect && <span className="sr-only"> – {t("richtige Antwort", "correct answer", "bonne réponse", "risposta corretta")}</span>}
                  </span>
                </button>
              );
            })}
          </div>
          {c.phase === "answer" && (
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              {isWho && c.cluesShown < q.clues.length && (
                <Button variant="outline" onClick={revealClue}>
                  <Lightbulb aria-hidden="true" />
                  {t(
                    "Weiterer Hinweis ({p} Punkte)",
                    "Next clue ({p} points)",
                    "Indice suivant ({p} points)",
                    "Indizio successivo ({p} punti)",
                    { p: fmtNum(CLUE_POINTS[c.cluesShown], lang) },
                  )}
                </Button>
              )}
              <span className="tabular-nums">
                {t("Möglich:", "Possible:", "Possible :", "Possibili:")} <strong>{fmtNum(potential, lang)}</strong>{" "}
                {t("Punkte", "points", "points", "punti")}
              </span>
              {!isWho && (
                <span>
                  {t("Eine Antwort, falsch", "One answer, wrong", "Une seule réponse, faux", "Una risposta, errata")} −{WRONG_PENALTY}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Auswertung: Recognize → Decide → Apply */}
        {c.phase === "review" && (
          <div ref={reviewRef} tabIndex={-1} className="space-y-4 outline-none" aria-live="polite">
            <div
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-2xl border-2 px-5 py-4",
                c.solved ? "border-emerald-700 dark:border-emerald-400" : "border-red-700 dark:border-red-400",
              )}
            >
              {c.solved ? (
                <CheckCircle2 className="size-7 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <XCircle className="size-7 text-red-700 dark:text-red-400" aria-hidden="true" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold">
                  {c.solved ? t("Richtig!", "Correct!", "Bravo !", "Esatto!") : t("Nicht ganz.", "Not quite.", "Pas tout à fait.", "Non proprio.")}{" "}
                  {!c.solved && (
                    <>
                      {t("Beste Antwort:", "Best answer:", "Meilleure réponse :", "Risposta migliore:")} {lq.correctAnswer}
                    </>
                  )}
                </p>
                <p className="text-sm">
                  {c.solved &&
                    isWho &&
                    `${t("Gelöst nach Hinweis {n}.", "Solved after clue {n}.", "Résolu après l'indice {n}.", "Risolto dopo l'indizio {n}.", { n: c.cluesShown })} `}
                  {c.wrong.length === 1 && `${t("1 falsche Antwort.", "1 wrong answer.", "1 mauvaise réponse.", "1 risposta errata.")} `}
                  {c.wrong.length > 1 &&
                    `${t("{n} falsche Antworten.", "{n} wrong answers.", "{n} mauvaises réponses.", "{n} risposte errate.", { n: c.wrong.length })} `}
                </p>
              </div>
              <QuestionLogo
                answer={q.correctAnswer}
                product={q.product}
                decorative={false}
                className="size-12"
              />
              <span className="text-2xl font-bold tabular-nums">{formatPoints(c.mainPoints, lang)}</span>
            </div>

            <div className="rounded-2xl border bg-card p-5">
              <p className="mb-3 font-semibold text-brand-navy">
                {t("Warum?", "Why?", "Pourquoi ?", "Perché?")}{" "}
                <span className="font-normal">
                  {t(
                    "Wähle die zutreffende Begründung (+{p} Punkte)",
                    "Pick the right reason (+{p} points)",
                    "Choisis la bonne justification (+{p} points)",
                    "Scegli la motivazione corretta (+{p} punti)",
                    { p: WHY_BONUS },
                  )}
                </span>
              </p>
              <div className="grid gap-2" role="group" aria-label={t("Begründungen", "Reasons", "Justifications", "Motivazioni")}>
                {c.whyOptions.map((w) => {
                  const picked = c.whyPicked === w;
                  const right = w === q.why[0];
                  return (
                    <button
                      key={w}
                      type="button"
                      disabled={whyDone}
                      aria-pressed={picked}
                      onClick={() => pickWhy(w)}
                      className={cn(
                        "flex items-start gap-2 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        !whyDone && "hover:border-primary hover:bg-accent",
                        whyDone && right && "border-emerald-700 font-medium dark:border-emerald-400",
                        whyDone && picked && !right && "border-red-700 line-through dark:border-red-400",
                      )}
                    >
                      {whyDone && right && <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />}
                      {whyDone && picked && !right && <XCircle className="mt-0.5 size-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />}
                      <span>
                        {lq.why(w)}
                        {whyDone && right && <span className="sr-only"> – {t("zutreffend", "correct", "correcte", "corretta")}</span>}
                        {whyDone && picked && !right && (
                          <span className="sr-only"> – {t("nicht zutreffend", "incorrect", "incorrecte", "non corretta")}</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
              {whyDone && (
                <div className="mt-4 space-y-3 border-t pt-4">
                  <p className="text-sm font-semibold">
                    {whyRight
                      ? `${t("Begründung korrekt:", "Correct reason:", "Justification correcte :", "Motivazione corretta:")} +${WHY_BONUS}`
                      : `${t("Begründung nicht korrekt:", "Incorrect reason:", "Justification incorrecte :", "Motivazione non corretta:")} +0`}
                  </p>
                  <p className="leading-relaxed">{lq.explanation}</p>
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <a
                      href={q.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
                    >
                      {t("Quelle:", "Source:", "Source :", "Fonte:")} {sourceLabel(q.sourceUrl)}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">({t("öffnet in neuem Tab", "opens in a new tab", "s'ouvre dans un nouvel onglet", "si apre in una nuova scheda")})</span>
                    </a>
                    <span>
                      {t("Geprüft am {d}", "Checked on {d}", "Vérifié le {d}", "Verificato il {d}", { d: formatDate(q.sourceLastChecked, lang) })}
                    </span>
                  </p>
                </div>
              )}
            </div>

            {showApply && (
              <div className="rounded-2xl border bg-card p-5">
                <Label htmlFor="apply-prompt" className="mb-1 block font-semibold text-brand-navy">
                  {t(
                    "Anwenden · Bonus: Formuliere den ersten Prompt, mit dem du diese Aufgabe an Copilot übergeben würdest",
                    "Apply · Bonus: Write the first prompt you would use to hand this task to Copilot",
                    "Appliquer · Bonus : rédige le premier prompt avec lequel tu confierais cette tâche à Copilot",
                    "Applica · Bonus: scrivi il primo prompt con cui affideresti questa attività a Copilot",
                  )}
                </Label>
                <Textarea
                  id="apply-prompt"
                  value={c.prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={3}
                  className="mt-2"
                />
                <fieldset className="mt-3">
                  <legend className="mb-2 text-sm font-medium">
                    {t(
                      "Selbstprüfung – je erfülltem Kriterium +{p}",
                      "Self-check – +{p} per criterion met",
                      "Auto-évaluation – +{p} par critère rempli",
                      "Autoverifica – +{p} per ogni criterio soddisfatto",
                      { p: PROMPT_CHECK_POINTS },
                    )}
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {PROMPT_CRITERIA.map((label, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Checkbox
                          id={`crit-${i}`}
                          checked={c.checks[i]}
                          disabled={c.prompt.trim().length < 10}
                          onCheckedChange={() => toggleCheck(i)}
                          className="mt-0.5"
                        />
                        <Label htmlFor={`crit-${i}`} className="text-sm font-normal leading-snug">
                          {t(label)}
                        </Label>
                      </div>
                    ))}
                  </div>
                  {c.prompt.trim().length < 10 && (
                    <p className="mt-2 text-xs">
                      {t(
                        "Die Selbstprüfung wird mit einem Prompt ab 10 Zeichen aktiv.",
                        "The self-check becomes active once your prompt has at least 10 characters.",
                        "L'auto-évaluation s'active avec un prompt d'au moins 10 caractères.",
                        "L'autoverifica si attiva con un prompt di almeno 10 caratteri.",
                      )}
                    </p>
                  )}
                </fieldset>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={next} disabled={!whyDone}>
                {last
                  ? t("Runde auswerten", "See round results", "Voir le bilan de la manche", "Vedi i risultati del round")
                  : t("Nächste Herausforderung", "Next challenge", "Défi suivant", "Sfida successiva")}
              </Button>
              {!whyDone && (
                <span className="text-sm">
                  {t("Erst die Begründung wählen.", "Pick the reason first.", "Choisis d'abord la justification.", "Prima scegli la motivazione.")}
                </span>
              )}
              <span className="ml-auto text-lg font-semibold tabular-nums">
                {t("Diese Herausforderung:", "This challenge:", "Ce défi :", "Questa sfida:")} {formatPoints(challengeTotal(q, c), lang)}
              </span>
            </div>
            {saveError && (
              <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
                {t(
                  "Dein Fortschritt konnte nicht in SharePoint gespeichert werden. Im Kompetenzprofil kannst du das Speichern erneut versuchen.",
                  "Your progress could not be saved to SharePoint. You can retry saving in your skills profile.",
                  "Ta progression n'a pas pu être enregistrée dans SharePoint. Tu peux réessayer depuis ton profil de compétences.",
                  "Non è stato possibile salvare i progressi in SharePoint. Puoi riprovare dal profilo delle competenze.",
                )}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Rundenübersicht */}
      <aside aria-label={t("Rundenübersicht", "Round overview", "Aperçu de la manche", "Panoramica del round")} className="space-y-4">
        <div className="rounded-2xl border bg-card p-5">
          <p className="text-sm font-medium">{t("Punkte dieser Runde", "Points this round", "Points de cette manche", "Punti di questo round")}</p>
          <p className="text-4xl font-bold tabular-nums text-brand-navy">{fmtNum(roundTotal, lang)}</p>
          <p className="mt-2 flex items-center gap-1.5 text-sm">
            <Flame className="size-4 text-brand-magenta" aria-hidden="true" />
            {t("Serie {s} · Beste {b}", "Streak {s} · Best {b}", "Série {s} · Meilleure {b}", "Serie {s} · Migliore {b}", {
              s: round.streak,
              b: round.bestStreak,
            })}
          </p>
        </div>
        <ol className="space-y-2">
          {round.questions.map((qq, i) => {
            const cc = round.challenges[i];
            const done = cc.phase === "review";
            const current = i === round.index;
            return (
              <li
                key={qq.id}
                aria-current={current ? "step" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm",
                  current && "border-primary bg-accent",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold",
                    done && cc.solved && "border-emerald-700 bg-emerald-700 text-white",
                    done && !cc.solved && "border-red-700 bg-red-700 text-white",
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{t(TYPE_LABELS[qq.type])}</span>
                  <span className="block truncate text-xs">
                    {done
                      ? cc.solved
                        ? t("Gelöst", "Solved", "Réussi", "Risolta")
                        : t("Nicht gelöst", "Not solved", "Non réussi", "Non risolta")
                      : current
                        ? t("Läuft", "In progress", "En cours", "In corso")
                        : t("Offen", "Open", "À venir", "Da fare")}
                  </span>
                </span>
                {done && <span className="tabular-nums">{formatPoints(challengeTotal(qq, cc), lang)}</span>}
              </li>
            );
          })}
        </ol>
        <Button variant="ghost" className="w-full" onClick={onAbandon}>
          {t("Runde abbrechen", "Abandon round", "Abandonner la manche", "Interrompi il round")}
        </Button>
      </aside>
    </div>
  );
}

/** Lesbarer Name der Quellplattform (Microsoft Learn, Support, Adoption …). */
export function sourceLabel(url: string): string {
  let host = url;
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
  const names: Record<string, string> = {
    "learn.microsoft.com": "Microsoft Learn",
    "support.microsoft.com": "Microsoft Support",
    "adoption.microsoft.com": "Microsoft Adoption",
    "techcommunity.microsoft.com": "Microsoft Tech Community",
    "microsoft.com": "microsoft.com",
  };
  return names[host] ?? host;
}

export function formatDate(iso: string, lang: Lang = "de"): string {
  return fmtDate(`${iso}T12:00:00`, lang);
}
