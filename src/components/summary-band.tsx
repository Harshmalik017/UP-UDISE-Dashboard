import {
  School,
  Users,
  GraduationCap,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Droplets,
  Zap,
  BarChart3,
} from "lucide-react";
import { getSummaryMetrics } from "@/lib/summary-metrics";
import { IndicatorKpiCard } from "./indicator-kpi-card";

const STAT_ICONS = {
  schools: School,
  teachers: Users,
  students: GraduationCap,
} as const;

const INDICATOR_ICONS = {
  ger: TrendingUp,
  dropout: TrendingDown,
  transition: ArrowRightLeft,
  ptr: Users,
  water: Droplets,
  electricity: Zap,
} as const;

export function SummaryBand({
  areaId,
  areaLabel,
  districtCount,
}: {
  areaId: string;
  areaLabel: string;
  districtCount?: number;
}) {
  const { stats, indicators } = getSummaryMetrics(areaId);

  return (
    <div className="stack">
      <section className="summary-band" aria-label={`${areaLabel} summary`}>
        <div className="summary-band-header">
          <div>
            <h2>{areaLabel}</h2>
            <p className="summary-band-sub">
              Showing verified results · UDISE+ 2025-26
              {districtCount !== undefined
                ? ` · ${districtCount} districts`
                : ""}
            </p>
          </div>
          <span className="period-pill">2025-26</span>
        </div>

        <div className="summary-cards-grid">
          {stats.map((stat) => {
            const Icon =
              STAT_ICONS[stat.id as keyof typeof STAT_ICONS] ?? BarChart3;
            return (
              <article className="summary-stat-card" key={stat.id}>
                <div>
                  <h3 className="summary-stat-title">
                    <Icon size={18} aria-hidden="true" /> {stat.title}
                  </h3>
                  <p className="summary-stat-value">{stat.value}</p>
                </div>
                <dl className="summary-substats">
                  {stat.substats.map((sub) => (
                    <div key={sub.label}>
                      <dt>{sub.label}</dt>
                      <dd>{sub.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-label="Key education indicators" className="stack">
        <h2 className="!m-0 border-l-4 border-orange-700 pl-3 !text-xl !font-bold text-orange-950">
          Key education indicators
        </h2>
        <div className="key-indicators-grid">
          {indicators.map((item) => {
            const Icon =
              INDICATOR_ICONS[item.id as keyof typeof INDICATOR_ICONS] ??
              BarChart3;
            return <IndicatorKpiCard key={item.id} Icon={Icon} {...item} />;
          })}
        </div>
      </section>
    </div>
  );
}
