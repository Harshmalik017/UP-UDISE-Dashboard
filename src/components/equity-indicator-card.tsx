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
  fiveColumns = false,
}: {
  Icon: LucideIcon;
  title: string;
  tone: EquityTone;
  meta: string;
  branches: EquityBranch[];
  fiveColumns?: boolean;
}) {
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
      <ul
        className={`equity-branches${fiveColumns ? " equity-branches--five" : ""}`}
      >
        {branches.map((branch) => (
          <li
            key={branch.title}
            className={`equity-branch equity-tone-${branch.tone ?? tone}`}
          >
            <div className="equity-branch-head">
              <span
                className="equity-icon equity-icon--small"
                aria-hidden="true"
              >
                <branch.Icon size={16} />
              </span>
              <h5>{branch.title}</h5>
              {branch.period && (
                <span className="period-pill">{branch.period}</span>
              )}
            </div>
            <dl className="equity-metrics">
              {branch.metrics.map(
                ({ label, value, Icon: MetricIcon, gender, average }) => (
                  <div
                    key={label}
                    className={[
                      gender && `equity-metric--${gender}`,
                      average && "equity-metric--average",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <dt>
                      {MetricIcon && (
                        <MetricIcon size={13} aria-hidden="true" />
                      )}
                      {label}
                    </dt>
                    <dd>{value}</dd>
                  </div>
                ),
              )}
            </dl>
          </li>
        ))}
      </ul>
    </article>
  );
}
