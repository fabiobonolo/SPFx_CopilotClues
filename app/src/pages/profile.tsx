import { useMemo } from "react";
import { Copy, Info, RefreshCw, Trash2 } from "lucide-react";
import { LeaderboardConsent } from "@/components/leaderboard-consent";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SkillRadar, radarSummary } from "@/components/skill-radar";
import { useConfirm } from "@/hooks/use-confirm";
import { FAMILIES, MODES, ROLES } from "@/data/questions";
import {
  CHAMPION_ROLE_MIN,
  LEVELS,
  badgeStatuses,
  effectiveQuestions,
  levelInfo,
  percent,
  profileSummary,
  skillStats,
} from "@/lib/scoring";
import { useProgressStore } from "@/lib/progress";
import { cn } from "@/lib/utils";
import { fmtDate, fmtNum, useLang, useT } from "@/lib/i18n";

export function ProfilePage() {
  const data = useProgressStore((s) => s.data);
  const saveError = useProgressStore((s) => s.saveError);
  const resetProgress = useProgressStore((s) => s.resetProgress);
  const retryFailed = useProgressStore((s) => s.retryFailed);
  const failedCount = useProgressStore((s) => s.failed.length);
  const identity = useProgressStore((s) => s.identity);
  const confirm = useConfirm();
  const t = useT();
  const lang = useLang();

  const questions = useMemo(() => effectiveQuestions(data.registry), [data.registry]);
  const stats = useMemo(() => skillStats(data.attempts), [data.attempts]);
  const badges = useMemo(() => badgeStatuses(data.attempts, questions), [data.attempts, questions]);
  const level = levelInfo(data.attempts);
  const summary = profileSummary(stats);
  const rounds = [...data.rounds].reverse().slice(0, 8);

  async function onReset() {
    const ok = await confirm({
      title: t("Meine Spieldaten löschen?", "Delete my game data?", "Supprimer mes données de jeu ?", "Eliminare i miei dati di gioco?"),
      description: t(
        "Alle deine Ergebnisse, Punkte, Abzeichen und Runden werden aus den SharePoint-Listen dieser Installation gelöscht. Entscheidungen im Fragekatalog bleiben erhalten.",
        "All your results, XP, badges and rounds will be deleted from this installation's SharePoint lists. Decisions in the question catalog are kept.",
        "Tous tes résultats, XP, badges et manches seront supprimés des listes SharePoint de cette installation. Les décisions du catalogue de questions sont conservées.",
        "Tutti i tuoi risultati, XP, badge e round verranno eliminati dagli elenchi SharePoint di questa installazione. Le decisioni nel catalogo delle domande restano invariate.",
      ),
      confirmLabel: t("Löschen", "Delete", "Supprimer", "Elimina"),
      destructive: true,
    });
    if (!ok) return;
    const done = await resetProgress();
    if (done) toast.success(t("Deine Spieldaten wurden gelöscht.", "Your game data has been deleted.", "Tes données de jeu ont été supprimées.", "I tuoi dati di gioco sono stati eliminati."));
    else
      toast.error(
        t(
          "Nicht alle Daten konnten gelöscht werden. Bitte versuche es erneut.",
          "Not all data could be deleted. Please try again.",
          "Toutes les données n'ont pas pu être supprimées. Réessaie.",
          "Non è stato possibile eliminare tutti i dati. Riprova.",
        ),
      );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-brand-navy">
          {t("Kompetenzprofil", "Skills profile", "Profil de compétences", "Profilo delle competenze")}
        </h1>
        <StorageNote />
      </div>
      {saveError && (
        <div role="alert" className="flex flex-wrap items-center gap-3 rounded-xl border border-red-700 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-400 dark:text-red-400">
          <span className="flex-1">
            {failedCount > 0
              ? t(
                  "Ungespeicherte Ergebnisse: {n}. Sie konnten nicht in SharePoint gespeichert werden.",
                  "Unsaved results: {n}. They could not be saved to SharePoint.",
                  "Résultats non enregistrés : {n}. Ils n'ont pas pu être enregistrés dans SharePoint.",
                  "Risultati non salvati: {n}. Non è stato possibile salvarli in SharePoint.",
                  { n: failedCount },
                )
              : t(
                  "Deine letzten Änderungen konnten nicht in SharePoint gespeichert werden.",
                  "Your latest changes could not be saved to SharePoint.",
                  "Tes dernières modifications n'ont pas pu être enregistrées dans SharePoint.",
                  "Non è stato possibile salvare in SharePoint le tue ultime modifiche.",
                )}
          </span>
          {failedCount > 0 && (
            <Button size="sm" variant="outline" onClick={() => void retryFailed()}>
              <RefreshCw aria-hidden="true" />
              {t("Erneut speichern", "Save again", "Enregistrer à nouveau", "Salva di nuovo")}
            </Button>
          )}
        </div>
      )}

      <LeaderboardConsent />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section id="work" tabIndex={-1} aria-labelledby="radar-heading" className="rounded-2xl border bg-card p-5 outline-none">
          <h2 id="radar-heading" className="text-lg font-semibold text-brand-navy">{t("Kompetenznetz", "Skill radar", "Radar des compétences", "Radar delle competenze")}</h2>
          <p className="text-sm">
            {t(
              "{n} verschiedene Herausforderungen gespielt",
              "{n} different challenges played",
              "{n} défis différents joués",
              "{n} sfide diverse giocate",
              { n: new Set(data.attempts.map((a) => a.qid)).size },
            )}
          </p>
          <SkillRadar stats={stats} summary={radarSummary(stats, lang)} className="mx-auto max-w-[560px]" />
          {summary && (
            <dl className="mt-2 grid gap-3 border-t pt-4 sm:grid-cols-3">
              <div>
                <dt className="text-sm font-medium">{t("Stärkster Bereich", "Strongest area", "Point fort", "Punto di forza")}</dt>
                <dd className="font-semibold text-brand-navy">{t(summary.strongest.label)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">{t("Entwicklungspotenzial", "Room to grow", "Axe de progression", "Margine di miglioramento")}</dt>
                <dd className="font-semibold text-brand-navy">{t(summary.weakest.label)}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium">{t("Empfehlung", "Recommendation", "Recommandation", "Consiglio")}</dt>
                <dd className="font-semibold text-brand-navy">«{t(summary.recommendation.label)}»</dd>
              </div>
            </dl>
          )}
        </section>

        <section aria-labelledby="skills-heading" className="rounded-2xl border bg-card p-5">
          <h2 id="skills-heading" className="text-lg font-semibold text-brand-navy">{t("Kompetenzen", "Skills", "Compétences", "Competenze")}</h2>
          <table className="mt-3 w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th scope="col" className="py-2 font-medium">{t("Kompetenz", "Skill", "Compétence", "Competenza")}</th>
                <th scope="col" className="py-2 text-right font-medium">{t("Gelöst", "Solved", "Réussis", "Risolte")}</th>
                <th scope="col" className="w-32 py-2 pl-4 font-medium">{t("Quote", "Rate", "Taux", "Quota")}</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s) => (
                <tr key={s.skill} className="border-b last:border-0">
                  <th scope="row" className="py-2.5 text-left font-medium">{t(s.label)}</th>
                  <td className="py-2.5 text-right tabular-nums">{s.solved}/{s.attempted}</td>
                  <td className="py-2.5 pl-4">
                    <div className="flex items-center gap-2">
                      <Progress value={(s.ratio ?? 0) * 100} aria-label={`${t(s.label)}: ${percent(s.ratio)}`} className="h-1.5" />
                      <span className="w-10 shrink-0 text-right tabular-nums">{percent(s.ratio)}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <section aria-labelledby="badges-heading">
        <h2 id="badges-heading" className="text-lg font-semibold text-brand-navy">{t("Abzeichen", "Badges", "Badges", "Badge")}</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => (
            <li
              key={b.def.id}
              className={cn(
                "rounded-2xl border-2 p-4",
                b.earned ? "border-brand-magenta bg-card" : "border-dashed border-border bg-card",
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn("text-3xl", !b.earned && "grayscale")} aria-hidden="true">{b.def.icon}</span>
                <div className="min-w-0">
                  <p className="font-semibold leading-tight">{t(b.def.name)}</p>
                  <p className="text-xs font-medium">{b.earned ? t("Erhalten", "Earned", "Obtenu", "Ottenuto") : t("Noch nicht erhalten", "Not earned yet", "Pas encore obtenu", "Non ancora ottenuto")}</p>
                </div>
              </div>
              <p className="mt-2 text-sm leading-snug">{t(b.description)}</p>
              {b.def.id !== "copilot-champion" ? (
                <p className="mt-2 text-xs tabular-nums">
                  {t(
                    "Stand: {s} gelöst von {a} gespielt (benötigt {n} von {r})",
                    "Status: {s} solved of {a} played (needs {n} of {r})",
                    "État : {s} réussis sur {a} joués ({n} sur {r} requis)",
                    "Stato: {s} risolte su {a} giocate (servono {n} su {r})",
                    { s: b.solved, a: b.attempted, n: b.needed, r: b.required },
                  )}
                </p>
              ) : (
                <p className="mt-2 text-xs tabular-nums">
                  {t("Abzeichen", "Badges", "Badges", "Badge")}: {badges.filter((x) => x.earned && x.def.id !== "copilot-champion").length}/4 ·{" "}
                  {t("Rollen", "Roles", "Rôles", "Ruoli")}:{" "}
                  {(["enduser", "maker", "admin"] as const)
                    .map((r) => `${t(ROLES[r].label)} ${Math.min(level.perRole[r], CHAMPION_ROLE_MIN)}/${CHAMPION_ROLE_MIN}`)
                    .join(", ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="levels-heading" className="rounded-2xl border bg-card p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="levels-heading" className="text-lg font-semibold text-brand-navy">{t("Ränge", "Levels", "Niveaux", "Livelli")}</h2>
            <span className="text-sm tabular-nums">
              {fmtNum(level.xp, lang)} {t("Punkte", "XP", "XP", "XP")}
            </span>
          </div>
          <ol className="mt-3 space-y-2">
            {LEVELS.map((l, i) => (
              <li
                key={l.xp}
                aria-current={i === level.index ? "step" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl border px-3 py-2",
                  i === level.index && "border-primary bg-accent",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 place-items-center rounded-full border text-xs font-bold",
                    i <= level.index && "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{t(l.name)}</span>
                  <span className="block text-xs">{t(l.meaning)}</span>
                </span>
                <span className="text-xs tabular-nums">
                  {t("ab {xp} Punkten", "from {xp} XP", "dès {xp} XP", "da {xp} XP", { xp: fmtNum(l.xp, lang) })}
                  {i === 4 ? ` + ${t("alle Rollen", "all roles", "tous les rôles", "tutti i ruoli")}` : ""}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="rounds-heading" className="rounded-2xl border bg-card p-5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="rounds-heading" className="text-lg font-semibold text-brand-navy">{t("Letzte Runden", "Recent rounds", "Dernières manches", "Ultimi round")}</h2>
            <span className="text-sm">{t("{n} gesamt", "{n} total", "{n} au total", "{n} in totale", { n: data.rounds.length })}</span>
          </div>
          {rounds.length === 0 ? (
            <p className="mt-6 text-sm">
              {t("Noch keine Runde abgeschlossen.", "No round completed yet.", "Aucune manche terminée pour l'instant.", "Nessun round completato finora.")}
            </p>
          ) : (
            <table className="mt-3 w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th scope="col" className="py-2 font-medium">{t("Datum", "Date", "Date", "Data")}</th>
                  <th scope="col" className="py-2 font-medium">{t("Rolle · Modus", "Role · mode", "Rôle · mode", "Ruolo · modalità")}</th>
                  <th scope="col" className="py-2 text-right font-medium">{t("Richtig", "Correct", "Réussis", "Corrette")}</th>
                  <th scope="col" className="py-2 text-right font-medium">{t("Punkte", "Points", "Points", "Punti")}</th>
                </tr>
              </thead>
              <tbody>
                {rounds.map((r) => (
                  <tr key={r.id} className="border-b last:border-0">
                    <td className="py-2 tabular-nums">{fmtDate(r.ts, lang)}</td>
                    <td className="py-2">
                      {t(ROLES[r.role].label)} · {t(MODES[r.mode].label)}
                      {r.family !== "all" && ` · ${FAMILIES[r.family].code}`}
                    </td>
                    <td className="py-2 text-right tabular-nums">{r.correct}/{r.count}</td>
                    <td className="py-2 text-right tabular-nums">{fmtNum(r.total, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <Button variant="outline" className="mt-4" onClick={onReset} disabled={data.attempts.length === 0 && data.rounds.length === 0}>
            <Trash2 aria-hidden="true" />
            {t("Meine Spieldaten löschen", "Delete my game data", "Supprimer mes données de jeu", "Elimina i miei dati di gioco")}
          </Button>
          {identity && (
            <div className="mt-5 rounded-xl border p-3 text-sm">
              <p className="font-medium">{t("Deine Benutzer-ID", "Your user ID", "Ton identifiant utilisateur", "Il tuo ID utente")}</p>
              <p className="text-xs">
                {t(
                  "Gib sie einem Admin, wenn du Zugriff auf die Admin-Sicht brauchst.",
                  "Give it to an admin if you need access to the admin view.",
                  "Transmets-le à un admin si tu as besoin d'accéder à la vue admin.",
                  "Comunicalo a un amministratore se ti serve l'accesso alla vista admin.",
                )}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <code className="min-w-0 flex-1 truncate rounded bg-muted px-2 py-1 text-xs">{identity.objectId}</code>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={t("Benutzer-ID kopieren", "Copy user ID", "Copier l'identifiant", "Copia ID utente")}
                  onClick={() => {
                    void navigator.clipboard
                      .writeText(identity.objectId)
                      .then(() => toast.success(t("Benutzer-ID kopiert", "User ID copied", "Identifiant copié", "ID utente copiato")))
                      .catch(() => toast.error(t("Kopieren nicht möglich", "Copy failed", "Copie impossible", "Copia non riuscita")));
                  }}
                >
                  <Copy aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export function StorageNote() {
  const t = useT();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm">
          <Info aria-hidden="true" />
          {t("Gespeichert in SharePoint", "Stored in SharePoint", "Enregistré dans SharePoint", "Salvato in SharePoint")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 text-sm leading-relaxed">
        {t(
          "Deine Spielergebnisse werden mit deinem Namen und deiner Benutzer-ID in SharePoint-Listen deiner Organisation gespeichert und sind auf all deinen Geräten verfügbar. Sehen kannst nur du sie (sowie Admins mit Besitzerrechten auf der Daten-Website). In der Rangliste erscheinst du nur mit deiner Zustimmung. Den Fragekatalog liefert die App selbst.",
          "Your game results are stored with your name and user ID in SharePoint lists of your organization and are available on all your devices. Only you can see them (plus admins with owner rights on the data site). You only appear on the leaderboard with your consent. The question catalog comes with the app.",
          "Tes résultats sont enregistrés avec ton nom et ton identifiant dans des listes SharePoint de ton organisation et sont disponibles sur tous tes appareils. Toi seul peux les voir (ainsi que les admins propriétaires du site de données). Tu n'apparais dans le classement qu'avec ton accord. Le catalogue de questions est fourni par l'app.",
          "I tuoi risultati vengono salvati con il tuo nome e il tuo ID utente in elenchi SharePoint della tua organizzazione e sono disponibili su tutti i tuoi dispositivi. Solo tu puoi vederli (oltre agli amministratori proprietari del sito dati). Compari in classifica solo con il tuo consenso. Il catalogo delle domande è fornito dall'app.",
        )}
      </PopoverContent>
    </Popover>
  );
}
