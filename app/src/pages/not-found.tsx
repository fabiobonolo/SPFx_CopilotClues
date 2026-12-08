import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export function NotFoundPage() {
  const t = useT();
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 py-24">
      <h1 className="text-2xl font-semibold tracking-tight">
        {t("Seite nicht gefunden", "Page not found", "Page introuvable", "Pagina non trovata")}
      </h1>
      <p className="text-muted-foreground">
        {t("Diese Seite gibt es nicht.", "That page doesn't exist.", "Cette page n'existe pas.", "Questa pagina non esiste.")}
      </p>
      <Button asChild>
        <Link to="/">{t("Zur Startseite", "Go home", "Retour à l'accueil", "Torna alla pagina iniziale")}</Link>
      </Button>
    </div>
  );
}

export default NotFoundPage;
