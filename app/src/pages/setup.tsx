import { useState } from "react";
import { AlertTriangle, CheckCircle2, CircleDashed, Database, Loader2, Lock, ShieldCheck, Trophy, Users, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { AppMark } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getHost, isDemoHost } from "@/platform/host";
import { LISTS, LIST_ORDER } from "@/data-access/lists";
import { runSetup, useInstallStore, type PlayerAccess, type StepStatus } from "@/lib/installation";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface Step {
  id: string;
  label: string;
  status: StepStatus;
  detail?: string;
}

function SourceLabel() {
  const t = useT();
  const src = getHost().dataSiteSource;
  if (src === "property") return <>{t("aus den Webpart-Einstellungen", "from the web part settings", "depuis les paramètres du composant", "dalle impostazioni della web part")}</>;
  if (src === "tenant") return <>{t("Standard für den ganzen Tenant", "tenant-wide default", "valeur par défaut du tenant", "predefinito per il tenant")}</>;
  return <>{t("Website, auf der die App läuft", "site the app runs on", "site sur lequel l'app s'exécute", "sito su cui gira l'app")}</>;
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-2.5 lg:px-8">
        <AppMark />
        <span className="leading-tight">
          <span className="block text-lg font-bold tracking-tight text-brand-navy">Copilot Clues</span>
          <span className="block text-xs font-semibold text-brand-magenta">Who am AI?</span>
        </span>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}

function StepIcon({ status }: { status: StepStatus }) {
  if (status === "run") return <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden="true" />;
  if (status === "ok") return <CheckCircle2 className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />;
  if (status === "warn") return <AlertTriangle className="size-4 shrink-0 text-amber-700" aria-hidden="true" />;
  return <XCircle className="size-4 shrink-0 text-red-700" aria-hidden="true" />;
}

/** Einrichtung beim ersten Öffnen bzw. nach einem Update mit neuen Listen. */
export function SetupPage() {
  const t = useT();
  const host = getHost();
  const { state, missing, canManage, settings, check } = useInstallStore();
  const [adminGroup, setAdminGroup] = useState(settings.adminGroupName);
  const [playerGroup, setPlayerGroup] = useState(settings.playerGroupName);
  const [access, setAccess] = useState<PlayerAccess>(settings.playerAccess);
  const [leaderboard, setLeaderboard] = useState(settings.leaderboardEnabled);
  const [steps, setSteps] = useState<Step[]>([]);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState<boolean | null>(null);

  const log = (id: string, label: string, status: StepStatus, detail?: string) =>
    setSteps((prev) => {
      const i = prev.findIndex((s) => s.id === id);
      const next = { id, label, status, detail };
      return i === -1 ? [...prev, next] : prev.map((s, k) => (k === i ? next : s));
    });

  async function onRun() {
    setRunning(true);
    setSteps([]);
    setFinished(null);
    const ok = await runSetup({ adminGroupName: adminGroup.trim(), playerGroupName: playerGroup.trim(), playerAccess: access, leaderboardEnabled: leaderboard }, log);
    setFinished(ok);
    setRunning(false);
  }

  const blocked = state === "no-access" || state === "site-missing" || state === "error";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="work" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 space-y-5 px-4 py-8 outline-none lg:px-8">
        <div>
          <h1 className="text-3xl font-bold text-brand-navy">
            {state === "partial"
              ? t("Copilot Clues aktualisieren", "Update Copilot Clues", "Mettre à jour Copilot Clues", "Aggiorna Copilot Clues")
              : t("Copilot Clues einrichten", "Set up Copilot Clues", "Configurer Copilot Clues", "Configura Copilot Clues")}
          </h1>
          <p className="mt-2 max-w-3xl">
            {t(
              "Die App speichert Spielstände in SharePoint-Listen auf einer Website deiner Organisation. Die Einrichtung legt diese Listen einmalig an, setzt die Berechtigungen und trägt dich als erste Admin-Person ein. Sie lässt sich gefahrlos wiederholen.",
              "The app stores scores in SharePoint lists on a site in your organization. Setup creates these lists once, sets permissions and adds you as the first admin. It is safe to run again.",
              "L'app enregistre les scores dans des listes SharePoint sur un site de ton organisation. La configuration crée ces listes une fois, définit les autorisations et t'ajoute comme premier admin. Elle peut être relancée sans risque.",
              "L'app salva i punteggi in elenchi SharePoint su un sito della tua organizzazione. La configurazione crea questi elenchi una volta, imposta le autorizzazioni e ti aggiunge come primo amministratore. Può essere ripetuta senza rischi.",
            )}
          </p>
        </div>

        <section className="rounded-2xl border bg-card p-5" aria-labelledby="site-h">
          <h2 id="site-h" className="flex items-center gap-2 font-semibold text-brand-navy">
            <Database className="size-5" aria-hidden="true" />
            {t("Daten-Website", "Data site", "Site de données", "Sito dati")}
          </h2>
          <p className="mt-2 break-all font-mono text-sm">{isDemoHost() ? t("Demo-Modus (nur dieser Browser)", "Demo mode (this browser only)", "Mode démo (ce navigateur uniquement)", "Modalità demo (solo questo browser)") : host.dataSiteUrl}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            <SourceLabel />
          </p>
          {!isDemoHost() && missing.length > 0 && missing.length < LIST_ORDER.length && (
            <p className="mt-2 text-sm">
              {t("Fehlende Listen: {l}", "Missing lists: {l}", "Listes manquantes : {l}", "Elenchi mancanti: {l}", { l: missing.map((k) => LISTS[k].title).join(", ") })}
            </p>
          )}
        </section>

        {blocked && (
          <section role="alert" className="rounded-2xl border-2 border-red-700 bg-card p-5">
            <h2 className="flex items-center gap-2 font-semibold text-red-700">
              <Lock className="size-5" aria-hidden="true" />
              {state === "site-missing"
                ? t("Website nicht gefunden", "Site not found", "Site introuvable", "Sito non trovato")
                : state === "no-access"
                  ? t("Kein Zugriff auf die Daten-Website", "No access to the data site", "Pas d'accès au site de données", "Nessun accesso al sito dati")
                  : t("Daten-Website nicht erreichbar", "Data site not reachable", "Site de données injoignable", "Sito dati non raggiungibile")}
            </h2>
            <p className="mt-2 text-sm">
              {t(
                "Prüfe die Adresse in den Webpart-Einstellungen bzw. die Tenant-Einstellung und ob du auf der Website mindestens Leserechte hast. Details stehen in der Installationsanleitung.",
                "Check the address in the web part settings or the tenant setting, and that you have at least read access to the site. See the installation guide for details.",
                "Vérifie l'adresse dans les paramètres du composant ou du tenant, et que tu as au moins un accès en lecture au site. Détails dans le guide d'installation.",
                "Controlla l'indirizzo nelle impostazioni della web part o del tenant e di avere almeno l'accesso in lettura al sito. Dettagli nella guida all'installazione.",
              )}
            </p>
            <Button className="mt-3" variant="outline" onClick={() => void check()}>
              {t("Erneut prüfen", "Check again", "Vérifier à nouveau", "Controlla di nuovo")}
            </Button>
          </section>
        )}

        {!blocked && !canManage && (
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="flex items-center gap-2 font-semibold text-brand-navy">
              <Lock className="size-5" aria-hidden="true" />
              {t("Noch nicht eingerichtet", "Not set up yet", "Pas encore configuré", "Non ancora configurato")}
            </h2>
            <p className="mt-2 text-sm">
              {t(
                "Eine Person mit Besitzerrechten auf der Daten-Website muss die App einmal öffnen und die Einrichtung starten. Danach kannst du sofort spielen.",
                "A person with owner rights on the data site needs to open the app once and run the setup. After that you can play right away.",
                "Une personne disposant des droits de propriétaire sur le site de données doit ouvrir l'app une fois et lancer la configuration. Tu pourras ensuite jouer immédiatement.",
                "Una persona con diritti di proprietario sul sito dati deve aprire l'app una volta e avviare la configurazione. Dopo potrai giocare subito.",
              )}
            </p>
            <Button className="mt-3" variant="outline" onClick={() => void check()}>
              {t("Erneut prüfen", "Check again", "Vérifier à nouveau", "Controlla di nuovo")}
            </Button>
          </section>
        )}

        {!blocked && canManage && (
          <>
            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border bg-card p-5">
                <h2 className="flex items-center gap-2 font-semibold text-brand-navy">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                  {t("Admins", "Admins", "Admins", "Amministratori")}
                </h2>
                <p className="mt-2 text-sm">
                  {t(
                    "Mitglieder dieser Entra-Sicherheitsgruppe werden Besitzer der Daten-Website und sehen die Verwaltung. Du wirst zusätzlich als erste Admin-Person eingetragen.",
                    "Members of this Entra security group become owners of the data site and see the admin area. You are also added as the first admin.",
                    "Les membres de ce groupe de sécurité Entra deviennent propriétaires du site de données et voient l'administration. Tu es aussi ajouté comme premier admin.",
                    "I membri di questo gruppo di sicurezza Entra diventano proprietari del sito dati e vedono l'amministrazione. Vieni aggiunto anche come primo amministratore.",
                  )}
                </p>
                <Label htmlFor="admin-group" className="mt-3 block">
                  {t("Admin-Gruppe", "Admin group", "Groupe admin", "Gruppo amministratori")}
                </Label>
                <Input id="admin-group" className="mt-1" value={adminGroup} onChange={(e) => setAdminGroup(e.target.value)} disabled={running} />
              </div>
              <div className="rounded-2xl border bg-card p-5">
                <h2 className="flex items-center gap-2 font-semibold text-brand-navy">
                  <Users className="size-5" aria-hidden="true" />
                  {t("Wer darf spielen?", "Who can play?", "Qui peut jouer ?", "Chi può giocare?")}
                </h2>
                <Label htmlFor="access" className="mt-3 block">
                  {t("Spielberechtigung", "Play access", "Accès au jeu", "Accesso al gioco")}
                </Label>
                <NativeSelect id="access" className="mt-1 w-full" value={access} onChange={(e) => setAccess(e.target.value as PlayerAccess)} disabled={running}>
                  <NativeSelectOption value="group">{t("Mitglieder einer Entra-Gruppe", "Members of an Entra group", "Membres d'un groupe Entra", "Membri di un gruppo Entra")}</NativeSelectOption>
                  <NativeSelectOption value="all">{t("Alle internen Personen", "Everyone internal", "Toutes les personnes internes", "Tutte le persone interne")}</NativeSelectOption>
                  <NativeSelectOption value="manual">{t("Berechtigungen selbst verwalten", "Manage permissions myself", "Gérer moi-même les autorisations", "Gestisco io le autorizzazioni")}</NativeSelectOption>
                </NativeSelect>
                {access === "group" && (
                  <>
                    <Label htmlFor="player-group" className="mt-3 block">
                      {t("Spieler-Gruppe", "Player group", "Groupe joueurs", "Gruppo giocatori")}
                    </Label>
                    <Input id="player-group" className="mt-1" value={playerGroup} onChange={(e) => setPlayerGroup(e.target.value)} disabled={running} />
                  </>
                )}
                <p className="mt-2 text-xs text-muted-foreground">
                  {t(
                    "Spielende werden Mitglieder der Website (Bearbeiten). Spielstände sieht trotzdem jede Person nur für sich selbst.",
                    "Players become site members (edit). Each person still only sees their own scores.",
                    "Les joueurs deviennent membres du site (modification). Chacun ne voit toutefois que ses propres scores.",
                    "I giocatori diventano membri del sito (modifica). Ognuno vede comunque solo i propri punteggi.",
                  )}
                </p>
              </div>
            </section>

            <section className="rounded-2xl border bg-card p-5">
              <div className="flex items-start gap-3">
                <Trophy className="mt-0.5 size-5 shrink-0 text-brand-navy" aria-hidden="true" />
                <div className="flex-1">
                  <h2 className="font-semibold text-brand-navy">{t("Rangliste", "Leaderboard", "Classement", "Classifica")}</h2>
                  <p className="mt-1 text-sm">
                    {t(
                      "Wenn eingeschaltet, erscheint nur, wer ausdrücklich zustimmt – mit Namen oder Spielernamen. Admins können die Rangliste jederzeit ausschalten.",
                      "When on, only people who explicitly agree appear – with their name or a player name. Admins can switch the leaderboard off at any time.",
                      "Si activé, seules les personnes qui l'acceptent explicitement apparaissent – avec leur nom ou un pseudo. Les admins peuvent désactiver le classement à tout moment.",
                      "Se attiva, compare solo chi acconsente esplicitamente – con il proprio nome o un nome di gioco. Gli amministratori possono disattivarla in qualsiasi momento.",
                    )}
                  </p>
                </div>
                <Switch checked={leaderboard} onCheckedChange={setLeaderboard} disabled={running} aria-label={t("Rangliste einschalten", "Enable leaderboard", "Activer le classement", "Attiva classifica")} />
              </div>
            </section>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => void onRun()} disabled={running || !adminGroup.trim() || (access === "group" && !playerGroup.trim())}>
                {running ? <Loader2 className="animate-spin" aria-hidden="true" /> : <CircleDashed aria-hidden="true" />}
                {state === "partial" ? t("Aktualisieren", "Update", "Mettre à jour", "Aggiorna") : t("Einrichtung starten", "Start setup", "Lancer la configuration", "Avvia configurazione")}
              </Button>
              {finished === false && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {t("Die Einrichtung ist nicht vollständig. Details unten.", "Setup did not complete. Details below.", "La configuration n'est pas terminée. Détails ci-dessous.", "La configurazione non è completa. Dettagli sotto.")}
                </p>
              )}
            </div>

            {steps.length > 0 && (
              <section aria-live="polite" className="rounded-2xl border bg-card p-5">
                <h2 className="font-semibold text-brand-navy">{t("Fortschritt", "Progress", "Progression", "Avanzamento")}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {steps.map((s) => (
                    <li key={s.id} className="flex items-start gap-2">
                      <StepIcon status={s.status} />
                      <span>
                        {s.label}
                        {s.detail && <span className={cn("block text-xs", s.status === "warn" ? "text-amber-800" : s.status === "error" ? "text-red-700" : "text-muted-foreground")}>{s.detail}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                {finished && (
                  <p className="mt-4 text-sm font-medium">
                    {t("Fertig – die App startet gleich.", "Done – the app is starting.", "Terminé – l'app démarre.", "Fatto – l'app si sta avviando.")}
                  </p>
                )}
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
