import { useId } from "react";
import type { SkillStat } from "@/lib/scoring";
import { percent } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import { pick, translator, useT, type Lang } from "@/lib/i18n";

const PAD = 90;

/** Skill Radar über die sieben Kompetenzen. Werte = Anteil korrekt gelöster Challenges. */
export function SkillRadar({
  stats,
  size = 340,
  className,
  summary,
}: {
  stats: SkillStat[];
  size?: number;
  className?: string;
  summary: string;
}) {
  const id = useId();
  const t = useT();
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.32;
  const n = stats.length;
  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i: number, v: number) => [cx + Math.cos(angle(i)) * r * v, cy + Math.sin(angle(i)) * r * v] as const;
  const poly = stats.map((s, i) => pt(i, s.ratio ?? 0).join(",")).join(" ");

  return (
    <svg
      viewBox={`${-PAD} 0 ${size + 2 * PAD} ${size}`}
      role="img"
      aria-labelledby={`${id}-t ${id}-d`}
      className={cn("h-auto w-full", className)}
    >
      <title id={`${id}-t`}>{t("Kompetenznetz", "Skill radar", "Radar des compétences", "Radar delle competenze")}</title>
      <desc id={`${id}-d`}>{summary}</desc>
      {[0.25, 0.5, 0.75, 1].map((ring) => (
        <polygon
          key={ring}
          points={stats.map((_, i) => pt(i, ring).join(",")).join(" ")}
          fill="none"
          className="stroke-border"
          strokeWidth={1}
        />
      ))}
      {stats.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} className="stroke-border" strokeWidth={1} />;
      })}
      <polygon points={poly} className="fill-primary/25 stroke-primary" strokeWidth={2.5} strokeLinejoin="round" />
      {stats.map((s, i) => {
        const [x, y] = pt(i, s.ratio ?? 0);
        return s.ratio === null ? null : <circle key={s.skill} cx={x} cy={y} r={4} className="fill-brand-magenta" />;
      })}
      {stats.map((s, i) => {
        const [x, y] = pt(i, 1.2);
        const anchor = Math.abs(x - cx) < 8 ? "middle" : x > cx ? "start" : "end";
        return (
          <g key={s.skill}>
            <text x={x} y={y} textAnchor={anchor} dominantBaseline="middle" className="fill-foreground text-[11px] font-medium">
              {t(s.label)}
            </text>
            <text x={x} y={y + 14} textAnchor={anchor} dominantBaseline="middle" className="fill-foreground text-[11px]">
              {percent(s.ratio)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function radarSummary(stats: SkillStat[], lang: Lang): string {
  const rated = stats.filter((s) => s.ratio !== null);
  if (!rated.length)
    return translator(lang)(
      "Noch keine Herausforderungen gespielt.",
      "No challenges played yet.",
      "Aucun défi joué pour l'instant.",
      "Nessuna sfida giocata finora.",
    );
  return stats.map((s) => `${pick(s.label, lang)}: ${percent(s.ratio)}`).join(", ");
}
