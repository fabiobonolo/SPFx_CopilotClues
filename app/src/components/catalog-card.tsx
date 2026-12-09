import { useState } from "react";
import { ClipboardCopy, Download, Library, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { catalogMeta, exportApproved, useCatalogStore } from "@/data/catalog";
import type { Question } from "@/data/questions";
import { useProgressStore } from "@/lib/progress";
import { useT } from "@/lib/i18n";

/** Übersicht über die Erweiterung des Fragekatalogs aus der Liste «CopilotClues-Fragenkatalog». */
export function CatalogCard({ questions }: { questions: Question[] }) {
  const t = useT();
  const listAvailable = useCatalogStore((s) => s.listAvailable);
  const rows = useCatalogStore((s) => s.rows);
  const issues = useCatalogStore((s) => s.issues);
  const reloadCatalog = useProgressStore((s) => s.reloadCatalog);
  const [busy, setBusy] = useState(false);

  const fromList = questions.filter((q) => catalogMeta(q.id).origin === "list");
  const open = fromList.filter((q) => q.status === "draft" || q.status === "review").length;
  const approved = fromList.filter((q) => q.status === "approved").length;

  async function reload() {
    setBusy(true);
    try {
      await reloadCatalog();
      toast.success(t("Fragenkatalog neu geladen", "Question catalog reloaded", "Catalogue rechargé", "Catalogo ricaricato"));
    } finally {
      setBusy(false);
    }
  }

  function exportJson(): string | null {
    const entries = exportApproved(questions);
    if (entries.length === 0) {
      toast.info(
        t(
          "Noch keine freigegebenen Fragen aus der Liste zum Exportieren.",
          "No approved questions from the list to export yet.",
          "Aucune question validée de la liste à exporter pour l'instant.",
          "Nessuna domanda approvata dell'elenco da esportare per ora.",
        ),
      );
      return null;
    }
    return `${JSON.stringify(entries, null, 2)}\n`;
  }

  function download() {
    const json = exportJson();
    if (!json) return;
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "community-questions.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  async function copy() {
    const json = exportJson();
    if (!json) return;
    try {
      await navigator.clipboard.writeText(json);
      toast.success(t("In die Zwischenablage kopiert", "Copied to the clipboard", "Copié dans le presse-papiers", "Copiato negli appunti"));
    } catch {
      toast.error(
        t(
          "Kopieren nicht möglich – bitte «Exportieren» verwenden.",
          "Copying is not possible – please use “Export”.",
          "Copie impossible – utilise « Exporter ».",
          "Impossibile copiare: usa «Esporta».",
        ),
      );
    }
  }

  return (
    <section aria-labelledby="catalog-card-title" className="rounded-2xl border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 max-w-3xl">
          <h2 id="catalog-card-title" className="flex items-center gap-2 font-semibold text-brand-navy">
            <Library className="size-4 text-brand-magenta" aria-hidden="true" />
            {t("Erweiterung des Fragekatalogs", "Question catalog extension", "Extension du catalogue", "Estensione del catalogo")}
          </h2>
          <p className="mt-1 text-sm leading-relaxed">
            {t(
              "Neue Fragen und Neufassungen aus der Liste «CopilotClues-Fragenkatalog» – zum Beispiel von der optionalen monatlichen Automatisierung. Sie erscheinen hier als Entwurf und kommen erst nach deiner Freigabe ins Spiel. Eine freigegebene Neufassung ersetzt die alte Frage.",
              "New questions and revisions from the list “CopilotClues-Fragenkatalog” – for example from the optional monthly automation. They appear here as drafts and only go live after you approve them. An approved revision replaces the old question.",
              "Nouvelles questions et révisions issues de la liste « CopilotClues-Fragenkatalog » – par exemple de l'automatisation mensuelle optionnelle. Elles apparaissent ici comme brouillons et n'entrent dans le jeu qu'après ta validation. Une révision validée remplace l'ancienne question.",
              "Nuove domande e revisioni dall'elenco «CopilotClues-Fragenkatalog», ad esempio dall'automazione mensile facoltativa. Compaiono qui come bozze ed entrano nel gioco solo dopo la tua approvazione. Una revisione approvata sostituisce la domanda precedente.",
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => void reload()} disabled={busy}>
            <RefreshCw aria-hidden="true" />
            {t("Neu laden", "Reload", "Recharger", "Ricarica")}
          </Button>
          <Button size="sm" variant="outline" onClick={download} disabled={approved === 0}>
            <Download aria-hidden="true" />
            {t("Freigegebene exportieren", "Export approved", "Exporter les validées", "Esporta approvate")}
          </Button>
          <Button size="sm" variant="outline" onClick={() => void copy()} disabled={approved === 0}>
            <ClipboardCopy aria-hidden="true" />
            {t("Kopieren", "Copy", "Copier", "Copia")}
          </Button>
        </div>
      </div>

      {listAvailable === false ? (
        <p role="status" className="mt-3 rounded-xl border border-amber-700 px-3 py-2 text-sm font-medium text-amber-800 dark:border-amber-400 dark:text-amber-300">
          {t(
            "Die Liste «CopilotClues-Fragenkatalog» fehlt noch. Lege sie unter Einstellungen → «Einrichtung erneut ausführen» an. Bis dahin läuft das Spiel mit dem Grundkatalog.",
            "The list “CopilotClues-Fragenkatalog” is still missing. Create it under Settings → “Run setup again”. Until then, the game uses the base catalog.",
            "La liste « CopilotClues-Fragenkatalog » manque encore. Crée-la sous Paramètres → « Relancer la configuration ». En attendant, le jeu utilise le catalogue de base.",
            "L'elenco «CopilotClues-Fragenkatalog» manca ancora. Crealo in Impostazioni → «Ripeti configurazione». Fino ad allora il gioco usa il catalogo di base.",
          )}
        </p>
      ) : (
        <dl className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div>
            <dt>{t("Zeilen in der Liste", "Rows in the list", "Lignes dans la liste", "Righe nell'elenco")}</dt>
            <dd className="text-xl font-bold tabular-nums text-brand-navy">{rows}</dd>
          </div>
          <div>
            <dt>{t("Offen zur Freigabe", "Awaiting approval", "En attente de validation", "In attesa di approvazione")}</dt>
            <dd className="text-xl font-bold tabular-nums text-brand-navy">{open}</dd>
          </div>
          <div>
            <dt>{t("Freigegeben", "Approved", "Validées", "Approvate")}</dt>
            <dd className="text-xl font-bold tabular-nums text-brand-navy">{approved}</dd>
          </div>
          <div>
            <dt>{t("Fehlerhaft", "Invalid", "Invalides", "Non valide")}</dt>
            <dd className="text-xl font-bold tabular-nums text-brand-navy">{issues.length}</dd>
          </div>
        </dl>
      )}

      {issues.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-medium">
            {t(
              "{n} Einträge können nicht gelesen werden – Details",
              "{n} entries cannot be read – details",
              "{n} entrées illisibles – détails",
              "{n} voci non leggibili – dettagli",
              { n: issues.length },
            )}
          </summary>
          <ul className="mt-2 space-y-1">
            {issues.map((i) => (
              <li key={`${i.id}-${i.rowId ?? ""}`}>
                <span className="font-mono text-xs">{i.id}</span>
                {i.rowId !== undefined && <span className="text-xs"> (#{i.rowId})</span>}: {i.error}
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
