import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useThemeStore } from "@/lib/theme";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Umschalter oben rechts zwischen Dark Mode (Deep Ink) und Light Mode (Weiss). */
export function ThemeToggle() {
  const mode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);
  const t = useT();
  const light = mode === "light";
  return (
    <label
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-input px-2.5 py-1"
      title={t("Light Mode / Dark Mode", "Light mode / Dark mode", "Mode clair / Mode sombre", "Modalità chiara / scura")}
    >
      <Moon className={cn("size-4 transition-colors", light ? "text-muted-foreground" : "text-brand-lime")} aria-hidden="true" />
      <Switch
        checked={light}
        onCheckedChange={(v) => setMode(v ? "light" : "dark")}
        aria-label={t("Light Mode", "Light mode", "Mode clair", "Modalità chiara")}
        className="data-[state=unchecked]:bg-brand-cyan/50"
      />
      <Sun className={cn("size-4 transition-colors", light ? "text-brand-lime" : "text-muted-foreground")} aria-hidden="true" />
    </label>
  );
}
