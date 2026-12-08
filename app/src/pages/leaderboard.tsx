import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { LeaderboardConsent } from "@/components/leaderboard-consent";
import { useInstallStore } from "@/lib/installation";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  Medal,
  RefreshCw,
  Search,
  Trophy,
  Users,
  Target,
  Gamepad2,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { EmptyState, LoadingState } from "@/components/states";
import { ROLES, type Role } from "@/data/questions";
import {
  ALL_TIME,
  activitySeries,
  buildLeaderboard,
  loadLeaderboard,
  periodLabel,
  periodsOf,
  playerDetail,
  type LeaderRow,
  type LeaderboardSource,
  type Period,
  type PeriodKind,
} from "@/lib/leaderboard";
import { useProgressStore } from "@/lib/progress";
import { LEVELS, percent } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import { fmtDate, fmtNum, useLang, useT } from "@/lib/i18n";

type SortKey = "place" | "name" | "level" | "points" | "rounds" | "challenges" | "accuracy" | "last";

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "?") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function Avatar({ name, me, className }: { name: string; me?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
        me ? "bg-brand-magenta text-brand-magenta-foreground" : "bg-brand-tile text-brand-navy",
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

export function LeaderboardPage() {
  const t = useT();
  const lang = useLang();
  const me = useProgressStore((s) => s.identity?.objectId.toLowerCase() ?? null);
  const enabled = useInstallStore((st) => st.settings.leaderboardEnabled);
  const query = useQuery({ queryKey: ["leaderboard"], queryFn: loadLeaderboard, staleTime: 60_000, refetchOnMount: "always", enabled });

  if (!enabled) {
    return (
      <div id="work" tabIndex={-1} className="mx-auto flex w-full max-w-xl flex-col items-center gap-3 px-4 py-16 text-center outline-none">
        <Trophy className="size-10 text-brand-navy" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-brand-navy">{t("Rangliste ausgeschaltet", "Leaderboard switched off", "Classement désactivé", "Classifica disattivata")}</h1>
        <p>
          {t(
            "In dieser Installation ist die Rangliste ausgeschaltet. Admins können sie in der Verwaltung unter «Einstellungen» einschalten.",
            "The leaderboard is switched off in this installation. Admins can switch it on under “Settings” in the admin area.",
            "Le classement est désactivé dans cette installation. Les admins peuvent l'activer dans l'administration sous « Paramètres ».",
            "In questa installazione la classifica è disattivata. Gli amministratori possono attivarla in Amministrazione sotto «Impostazioni».",
          )}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-6 px-4 py-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-brand-navy">
            <Trophy className="size-6 text-brand-magenta" aria-hidden="true" />
            {t("Rangliste", "Leaderboard", "Classement", "Classifica")}
          </h1>
          <p className="text-sm">
            {t(
              "Wer hat wie oft gespielt und wie viele Punkte gesammelt? Sichtbar ist nur, wer zugestimmt hat. Filtere nach Woche oder Monat für eure interne Herausforderung.",
              "Who played how often and how many points did they collect? Only people who agreed are shown. Filter by week or month for your internal challenge.",
              "Qui a joué combien de fois et combien de points a été récolté ? Seules les personnes ayant donné leur accord sont visibles. Filtre par semaine ou par mois pour votre défi interne.",
              "Chi ha giocato quante volte e quanti punti ha raccolto? Sono visibili solo le persone che hanno acconsentito. Filtra per settimana o mese per la vostra sfida interna.",
            )}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => void query.refetch()} disabled={query.isFetching}>
          <RefreshCw className={cn(query.isFetching && "animate-spin")} aria-hidden="true" />
          {t("Aktualisieren", "Refresh", "Actualiser", "Aggiorna")}
        </Button>
      </div>

      <LeaderboardConsent />

      {query.isPending ? (
        <LoadingState rows={6} />
      ) : query.isError ? (
        <div role="alert" className="rounded-xl border-2 border-red-700 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-400 dark:text-red-400">
          {t(
            "Die Rangliste konnte nicht aus SharePoint geladen werden. Prüfe, ob du Lesezugriff auf die Copilot-Clues-Website hast, und versuche es erneut.",
            "The leaderboard could not be loaded from SharePoint. Check that you have read access to the Copilot Clues site and try again.",
            "Le classement n'a pas pu être chargé depuis SharePoint. Vérifie que tu as un accès en lecture au site Copilot Clues et réessaie.",
            "Non è stato possibile caricare la classifica da SharePoint. Verifica di avere accesso in lettura al sito Copilot Clues e riprova.",
          )}
        </div>
      ) : (
        <Board src={query.data} me={me} updatedAt={query.dataUpdatedAt} lang={lang} />
      )}
    </div>
  );
}

function Board({ src, me, updatedAt, lang }: { src: LeaderboardSource; me: string | null; updatedAt: number; lang: ReturnType<typeof useLang> }) {
  const t = useT();
  const weekWord = t("KW", "Wk", "Sem.", "Sett.");
  const allLabel = t("Gesamte Spielzeit", "All time", "Depuis le début", "Dall'inizio");
  const [kind, setKind] = useState<PeriodKind>("month");
  const [periodKey, setPeriodKey] = useState<string | null>(null);
  const [role, setRole] = useState<Role | "all">("all");
  const [search, setSearch] = useState("");
  const [showIdle, setShowIdle] = useState(false);
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "place", dir: "asc" });
  const [detail, setDetail] = useState<LeaderRow | null>(null);

  const firstTs = useMemo(() => {
    const ts = [src.attempts[0]?.ts, src.rounds[0]?.ts].filter((x): x is number => typeof x === "number");
    return ts.length ? Math.min(...ts) : null;
  }, [src]);
  const periods = useMemo<Period[]>(() => (kind === "all" ? [ALL_TIME] : periodsOf(kind, firstTs)), [kind, firstTs]);
  const idx = Math.max(0, periods.findIndex((p) => p.key === periodKey));
  const period = periods[idx];

  const filter = useMemo(() => ({ period, role }), [period, role]);
  const view = useMemo(() => buildLeaderboard(src, filter), [src, filter]);
  const series = useMemo(() => activitySeries(src, filter, lang, weekWord), [src, filter, lang, weekWord]);
  const label = periodLabel(period, lang, allLabel, weekWord);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    let xs = view.rows.filter((r) => (showIdle || r.place !== null) && (!q || r.name.toLowerCase().includes(q)));
    const val = (r: LeaderRow): number | string => {
      switch (sort.key) {
        case "place":
          return r.place ?? Number.MAX_SAFE_INTEGER;
        case "name":
          return r.name.toLowerCase();
        case "level":
          return r.totalXp;
        case "points":
          return r.points;
        case "rounds":
          return r.rounds;
        case "challenges":
          return r.challenges;
        case "accuracy":
          return r.accuracy ?? -1;
        case "last":
          return r.lastTs ?? 0;
      }
    };
    xs = [...xs].sort((a, b) => {
      const x = val(a);
      const y = val(b);
      const c = typeof x === "string" ? x.localeCompare(String(y)) : x - (y as number);
      return sort.dir === "asc" ? c : -c;
    });
    return xs;
  }, [view.rows, search, showIdle, sort]);

  const podium = view.rows.filter((r) => r.place !== null).slice(0, 3);
  const mine = view.rows.find((r) => r.playerId === me);

  function toggleSort(key: SortKey) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: key === "place" || key === "name" ? "asc" : "desc" }));
  }

  function exportCsv() {
    const head = [
      t("Platz", "Place", "Place", "Posizione"),
      t("Name", "Name", "Nom", "Nome"),
      t("Rang", "Level", "Niveau", "Livello"),
      t("Punkte", "Points", "Points", "Punti"),
      t("Runden", "Rounds", "Manches", "Round"),
      t("Herausforderungen", "Challenges", "Défis", "Sfide"),
      t("Gelöst", "Solved", "Résolus", "Risolte"),
      t("Trefferquote", "Accuracy", "Taux de réussite", "Percentuale di successo"),
      t("Letzte Aktivität", "Last activity", "Dernière activité", "Ultima attività"),
    ];
    const lines = rows.map((r) => [
      r.place ?? "",
      r.name,
      t(LEVELS[r.levelIndex].name),
      r.points,
      r.rounds,
      r.challenges,
      r.solved,
      r.accuracy === null ? "" : Math.round(r.accuracy * 100) + " %",
      r.lastTs ? fmtDate(r.lastTs, lang) : "",
    ]);
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = "\ufeff" + [head, ...lines].map((l) => l.map(esc).join(";")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `copilot-clues-rangliste-${period.key}${role === "all" ? "" : "-" + role}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const chartConfig = {
    points: { label: t("Punkte", "Points", "Points", "Punti"), color: "var(--brand-navy)" },
    rounds: { label: t("Runden", "Rounds", "Manches", "Round"), color: "var(--brand-magenta)" },
  } satisfies ChartConfig;

  const sortHeader = (key: SortKey, text: string, align: "left" | "right" = "left") => {
    const active = sort.key === key;
    const Icon = !active ? ArrowUpDown : sort.dir === "asc" ? ArrowUp : ArrowDown;
    return (
      <th scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"} className={cn("px-3 py-2 font-semibold", align === "right" && "text-right")}>
        <button
          type="button"
          onClick={() => toggleSort(key)}
          className={cn("inline-flex items-center gap-1 rounded hover:text-brand-magenta focus-visible:outline-2 focus-visible:outline-ring", align === "right" && "flex-row-reverse")}
        >
          {text}
          <Icon className="size-3.5" aria-hidden="true" />
        </button>
      </th>
    );
  };

  return (
    <div id="work" tabIndex={-1} className="space-y-6 outline-none">
      {/* Filter */}
      <section aria-label={t("Filter", "Filters", "Filtres", "Filtri")} className="flex flex-wrap items-end gap-x-5 gap-y-3 rounded-2xl border bg-card p-4">
        <div className="space-y-1.5">
          <span className="block text-sm font-medium" id="period-kind-label">
            {t("Auswertung", "Report", "Évaluation", "Valutazione")}
          </span>
          <ToggleGroup
            type="single"
            variant="outline"
            value={kind}
            onValueChange={(v) => {
              if (!v) return;
              setKind(v as PeriodKind);
              setPeriodKey(null);
            }}
            aria-labelledby="period-kind-label"
          >
            <ToggleGroupItem value="week">{t("Woche", "Week", "Semaine", "Settimana")}</ToggleGroupItem>
            <ToggleGroupItem value="month">{t("Monat", "Month", "Mois", "Mese")}</ToggleGroupItem>
            <ToggleGroupItem value="all">{t("Gesamt", "All time", "Total", "Totale")}</ToggleGroupItem>
          </ToggleGroup>
        </div>

        {kind !== "all" && (
          <div className="space-y-1.5">
            <Label htmlFor="period-select">{kind === "week" ? t("Woche", "Week", "Semaine", "Settimana") : t("Monat", "Month", "Mois", "Mese")}</Label>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                aria-label={t("Vorheriger Zeitraum", "Previous period", "Période précédente", "Periodo precedente")}
                disabled={idx >= periods.length - 1}
                onClick={() => setPeriodKey(periods[idx + 1].key)}
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <NativeSelect id="period-select" value={period.key} onChange={(e) => setPeriodKey(e.target.value)} className="min-w-56">
                {periods.map((p) => (
                  <NativeSelectOption key={p.key} value={p.key}>
                    {periodLabel(p, lang, allLabel, weekWord)}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <Button
                variant="outline"
                size="icon"
                aria-label={t("Nächster Zeitraum", "Next period", "Période suivante", "Periodo successivo")}
                disabled={idx === 0}
                onClick={() => setPeriodKey(periods[idx - 1].key)}
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <Label htmlFor="role-select">{t("Rolle", "Role", "Rôle", "Ruolo")}</Label>
          <NativeSelect id="role-select" value={role} onChange={(e) => setRole(e.target.value as Role | "all")}>
            <NativeSelectOption value="all">{t("Alle Rollen", "All roles", "Tous les rôles", "Tutti i ruoli")}</NativeSelectOption>
            {(["enduser", "maker", "admin"] as Role[]).map((r) => (
              <NativeSelectOption key={r} value={r}>
                {t(ROLES[r].label)}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="player-search">{t("Person suchen", "Find a player", "Chercher une personne", "Cerca una persona")}</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
            <Input id="player-search" value={search} onChange={(e) => setSearch(e.target.value)} className="w-56 pl-8" autoComplete="off" />
          </div>
        </div>

        <div className="flex items-center gap-2 pb-2">
          <Switch id="show-idle" checked={showIdle} onCheckedChange={setShowIdle} />
          <Label htmlFor="show-idle">{t("Auch ohne Aktivität zeigen", "Include players without activity", "Afficher aussi sans activité", "Mostra anche senza attività")}</Label>
        </div>

        <Button variant="outline" size="sm" className="ml-auto" onClick={exportCsv} disabled={rows.length === 0}>
          <Download aria-hidden="true" />
          {t("Als CSV exportieren", "Export as CSV", "Exporter en CSV", "Esporta in CSV")}
        </Button>
      </section>

      <p className="text-sm" aria-live="polite">
        <span className="font-semibold text-brand-navy">{label}</span>
        {role !== "all" && <> · {t(ROLES[role].label)}</>}
        {" · "}
        {t("Stand {d}", "As of {d}", "État au {d}", "Aggiornato al {d}", {
          d: new Date(updatedAt).toLocaleString(undefined, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }),
        })}
      </p>

      {/* Kennzahlen */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi
          icon={Users}
          label={t("Aktive Spielende", "Active players", "Joueurs actifs", "Giocatori attivi")}
          value={fmtNum(view.activeCount, lang)}
          hint={t("von {n} registrierten", "of {n} registered", "sur {n} inscrits", "su {n} registrati", { n: view.registeredCount })}
        />
        <Kpi icon={Gamepad2} label={t("Gespielte Runden", "Rounds played", "Manches jouées", "Round giocati")} value={fmtNum(view.rounds, lang)} hint={t("{n} Herausforderungen", "{n} challenges", "{n} défis", "{n} sfide", { n: fmtNum(view.challenges, lang) })} />
        <Kpi icon={Sparkles} label={t("Gesammelte Punkte", "Points collected", "Points récoltés", "Punti raccolti")} value={fmtNum(view.points, lang)} />
        <Kpi
          icon={Target}
          label={t("Trefferquote", "Accuracy", "Taux de réussite", "Percentuale di successo")}
          value={percent(view.challenges ? view.solved / view.challenges : null)}
          hint={t("{s} von {n} gelöst", "{s} of {n} solved", "{s} sur {n} résolus", "{s} su {n} risolte", { s: view.solved, n: view.challenges })}
        />
      </div>

      {view.activeCount === 0 ? (
        <div className="rounded-2xl border bg-card">
          <EmptyState
            icon={Trophy}
            title={t("In diesem Zeitraum wurde noch nicht gespielt.", "No games played in this period yet.", "Aucune partie jouée sur cette période.", "Nessuna partita giocata in questo periodo.")}
            description={t(
              "Wähle einen anderen Zeitraum oder starte selbst eine Runde.",
              "Pick another period or start a round yourself.",
              "Choisis une autre période ou lance toi-même une manche.",
              "Scegli un altro periodo o avvia tu stesso un round.",
            )}
          />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          {/* Podest */}
          <section aria-labelledby="podium-heading" className="rounded-2xl border bg-card p-5">
            <h2 id="podium-heading" className="text-lg font-semibold text-brand-navy">
              {t("Spitzenplätze", "Top places", "Podium", "Podio")}
            </h2>
            <ol className="mt-4 grid grid-cols-3 items-end gap-3">
              {[0, 1, 2].map((i) => {
                const r = podium[i];
                if (!r) return <li key={i} aria-hidden="true" className={i === 1 ? "order-1" : "order-3"} />;
                const heights = ["h-28", "h-20", "h-14"];
                return (
                  <li key={r.playerId} className={cn("flex flex-col items-center gap-2 text-center", i === 0 ? "order-2" : i === 1 ? "order-1" : "order-3")}>
                    {r.place === 1 ? <Crown className="size-6 text-brand-magenta" aria-hidden="true" /> : <Medal className="size-5 text-brand-navy" aria-hidden="true" />}
                    <Avatar name={r.name} me={r.playerId === me} className="size-12 text-sm" />
                    <button type="button" onClick={() => setDetail(r)} className="max-w-full truncate text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-ring">
                      {r.name}
                    </button>
                    <span className="text-xs tabular-nums">
                      {fmtNum(r.points, lang)} {t("Punkte", "pts", "pts", "pt")}
                    </span>
                    <div
                      className={cn(
                        "flex w-full items-start justify-center rounded-t-xl pt-2 text-lg font-bold",
                        heights[i],
                        i === 0 ? "bg-brand-magenta text-brand-magenta-foreground" : "border border-b-0 border-brand-cyan/40 bg-brand-tile text-brand-navy",
                      )}
                    >
                      <span>
                        <span className="sr-only">{t("Platz", "Place", "Place", "Posizione")} </span>
                        {r.place}.
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
            {mine && (
              <p className="mt-4 rounded-xl bg-brand-tile px-3 py-2 text-sm text-brand-navy dark:text-foreground">
                {mine.place
                  ? t("Du bist auf Platz {p} mit {x} Punkten.", "You are in place {p} with {x} points.", "Tu es à la place {p} avec {x} points.", "Sei in posizione {p} con {x} punti.", {
                      p: mine.place,
                      x: fmtNum(mine.points, lang),
                    })
                  : t(
                      "Du hast in diesem Zeitraum noch nicht gespielt.",
                      "You haven't played in this period yet.",
                      "Tu n'as pas encore joué sur cette période.",
                      "Non hai ancora giocato in questo periodo.",
                    )}
              </p>
            )}
          </section>

          {/* Verlauf */}
          <section aria-labelledby="activity-heading" className="rounded-2xl border bg-card p-5">
            <h2 id="activity-heading" className="text-lg font-semibold text-brand-navy">
              {t("Verlauf", "Activity", "Activité", "Andamento")}
            </h2>
            <p className="text-sm">
              {kind === "all"
                ? t("Punkte und Runden der letzten 12 Wochen", "Points and rounds over the last 12 weeks", "Points et manches des 12 dernières semaines", "Punti e round delle ultime 12 settimane")
                : t("Punkte und Runden pro Tag", "Points and rounds per day", "Points et manches par jour", "Punti e round al giorno")}
            </p>
            <ChartContainer config={chartConfig} className="mt-3 h-56 w-full" role="img" aria-label={t("Diagramm: Punkte und Runden im Zeitverlauf", "Chart: points and rounds over time", "Graphique : points et manches dans le temps", "Grafico: punti e round nel tempo")}>
              <BarChart data={series} margin={{ left: 0, right: 8, top: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={8} />
                <YAxis yAxisId="p" tickLine={false} axisLine={false} width={40} />
                <YAxis yAxisId="r" orientation="right" tickLine={false} axisLine={false} width={28} allowDecimals={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar yAxisId="p" dataKey="points" fill="var(--color-points)" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="r" dataKey="rounds" fill="var(--color-rounds)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </section>
        </div>
      )}

      {/* Tabelle */}
      <section aria-labelledby="table-heading" className="rounded-2xl border bg-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
          <h2 id="table-heading" className="text-lg font-semibold text-brand-navy">
            {t("Alle Spielenden", "All players", "Tous les joueurs", "Tutti i giocatori")}
          </h2>
          <span className="text-sm">{t("{n} Einträge", "{n} entries", "{n} entrées", "{n} voci", { n: rows.length })}</span>
        </div>
        {rows.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm">
            {t("Keine passenden Spielenden.", "No matching players.", "Aucun joueur correspondant.", "Nessun giocatore corrispondente.")}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">
                {t("Rangliste {p}", "Leaderboard {p}", "Classement {p}", "Classifica {p}", { p: label })}
              </caption>
              <thead className="text-left">
                <tr className="border-b">
                  {sortHeader("place", t("Platz", "Place", "Place", "Pos."))}
                  {sortHeader("name", t("Name", "Name", "Nom", "Nome"))}
                  {sortHeader("level", t("Rang", "Level", "Niveau", "Livello"))}
                  {sortHeader("points", t("Punkte", "Points", "Points", "Punti"), "right")}
                  {sortHeader("rounds", t("Runden", "Rounds", "Manches", "Round"), "right")}
                  {sortHeader("challenges", t("Herausforderungen", "Challenges", "Défis", "Sfide"), "right")}
                  {sortHeader("accuracy", t("Trefferquote", "Accuracy", "Réussite", "Successo"), "right")}
                  {sortHeader("last", t("Zuletzt aktiv", "Last active", "Dernière activité", "Ultima attività"), "right")}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const isMe = r.playerId === me;
                  return (
                    <tr key={r.playerId} className={cn("border-b last:border-0 hover:bg-accent/60", isMe && "bg-brand-tile/70")}>
                      <td className="px-3 py-2.5 font-bold tabular-nums text-brand-navy">{r.place ?? "–"}</td>
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => setDetail(r)}
                          className="flex items-center gap-2.5 text-left hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                        >
                          <Avatar name={r.name} me={isMe} />
                          <span className="font-medium">
                            {r.name}
                            {isMe && <span className="ml-1.5 rounded-full bg-brand-magenta px-1.5 py-0.5 text-[10px] font-semibold text-brand-magenta-foreground">{t("Du", "You", "Toi", "Tu")}</span>}
                            {r.type === "gast" && (
                              <span className="ml-1.5 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold">{t("Gast", "Guest", "Invité", "Ospite")}</span>
                            )}
                          </span>
                        </button>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className="whitespace-nowrap rounded-full border px-2 py-0.5 text-xs font-medium">
                          {r.levelIndex + 1} · {t(LEVELS[r.levelIndex].name)}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-right font-semibold tabular-nums">{fmtNum(r.points, lang)}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(r.rounds, lang)}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{fmtNum(r.challenges, lang)}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{percent(r.accuracy)}</td>
                      <td className="px-3 py-2.5 text-right tabular-nums">{r.lastTs ? fmtDate(r.lastTs, lang) : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <p className="text-xs">
        {t(
          "Die Rangliste zeigt Namen und Spielstände aller aktiven Spielenden dieser Installation. Der Rang richtet sich nach allen gesammelten Punkten, Punkte und Platz nach dem gewählten Zeitraum. Bei gleicher Punktzahl teilen sich Spielende den Platz.",
          "The leaderboard shows the names and scores of all active players in this installation. Level is based on all points collected; points and place follow the selected period. Players with equal points share a place.",
          "Le classement affiche les noms et scores de tous les joueurs actifs de cette installation. Le niveau dépend de tous les points récoltés ; points et place suivent la période choisie. À égalité de points, les joueurs partagent la place.",
          "La classifica mostra nomi e punteggi di tutti i giocatori attivi di questa installazione. Il livello si basa su tutti i punti raccolti; punti e posizione seguono il periodo scelto. A parità di punti i giocatori condividono la posizione.",
        )}
        {src.truncated &&
          " " +
            t(
              "Hinweis: Es sind sehr viele Spielstände vorhanden; die ältesten werden nicht berücksichtigt.",
              "Note: there are very many scores; the oldest are not included.",
              "Remarque : il y a énormément de scores ; les plus anciens ne sont pas pris en compte.",
              "Nota: ci sono moltissimi punteggi; i più vecchi non vengono considerati.",
            )}
      </p>

      <PlayerDialog row={detail} src={src} period={period} role={role} label={label} onClose={() => setDetail(null)} />
    </div>
  );
}

function Kpi({ icon: Icon, label, value, hint }: { icon: typeof Users; label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl border bg-card p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <Icon className="size-4 text-brand-magenta" aria-hidden="true" />
        {label}
      </p>
      <p className="mt-1 text-3xl font-bold tabular-nums text-brand-navy">{value}</p>
      {hint && <p className="text-xs">{hint}</p>}
    </div>
  );
}

function PlayerDialog({
  row,
  src,
  period,
  role,
  label,
  onClose,
}: {
  row: LeaderRow | null;
  src: LeaderboardSource;
  period: Period;
  role: Role | "all";
  label: string;
  onClose: () => void;
}) {
  const t = useT();
  const lang = useLang();
  const d = useMemo(() => (row ? playerDetail(src, row.playerId, { period, role }) : null), [row, src, period, role]);
  return (
    <Dialog open={!!row} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        {row && d && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <Avatar name={row.name} />
                {row.name}
              </DialogTitle>
              <DialogDescription>
                {t("Rang {n} · {l} · {x} Punkte insgesamt", "Level {n} · {l} · {x} points in total", "Niveau {n} · {l} · {x} points au total", "Livello {n} · {l} · {x} punti in totale", {
                  n: d.level.index + 1,
                  l: t(d.level.level.name),
                  x: fmtNum(d.level.xp, lang),
                })}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-brand-navy">{label}</h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(["enduser", "maker", "admin"] as Role[]).map((r) => (
                    <li key={r} className="rounded-xl border p-3 text-sm">
                      <p className="font-medium">{t(ROLES[r].label)}</p>
                      <p className="text-xl font-bold tabular-nums text-brand-navy">{fmtNum(d.perRole[r].points, lang)}</p>
                      <p className="text-xs">
                        {t("{s} von {n} gelöst", "{s} of {n} solved", "{s} sur {n} résolus", "{s} su {n} risolte", { s: d.perRole[r].solved, n: d.perRole[r].total })}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-brand-navy">{t("Letzte Runden", "Latest rounds", "Dernières manches", "Ultimi round")}</h3>
                {d.rounds.length === 0 ? (
                  <p className="mt-1 text-sm">{t("Keine Runden im Zeitraum.", "No rounds in this period.", "Aucune manche sur cette période.", "Nessun round nel periodo.")}</p>
                ) : (
                  <ul className="mt-1 divide-y text-sm">
                    {d.rounds.map((r) => (
                      <li key={r.id} className="flex items-center justify-between gap-3 py-1.5">
                        <span>
                          {fmtDate(r.ts, lang)} · {t(ROLES[r.role].label)}
                        </span>
                        <span className="tabular-nums">
                          {r.correct}/{r.count} · <strong>{fmtNum(r.total, lang)}</strong>
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
