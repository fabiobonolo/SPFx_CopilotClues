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

/**
 * Bildmarke der App: KI-Sterne (Sparkles) ohne Hintergrundfläche.
 * Farbe über --app-mark: Signature Lime im Dark Mode, Deep Ink im Light Mode.
 */
export function AppMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("size-9 text-[var(--app-mark)]", className)}>
      <path fill="currentColor" d="M22.53 0.30 L22.76 0.37 L22.86 0.54 L23.21 2.95 L23.91 6.51 L24.51 8.68 L25.29 10.86 L26.85 13.96 L28.08 15.74 L29.27 17.13 L30.36 18.16 L32.06 19.42 L33.31 20.19 L35.32 21.19 L37.49 22.05 L39.51 22.67 L42.46 23.36 L44.39 23.69 L44.57 23.81 L44.65 24.04 L44.55 24.23 L44.39 24.30 L41.45 24.87 L38.97 25.48 L37.11 26.10 L35.32 26.80 L33.00 27.98 L31.44 28.98 L30.28 29.89 L28.77 31.41 L27.77 32.65 L26.84 34.04 L26.00 35.59 L25.13 37.53 L24.53 39.24 L23.98 41.18 L23.36 44.20 L22.86 47.46 L22.60 47.71 L22.37 47.62 L22.28 47.46 L21.84 44.51 L21.32 41.87 L20.60 39.24 L19.90 37.30 L18.97 35.28 L18.13 33.81 L17.35 32.65 L15.94 30.94 L14.46 29.59 L12.99 28.52 L11.83 27.82 L9.65 26.73 L7.64 25.95 L6.16 25.48 L3.37 24.80 L0.66 24.29 L0.50 24.04 L0.54 23.88 L0.74 23.72 L3.68 23.14 L6.16 22.52 L8.10 21.89 L10.20 21.03 L11.98 20.11 L13.76 18.95 L14.85 18.09 L16.02 16.98 L17.43 15.28 L18.44 13.73 L19.21 12.25 L20.07 10.24 L20.61 8.68 L21.24 6.44 L21.76 3.88 L22.28 0.54 L22.53 0.30Z M39.43 0.31 L39.51 0.29 L39.62 0.39 L40.03 2.56 L40.57 4.26 L41.10 5.35 L41.91 6.49 L42.92 7.38 L44.08 8.01 L45.48 8.55 L47.34 8.98 L47.52 9.07 L47.42 9.24 L45.32 9.75 L43.93 10.30 L42.77 10.97 L41.81 11.86 L40.96 13.11 L40.41 14.35 L39.95 15.97 L39.62 17.84 L39.51 17.95 L39.41 17.91 L39.34 17.76 L39.00 15.82 L38.52 14.19 L37.99 13.03 L37.03 11.71 L35.86 10.75 L34.70 10.13 L33.38 9.67 L31.60 9.25 L31.44 9.15 L31.52 9.03 L34.00 8.40 L35.40 7.78 L36.25 7.24 L37.19 6.36 L37.99 5.20 L38.53 4.03 L38.98 2.48 L39.34 0.47 L39.43 0.31Z M8.49 32.55 L8.58 32.57 L8.66 32.80 L8.95 34.20 L9.31 35.28 L9.80 36.21 L10.38 36.91 L11.05 37.48 L12.06 38.03 L12.83 38.33 L14.80 38.85 L14.69 38.96 L13.14 39.29 L12.06 39.67 L11.05 40.23 L10.30 40.87 L9.78 41.56 L9.33 42.42 L9.00 43.35 L8.65 45.04 L8.57 45.21 L8.49 45.21 L8.12 43.58 L7.73 42.42 L7.27 41.49 L6.63 40.73 L6.01 40.21 L5.00 39.67 L3.68 39.22 L2.37 38.95 L2.32 38.85 L3.76 38.48 L4.92 38.09 L6.09 37.47 L6.71 36.91 L7.36 36.06 L7.82 35.13 L8.12 34.20 L8.49 32.55Z" />
    </svg>
  );
}
