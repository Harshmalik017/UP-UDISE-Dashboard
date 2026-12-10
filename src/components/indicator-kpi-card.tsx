import type { LucideIcon } from "lucide-react";
import type { IndicatorKpi } from "@/lib/summary-metrics";

export function IndicatorKpiCard({
  Icon,
  title,
  period,
  pairs,
  featured,
  note,
}: Omit<IndicatorKpi, "id"> & { Icon: LucideIcon }) {
  return (
    <article
      className={
        featured
          ? "indicator-kpi-card indicator-kpi-card--featured"
          : "indicator-kpi-card"
      }
    >
      <div className="indicator-kpi-head">
        <h3>
          <Icon size={17} aria-hidden="true" /> {title}
        </h3>
        <span className="period-pill">{period}</span>
      </div>
      <dl className="indicator-kpi-pairs">
        {pairs.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="indicator-kpi-sub">{note}</p>}
    </article>
  );
}
