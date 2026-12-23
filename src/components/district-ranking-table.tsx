import { useEffect, useRef } from "react";
import { TriangleAlert } from "lucide-react";
import { EquityBenchmarkPills } from "@/components/equity-benchmark-pills";
import type { EquityPlanningIndicator } from "@/lib/equity-bottom-ten";
import { equityIndicatorMap, isDarkShade } from "@/lib/equity-indicator-map";
import { equitySourceValue } from "@/lib/equity-value";

type DistrictValue = {
  district_id: string;
  canonical_label: string;
  value: number | string | null;
};

export function DistrictRankingTable({
  indicator,
  rows,
  scale,
}: {
  indicator: EquityPlanningIndicator;
  rows: DistrictValue[];
  scale: ReturnType<typeof equityIndicatorMap>;
}) {
  const rankingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ranking = rankingRef.current;
    const overlay = ranking?.parentElement;
    const heading = ranking?.querySelector<HTMLElement>(
      ".equity-bottom-ten-heading",
    );
    const columns = ranking?.querySelector<HTMLElement>("thead");
    if (!ranking || !overlay || !heading || !columns) {
      throw new Error("District ranking layout is unavailable.");
    }

    const updateHeight = () => {
      const bounds = overlay.getBoundingClientRect();
      const stickyTop = Number.parseFloat(getComputedStyle(ranking).top);
      const minimum = Math.min(
        bounds.height,
        heading.offsetHeight + columns.offsetHeight + 48,
      );
      const height = Math.max(
        minimum,
        Math.min(bounds.height, bounds.bottom - stickyTop),
      );
      ranking.style.height = `${height}px`;
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(overlay);
    observer.observe(heading);
    window.addEventListener("scroll", updateHeight, { passive: true });
    updateHeight();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHeight);
    };
  }, []);

  const rankedIds = new Set(
    scale.rankedDistricts.map(({ district_id }) => district_id),
  );
  const remaining = rows
    .filter(({ district_id }) => !rankedIds.has(district_id))
    .sort((a, b) => a.canonical_label.localeCompare(b.canonical_label, "en"));
  const entries = [
    ...scale.rankedDistricts.map((district, index) => ({
      ...district,
      rank: index + 1,
    })),
    ...remaining.map((district) => ({ ...district, rank: null })),
  ];

  return (
    <section
      ref={rankingRef}
      className="stack equity-bottom-ten-ranking"
      aria-labelledby="district-ranking-title"
    >
      <div className="equity-card-heading equity-bottom-ten-heading">
        <h3 id="district-ranking-title">{indicator.title}</h3>
        <div className="equity-bottom-ten-pills">
          <p
            className="source-pill"
            title={`Equity analysis: Bottom10_Lists row ${indicator.sourceRow}; values: ${indicator.sourceSheet}. Cached secondary-source values; units inferred from source headings, not all independently reconciled.`}
          >
            <strong>Source: {indicator.sourceLabel} · inferred units</strong>
            <span className="sr-only">
              {" "}
              Units are inferred from source headings; values are cached
              secondary-source values and not all independently reconciled.
            </span>
          </p>
          <p className="equity-caution-pill">
            <TriangleAlert size={18} aria-hidden="true" />
            <strong>Worse when:</strong> {indicator.worseWhen}
          </p>
          <EquityBenchmarkPills indicator={indicator} />
        </div>
      </div>
      <div
        className="table-scroll"
        role="region"
        aria-labelledby="district-ranking-title"
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th scope="col">Rank</th>
              <th scope="col">District</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(({ district_id, canonical_label, value, rank }) => (
              <tr
                key={district_id}
                style={{
                  backgroundColor: scale.colour(value) ?? undefined,
                  color: isDarkShade(scale.colour(value))
                    ? "var(--palette-surface)"
                    : "var(--palette-text-primary)",
                }}
              >
                <td>{rank ?? <span aria-label="Not ranked">—</span>}</td>
                <th scope="row">{canonical_label}</th>
                <td>{equitySourceValue(value, indicator.unit)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
