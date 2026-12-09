import { useMemo, useState, type FormEvent } from "react";
import { CalendarClock, CloudUpload, ExternalLink, Lock, ShieldCheck, Trash2, UserPlus, Users } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoadingState } from "@/components/states";
import { OptionLogo } from "@/components/tool-logo";
import { formatDate } from "@/components/challenge-view";
import { useConfirm } from "@/hooks/use-confirm";
import { allQuestions } from "@/data/catalog";
import { CATALOG_OWNER_ID, useIsAdmin, useProgressStore, type LearnResult, type PlayerType } from "@/lib/progress";
import { GUID_RE, LEARN_LABEL, lastLearnCheck, nextLearnCheck } from "@/lib/learn";
import { QuestionsPanel } from "@/pages/registry";
import { StorageNote } from "@/pages/profile";
import { cn } from "@/lib/utils";
import { useLang, useT } from "@/lib/i18n";
import { GroupsPanel } from "@/pages/groups-panel";
import { SettingsPanel } from "@/pages/settings-panel";
import { useInstallStore } from "@/lib/installation";

const LEARN_TONE: Record<LearnResult, string> = {
  ok: "border-emerald-700 text-emerald-800 dark:border-emerald-400 dark:text-emerald-300",
  abweichung: "border-amber-700 text-amber-800 dark:border-amber-400 dark:text-amber-300",
  "quelle-fehlt": "border-red-700 text-red-700 dark:border-red-400 dark:text-red-400",
  offen: "border-gray-500 text-gray-700 dark:border-gray-400 dark:text-gray-300",
};

export function RegistryPage() {
  const loadState = useProgressStore((s) => s.loadState);
  const isAdmin = useIsAdmin();
  const t = useT();

  if (loadState === "loading") {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">
        <LoadingState rows={4} />
      </div>
    );
  }
  if (!isAdmin) {
    return (
      <div id="work" tabIndex={-1} className="mx-auto flex w-full max-w-xl flex-col items-center gap-3 px-4 py-16 text-center outline-none">
        <Lock className="size-10 text-brand-navy" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-brand-navy">{t("Nur für Admins", "Admins only", "Réservé aux admins", "Solo per amministratori")}</h1>
        <p>
          {t(
            "Der Fragekatalog und der Quellen-Abgleich sind der Admin-Sicht vorbehalten. Wenn du Zugriff brauchst, gib einem Admin deine Benutzer-ID aus dem Kompetenzprofil.",
            "The question catalog and the source check are reserved for the admin view. If you need access, give an admin your user ID from your skills profile.",
            "Le catalogue de questions et la vérification des sources sont réservés à la vue admin. Si tu as besoin d'un accès, transmets à un admin ton identifiant utilisateur depuis ton profil de compétences.",
            "Il catalogo delle domande e la verifica delle fonti sono riservati alla vista admin. Se ti serve l'accesso, comunica a un amministratore il tuo ID utente dal profilo delle competenze.",
          )}
        </p>
        {loadState === "error" && (
          <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
            {t(
              "Die Admin-Liste konnte nicht aus SharePoint geladen werden. Lade die Seite neu.",
              "The admin list could not be loaded from SharePoint. Reload the page.",
              "La liste des admins n'a pas pu être chargée depuis SharePoint. Recharge la page.",
              "Non è stato possibile caricare l'elenco degli amministratori da SharePoint. Ricarica la pagina.",
            )}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 lg:px-8">
      {loadState === "error" && (
        <p role="alert" className="rounded-xl border-2 border-red-700 px-4 py-3 text-sm font-medium text-red-700 dark:border-red-400 dark:text-red-400">
          {t(
            "Die Daten der SharePoint-Website konnten nicht geladen werden. Spielstände, Quellen-Abgleich und Admin-Liste sind deshalb leer. Prüfe die Berechtigungen der Copilot-Clues-Website und lade die Seite danach neu.",
            "The SharePoint site data could not be loaded, so scores, the source check and the admin list are empty. Check the permissions of the Copilot Clues site, then reload the page.",
            "Les données du site SharePoint n'ont pas pu être chargées : scores, vérification des sources et liste des admins sont donc vides. Vérifie les autorisations du site Copilot Clues, puis recharge la page.",
            "Non è stato possibile caricare i dati del sito SharePoint, quindi punteggi, verifica delle fonti ed elenco amministratori sono vuoti. Controlla le autorizzazioni del sito Copilot Clues e ricarica la pagina.",
          )}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-brand-navy">
          <ShieldCheck className="size-6 text-brand-magenta" aria-hidden="true" />
          {t("Verwaltung", "Admin", "Administration", "Amministrazione")}
        </h1>
        <StorageNote />
      </div>
      <Tabs defaultValue="questions" id="work">
        <TabsList>
          <TabsTrigger value="questions">{t("Fragekatalog", "Question catalog", "Catalogue de questions", "Catalogo domande")}</TabsTrigger>
          <TabsTrigger value="learn">{t("Quellen-Abgleich", "Source check", "Vérification des sources", "Verifica delle fonti")}</TabsTrigger>
          <TabsTrigger value="players">{t("Spielende", "Players", "Joueurs", "Giocatori")}</TabsTrigger>
          <TabsTrigger value="admins">{t("Admins", "Admins", "Admins", "Amministratori")}</TabsTrigger>
          <TabsTrigger value="groups">{t("Entra-Gruppen", "Entra groups", "Groupes Entra", "Gruppi Entra")}</TabsTrigger>
          <TabsTrigger value="settings">{t("Einstellungen", "Settings", "Paramètres", "Impostazioni")}</TabsTrigger>
        </TabsList>
        <TabsContent value="settings" className="pt-4">
          <SettingsPanel />
        </TabsContent>
        <TabsContent value="questions" className="pt-4">
          <QuestionsPanel />
        </TabsContent>
        <TabsContent value="learn" className="pt-4">
          <LearnPanel />
        </TabsContent>
        <TabsContent value="players" className="pt-4">
          <PlayersPanel />
        </TabsContent>
        <TabsContent value="admins" className="pt-4">
          <AdminsPanel />
        </TabsContent>
        <TabsContent value="groups" className="pt-4">
          <GroupsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function LearnPanel() {
  const checks = useProgressStore((s) => s.checks);
  const syncCatalog = useProgressStore((s) => s.syncCatalog);
  const [sync, setSync] = useState<{ done: number; total: number } | null>(null);
  const [filter, setFilter] = useState<LearnResult | "all">("all");
  const t = useT();
  const lang = useLang();

  const last = lastLearnCheck(checks);
  const next = nextLearnCheck(last);
  const today = new Date().toISOString().slice(0, 10);
  const overdue = next !== null && next < today;
  const catalog = allQuestions();
  const missing = catalog.filter((q) => !checks.some((c) => c.qid === q.id)).length;
  const counts = useMemo(() => {
    const c: Record<LearnResult, number> = { ok: 0, abweichung: 0, "quelle-fehlt": 0, offen: 0 };
    for (const row of checks) c[row.learnResult ?? "offen"] += 1;
    return c;
  }, [checks]);
  const rows = checks
    .filter((c) => filter === "all" || (c.learnResult ?? "offen") === filter)
    .sort((a, b) => rank(a.learnResult) - rank(b.learnResult) || a.qid.localeCompare(b.qid));

  async function onSync() {
    setSync({ done: 0, total: catalog.length });
    try {
      const r = await syncCatalog((done, total) => setSync({ done, total }));
      toast.success(
        t(
          "Katalog übertragen: {c} neu, {u} aktualisiert",
          "Catalog transferred: {c} new, {u} updated",
          "Catalogue transféré : {c} nouvelles, {u} mises à jour",
          "Catalogo trasferito: {c} nuove, {u} aggiornate",
          { c: r.created, u: r.updated },
        ),
      );
    } catch {
      toast.error(
        t(
          "Die Übertragung wurde unterbrochen. Starte sie erneut – bereits übertragene Fragen werden übersprungen.",
          "The transfer was interrupted. Start it again – questions already transferred are skipped.",
          "Le transfert a été interrompu. Relance-le – les questions déjà transférées sont ignorées.",
          "Il trasferimento è stato interrotto. Riavvialo: le domande già trasferite vengono saltate.",
        ),
      );
    } finally {
      setSync(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <CalendarClock className="size-4" aria-hidden="true" />
            {t("Letzter Abgleich", "Last check", "Dernière vérification", "Ultima verifica")}
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-brand-navy">
            {last ? formatDate(last, lang) : t("Noch keiner", "None yet", "Aucune pour l'instant", "Nessuna finora")}
          </p>
          <p className={cn("text-sm", overdue && "font-semibold text-red-700 dark:text-red-400")}>
            {next
              ? overdue
                ? t("Überfällig seit {d}", "Overdue since {d}", "En retard depuis le {d}", "In ritardo dal {d}", { d: formatDate(next, lang) })
                : t("Nächster fällig am {d}", "Next due on {d}", "Prochaine prévue le {d}", "Prossima prevista il {d}", { d: formatDate(next, lang) })
              : t(
                  "Läuft einmal pro Monat automatisch",
                  "Runs automatically once a month",
                  "S'exécute automatiquement une fois par mois",
                  "Viene eseguita automaticamente una volta al mese",
                )}
          </p>
        </div>
        <div className="rounded-2xl border bg-card p-4 md:col-span-2">
          <p className="text-sm font-medium">{t("So funktioniert der Abgleich", "How the check works", "Fonctionnement de la vérification", "Come funziona la verifica")}</p>
          <p className="mt-1 text-sm leading-relaxed">
            {t(
              "Einmal im Monat prüft ein geplanter Lauf jede Frage gegen ihre offizielle Quelle – Microsoft Learn, Microsoft Support oder Microsoft Adoption – und schreibt das Ergebnis in die Prüfliste. Fragen mit Abweichung oder fehlender Quelle werden automatisch zur Prüfung markiert; bestätigte Fragen erhalten ein neues Prüfdatum und bleiben drei weitere Monate gültig.",
              "Once a month, a scheduled run checks every question against its official source – Microsoft Learn, Microsoft Support or Microsoft Adoption – and writes the result to the review list. Questions with a deviation or a missing source are automatically sent to review; confirmed questions get a new check date and stay valid for three more months.",
              "Une fois par mois, une exécution planifiée vérifie chaque question par rapport à sa source officielle – Microsoft Learn, Microsoft Support ou Microsoft Adoption – et inscrit le résultat dans la liste de vérification. Les questions présentant un écart ou une source manquante passent automatiquement en vérification ; les questions confirmées reçoivent une nouvelle date et restent valables trois mois de plus.",
              "Una volta al mese un'esecuzione pianificata verifica ogni domanda rispetto alla sua fonte ufficiale – Microsoft Learn, Microsoft Support o Microsoft Adoption – e scrive il risultato nell'elenco di verifica. Le domande con differenze o fonte mancante passano automaticamente in verifica; quelle confermate ricevono una nuova data di verifica e restano valide per altri tre mesi.",
            )}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-brand-navy">
              {t(
                "Fragekatalog in die Prüfliste übertragen",
                "Transfer the question catalog to the review list",
                "Transférer le catalogue dans la liste de vérification",
                "Trasferisci il catalogo nell'elenco di verifica",
              )}
            </p>
            <p className="text-sm">
              {missing === 0
                ? t(
                    "Alle Fragen des Katalogs sind in der Prüfliste. Nach einem App-Update erneut übertragen.",
                    "All catalog questions are in the review list. Transfer again after an app update.",
                    "Toutes les questions du catalogue sont dans la liste de vérification. Transfère à nouveau après une mise à jour de l'app.",
                    "Tutte le domande del catalogo sono nell'elenco di verifica. Trasferiscile di nuovo dopo un aggiornamento dell'app.",
                  )
                : t(
                    "{m} von {n} Fragen fehlen noch in der Prüfliste – der monatliche Abgleich prüft nur übertragene Fragen.",
                    "{m} of {n} questions are still missing from the review list – the monthly check only covers transferred questions.",
                    "{m} questions sur {n} manquent encore dans la liste – la vérification mensuelle ne porte que sur les questions transférées.",
                    "Mancano ancora {m} domande su {n} nell'elenco – la verifica mensile controlla solo le domande trasferite.",
                    { m: missing, n: catalog.length },
                  )}
            </p>
          </div>
          <Button onClick={() => void onSync()} disabled={sync !== null}>
            <CloudUpload aria-hidden="true" />
            {sync
              ? t("Wird übertragen …", "Transferring …", "Transfert en cours …", "Trasferimento in corso …")
              : t("Katalog übertragen", "Transfer catalog", "Transférer le catalogue", "Trasferisci catalogo")}
          </Button>
        </div>
        {sync && (
          <div className="mt-3" role="status">
            <Progress value={(sync.done / sync.total) * 100} aria-label={t("Übertragungsfortschritt", "Transfer progress", "Progression du transfert", "Avanzamento del trasferimento")} />
            <p className="mt-1 text-xs tabular-nums">
              {sync.done} / {sync.total}
            </p>
          </div>
        )}
      </div>

      <div role="group" aria-label={t("Nach Ergebnis filtern", "Filter by result", "Filtrer par résultat", "Filtra per risultato")} className="flex flex-wrap gap-2">
        {(["all", "abweichung", "quelle-fehlt", "offen", "ok"] as const).map((k) => (
          <Button key={k} size="sm" variant={filter === k ? "default" : "outline"} aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {k === "all" ? `${t("Alle", "All", "Tous", "Tutti")} ${checks.length}` : `${t(LEARN_LABEL[k])} ${counts[k]}`}
          </Button>
        ))}
      </div>

      {checks.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-6 text-center text-sm">
          {t(
            "Die Prüfliste ist leer. Übertrage zuerst den Fragekatalog.",
            "The review list is empty. Transfer the question catalog first.",
            "La liste de vérification est vide. Transfère d'abord le catalogue de questions.",
            "L'elenco di verifica è vuoto. Trasferisci prima il catalogo delle domande.",
          )}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border">
          <table className="w-full text-sm">
            <caption className="sr-only">{t("Ergebnisse des Quellen-Abgleichs", "Source check results", "Résultats de la vérification des sources", "Risultati della verifica delle fonti")}</caption>
            <thead className="bg-muted/60 text-left">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">{t("Frage", "Question", "Question", "Domanda")}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t("Ergebnis", "Result", "Résultat", "Risultato")}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t("Geprüft", "Checked", "Vérifiée", "Verificata")}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t("Notiz", "Note", "Note", "Nota")}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{t("Quelle", "Source", "Source", "Fonte")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const res = c.learnResult ?? "offen";
                return (
                  <tr key={c.rowId} className="border-t align-top">
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <OptionLogo text={c.product || c.correctAnswer} className="size-6" />
                        <div className="min-w-0">
                          <p className="font-medium">{c.product || "–"}</p>
                          <p className="font-mono text-xs">{c.qid}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap", LEARN_TONE[res])}>
                        {t(LEARN_LABEL[res])}
                      </span>
                    </td>
                    <td className="px-3 py-2 tabular-nums whitespace-nowrap">{c.learnCheckedAt ? formatDate(c.learnCheckedAt, lang) : "–"}</td>
                    <td className="max-w-md px-3 py-2">{c.learnNote ?? "–"}</td>
                    <td className="px-3 py-2">
                      {/^https:\/\//.test(c.sourceUrl) ? (
                        <a href={c.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline">
                          {t("Öffnen", "Open", "Ouvrir", "Apri")}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                          <span className="sr-only">
                            ({t("Quelle zu {q}, öffnet in neuem Tab", "source for {q}, opens in a new tab", "source de {q}, s'ouvre dans un nouvel onglet", "fonte di {q}, si apre in una nuova scheda", { q: c.qid })})
                          </span>
                        </a>
                      ) : (
                        "–"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function rank(r: LearnResult | null): number {
  return r === "abweichung" ? 0 : r === "quelle-fehlt" ? 1 : r === null || r === "offen" ? 2 : 3;
}

function AdminsPanel() {
  const adminGroup = useInstallStore((st) => st.settings.adminGroupName);
  const admins = useProgressStore((s) => s.admins);
  const identity = useProgressStore((s) => s.identity);
  const addAdmin = useProgressStore((s) => s.addAdmin);
  const removeAdmin = useProgressStore((s) => s.removeAdmin);
  const confirm = useConfirm();
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const [busy, setBusy] = useState(false);
  const t = useT();
  const idValid = GUID_RE.test(userId.trim());
  const duplicate = admins.some((a) => a.userId.toLowerCase() === userId.trim().toLowerCase()) || userId.trim().toLowerCase() === CATALOG_OWNER_ID;

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !idValid || duplicate) return;
    setBusy(true);
    const ok = await addAdmin(name, userId);
    setBusy(false);
    if (ok) {
      toast.success(t("{n} ist jetzt Admin", "{n} is now an admin", "{n} est maintenant admin", "{n} ora è amministratore", { n: name.trim() }));
      setName("");
      setUserId("");
    } else
      toast.error(t("Admin konnte nicht gespeichert werden.", "Admin could not be saved.", "L'admin n'a pas pu être enregistré.", "Non è stato possibile salvare l'amministratore."), {
        description: t(
          "Zum Verwalten von Admins brauchst du Bearbeitungsrechte auf der SharePoint-Liste der Admins. Wende dich an die Websitebesitzer.",
          "To manage admins you need edit rights on the SharePoint admins list. Contact the site owners.",
          "Pour gérer les admins, il te faut des droits de modification sur la liste SharePoint des admins. Contacte les propriétaires du site.",
          "Per gestire gli amministratori servono diritti di modifica sull'elenco SharePoint degli amministratori. Rivolgiti ai proprietari del sito.",
        ),
      });
  }

  async function onRemove(rowId: number, label: string) {
    const ok = await confirm({
      title: t("{n} als Admin entfernen?", "Remove {n} as admin?", "Retirer {n} des admins ?", "Rimuovere {n} dagli amministratori?", { n: label }),
      description: t(
        "Die Person sieht danach nur noch die Spieler-Sicht.",
        "This person will then only see the player view.",
        "Cette personne ne verra ensuite plus que la vue joueur.",
        "Questa persona vedrà poi solo la vista giocatore.",
      ),
      confirmLabel: t("Entfernen", "Remove", "Retirer", "Rimuovi"),
      destructive: true,
    });
    if (!ok) return;
    if (await removeAdmin(rowId)) toast.success(t("{n} entfernt", "{n} removed", "{n} retiré", "{n} rimosso", { n: label }));
    else
      toast.error(t("Admin konnte nicht entfernt werden.", "Admin could not be removed.", "L'admin n'a pas pu être retiré.", "Non è stato possibile rimuovere l'amministratore."), {
        description: t(
          "Zum Verwalten von Admins brauchst du Bearbeitungsrechte auf der SharePoint-Liste der Admins.",
          "To manage admins you need edit rights on the SharePoint admins list.",
          "Pour gérer les admins, il te faut des droits de modification sur la liste SharePoint des admins.",
          "Per gestire gli amministratori servono diritti di modifica sull'elenco SharePoint degli amministratori.",
        ),
      });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <section aria-labelledby="admins-heading" className="rounded-2xl border bg-card p-4">
        <h2 id="admins-heading" className="font-semibold text-brand-navy">
          {t("Admins dieser Installation", "Admins of this installation", "Admins de cette installation", "Amministratori di questa installazione")}
        </h2>
        <ul className="mt-3 divide-y">
          <li className="flex items-center gap-3 py-2.5">
            <ShieldCheck className="size-5 text-brand-magenta" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {t("Admin-Gruppe «{g}» und Website-Besitzer", "Admin group “{g}” and site owners", "Groupe admin « {g} » et propriétaires du site", "Gruppo amministratori «{g}» e proprietari del sito", { g: adminGroup })}
              </p>
              <p className="text-xs">{t("Immer Admin, verwaltet in Entra ID bzw. SharePoint", "Always admin, managed in Entra ID or SharePoint", "Toujours admin, géré dans Entra ID ou SharePoint", "Sempre amministratori, gestiti in Entra ID o SharePoint")}</p>
            </div>
          </li>
          {admins.map((a) => (
            <li key={a.rowId} className="flex items-center gap-3 py-2.5">
              <ShieldCheck className="size-5 text-brand-navy" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{a.name}</p>
                <p className="truncate font-mono text-xs">{a.userId}</p>
                {a.addedBy && <p className="text-xs">{t("Hinzugefügt von {n}", "Added by {n}", "Ajouté par {n}", "Aggiunto da {n}", { n: a.addedBy })}</p>}
              </div>
              <Button
                size="sm"
                variant="ghost"
                aria-label={t("{n} als Admin entfernen", "Remove {n} as admin", "Retirer {n} des admins", "Rimuovi {n} dagli amministratori", { n: a.name })}
                disabled={a.userId.toLowerCase() === identity?.objectId.toLowerCase()}
                onClick={() => void onRemove(a.rowId, a.name)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
        {admins.length === 0 && (
          <p className="mt-2 text-sm">{t("Noch keine weiteren Admins.", "No other admins yet.", "Aucun autre admin pour l'instant.", "Nessun altro amministratore finora.")}</p>
        )}
      </section>

      <form onSubmit={(e) => void onAdd(e)} className="space-y-3 rounded-2xl border bg-card p-4" aria-labelledby="add-admin-heading">
        <h2 id="add-admin-heading" className="font-semibold text-brand-navy">{t("Admin hinzufügen", "Add admin", "Ajouter un admin", "Aggiungi amministratore")}</h2>
        <p className="text-sm">
          {t(
            "Die Benutzer-ID findet die Person in ihrem Kompetenzprofil.",
            "The person finds their user ID in their skills profile.",
            "La personne trouve son identifiant dans son profil de compétences.",
            "La persona trova il proprio ID utente nel profilo delle competenze.",
          )}
        </p>
        <p className="text-xs">
          {t(
            "Eingetragene Admins sehen den Admin-Bereich sofort. Damit sie selbst weitere Admins verwalten können, brauchen sie zusätzlich Bearbeitungsrechte auf der SharePoint-Liste der Admins (z. B. über eine Admin-Gruppe der Website).",
            "Added admins see the admin area immediately. To manage other admins themselves, they also need edit rights on the SharePoint admins list (e.g. via an admin group on the site).",
            "Les admins ajoutés voient immédiatement l'espace admin. Pour gérer eux-mêmes d'autres admins, ils ont aussi besoin de droits de modification sur la liste SharePoint des admins (p. ex. via un groupe admin du site).",
            "Gli amministratori aggiunti vedono subito l'area admin. Per gestire a loro volta altri amministratori servono anche diritti di modifica sull'elenco SharePoint degli amministratori (ad es. tramite un gruppo admin del sito).",
          )}
        </p>
        <div className="space-y-1.5">
          <Label htmlFor="admin-name">{t("Name", "Name", "Nom", "Nome")}</Label>
          <Input id="admin-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="admin-id">{t("Benutzer-ID", "User ID", "Identifiant utilisateur", "ID utente")}</Label>
          <Input
            id="admin-id"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="00000000-0000-0000-0000-000000000000"
            aria-invalid={userId.trim() !== "" && (!idValid || duplicate)}
            aria-describedby="admin-id-hint"
            className="font-mono"
            autoComplete="off"
          />
          <p id="admin-id-hint" className={cn("text-xs", userId.trim() !== "" && (!idValid || duplicate) && "font-medium text-red-700 dark:text-red-400")}>
            {userId.trim() === ""
              ? t("Format: 36 Zeichen mit Bindestrichen", "Format: 36 characters with hyphens", "Format : 36 caractères avec tirets", "Formato: 36 caratteri con trattini")
              : !idValid
                ? t("Das ist keine gültige Benutzer-ID.", "This is not a valid user ID.", "Ce n'est pas un identifiant valide.", "Questo non è un ID utente valido.")
                : duplicate
                  ? t("Diese Person ist bereits Admin.", "This person is already an admin.", "Cette personne est déjà admin.", "Questa persona è già amministratore.")
                  : t("Gültige Benutzer-ID", "Valid user ID", "Identifiant valide", "ID utente valido")}
          </p>
        </div>
        <Button type="submit" disabled={busy || !name.trim() || !idValid || duplicate}>
          <UserPlus aria-hidden="true" />
          {t("Als Admin hinzufügen", "Add as admin", "Ajouter comme admin", "Aggiungi come amministratore")}
        </Button>
      </form>
    </div>
  );
}

const SOURCE_LABEL = {
  entra: { de: "Entra ID", en: "Entra ID", fr: "Entra ID", it: "Entra ID" },
  manuell: { de: "Manuell", en: "Manual", fr: "Manuel", it: "Manuale" },
  selbst: { de: "Beim ersten Spiel", en: "On first play", fr: "Au premier jeu", it: "Al primo gioco" },
} as const;

function PlayersPanel() {
  const players = useProgressStore((s) => s.players);
  const addPlayer = useProgressStore((s) => s.addPlayer);
  const setPlayerActive = useProgressStore((s) => s.setPlayerActive);
  const removePlayer = useProgressStore((s) => s.removePlayer);
  const confirm = useConfirm();
  const t = useT();
  const lang = useLang();
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState<PlayerType>("gast");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const idValid = GUID_RE.test(userId.trim());
  const duplicate = players.some((p) => p.userId === userId.trim().toLowerCase());
  const sorted = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return [...players]
      .filter((p) => !q || p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [players, filter]);
  const failMsg = t(
    "Zum Verwalten der Spieler-Registry brauchst du Bearbeitungsrechte auf der SharePoint-Liste der Spielenden.",
    "To manage the player registry you need edit rights on the SharePoint players list.",
    "Pour gérer le registre des joueurs, il te faut des droits de modification sur la liste SharePoint des joueurs.",
    "Per gestire il registro dei giocatori servono diritti di modifica sull'elenco SharePoint dei giocatori.",
  );

  async function onAdd(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !idValid || duplicate) return;
    setBusy(true);
    const ok = await addPlayer({ name, userId, email, type });
    setBusy(false);
    if (ok) {
      toast.success(t("{n} ist jetzt in der Rangliste", "{n} is now on the leaderboard", "{n} figure maintenant au classement", "{n} ora è in classifica", { n: name.trim() }));
      setName("");
      setUserId("");
      setEmail("");
    } else toast.error(t("Eintrag konnte nicht gespeichert werden.", "Entry could not be saved.", "L'entrée n'a pas pu être enregistrée.", "Non è stato possibile salvare la voce."), { description: failMsg });
  }

  async function onToggle(rowId: number, active: boolean, label: string) {
    if (await setPlayerActive(rowId, active))
      toast.success(
        active
          ? t("{n} wird in der Rangliste angezeigt", "{n} is shown on the leaderboard", "{n} est affiché au classement", "{n} è visibile in classifica", { n: label })
          : t("{n} ist in der Rangliste ausgeblendet", "{n} is hidden from the leaderboard", "{n} est masqué du classement", "{n} è nascosto dalla classifica", { n: label }),
      );
    else toast.error(t("Änderung konnte nicht gespeichert werden.", "Change could not be saved.", "La modification n'a pas pu être enregistrée.", "Non è stato possibile salvare la modifica."), { description: failMsg });
  }

  async function onRemove(rowId: number, label: string) {
    const ok = await confirm({
      title: t("{n} aus der Registry entfernen?", "Remove {n} from the registry?", "Retirer {n} du registre ?", "Rimuovere {n} dal registro?", { n: label }),
      description: t(
        "Die Spielstände bleiben erhalten. Interne Personen werden beim nächsten monatlichen Abgleich oder beim nächsten Spiel wieder eingetragen. Um jemanden dauerhaft auszublenden, schalte stattdessen „In Rangliste“ aus.",
        "Scores are kept. Internal people are added again at the next monthly sync or when they next play. To hide someone permanently, switch off “On leaderboard” instead.",
        "Les scores sont conservés. Les personnes internes seront réinscrites lors de la prochaine synchronisation mensuelle ou de leur prochain jeu. Pour masquer quelqu'un durablement, désactive plutôt « Au classement ».",
        "I punteggi restano. Le persone interne vengono reinserite alla prossima sincronizzazione mensile o al prossimo gioco. Per nascondere qualcuno in modo permanente, disattiva invece «In classifica».",
      ),
      confirmLabel: t("Entfernen", "Remove", "Retirer", "Rimuovi"),
      destructive: true,
    });
    if (!ok) return;
    if (await removePlayer(rowId)) toast.success(t("{n} entfernt", "{n} removed", "{n} retiré", "{n} rimosso", { n: label }));
    else toast.error(t("Eintrag konnte nicht entfernt werden.", "Entry could not be removed.", "L'entrée n'a pas pu être retirée.", "Non è stato possibile rimuovere la voce."), { description: failMsg });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <section aria-labelledby="players-heading" className="rounded-2xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="players-heading" className="flex items-center gap-2 font-semibold text-brand-navy">
            <Users className="size-5" aria-hidden="true" />
            {t("Spieler-Registry ({n})", "Player registry ({n})", "Registre des joueurs ({n})", "Registro giocatori ({n})", { n: players.length })}
          </h2>
          <div className="flex items-center gap-2">
            <Label htmlFor="players-filter" className="sr-only">
              {t("Registry durchsuchen", "Search registry", "Chercher dans le registre", "Cerca nel registro")}
            </Label>
            <Input
              id="players-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={t("Name oder E-Mail", "Name or email", "Nom ou e-mail", "Nome o e-mail")}
              className="w-52"
              autoComplete="off"
            />
          </div>
        </div>
        <p className="mt-1 text-sm">
          {t(
            "Interne Benutzende werden monatlich aus Entra ID ergänzt. Wer die App zum ersten Mal öffnet, wird automatisch eingetragen. Gäste fügst du hier manuell hinzu.",
            "Internal users are added monthly from Entra ID. Anyone opening the app for the first time is added automatically. Add guests manually here.",
            "Les utilisateurs internes sont ajoutés chaque mois depuis Entra ID. Toute personne qui ouvre l'app pour la première fois est inscrite automatiquement. Ajoute les invités ici manuellement.",
            "Gli utenti interni vengono aggiunti ogni mese da Entra ID. Chi apre l'app per la prima volta viene registrato automaticamente. Aggiungi qui gli ospiti manualmente.",
          )}
        </p>
        {sorted.length === 0 ? (
          <p className="mt-4 text-sm">{t("Keine Einträge.", "No entries.", "Aucune entrée.", "Nessuna voce.")}</p>
        ) : (
          <ul className="mt-3 divide-y">
            {sorted.map((p) => (
              <li key={p.rowId} className="flex flex-wrap items-center gap-3 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {p.name}
                    {p.type && (
                      <span className="ml-2 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold">
                        {p.type === "gast" ? t("Gast", "Guest", "Invité", "Ospite") : t("Intern", "Internal", "Interne", "Interno")}
                      </span>
                    )}
                  </p>
                  <p className="truncate text-xs">
                    {[p.email, p.source ? SOURCE_LABEL[p.source][lang] : null, p.addedBy && p.source === "manuell" ? t("von {n}", "by {n}", "par {n}", "da {n}", { n: p.addedBy }) : null]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="truncate font-mono text-[11px]">{p.userId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    id={`active-${p.rowId}`}
                    checked={p.active}
                    onCheckedChange={(v) => void onToggle(p.rowId, v, p.name)}
                  />
                  <Label htmlFor={`active-${p.rowId}`} className="text-xs">
                    {t("In Rangliste", "On leaderboard", "Au classement", "In classifica")}
                  </Label>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={t("{n} aus der Registry entfernen", "Remove {n} from the registry", "Retirer {n} du registre", "Rimuovi {n} dal registro", { n: p.name })}
                  onClick={() => void onRemove(p.rowId, p.name)}
                >
                  <Trash2 aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <form onSubmit={(e) => void onAdd(e)} className="space-y-3 self-start rounded-2xl border bg-card p-4" aria-labelledby="add-player-heading">
        <h2 id="add-player-heading" className="font-semibold text-brand-navy">
          {t("Person hinzufügen", "Add a person", "Ajouter une personne", "Aggiungi una persona")}
        </h2>
        <p className="text-sm">
          {t(
            "Zum Beispiel einen Gast für die Rangliste. Die Benutzer-ID steht im Kompetenzprofil der Person oder in Entra ID.",
            "For example a guest for the leaderboard. The user ID is shown in the person's skills profile or in Entra ID.",
            "Par exemple un invité pour le classement. L'identifiant figure dans le profil de compétences de la personne ou dans Entra ID.",
            "Ad esempio un ospite per la classifica. L'ID utente si trova nel profilo delle competenze della persona o in Entra ID.",
          )}
        </p>
        <div className="space-y-1.5">
          <Label htmlFor="player-name">{t("Name", "Name", "Nom", "Nome")}</Label>
          <Input id="player-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="player-id">{t("Benutzer-ID", "User ID", "Identifiant utilisateur", "ID utente")}</Label>
          <Input
            id="player-id"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="00000000-0000-0000-0000-000000000000"
            aria-invalid={userId.trim() !== "" && (!idValid || duplicate)}
            aria-describedby="player-id-hint"
            className="font-mono"
            autoComplete="off"
          />
          <p id="player-id-hint" className={cn("text-xs", userId.trim() !== "" && (!idValid || duplicate) && "font-medium text-red-700 dark:text-red-400")}>
            {userId.trim() === ""
              ? t("Format: 36 Zeichen mit Bindestrichen", "Format: 36 characters with hyphens", "Format : 36 caractères avec tirets", "Formato: 36 caratteri con trattini")
              : !idValid
                ? t("Das ist keine gültige Benutzer-ID.", "This is not a valid user ID.", "Ce n'est pas un identifiant valide.", "Questo non è un ID utente valido.")
                : duplicate
                  ? t("Diese Person ist bereits eingetragen.", "This person is already registered.", "Cette personne est déjà inscrite.", "Questa persona è già registrata.")
                  : t("Gültige Benutzer-ID", "Valid user ID", "Identifiant valide", "ID utente valido")}
          </p>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="player-email">{t("E-Mail (optional)", "Email (optional)", "E-mail (facultatif)", "E-mail (facoltativa)")}</Label>
          <Input id="player-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="player-type">{t("Art", "Type", "Type", "Tipo")}</Label>
          <NativeSelect id="player-type" value={type} onChange={(e) => setType(e.target.value as PlayerType)}>
            <NativeSelectOption value="gast">{t("Gast", "Guest", "Invité", "Ospite")}</NativeSelectOption>
            <NativeSelectOption value="intern">{t("Intern", "Internal", "Interne", "Interno")}</NativeSelectOption>
          </NativeSelect>
        </div>
        <Button type="submit" disabled={busy || !name.trim() || !idValid || duplicate}>
          <UserPlus aria-hidden="true" />
          {t("Zur Rangliste hinzufügen", "Add to leaderboard", "Ajouter au classement", "Aggiungi alla classifica")}
        </Button>
        <p className="text-xs">
          {t(
            "Hinweis: Der Eintrag nimmt die Person in die Rangliste auf. Den Zugriff auf die App selbst regelt die Freigabe der App.",
            "Note: the entry adds the person to the leaderboard. Access to the app itself is controlled by the app's sharing.",
            "Remarque : l'entrée ajoute la personne au classement. L'accès à l'app elle-même dépend du partage de l'app.",
            "Nota: la voce aggiunge la persona alla classifica. L'accesso all'app stessa dipende dalla condivisione dell'app.",
          )}
        </p>
      </form>
    </div>
  );
}
