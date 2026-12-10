import type { LucideIcon } from "lucide-react";

export type EquityTone =
  "blue" | "teal" | "violet" | "amber" | "rose" | "green";

export type EquityMetric = {
  label: string;
  value: string;
  Icon?: LucideIcon;
  gender?: "male" | "female";
  average?: boolean;
};

export type EquityBranch = {
  title: string;
  Icon: LucideIcon;
  tone?: EquityTone;
  period?: string;
  metrics: EquityMetric[];
};

export function EquityIndicatorCard({
  Icon,
  title,
  tone,
  meta,
  branches,
}: {
  Icon: LucideIcon;
  title: string;
  tone: EquityTone;
  meta: string;
  branches: EquityBranch[];
}) {
  const metrics = branches.flatMap((branch) => branch.metrics);
  const labels = [...new Set(metrics.map((metric) => metric.label))];
  const totalCount = (label: string) =>
    label.split(" / ").filter((part) => /^total(?: avg\.)?$/i.test(part))
      .length;
  labels.sort((a, b) => totalCount(a) - totalCount(b));
  const orderedBranches = [...branches].sort(
    (a, b) => Number(a.title === "Total") - Number(b.title === "Total"),
  );

  return (
    <article className={`equity-card equity-tone-${tone}`}>
      <header className="equity-card-head">
        <span className="equity-icon" aria-hidden="true">
          <Icon size={22} />
        </span>
        <div>
          <h4>{title}</h4>
          <p>{meta}</p>
        </div>
      </header>
      <div
        className="table-scroll equity-table-scroll"
        role="region"
        aria-label={`${title} data`}
        tabIndex={0}
      >
        <table className="equity-table">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              <th scope="col">Category</th>
              {labels.map((label) => {
                const MetricIcon = metrics.find(
                  (metric) => metric.label === label && metric.Icon,
                )?.Icon;
                return (
                  <th scope="col" key={label}>
                    <span className="equity-table-category">
                      {MetricIcon && (
                        <MetricIcon size={13} aria-hidden="true" />
                      )}
                      {label}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {orderedBranches.map((branch) => (
              <tr
                key={branch.title}
                className={`equity-tone-${branch.tone ?? tone}`}
              >
                <th scope="row">
                  <span className="equity-table-category">
                    <branch.Icon size={16} aria-hidden="true" />
                    <span>
                      {branch.title}
                      {branch.period && <small>{branch.period}</small>}
                    </span>
                  </span>
                </th>
                {labels.map((label) => {
                  const metric = branch.metrics.find(
                    (item) => item.label === label,
                  );
                  return (
                    <td
                      key={label}
                      className={[
                        metric?.gender && `equity-metric--${metric.gender}`,
                        metric?.average && "equity-metric--average",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {metric ? metric.value : "Not reported"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
