import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink, Search, ShieldCheck, XCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatDate, sourceLabel } from "@/components/challenge-view";
import {
  DIFFICULTY_LABEL,
  FAMILIES,
  MODES,
  ROLES,
  type Family,
  type Mode,
  type Question,
  type QuestionStatus,
  type Role,
} from "@/data/questions";
import { applyOverride, effectiveQuestions, formatOverride, parseOverride, qualityChecks, reviewDue, stripOverride } from "@/lib/scoring";
import { useProgressStore } from "@/lib/progress";
import { LEARN_LABEL } from "@/lib/learn";
import { cn } from "@/lib/utils";
import { QuestionLogo } from "@/components/tool-logo";
import { CatalogCard } from "@/components/catalog-card";
import { catalogMeta, useCatalogStore } from "@/data/catalog";
import { TYPE_LABELS } from "@/data/questions";
import { m, useLang, useT, type Msg } from "@/lib/i18n";
import { localizeQuestion, useLocalizedQuestion } from "@/lib/localize";

const STATUS_LABEL: Record<QuestionStatus, Msg> = {
  approved: m("Freigegeben", "Approved", "Validée", "Approvata"),
  review: m("Zu prüfen", "Review queue", "À vérifier", "Da verificare"),
  draft: m("Entwurf", "Draft", "Brouillon", "Bozza"),
  retired: m("Zurückgezogen", "Retired", "Retirée", "Ritirata"),
};
const STATUS_TONE: Record<QuestionStatus, string> = {
  approved: "border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300",
  review: "border-amber-700 text-amber-800 dark:border-amber-400 dark:text-amber-300",
  draft: "border-blue-700 text-blue-800 dark:border-blue-400 dark:text-blue-300",
  retired: "border-gray-500 text-gray-700 dark:border-gray-400 dark:text-gray-300",
};
const STATUS_DOT: Record<QuestionStatus, string> = {
  approved: "bg-emerald-700 dark:bg-emerald-400",
  review: "bg-amber-600 dark:bg-amber-400",
  draft: "bg-blue-700 dark:bg-blue-400",
  retired: "bg-gray-500 dark:bg-gray-400",
};
const STATUS_ORDER: QuestionStatus[] = ["approved", "review", "draft", "retired"];

function StatusBadge({ status }: { status: QuestionStatus }) {
  const t = useT();
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap", STATUS_TONE[status])}>
      <span className={cn("size-1.5 rounded-full", STATUS_DOT[status])} aria-hidden="true" />
      {t(STATUS_LABEL[status])}
    </span>
  );
}

function QuestionsPanel() {
  const data = useProgressStore((s) => s.data);
  const saveError = useProgressStore((s) => s.saveError);
  const reviewRows = useProgressStore((s) => s.checks);
  /** Manuell bestätigte Qualitätsregeln je Frage (nur bei freigegebenen Fragen wirksam). */
  const overrides = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const c of reviewRows) {
      const o = c.status === "approved" ? parseOverride(c.reason) : null;
      if (o) map.set(c.qid, o.keys);
    }
    return map;
  }, [reviewRows]);
  const catalogVersion = useCatalogStore((s) => s.version);
  const questions = useMemo(() => {
    void catalogVersion; // Erweiterung neu geladen → neu rechnen
    return effectiveQuestions(data.registry);
  }, [data.registry, catalogVersion]);
  const [status, setStatus] = useState<QuestionStatus | "all">("all");
  const [role, setRole] = useState<Role | "all">("all");
  const [mode, setMode] = useState<Mode | "all">("all");
  const [family, setFamily] = useState<Family | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const t = useT();
  const lang = useLang();

  const counts = useMemo(() => {
    const c: Record<QuestionStatus, number> = { approved: 0, review: 0, draft: 0, retired: 0 };
    questions.forEach((q) => (c[q.status] += 1));
    return c;
  }, [questions]);
  const dueCount = questions.filter((q) => q.status === "approved" && reviewDue(q)).length;
  const perRole = (["enduser", "maker", "admin"] as const).map(
    (r) => [r, questions.filter((q) => q.status === "approved" && q.audience.includes(r)).length] as const,
  );

  const filtered = questions.filter((q) => {
    if (status !== "all" && q.status !== status) return false;
    if (role !== "all" && !q.audience.includes(role)) return false;
    if (mode !== "all" && q.mode !== mode) return false;
    if (family !== "all" && q.category !== family) return false;
    if (query.trim()) {
      const needle = query.trim().toLowerCase();
      const lq = localizeQuestion(q, lang);
      if (![q.id, q.product, q.question, ...q.clues, lq.product, lq.question, ...lq.clues].join(" ").toLowerCase().includes(needle))
        return false;
    }
    return true;
  });
  const selected = questions.find((q) => q.id === selectedId) ?? null;

  return (
    <div className="space-y-5">
      <CatalogCard questions={questions} />
      {saveError && (
        <p role="alert" className="rounded-xl border border-red-700 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-400 dark:text-red-400">
          {t(
            "Deine letzte Änderung konnte nicht in SharePoint gespeichert werden. Bitte versuche es erneut.",
            "Your last change could not be saved to SharePoint. Please try again.",
            "Ta dernière modification n'a pas pu être enregistrée dans SharePoint. Réessaie.",
            "Non è stato possibile salvare l'ultima modifica in SharePoint. Riprova.",
          )}
        </p>
      )}

      {/* Status-Pipeline */}
      <div role="group" aria-label={t("Nach Status filtern", "Filter by status", "Filtrer par statut", "Filtra per stato")} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <button
          type="button"
          aria-pressed={status === "all"}
          onClick={() => setStatus("all")}
          className={cn(
            "rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            status === "all" ? "border-primary bg-accent" : "hover:border-primary",
          )}
        >
          <span className="block text-sm font-medium">{t("Alle Fragen", "All questions", "Toutes les questions", "Tutte le domande")}</span>
          <span className="block text-3xl font-bold tabular-nums text-brand-navy">{questions.length}</span>
          <span className="block text-xs">
            {perRole.map(([r, n]) => `${t(ROLES[r].label)} ${n}`).join(" · ")}
          </span>
        </button>
        {STATUS_ORDER.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={status === s}
            onClick={() => setStatus(s)}
            className={cn(
              "rounded-2xl border-2 p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              status === s ? "border-primary bg-accent" : "hover:border-primary",
            )}
          >
            <StatusBadge status={s} />
            <span className="mt-1 block text-3xl font-bold tabular-nums text-brand-navy">{counts[s]}</span>
            <span className="block text-xs">
              {s === "approved"
                ? t(
                    "{n} mit Prüfung in den nächsten 30 Tagen",
                    "{n} due for review in the next 30 days",
                    "{n} à vérifier dans les 30 prochains jours",
                    "{n} da verificare nei prossimi 30 giorni",
                    { n: dueCount },
                  )
                : s === "review"
                  ? t("Quelle geändert oder markiert", "Source changed or flagged", "Source modifiée ou signalée", "Fonte modificata o segnalata")
                  : s === "draft"
                    ? t("Neu erzeugt, ungeprüft", "Newly generated, not reviewed", "Nouvellement générée, non vérifiée", "Appena generata, non verificata")
                    : t("Nicht mehr im Spiel", "No longer in play", "Plus en jeu", "Non più in gioco")}
            </span>
          </button>
        ))}
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-56 flex-1">
          <Label htmlFor="reg-search" className="mb-1 block text-sm">{t("Suche", "Search", "Recherche", "Cerca")}</Label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
            <Input id="reg-search" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-8" />
          </div>
        </div>
        <FilterSelect id="reg-role" label={t("Zielgruppe", "Audience", "Public cible", "Destinatari")} value={role} onChange={(v) => setRole(v as Role | "all")}
          options={[["all", t("Alle", "All", "Tous", "Tutti")], ...(["enduser", "maker", "admin"] as const).map((r) => [r, t(ROLES[r].label)] as [string, string])]} />
        <FilterSelect id="reg-mode" label={t("Modus", "Mode", "Mode", "Modalità")} value={mode} onChange={(v) => setMode(v as Mode | "all")}
          options={[["all", t("Alle", "All", "Tous", "Tutti")], ...(["who-am-i", "use-case", "tool-or-task"] as const).map((md) => [md, t(MODES[md].label)] as [string, string])]} />
        <FilterSelect id="reg-family" label={t("Themenbereich", "Capability family", "Domaine", "Area tematica")} value={family} onChange={(v) => setFamily(v as Family | "all")}
          options={[["all", t("Alle", "All", "Tous", "Tutti")], ...(Object.keys(FAMILIES) as Family[]).map((f) => [f, `${FAMILIES[f].code} · ${t(FAMILIES[f].label)}`] as [string, string])]} />
      </div>

      <section id="work" tabIndex={-1} aria-labelledby="reg-table-heading" className="outline-none">
        <h2 id="reg-table-heading" className="sr-only">{t("Fragen", "Questions", "Questions", "Domande")}</h2>
        <p className="mb-2 text-sm" aria-live="polite">
          {t("{n} Fragen", "{n} questions", "{n} questions", "{n} domande", { n: filtered.length })}
        </p>
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full min-w-[900px] text-sm">
            <thead>
              <tr className="border-b text-left">
                <th scope="col" className="px-4 py-2.5 font-medium">{t("Frage", "Question", "Question", "Domanda")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Zielgruppe", "Audience", "Public cible", "Destinatari")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Typ · Bereich", "Type · family", "Type · domaine", "Tipo · area")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Stufe", "Level", "Niveau", "Livello")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Status", "Status", "Statut", "Stato")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Qualität", "Quality", "Qualité", "Qualità")}</th>
                <th scope="col" className="px-3 py-2.5 font-medium">{t("Gültig bis", "Valid until", "Valable jusqu'au", "Valida fino al")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => {
                const checks = applyOverride(qualityChecks(q), q.status === "approved" ? overrides.get(q.id) : null);
                const passed = checks.filter((c) => c.passed).length;
                const manual = checks.filter((c) => c.overridden).length;
                const due = reviewDue(q);
                const lq = localizeQuestion(q, lang);
                return (
                  <tr key={q.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="px-4 py-2.5">
                      <span className="flex items-start gap-2.5">
                      <QuestionLogo answer={q.correctAnswer} product={q.product} className="mt-0.5 size-7" />
                      <span className="min-w-0">
                      <button
                        type="button"
                        onClick={() => setSelectedId(q.id)}
                        className="text-left font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {lq.product}
                      </button>
                      <span className="block font-mono text-xs">{q.id}</span>
                      {catalogMeta(q.id).origin === "list" && (
                        <span className="mt-0.5 inline-flex rounded-full border border-brand-cyan px-1.5 text-[11px] font-medium text-brand-cyan">
                          {catalogMeta(q.id).replaces
                            ? t("Neufassung", "Revision", "Révision", "Revisione")
                            : t("Neu", "New", "Nouvelle", "Nuova")}
                        </span>
                      )}
                      </span>
                      </span>
                    </td>
                    <td className="px-3 py-2.5">{q.audience.map((r) => t(ROLES[r].label)).join(", ")}</td>
                    <td className="px-3 py-2.5">
                      {t(TYPE_LABELS[q.type])}
                      <span className="block text-xs">{FAMILIES[q.category].code} · {t(FAMILIES[q.category].label)}</span>
                    </td>
                    <td className="px-3 py-2.5 tabular-nums">{q.difficulty}</td>
                    <td className="px-3 py-2.5"><StatusBadge status={q.status} /></td>
                    <td className="px-3 py-2.5">
                      <span className={cn("inline-flex items-center gap-1 tabular-nums", passed < checks.length && "font-semibold text-red-700 dark:text-red-400")}>
                        {passed === checks.length ? (
                          <CheckCircle2 className="size-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        ) : (
                          <XCircle className="size-4" aria-hidden="true" />
                        )}
                        {passed}/{checks.length}
                      </span>
                      {manual > 0 && (
                        <span className="block text-xs font-medium text-amber-800 dark:text-amber-300">
                          {t("{n} manuell bestätigt", "{n} confirmed manually", "{n} confirmée(s) manuellement", "{n} confermata/e manualmente", { n: manual })}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 tabular-nums">
                      {formatDate(q.validUntil, lang)}
                      {due && (
                        <span className="block text-xs font-medium text-amber-800 dark:text-amber-300">
                          {t("Prüfung fällig", "Review due", "Vérification due", "Verifica in scadenza")}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)}>
        <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
          {selected && <QuestionDetail q={selected} />}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1 block text-sm">{label}</Label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <NativeSelectOption key={v} value={v}>{l}</NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}

function QuestionDetail({ q }: { q: Question }) {
  const setRegistryStatus = useProgressStore((s) => s.setRegistryStatus);
  const learn = useProgressStore((s) => s.checks.find((c) => c.qid === q.id));
  const saved = q.status === "approved" ? parseOverride(learn?.reason) : null;
  const [reason, setReason] = useState(stripOverride(q.reviewReason ?? learn?.reason));
  const rawChecks = qualityChecks(q);
  const failedKeys = rawChecks.filter((c) => !c.passed).map((c) => c.key);
  const [confirmed, setConfirmed] = useState<string[]>(() => (saved?.keys ?? []).filter((k) => failedKeys.includes(k)));
  const confirmedKeys = confirmed.filter((k) => failedKeys.includes(k));
  const checks = applyOverride(rawChecks, confirmedKeys);
  const allPassed = checks.every((c) => c.passed);
  const needsReason = confirmedKeys.length > 0 && reason.trim().length < 5;
  const sameOverride =
    q.status === "approved" && (saved?.keys ?? []).slice().sort().join() === confirmedKeys.slice().sort().join() &&
    (saved?.note ?? "") === (confirmedKeys.length ? reason.trim() : "");
  const [saving, setSaving] = useState(false);
  const t = useT();
  const lang = useLang();
  const lq = useLocalizedQuestion(q);
  async function update(status: QuestionStatus) {
    setSaving(true);
    const note = stripOverride(reason);
    const stored =
      status === "approved" ? (confirmedKeys.length ? formatOverride(confirmedKeys, note) : null) : note || null;
    const ok = await setRegistryStatus(q.id, status, stored);
    setSaving(false);
    if (ok) toast.success(t("Status gespeichert: {s}", "Status saved: {s}", "Statut enregistré : {s}", "Stato salvato: {s}", { s: t(STATUS_LABEL[status]) }));
    else
      toast.error(
        t(
          "Status konnte nicht in SharePoint gespeichert werden.",
          "Status could not be saved to SharePoint.",
          "Le statut n'a pas pu être enregistré dans SharePoint.",
          "Non è stato possibile salvare lo stato in SharePoint.",
        ),
      );
  }

  return (
    <div className="space-y-5 px-4 pb-6">
      <SheetHeader className="px-0">
        <SheetTitle className="flex items-center gap-2.5 text-brand-navy">
          <QuestionLogo answer={q.correctAnswer} product={q.product} className="size-9" />
          {lq.product}
        </SheetTitle>
        <SheetDescription className="font-mono text-xs text-foreground">{q.id}</SheetDescription>
        <div className="flex flex-wrap gap-2 pt-1">
          <StatusBadge status={q.status} />
          <span className="rounded-full border px-2 py-0.5 text-xs">{t(TYPE_LABELS[q.type])}</span>
          <span className="rounded-full border px-2 py-0.5 text-xs">
            {t("Stufe {d}", "Level {d}", "Niveau {d}", "Livello {d}", { d: q.difficulty })} · {t(DIFFICULTY_LABEL[q.difficulty])}
          </span>
        </div>
      </SheetHeader>

      <div className="space-y-2">
        <h3 className="font-semibold">{lq.question}</h3>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {lq.clues.map((c, i) => <li key={i}>{c}</li>)}
        </ol>
      </div>

      <div>
        <h3 className="mb-1 font-semibold">{t("Antworten", "Answers", "Réponses", "Risposte")}</h3>
        <ul className="space-y-1 text-sm">
          {q.answers.map((a) => (
            <li key={a} className={cn("flex gap-2", a === q.correctAnswer && "font-semibold")}>
              {a === q.correctAnswer ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-label={t("Korrekt", "Correct", "Correcte", "Corretta")} />
              ) : (
                <span className="size-4 shrink-0" aria-hidden="true" />
              )}
              {lq.answer(a)}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-1 font-semibold">{t("Erklärung", "Explanation", "Explication", "Spiegazione")}</h3>
        <p className="text-sm leading-relaxed">{lq.explanation}</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="font-medium">{t("Quelle", "Source", "Source", "Fonte")}</dt>
          <dd>
            <a href={q.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 break-all text-primary underline-offset-4 hover:underline">
              {sourceLabel(q.sourceUrl)}
              <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="sr-only">({t("öffnet in neuem Tab", "opens in a new tab", "s'ouvre dans un nouvel onglet", "si apre in una nuova scheda")})</span>
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-medium">{t("Zuletzt geprüft", "Last checked", "Dernière vérification", "Ultima verifica")}</dt>
          <dd className="tabular-nums">{formatDate(q.sourceLastChecked, lang)}</dd>
        </div>
        <div>
          <dt className="font-medium">{t("Gültig bis", "Valid until", "Valable jusqu'au", "Valida fino al")}</dt>
          <dd className="tabular-nums">{formatDate(q.validUntil, lang)}</dd>
        </div>
        <div>
          <dt className="font-medium">{t("Quellen-Abgleich", "Source check", "Vérification de la source", "Verifica della fonte")}</dt>
          <dd>
            {learn?.learnResult
              ? `${t(LEARN_LABEL[learn.learnResult])}${learn.learnCheckedAt ? ` · ${formatDate(learn.learnCheckedAt, lang)}` : ""}`
              : t("Noch nicht geprüft", "Not checked yet", "Pas encore vérifiée", "Non ancora verificata")}
          </dd>
        </div>
        {learn?.learnNote && (
          <div className="col-span-2">
            <dt className="font-medium">{t("Notiz aus dem Abgleich", "Note from the check", "Note de la vérification", "Nota della verifica")}</dt>
            <dd className="leading-relaxed">{learn.learnNote}</dd>
          </div>
        )}
        {catalogMeta(q.id).origin === "list" && (
          <div className="col-span-2">
            <dt className="font-medium">{t("Herkunft", "Origin", "Origine", "Origine")}</dt>
            <dd>
              {t(
                "Liste «CopilotClues-Fragenkatalog»{s}",
                "List “CopilotClues-Fragenkatalog”{s}",
                "Liste « CopilotClues-Fragenkatalog »{s}",
                "Elenco «CopilotClues-Fragenkatalog»{s}",
                { s: catalogMeta(q.id).source ? ` · ${catalogMeta(q.id).source}` : "" },
              )}
              {catalogMeta(q.id).replaces && (
                <span className="block">
                  {t(
                    "Ersetzt nach der Freigabe: {id}",
                    "Replaces after approval: {id}",
                    "Remplace après validation : {id}",
                    "Sostituisce dopo l'approvazione: {id}",
                    { id: catalogMeta(q.id).replaces ?? "" },
                  )}
                </span>
              )}
            </dd>
          </div>
        )}
        <div>
          <dt className="font-medium">{t("Entwicklerinhalt", "Developer content", "Contenu développeur", "Contenuto per sviluppatori")}</dt>
          <dd>{q.developerContent ? t("Ja – ausgeschlossen", "Yes – excluded", "Oui – exclu", "Sì – escluso") : t("Nein", "No", "Non", "No")}</dd>
        </div>
      </dl>

      <div>
        <h3 className="mb-2 font-semibold">{t("Qualitätsregeln", "Quality rules", "Règles de qualité", "Regole di qualità")}</h3>
        <ul className="space-y-1.5 text-sm">
          {checks.map((c) => {
            const failed = failedKeys.includes(c.key);
            const boxId = `override-${c.key}`;
            return (
              <li key={c.key} className="space-y-1">
                <span className="flex items-center gap-2">
                  {c.overridden ? (
                    <ShieldCheck className="size-4 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                  ) : c.passed ? (
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <XCircle className="size-4 shrink-0 text-red-700 dark:text-red-400" aria-hidden="true" />
                  )}
                  <span className={cn(!c.passed && "font-semibold")}>
                    {t(c.label)}
                    <span className="sr-only">
                      {c.overridden
                        ? `: ${t("manuell bestätigt", "confirmed manually", "confirmée manuellement", "confermata manualmente")}`
                        : c.passed
                          ? `: ${t("erfüllt", "met", "rempli", "soddisfatta")}`
                          : `: ${t("nicht erfüllt", "not met", "non rempli", "non soddisfatta")}`}
                    </span>
                  </span>
                </span>
                {failed && (
                  <span className="ml-6 flex items-center gap-2">
                    <Checkbox
                      id={boxId}
                      checked={confirmedKeys.includes(c.key)}
                      disabled={saving}
                      onCheckedChange={(v) =>
                        setConfirmed((cur) => (v === true ? [...cur.filter((k) => k !== c.key), c.key] : cur.filter((k) => k !== c.key)))
                      }
                    />
                    <Label htmlFor={boxId} className="text-xs font-normal">
                      {t(
                        "Geprüft – Regel manuell als erfüllt bestätigen",
                        "Reviewed – confirm this rule manually as met",
                        "Vérifié – confirmer manuellement cette règle",
                        "Verificato – confermare manualmente la regola",
                      )}
                    </Label>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        {saved && q.status === "approved" && (
          <p className="mt-2 text-xs">
            {t(
              "Freigegeben mit Übersteuerung von {by} am {date}.",
              "Approved with override by {by} on {date}.",
              "Validée avec dérogation par {by} le {date}.",
              "Approvata con deroga da {by} il {date}.",
              { by: learn?.changedBy ?? "–", date: learn?.changedAt ? formatDate(new Date(learn.changedAt).toISOString().slice(0, 10), lang) : "–" },
            )}
          </p>
        )}
      </div>

      <div className="space-y-3 border-t pt-4">
        <Label htmlFor="review-reason" className="font-semibold">{t("Prüfgrund", "Review reason", "Motif de vérification", "Motivo della verifica")}</Label>
        <Textarea id="review-reason" value={reason} onChange={(e) => setReason(e.target.value)} rows={2} />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => void update("approved")} disabled={saving || !allPassed || needsReason || sameOverride || (q.status === "approved" && !confirmedKeys.length && !saved)}>
            {confirmedKeys.length
              ? t("Mit Übersteuerung freigeben", "Approve with override", "Valider avec dérogation", "Approva con deroga")
              : t("Freigeben", "Approve", "Valider", "Approva")}
          </Button>
          <Button variant="outline" onClick={() => void update("review")} disabled={saving || q.status === "review"}>
            {t("Zur Prüfung", "Send to review", "À vérifier", "Da verificare")}
          </Button>
          <Button variant="outline" onClick={() => void update("retired")} disabled={saving || q.status === "retired"}>
            {t("Zurückziehen", "Retire", "Retirer", "Ritira")}
          </Button>
        </div>
        {!allPassed && (
          <p className="text-sm font-medium">
            {t(
              "Freigabe erst möglich, wenn alle Qualitätsregeln erfüllt oder nach Prüfung manuell bestätigt sind.",
              "Approval is only possible once all quality rules are met or have been confirmed manually after review.",
              "La validation n'est possible que si toutes les règles sont remplies ou confirmées manuellement après vérification.",
              "L'approvazione è possibile solo quando tutte le regole sono soddisfatte o confermate manualmente dopo la verifica.",
            )}
          </p>
        )}
        {allPassed && needsReason && (
          <p className="text-sm font-medium">
            {t(
              "Bitte im Prüfgrund kurz begründen, warum die Regel trotzdem erfüllt ist. Die Begründung wird in der SharePoint-Liste gespeichert.",
              "Please explain in the review reason why the rule is met anyway. The reason is saved to the SharePoint list.",
              "Veuillez expliquer dans le motif pourquoi la règle est tout de même remplie. Le motif est enregistré dans la liste SharePoint.",
              "Spiega nel motivo perché la regola è comunque soddisfatta. Il motivo viene salvato nell'elenco SharePoint.",
            )}
          </p>
        )}
      </div>
    </div>
  );
}

export { QuestionsPanel };
