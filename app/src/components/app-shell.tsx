import { useEffect, type MouseEvent } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import { AppMark } from "@/components/brand";
import { routes } from "@/routes";
import { useIsAdmin, useProgressStore } from "@/lib/progress";
import { useRoundStore } from "@/lib/round";
import { levelInfo } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import { useConfirm } from "@/hooks/use-confirm";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { useThemeStore } from "@/lib/theme";
import { useInstallStore } from "@/lib/installation";
import { schedulePublish, useConsentStore } from "@/lib/leaderboard-consent";
import { fmtNum, useLang, useT } from "@/lib/i18n";

export function AppShell() {
  const { pathname } = useLocation();
  const attempts = useProgressStore((s) => s.data.attempts);
  const roundActive = useRoundStore((s) => !!s.round && !s.round.finished);
  const level = levelInfo(attempts);
  const isAdmin = useIsAdmin();
  const identity = useProgressStore((s) => s.identity);
  const init = useProgressStore((s) => s.init);
  useEffect(() => {
    void init();
  }, [init]);
  const navigate = useNavigate();
  const confirm = useConfirm();
  const abandon = useRoundStore((s) => s.abandon);
  const hasRound = useRoundStore((s) => !!s.round);
  const t = useT();
  const lang = useLang();
  const themeMode = useThemeStore((s) => s.mode);
  const leaderboardEnabled = useInstallStore((s) => s.settings.leaderboardEnabled);
  // Eigenen Ranglisten-Eintrag (nur mit Zustimmung) nach neuen Spielständen aktualisieren.
  const played = useProgressStore((s) => s.data.attempts.length + s.data.rounds.length);
  const consentLoaded = useConsentStore((s) => s.loaded);
  const loadConsent = useConsentStore((s) => s.load);
  useEffect(() => {
    if (identity && !consentLoaded) void loadConsent().catch(() => undefined);
  }, [identity, consentLoaded, loadConsent]);
  useEffect(() => {
    if (played > 0) schedulePublish();
  }, [played]);

  /** Logo führt immer zur Startseite mit der Rollenauswahl, auch aus einer laufenden oder beendeten Runde. */
  async function goHome(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (roundActive) {
      const ok = await confirm({
        title: t("Zur Startseite zurückkehren?", "Return to the start page?", "Revenir à l'accueil ?", "Tornare alla pagina iniziale?"),
        description: t(
          "Die laufende Runde wird abgebrochen. Bereits abgeschlossene Herausforderungen bleiben im Kompetenzprofil, die aktuelle Herausforderung wird nicht gewertet.",
          "The current round will be abandoned. Completed challenges stay in your skills profile; the current challenge is not scored.",
          "La manche en cours sera abandonnée. Les défis terminés restent dans ton profil de compétences ; le défi en cours n'est pas comptabilisé.",
          "Il round in corso verrà interrotto. Le sfide completate restano nel profilo delle competenze; la sfida in corso non viene conteggiata.",
        ),
        confirmLabel: t("Runde abbrechen", "Abandon round", "Abandonner la manche", "Interrompi il round"),
        cancelLabel: t("Weiterspielen", "Keep playing", "Continuer", "Continua a giocare"),
        destructive: true,
      });
      if (!ok) return;
    }
    if (hasRound) abandon();
    navigate("/");
    window.scrollTo({ top: 0 });
  }
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#work"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t("Zum Inhalt springen", "Skip to content", "Aller au contenu", "Vai al contenuto")}
      </a>
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-2.5 lg:flex-nowrap lg:px-8">
          <Link
            to="/"
            onClick={goHome}
            aria-label={`Copilot Clues: Who am AI? – ${t("zur Startseite", "to the start page", "vers l'accueil", "alla pagina iniziale")}`}
            title={t("Zur Startseite", "To the start page", "Vers l'accueil", "Alla pagina iniziale")}
            className="flex items-center gap-2.5 rounded-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <AppMark />
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-brand-navy">Copilot Clues</span>
              <span className="block text-xs font-semibold text-brand-magenta">Who am AI?</span>
            </span>
          </Link>
          <nav aria-label={t("Hauptnavigation", "Main navigation", "Navigation principale", "Navigazione principale")} className="order-3 w-full lg:order-none lg:min-w-0 lg:flex-1">
            <ul className="flex gap-1 overflow-x-auto lg:justify-center lg:gap-2">
              {routes
                .filter((r) => r.label && (!r.adminOnly || isAdmin) && (r.path !== "/rangliste" || leaderboardEnabled || isAdmin))
                .map((r) => {
                  const Icon = r.icon;
                  return (
                    <li key={r.path}>
                      <NavLink
                        to={r.path}
                        end={r.path === "/"}
                        className={({ isActive }) =>
                          cn(
                            "relative flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                            isActive ? "bg-accent text-foreground after:absolute after:inset-x-3 after:-bottom-[11px] after:h-0.5 after:bg-primary" : "hover:bg-accent",
                          )
                        }
                      >
                        {Icon && <Icon className="size-4" aria-hidden="true" />}
                        {r.label && t(r.label)}
                        {r.path === "/" && roundActive && (
                          <span className="ml-0.5 rounded-full bg-brand-magenta px-1.5 text-[10px] font-semibold text-brand-magenta-foreground">
                            {t("Runde läuft", "Round in progress", "Manche en cours", "Round in corso")}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
            </ul>
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-2 text-sm">
            {identity && (
              <span className="hidden items-center gap-1.5 md:inline-flex" title={isAdmin ? t("Admin-Sicht", "Admin view", "Vue admin", "Vista admin") : t("Spieler-Sicht", "Player view", "Vue joueur", "Vista giocatore")}>
                {isAdmin && <ShieldCheck className="size-4 text-brand-magenta" aria-hidden="true" />}
                <span className="max-w-40 truncate font-medium">{identity.name}</span>
                <span className="sr-only">{isAdmin ? "(Admin)" : `(${t("Spieler", "Player", "Joueur", "Giocatore")})`}</span>
              </span>
            )}
            <span className="rounded-full border border-brand-lime/60 px-3 py-1 font-medium text-brand-lime">
              {t("Rang {n}", "Level {n}", "Niveau {n}", "Livello {n}", { n: level.index + 1 })} · {t(level.level.name)}
            </span>
            <span className="hidden font-semibold tabular-nums text-brand-cyan sm:inline">
              {fmtNum(level.xp, lang)} {t("Punkte", "XP", "XP", "XP")}
            </span>
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="flex-1"
        >
          <Outlet />
        </motion.div>
      </main>
      <Toaster theme={themeMode} />
    </div>
  );
}

export default AppShell;
