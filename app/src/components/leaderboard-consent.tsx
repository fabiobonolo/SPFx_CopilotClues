import { useEffect, useState } from "react";
import { EyeOff, Trophy, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useConsentStore } from "@/lib/leaderboard-consent";
import { useInstallStore } from "@/lib/installation";
import { useProgressStore } from "@/lib/progress";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Teilnahme an der Rangliste: Zustimmung geben, Namen wählen, Teilnahme beenden. */
export function LeaderboardConsent({ className }: { className?: string }) {
  const t = useT();
  const enabled = useInstallStore((s) => s.settings.leaderboardEnabled);
  const { loaded, rowId, alias, busy, load, optIn, optOut } = useConsentStore();
  const identity = useProgressStore((s) => s.identity);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);

  useEffect(() => {
    if (identity && !loaded) void load();
  }, [identity, loaded, load]);

  if (!enabled) return null;
  const joined = rowId !== null;

  function openDialog() {
    setName(alias || identity?.name || "");
    setAgree(joined);
    setOpen(true);
  }

  async function onSave() {
    const ok = await optIn(name);
    if (ok) {
      setOpen(false);
      toast.success(t("Du erscheinst jetzt in der Rangliste.", "You now appear on the leaderboard.", "Tu apparais maintenant dans le classement.", "Ora compari in classifica."));
    } else toast.error(t("Speichern fehlgeschlagen.", "Saving failed.", "Échec de l'enregistrement.", "Salvataggio non riuscito."));
  }

  async function onLeave() {
    const ok = await optOut();
    if (ok) toast.success(t("Du bist nicht mehr in der Rangliste.", "You are no longer on the leaderboard.", "Tu n'es plus dans le classement.", "Non sei più in classifica."));
    else toast.error(t("Entfernen fehlgeschlagen.", "Removal failed.", "Échec de la suppression.", "Rimozione non riuscita."));
  }

  return (
    <section className={cn("rounded-2xl border bg-card p-4", className)} aria-labelledby="consent-h">
      <div className="flex flex-wrap items-center gap-3">
        {joined ? <UserCheck className="size-5 text-brand-navy" aria-hidden="true" /> : <EyeOff className="size-5 text-brand-navy" aria-hidden="true" />}
        <div className="min-w-0 flex-1">
          <h2 id="consent-h" className="font-semibold text-brand-navy">
            {joined
              ? t("Du nimmst an der Rangliste teil", "You take part in the leaderboard", "Tu participes au classement", "Partecipi alla classifica")
              : t("Du bist in der Rangliste nicht sichtbar", "You are not visible on the leaderboard", "Tu n'es pas visible dans le classement", "Non sei visibile in classifica")}
          </h2>
          <p className="text-sm">
            {joined
              ? t("Sichtbar als «{n}» mit Punkten, Rang und Runden.", "Visible as “{n}” with points, level and rounds.", "Visible en tant que « {n} » avec points, niveau et manches.", "Visibile come «{n}» con punti, livello e round.", { n: alias })
              : t(
                  "Deine Spielstände sieht nur du. Mit deiner Zustimmung erscheinst du mit Namen oder Spielernamen in der Rangliste.",
                  "Only you can see your scores. With your consent you appear on the leaderboard with your name or a player name.",
                  "Toi seul vois tes scores. Avec ton accord, tu apparais dans le classement avec ton nom ou un pseudo.",
                  "Solo tu vedi i tuoi punteggi. Con il tuo consenso compari in classifica con il tuo nome o un nome di gioco.",
                )}
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant={joined ? "outline" : "default"} onClick={openDialog} disabled={!loaded || busy}>
            <Trophy aria-hidden="true" />
            {joined ? t("Namen ändern", "Change name", "Changer de nom", "Cambia nome") : t("Teilnehmen", "Take part", "Participer", "Partecipa")}
          </Button>
          {joined && (
            <Button size="sm" variant="ghost" onClick={() => void onLeave()} disabled={busy}>
              {t("Teilnahme beenden", "Leave", "Quitter", "Esci")}
            </Button>
          )}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("An der Rangliste teilnehmen", "Take part in the leaderboard", "Participer au classement", "Partecipa alla classifica")}</DialogTitle>
            <DialogDescription>
              {t(
                "Alle Spielenden dieser Installation sehen dann deinen Anzeigenamen, deine Punkte, deinen Rang und deine Runden. Du kannst die Teilnahme jederzeit beenden; dein Eintrag wird dann gelöscht.",
                "All players of this installation will then see your display name, points, level and rounds. You can leave at any time; your entry is then deleted.",
                "Tous les joueurs de cette installation verront alors ton nom affiché, tes points, ton niveau et tes manches. Tu peux quitter à tout moment ; ton entrée est alors supprimée.",
                "Tutti i giocatori di questa installazione vedranno il tuo nome visualizzato, i punti, il livello e i round. Puoi uscire in qualsiasi momento; la tua voce viene eliminata.",
              )}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <Label htmlFor="alias">{t("Anzeigename in der Rangliste", "Display name on the leaderboard", "Nom affiché dans le classement", "Nome visualizzato in classifica")}</Label>
              <Input id="alias" className="mt-1" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
              <p className="mt-1 text-xs text-muted-foreground">
                {t("Dein Name oder ein frei gewählter Spielername.", "Your name or a player name of your choice.", "Ton nom ou un pseudo de ton choix.", "Il tuo nome o un nome di gioco a scelta.")}
              </p>
            </div>
            <label className="flex items-start gap-2 text-sm">
              <Checkbox checked={agree} onCheckedChange={(v) => setAgree(v === true)} className="mt-0.5" />
              <span>{t("Ich stimme der Anzeige in der Rangliste zu.", "I agree to be shown on the leaderboard.", "J'accepte d'apparaître dans le classement.", "Acconsento a comparire in classifica.")}</span>
            </label>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t("Abbrechen", "Cancel", "Annuler", "Annulla")}
            </Button>
            <Button onClick={() => void onSave()} disabled={!agree || !name.trim() || busy}>
              {t("Speichern", "Save", "Enregistrer", "Salva")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
