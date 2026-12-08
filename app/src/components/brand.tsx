import { cn } from "@/lib/utils";

/** Dezenter Glow im Stil des Brand System 2026 (Lime als Fokus, Cyan als Daten). Nur hinter Key Visuals. */
export function BrandGlow({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      <div className="absolute left-[30%] top-[18%] size-[44%] rounded-full bg-brand-lime opacity-20 blur-3xl" />
      <div className="absolute left-[48%] top-[42%] size-[40%] rounded-full bg-brand-cyan opacity-20 blur-3xl" />
    </div>
  );
}

/** Kleiner Pfeil-Marker für Hinweise. */
export function ClueArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 14" aria-hidden="true" className={cn("size-4 shrink-0 text-brand-magenta", className)}>
      <path d="M0 3.5h8V0l8 7-8 7v-3.5H0z" fill="currentColor" />
    </svg>
  );
}

/** Bildmarke der App: Fragezeichen-Blase in Signature Lime mit Cyan-Signalpunkt. */
export function AppMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-9", className)}>
      <path d="M20 3a17 17 0 1 0 9.6 31l6.4 2.4-2.2-6.3A17 17 0 0 0 20 3z" fill="#C7EC5F" />
      <path
        d="M15.5 15.5a4.6 4.6 0 0 1 9 1.2c0 3.2-4.5 3.6-4.5 6.6"
        fill="none"
        stroke="#112D40"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="20" cy="28.2" r="2" fill="#112D40" />
      <circle cx="32" cy="8" r="3.2" fill="#35B8D4" />
    </svg>
  );
}
