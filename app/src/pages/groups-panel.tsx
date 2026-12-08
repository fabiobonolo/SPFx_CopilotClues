import { useState, type ReactNode } from "react";
import { Check, Copy, RefreshCw, ShieldCheck, UserMinus, UserPlus, Users } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CATALOG_OWNER_ID, useProgressStore } from "@/lib/progress";
import {
  adminGroupName,
  playerGroupName,
  GroupSyncError,
  applyPlan,
  countMembers,
  planAdminSync,
  planPlayerSync,
  type GroupKind,
  type Person,
  type SyncPlan,
} from "@/lib/entra-groups";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Phase =
  | { kind: "idle" }
  | { kind: "checking"; step: string; done?: number; total?: number }
  | { kind: "preview"; plan: SyncPlan }
  | { kind: "applying"; plan: SyncPlan; done: number; total: number }
  | { kind: "done"; plan: SyncPlan; added: number; removed: number; failed: number; count: number | null };

export function GroupsPanel() {
  const t = useT();
  return (
    <div className="space-y-5">
      <p className="max-w-3xl text-sm text-muted-foreground">
        {t(
          "Die beiden Entra-Sicherheitsgruppen steuern, wer die App öffnen darf (Spielende) und wer sie verwaltet (Admins). Aktualisiere eine Gruppe nach Ein- oder Austritten, Lizenzänderungen oder neuen Admins. Du siehst vor dem Übernehmen immer, wer hinzugefügt oder entfernt wird.",
          "The two Entra security groups control who can open the app (players) and who manages it (admins). Update a group after people join or leave, after licence changes or after adding admins. Before anything is applied you always see who will be added or removed.",
          "Les deux groupes de sécurité Entra déterminent qui peut ouvrir l'application (joueurs) et qui l'administre (admins). Mets un groupe à jour après des arrivées ou des départs, des changements de licence ou de nouveaux admins. Avant d'appliquer, tu vois toujours qui sera ajouté ou retiré.",
          "I due gruppi di sicurezza Entra determinano chi può aprire l'app (giocatori) e chi la gestisce (amministratori). Aggiorna un gruppo dopo entrate o uscite, modifiche di licenza o nuovi amministratori. Prima di applicare vedi sempre chi verrà aggiunto o rimosso.",
        )}
      </p>
      <div className="grid gap-5 xl:grid-cols-2">
        <GroupCard kind="players" />
        <GroupCard kind="admins" />
      </div>
    </div>
  );
}

function GroupCard({ kind }: { kind: GroupKind }) {
  const t = useT();
  const admins = useProgressStore((s) => s.admins);
  const players = useProgressStore((s) => s.players);
  const addPlayer = useProgressStore((s) => s.addPlayer);
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const groupName = kind === "players" ? playerGroupName() : adminGroupName();
  const busy = phase.kind === "checking" || phase.kind === "applying";
  const knownGroup = phase.kind === "preview" || phase.kind === "applying" || phase.kind === "done" ? phase.plan.group : null;

  const stepLabel = (step: string) =>
    ({
      group: t("Gruppe suchen …", "Looking up the group …", "Recherche du groupe …", "Ricerca del gruppo …"),
      directory: t("Verzeichnis lesen …", "Reading the directory …", "Lecture de l'annuaire …", "Lettura della directory …"),
      licenses:
        kind === "players"
          ? t("Lizenzen prüfen …", "Checking licences …", "Vérification des licences …", "Verifica delle licenze …")
          : t("Konten prüfen …", "Checking accounts …", "Vérification des comptes …", "Verifica degli account …"),
      members: t("Mitglieder lesen …", "Reading members …", "Lecture des membres …", "Lettura dei membri …"),
    })[step] ?? "";

  function errorText(e: unknown): string {
    if (e instanceof GroupSyncError) {
      if (e.code === "group-missing")
        return t(
          "Die Gruppe «{g}» wurde in Entra ID nicht gefunden. Lege sie im Entra Admin Center als Sicherheitsgruppe mit genau diesem Namen an und versuche es erneut.",
          "The group “{g}” was not found in Entra ID. Create it in the Entra admin center as a security group with exactly this name and try again.",
          "Le groupe « {g} » est introuvable dans Entra ID. Crée-le dans le centre d'administration Entra comme groupe de sécurité portant exactement ce nom, puis réessaie.",
          "Il gruppo «{g}» non è stato trovato in Entra ID. Crealo nell'interfaccia di amministrazione di Entra come gruppo di sicurezza con esattamente questo nome e riprova.",
          { g: e.groupName },
        );
      if (e.code === "not-security")
        return t(
          "«{g}» ist keine Sicherheitsgruppe. Lege die Gruppe mit dem Gruppentyp «Sicherheit» an.",
          "“{g}” is not a security group. Create the group with the group type “Security”.",
          "« {g} » n'est pas un groupe de sécurité. Crée le groupe avec le type « Sécurité ».",
          "«{g}» non è un gruppo di sicurezza. Crea il gruppo con il tipo «Sicurezza».",
          { g: e.groupName },
        );
      if (e.code === "license-unreadable")
        return t(
          "Die Lizenzinformationen konnten nicht gelesen werden. Ohne sie wird die Gruppe nicht verändert.",
          "Licence information could not be read. Without it the group is not changed.",
          "Les informations de licence n'ont pas pu être lues. Sans elles, le groupe n'est pas modifié.",
          "Non è stato possibile leggere le informazioni sulle licenze. Senza di esse il gruppo non viene modificato.",
        );
    }
    return t(
      "Entra ID konnte nicht gelesen werden. Prüfe, ob du die Gruppe verwalten darfst (Besitzer der Gruppe oder Gruppen-Administrator), und versuche es erneut.",
      "Entra ID could not be read. Check that you are allowed to manage the group (group owner or groups administrator) and try again.",
      "Impossible de lire Entra ID. Vérifie que tu peux gérer le groupe (propriétaire du groupe ou administrateur des groupes), puis réessaie.",
      "Impossibile leggere Entra ID. Verifica di poter gestire il gruppo (proprietario del gruppo o amministratore dei gruppi) e riprova.",
    );
  }

  async function onCheck() {
    setPhase({ kind: "checking", step: "group" });
    const progress = (step: string, done?: number, total?: number) => setPhase({ kind: "checking", step, done, total });
    try {
      const plan = kind === "players" ? await planPlayerSync(progress) : await planAdminSync(admins, CATALOG_OWNER_ID, progress);
      if (plan.toAdd.length === 0 && plan.toRemove.length === 0) {
        toast.success(
          t("«{g}» ist aktuell ({n} Mitglieder)", "“{g}” is up to date ({n} members)", "« {g} » est à jour ({n} membres)", "«{g}» è aggiornato ({n} membri)", {
            g: plan.group.displayName,
            n: plan.members.length,
          }),
        );
        setPhase({ kind: "done", plan, added: 0, removed: 0, failed: 0, count: plan.members.length });
        await registerMissingPlayers(plan);
      } else setPhase({ kind: "preview", plan });
    } catch (e) {
      toast.error(errorText(e));
      setPhase({ kind: "idle" });
    }
  }

  /** Lizenzierte interne Personen, die noch nicht in der Spieler-Registry stehen, nachtragen. */
  async function registerMissingPlayers(plan: SyncPlan): Promise<number> {
    if (plan.kind !== "players") return 0;
    const known = new Set(players.map((p) => p.userId));
    let n = 0;
    for (const p of plan.target) {
      if (known.has(p.id)) continue;
      if (await addPlayer({ name: p.name, userId: p.id, email: p.upn, type: "intern", source: "entra" })) n++;
    }
    if (n > 0)
      toast.success(
        t("{n} neue Spielende in die Registry übernommen", "{n} new players added to the registry", "{n} nouveaux joueurs ajoutés au registre", "{n} nuovi giocatori aggiunti al registro", { n }),
      );
    return n;
  }

  async function onApply(plan: SyncPlan) {
    const total = plan.toAdd.length + plan.toRemove.length;
    setPhase({ kind: "applying", plan, done: 0, total });
    const r = await applyPlan(plan, (done, tot) => setPhase({ kind: "applying", plan, done, total: tot }));
    let count: number | null = null;
    try {
      count = await countMembers(plan.group);
    } catch {
      count = null;
    }
    setPhase({ kind: "done", plan, added: r.added.length, removed: r.removed.length, failed: r.failed.length, count });
    if (r.failed.length === 0)
      toast.success(
        t("«{g}» aktualisiert: {a} hinzugefügt, {r} entfernt", "“{g}” updated: {a} added, {r} removed", "« {g} » mis à jour : {a} ajoutés, {r} retirés", "«{g}» aggiornato: {a} aggiunti, {r} rimossi", {
          g: plan.group.displayName,
          a: r.added.length,
          r: r.removed.length,
        }),
      );
    else
      toast.error(
        t(
          "{f} Änderungen konnten nicht übernommen werden. Du musst Besitzer der Gruppe oder Gruppen-Administrator sein.",
          "{f} changes could not be applied. You must be an owner of the group or a groups administrator.",
          "{f} modifications n'ont pas pu être appliquées. Tu dois être propriétaire du groupe ou administrateur des groupes.",
          "{f} modifiche non sono state applicate. Devi essere proprietario del gruppo o amministratore dei gruppi.",
          { f: r.failed.length },
        ),
      );
    await registerMissingPlayers(plan);
  }

  async function onCopy(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error(t("Kopieren nicht möglich.", "Copy not possible.", "Copie impossible.", "Copia non possibile."));
    }
  }

  const Icon = kind === "players" ? Users : ShieldCheck;

  return (
    <section aria-labelledby={`group-${kind}-heading`} className="flex flex-col gap-4 rounded-2xl border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={`group-${kind}-heading`} className="flex items-center gap-2 font-semibold text-brand-navy">
            <Icon className="size-5" aria-hidden="true" />
            {kind === "players"
              ? t("Spielende-Gruppe", "Player group", "Groupe des joueurs", "Gruppo giocatori")
              : t("Admin-Gruppe", "Admin group", "Groupe des admins", "Gruppo amministratori")}
          </h2>
          <p className="mt-0.5 font-mono text-sm">{groupName}</p>
        </div>
        <Button onClick={onCheck} disabled={busy || phase.kind === "preview"}>
          <RefreshCw className={cn("size-4", busy && "animate-spin")} aria-hidden="true" />
          {t("Gruppe aktualisieren", "Update group", "Mettre à jour le groupe", "Aggiorna gruppo")}
        </Button>
      </div>

      <p className="text-sm">
        {kind === "players"
          ? t(
              "Mitglieder: alle internen, aktivierten Konten aus Entra ID mit aktiver Microsoft-365-Copilot-Lizenz. Gäste werden nie aufgenommen. Neue Personen kommen zusätzlich in die Spieler-Registry.",
              "Members: all internal, enabled Entra ID accounts with an active Microsoft 365 Copilot licence. Guests are never added. New people are also added to the player registry.",
              "Membres : tous les comptes internes et actifs d'Entra ID disposant d'une licence Microsoft 365 Copilot active. Les invités ne sont jamais ajoutés. Les nouvelles personnes sont aussi inscrites au registre des joueurs.",
              "Membri: tutti gli account interni e attivi di Entra ID con una licenza Microsoft 365 Copilot attiva. Gli ospiti non vengono mai aggiunti. Le nuove persone vengono inserite anche nel registro giocatori.",
            )
          : t(
              "Mitglieder: alle Personen aus dem Tab «Admins» plus der Katalog-Owner, sofern ihr Konto aktiviert ist.",
              "Members: everyone in the “Admins” tab plus the catalog owner, as long as their account is enabled.",
              "Membres : toutes les personnes de l'onglet « Admins » ainsi que le propriétaire du catalogue, si leur compte est actif.",
              "Membri: tutte le persone della scheda «Amministratori» più il proprietario del catalogo, se il loro account è attivo.",
            )}
      </p>

      {knownGroup && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">{t("Objekt-ID", "Object ID", "ID d'objet", "ID oggetto")}:</span>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{knownGroup.id}</code>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            onClick={() => onCopy(knownGroup.id)}
            aria-label={t("Objekt-ID kopieren", "Copy object ID", "Copier l'ID d'objet", "Copia ID oggetto")}
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          </Button>
        </div>
      )}

      {phase.kind === "checking" && (
        <div className="space-y-1.5" role="status">
          <p className="text-sm font-medium">
            {stepLabel(phase.step)}
            {phase.total ? ` ${phase.done ?? 0}/${phase.total}` : ""}
          </p>
          {phase.total ? <Progress value={((phase.done ?? 0) / phase.total) * 100} aria-label={stepLabel(phase.step)} /> : null}
        </div>
      )}

      {(phase.kind === "preview" || phase.kind === "applying") && (
        <div className="space-y-3 rounded-xl border-2 border-brand-navy/30 p-3">
          <p className="text-sm font-semibold">
            {t(
              "Vorschau: {s} Soll-Mitglieder, aktuell {m} in der Gruppe",
              "Preview: {s} target members, currently {m} in the group",
              "Aperçu : {s} membres attendus, actuellement {m} dans le groupe",
              "Anteprima: {s} membri previsti, attualmente {m} nel gruppo",
              { s: phase.plan.target.length, m: phase.plan.members.length },
            )}
          </p>
          <PersonList
            icon={<UserPlus className="size-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />}
            title={t("Wird hinzugefügt ({n})", "Will be added ({n})", "Sera ajouté ({n})", "Verrà aggiunto ({n})", { n: phase.plan.toAdd.length })}
            people={phase.plan.toAdd}
          />
          <PersonList
            icon={<UserMinus className="size-4 text-red-700 dark:text-red-400" aria-hidden="true" />}
            title={t("Wird entfernt ({n})", "Will be removed ({n})", "Sera retiré ({n})", "Verrà rimosso ({n})", { n: phase.plan.toRemove.length })}
            people={phase.plan.toRemove}
          />
          {phase.plan.membersTruncated && (
            <p className="text-sm text-amber-800 dark:text-amber-300">
              {t(
                "Die Gruppe hat sehr viele Mitglieder. Zur Sicherheit wird diesmal niemand entfernt.",
                "The group has a very large number of members. To be safe, nobody is removed this time.",
                "Le groupe compte de très nombreux membres. Par sécurité, personne n'est retiré cette fois.",
                "Il gruppo ha moltissimi membri. Per sicurezza questa volta nessuno viene rimosso.",
              )}
            </p>
          )}
          {phase.kind === "applying" ? (
            <div className="space-y-1.5" role="status">
              <p className="text-sm font-medium">
                {t("Änderungen werden übernommen …", "Applying changes …", "Application des modifications …", "Applicazione delle modifiche …")} {phase.done}/{phase.total}
              </p>
              <Progress value={phase.total ? (phase.done / phase.total) * 100 : 0} aria-label={t("Fortschritt", "Progress", "Progression", "Avanzamento")} />
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onApply(phase.plan)}>
                <Check className="size-4" aria-hidden="true" />
                {t("Änderungen übernehmen", "Apply changes", "Appliquer les modifications", "Applica modifiche")}
              </Button>
              <Button variant="outline" onClick={() => setPhase({ kind: "idle" })}>
                {t("Abbrechen", "Cancel", "Annuler", "Annulla")}
              </Button>
            </div>
          )}
        </div>
      )}

      {phase.kind === "done" && (
        <p className="text-sm" role="status">
          {phase.added + phase.removed + phase.failed === 0
            ? t("Keine Änderungen nötig.", "No changes needed.", "Aucune modification nécessaire.", "Nessuna modifica necessaria.")
            : t("{a} hinzugefügt, {r} entfernt, {f} fehlgeschlagen.", "{a} added, {r} removed, {f} failed.", "{a} ajoutés, {r} retirés, {f} échecs.", "{a} aggiunti, {r} rimossi, {f} non riusciti.", {
                a: phase.added,
                r: phase.removed,
                f: phase.failed,
              })}{" "}
          {phase.count !== null &&
            t("Die Gruppe hat jetzt {n} Mitglieder.", "The group now has {n} members.", "Le groupe compte maintenant {n} membres.", "Il gruppo ora ha {n} membri.", { n: phase.count })}
        </p>
      )}

      {(phase.kind === "preview" || phase.kind === "done") && phase.plan.excluded.length > 0 && (
        <details className="text-sm">
          <summary className="cursor-pointer font-medium">
            {t("Nicht aufgenommen ({n})", "Not included ({n})", "Non inclus ({n})", "Non inclusi ({n})", { n: phase.plan.excluded.length })}
          </summary>
          <ul className="mt-2 space-y-1">
            {phase.plan.excluded.map(({ person, reason }) => (
              <li key={person.id} className="flex flex-wrap justify-between gap-2">
                <span>{person.name}</span>
                <span className="text-muted-foreground">
                  {reason === "no-license"
                    ? t("keine Copilot-Lizenz", "no Copilot licence", "pas de licence Copilot", "nessuna licenza Copilot")
                    : reason === "disabled"
                      ? t("Konto deaktiviert", "account disabled", "compte désactivé", "account disattivato")
                      : reason === "guest"
                        ? t("Gast", "guest", "invité", "ospite")
                        : t("nicht gefunden", "not found", "introuvable", "non trovato")}
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

function PersonList({ icon, title, people }: { icon: ReactNode; title: string; people: Person[] }) {
  if (people.length === 0) return null;
  return (
    <div>
      <p className="flex items-center gap-1.5 text-sm font-medium">
        {icon}
        {title}
      </p>
      <ul className="mt-1 max-h-48 space-y-0.5 overflow-y-auto pl-6 text-sm">
        {people.map((p) => (
          <li key={p.id}>
            {p.name}
            {p.upn && <span className="text-muted-foreground"> · {p.upn}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
