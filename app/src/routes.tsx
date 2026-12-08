import type { ReactElement } from "react";
import { Gamepad2, Radar, ListChecks, Trophy, type LucideIcon } from "lucide-react";
import { HomePage } from "@/pages/home";
import { ProfilePage } from "@/pages/profile";
import { LeaderboardPage } from "@/pages/leaderboard";
import { RegistryPage } from "@/pages/admin-panels";
import { m, type Msg } from "@/lib/i18n";

export interface AppRoute {
  /** "/" is the index route; others are paths under the shell. */
  path: string;
  element: ReactElement;
  label?: Msg;
  icon?: LucideIcon;
  /** Nur für Admins sichtbar und zugänglich. */
  adminOnly?: boolean;
}

// Single source of truth for routes (router + navigation).
export const routes: AppRoute[] = [
  { path: "/", element: <HomePage />, label: m("Spielen", "Play", "Jouer", "Gioca"), icon: Gamepad2 },
  { path: "/profil", element: <ProfilePage />, label: m("Kompetenzprofil", "Skills profile", "Profil de compétences", "Profilo competenze"), icon: Radar },
  { path: "/rangliste", element: <LeaderboardPage />, label: m("Rangliste", "Leaderboard", "Classement", "Classifica"), icon: Trophy },
  { path: "/registry", element: <RegistryPage />, label: m("Verwaltung", "Admin", "Administration", "Amministrazione"), icon: ListChecks, adminOnly: true },
];
