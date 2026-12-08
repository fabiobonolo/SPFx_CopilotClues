import { useState } from "react";
import { Ban, Bot, GraduationCap, type LucideIcon } from "lucide-react";
import type { LogoKey, OptionSymbol, ProductLogo } from "@/data/logos";
import { LOGOS, logoFor, symbolFor } from "@/data/logos";
import { cn } from "@/lib/utils";
import { m, useT, type Msg } from "@/lib/i18n";

// Logos stehen frei, ohne Hintergrundkachel.
const TILE = "inline-flex shrink-0 items-center justify-center";

/** Produktlogo ohne Hintergrund; blendet sich aus, falls die Bilddatei fehlt. */
export function ToolLogo({
  logo,
  className,
  decorative = true,
}: {
  logo: ProductLogo | null;
  className?: string;
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!logo || failed) return null;
  return (
    <span className={cn(TILE, className)} title={logo.name}>
      <img
        src={logo.src}
        alt={decorative ? "" : logo.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        className="size-full object-contain"
      />
    </span>
  );
}

const SYMBOLS: Record<OptionSymbol, { icon: LucideIcon; label: Msg; tone: string }> = {
  agent: { icon: Bot, label: m("Bestehender Agent", "Existing agent", "Agent existant", "Agente esistente"), tone: "text-primary" },
  none: { icon: Ban, label: m("Ohne Copilot", "Without Copilot", "Sans Copilot", "Senza Copilot"), tone: "text-brand-navy" },
  enablement: { icon: GraduationCap, label: m("Befähigung", "Enablement", "Accompagnement", "Formazione"), tone: "text-brand-magenta" },
};

/** Logo für eine Antwortoption: Produktlogo oder, für Nicht-Produkte, ein neutrales Symbol. */
export function OptionLogo({ text, className }: { text: string; className?: string }) {
  const t = useT();
  const logo = logoFor(text);
  if (logo) return <ToolLogo logo={logo} className={cn("size-10", className)} />;
  const sym = symbolFor(text);
  if (!sym) return null;
  const { icon: Icon, label, tone } = SYMBOLS[sym];
  return (
    <span className={cn(TILE, "size-10 p-0.5", className)} title={t(label)} aria-hidden="true">
      <Icon className={cn("size-full", tone)} strokeWidth={1.75} />
    </span>
  );
}

/** Logo zum Produkt einer Frage (korrekte Antwort zuerst, sonst Produktfeld). */
export function QuestionLogo({
  answer,
  product,
  className,
  decorative = true,
}: {
  answer: string;
  product: string;
  className?: string;
  decorative?: boolean;
}) {
  return <ToolLogo logo={logoFor(answer) ?? logoFor(product)} className={className} decorative={decorative} />;
}

export function LogoStrip({ keys, className, size = "size-6" }: { keys: LogoKey[]; className?: string; size?: string }) {
  return (
    <span className={cn("flex flex-wrap gap-1.5", className)} aria-hidden="true">
      {keys.map((k) => (
        <ToolLogo key={k} logo={LOGOS[k]} className={size} />
      ))}
    </span>
  );
}
