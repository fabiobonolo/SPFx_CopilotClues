import { useState } from "react";
import { Database, RefreshCw, ShieldCheck, Trash2, Trophy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useConfirm } from "@/hooks/use-confirm";
import { getHost, isDemoHost } from "@/platform/host";
import { APP_VERSION, clearLeaderboard, setTenantDataSite, useInstallStore } from "@/lib/installation";
import { fmtDate, useLang, useT } from "@/lib/i18n";

/** Admin: Einstellungen dieser Installation. */
export function SettingsPanel() {
  const t = useT();
  const lang = useLang();
  const confirm = useConfirm();
  const { settings, saveSettings, canManage, updateAvailable } = useInstallStore();
  const [busy, setBusy] = useState(false);
  const host = getHost();

  async function toggleLeaderboard(on: boolean) {
    setBusy(true);
    const ok = await saveSettings({ leaderboardEnabled: on });
    setBusy(false);
    if (!ok) toast.error(t("Speichern fehlgeschlagen. Admins brauchen Besitzerrechte auf der Daten-Website.", "Saving failed. Admins need owner rights on the data site.", "Échec. Les admins ont besoin des droits de propriétaire sur le site de données.", "Salvataggio non riuscito. Gli amministratori necessitano dei diritti di proprietario sul sito dati."));
  }

  async function onClear() {
    const ok = await confirm({
      title: t("Alle Ranglisten-Einträge löschen?", "Delete all leaderboard entries?", "Supprimer toutes les entrées du classement ?", "Eliminare tutte le voci della classifica?"),
      description: t(
        "Alle Personen verschwinden aus der Rangliste und müssen erneut zustimmen. Spielstände bleiben erhalten.",
        "Everyone disappears from the leaderboard and has to agree again. Scores are kept.",
        "Tout le monde disparaît du classement et doit à nouveau donner son accord. Les scores sont conservés.",
        "Tutti scompaiono dalla classifica e devono acconsentire di nuovo. I punteggi restano.",
      ),
      confirmLabel: t("Löschen", "Delete", "Supprimer", "Elimina"),
      destructive: true,
    });
    if (!ok) return;
    setBusy(true);
    try {
      const n = await clearLeaderboard();
      toast.success(t("{n} Einträge gelöscht.", "{n} entries deleted.", "{n} entrées supprimées.", "{n} voci eliminate.", { n }));
    } catch {
      toast.error(t("Löschen fehlgeschlagen.", "Deletion failed.", "Échec de la suppression.", "Eliminazione non riuscita."));
    } finally {
      setBusy(false);
    }
  }

  async function onTenantDefault() {
    setBusy(true);
    const r = await setTenantDataSite(host.dataSiteUrl);
    setBusy(false);
    if (r.ok) toast.success(t("Gespeichert: Diese Website ist jetzt der Standard für den ganzen Tenant.", "Saved: this site is now the tenant-wide default.", "Enregistré : ce site est maintenant la valeur par défaut du tenant.", "Salvato: questo sito è ora il predefinito per il tenant."));
    else
      toast.error(
        t(
          "Nicht möglich ({r}). Dafür braucht es Admin-Rechte auf dem App-Katalog – alternativ das Skript aus der Anleitung verwenden.",
          "Not possible ({r}). This requires admin rights on the app catalog – alternatively use the script from the guide.",
          "Impossible ({r}). Cela nécessite des droits d'admin sur le catalogue d'apps – sinon utiliser le script du guide.",
          "Non possibile ({r}). Servono diritti di amministratore sul catalogo app – in alternativa usare lo script della guida.",
          { r: r.reason ?? "" },
        ),
      );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="rounded-2xl border bg-card p-4">
        <div className="flex items-start gap-3">
          <Trophy className="mt-0.5 size-5 text-brand-navy" aria-hidden="true" />
          <div className="flex-1">
            <h2 className="font-semibold text-brand-navy">{t("Rangliste", "Leaderboard", "Classement", "Classifica")}</h2>
            <p className="mt-1 text-sm">
              {t(
                "Ausgeschaltet ist die Rangliste für alle unsichtbar und es werden keine Einträge mehr aktualisiert. Teilnahme nur mit Zustimmung der einzelnen Person.",
                "When off, the leaderboard is hidden for everyone and no entries are updated. Participation only with each person's consent.",
                "Désactivé, le classement est masqué pour tous et plus aucune entrée n'est mise à jour. Participation uniquement avec l'accord de chaque personne.",
                "Se disattivata, la classifica è nascosta a tutti e nessuna voce viene aggiornata. Partecipazione solo con il consenso di ciascuno.",
              )}
            </p>
          </div>
          <Switch checked={settings.leaderboardEnabled} disabled={busy} onCheckedChange={(v) => void toggleLeaderboard(v)} aria-label={t("Rangliste einschalten", "Enable leaderboard", "Activer le classement", "Attiva classifica")} />
        </div>
        <Button className="mt-3" size="sm" variant="outline" disabled={busy || !canManage} onClick={() => void onClear()}>
          <Trash2 aria-hidden="true" />
          {t("Alle Einträge löschen", "Delete all entries", "Supprimer toutes les entrées", "Elimina tutte le voci")}
        </Button>
      </section>

      <section className="rounded-2xl border bg-card p-4">
        <h2 className="flex items-center gap-2 font-semibold text-brand-navy">
          <ShieldCheck className="size-5" aria-hidden="true" />
          {t("Gruppen", "Groups", "Groupes", "Gruppi")}
        </h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt>{t("Admin-Gruppe", "Admin group", "Groupe admin", "Gruppo amministratori")}</dt>
          <dd className="font-medium">{settings.adminGroupName}{!settings.adminGroupId && ` (${t("nicht verknüpft", "not linked", "non lié", "non collegato")})`}</dd>
          <dt>{t("Spielberechtigung", "Play access", "Accès au jeu", "Accesso al gioco")}</dt>
          <dd className="font-medium">
            {settings.playerAccess === "group" ? settings.playerGroupName : settings.playerAccess === "all" ? t("Alle internen Personen", "Everyone internal", "Toutes les personnes internes", "Tutte le persone interne") : t("Manuell", "Manual", "Manuel", "Manuale")}
          </dd>
        </dl>
        {updateAvailable && (
          <p role="status" className="mt-2 rounded-xl border border-amber-700 px-3 py-2 text-sm font-medium text-amber-800 dark:border-amber-400 dark:text-amber-300">
            {t(
              "Update verfügbar (Version {v}): Führe die Einrichtung einmal erneut aus, damit neue Listen wie «CopilotClues-Fragenkatalog» angelegt werden. Bestehende Daten bleiben erhalten.",
              "Update available (version {v}): run the setup once more so that new lists such as “CopilotClues-Fragenkatalog” are created. Existing data is kept.",
              "Mise à jour disponible (version {v}) : relance la configuration une fois pour créer les nouvelles listes comme « CopilotClues-Fragenkatalog ». Les données existantes sont conservées.",
              "Aggiornamento disponibile (versione {v}): ripeti la configurazione una volta per creare i nuovi elenchi come «CopilotClues-Fragenkatalog». I dati esistenti restano invariati.",
              { v: APP_VERSION },
            )}
          </p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">
          {t("Ändern über «Einrichtung erneut ausführen».", "Change via “Run setup again”.", "Modifier via « Relancer la configuration ».", "Modifica tramite «Ripeti configurazione».")}
        </p>
        <Button
          className="mt-3"
          size="sm"
          variant="outline"
          disabled={busy || !canManage}
          onClick={() => void saveSettings({ version: "" }).then(() => useInstallStore.getState().check())}
        >
          <RefreshCw aria-hidden="true" />
          {t("Einrichtung erneut ausführen", "Run setup again", "Relancer la configuration", "Ripeti configurazione")}
        </Button>
      </section>

      <section className="rounded-2xl border bg-card p-4 lg:col-span-2">
        <h2 className="flex items-center gap-2 font-semibold text-brand-navy">
          <Database className="size-5" aria-hidden="true" />
          {t("Installation", "Installation", "Installation", "Installazione")}
        </h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt>{t("Daten-Website", "Data site", "Site de données", "Sito dati")}</dt>
          <dd className="break-all font-mono">{isDemoHost() ? "Demo" : host.dataSiteUrl}</dd>
          <dt>{t("Version", "Version", "Version", "Versione")}</dt>
          <dd>{settings.version || APP_VERSION}</dd>
          {settings.installedAt && (
            <>
              <dt>{t("Eingerichtet", "Set up", "Configuré", "Configurato")}</dt>
              <dd>
                {fmtDate(settings.installedAt, lang)} · {settings.installedBy}
              </dd>
            </>
          )}
        </dl>
        {!isDemoHost() && host.dataSiteSource !== "tenant" && (
          <Button className="mt-3" size="sm" variant="outline" disabled={busy} onClick={() => void onTenantDefault()}>
            {t("Als Standard für den ganzen Tenant festlegen", "Set as tenant-wide default", "Définir par défaut pour le tenant", "Imposta come predefinito per il tenant")}
          </Button>
        )}
      </section>
    </div>
  );
}
