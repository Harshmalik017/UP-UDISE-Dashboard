import type { EquityPlanningIndicator } from "@/lib/equity-bottom-ten";
import { equitySourceValue as sourceValue } from "@/lib/equity-value";

type Props = {
  indicator: Pick<
    EquityPlanningIndicator,
    "upValue" | "unit" | "indiaBenchmark"
  >;
  compact?: boolean;
  district?: { name: string; value: number | string | null };
};

export function EquityBenchmarkPills({
  indicator,
  compact = false,
  district,
}: Props) {
  return (
    <div
      className={`equity-benchmark-pills${compact ? " equity-focus-value-row" : ""}`}
    >
      {district && (
        <p className="equity-district-pill" title={`${district.name} value`}>
          <strong>District</strong>{" "}
          {sourceValue(district.value, indicator.unit)}
        </p>
      )}
      <p className="equity-up-pill">
        <strong>UP</strong> {sourceValue(indicator.upValue, indicator.unit)}
      </p>
      <EquityIndiaPill indicator={indicator} />
    </div>
  );
}

export function EquityIndiaPill({ indicator }: Pick<Props, "indicator">) {
  const { indiaBenchmark } = indicator;
  return (
    <p
      className="equity-india-pill"
      title={
        indiaBenchmark
          ? `${indiaBenchmark.period}; ${indiaBenchmark.sourceWorkbook} ${indiaBenchmark.sourceCells.join(indiaBenchmark.calculation === "difference" ? " minus " : ", ")} (India total). ${indiaBenchmark.unitNote}`
          : "A matching India value has not yet been verified for this indicator."
      }
    >
      <svg className="equity-india-flag" viewBox="0 0 30 20" aria-hidden="true">
        <rect width="30" height="6.67" fill="#ff9933" />
        <rect y="6.67" width="30" height="6.66" fill="#fff" />
        <rect y="13.33" width="30" height="6.67" fill="#138808" />
        <circle
          cx="15"
          cy="10"
          r="2.15"
          fill="none"
          stroke="#000080"
          strokeWidth="0.7"
        />
        <path
          d="M15 7.85v4.3m-2.15-2.15h4.3m-3.67-1.52 3.04 3.04m0-3.04-3.04 3.04"
          fill="none"
          stroke="#000080"
          strokeWidth="0.45"
        />
      </svg>
      <strong>INDIA</strong>{" "}
      {indiaBenchmark
        ? sourceValue(indiaBenchmark.value, indicator.unit)
        : "Unavailable"}
    </p>
  );
}
