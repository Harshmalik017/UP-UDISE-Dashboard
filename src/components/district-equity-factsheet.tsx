import { ArrowDown, ArrowUp } from "lucide-react";
import { DistrictJump } from "@/components/district-jump";
import { EquityIndiaPill } from "@/components/equity-benchmark-pills";
import {
  equityParameterMatches,
  equityParameters,
  equityThemeIcons,
} from "@/components/equity-theme-icons";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { districts } from "@/lib/dashboard-data";
import { districtProfile } from "@/lib/district-profile";
import { loadDistrictEquityIndicators } from "@/lib/equity-bottom-ten";
import { equitySourceValue } from "@/lib/equity-value";
import { formatCount } from "@/lib/tab1";

export function DistrictEquityHeader({ districtId }: { districtId: string }) {
  const district = districtProfile(districtId);
  const map = loadApprovedDistrictMap();
  const shape = map?.find(({ id }) => id === districtId);
  let viewBox: string | undefined;
  if (map && !shape)
    throw new Error(`Missing district boundary: ${districtId}.`);
  if (shape) {
    const coordinates = shape.path.match(/-?\d+(?:\.\d+)?/g)!.map(Number);
    const xs = coordinates.filter((_, index) => index % 2 === 0);
    const ys = coordinates.filter((_, index) => index % 2 === 1);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    const width = Math.max(...xs) - minX;
    const height = Math.max(...ys) - minY;
    const padding = Math.max(width, height) * 0.06;
    viewBox = `${minX - padding} ${minY - padding} ${width + padding * 2} ${height + padding * 2}`;
  }
  return (
    <>
      <DistrictJump
        districts={districts}
        currentId={districtId}
        label="District"
        autoNavigate
      />
      <header className="panel district-equity-hero">
        <div>
          <div className="district-equity-label-row">
            <p className="equity-hero-label">District equity factsheet</p>
            <p
              className={`district-status-pill${district.aspirational ? " is-aspirational" : ""}`}
            >
              {district.aspirational
                ? "Aspirational district"
                : "Not an aspirational district"}
            </p>
          </div>
          <h1>{district.canonical_label}</h1>
          <p className="district-equity-location">Uttar Pradesh</p>
          <dl className="district-profile-details">
            <div>
              <dt>All schools</dt>
              <dd>{formatCount(district.allManagement.total)}</dd>
            </div>
            <div>
              <dt>State government schools</dt>
              <dd>{formatCount(district.stateGovernment.total)}</dd>
            </div>
          </dl>
        </div>
        <div className="district-outline">
          {shape ? (
            <svg
              viewBox={viewBox}
              role="img"
              aria-label={`${district.canonical_label} district outline; illustrative boundary`}
            >
              <path d={shape.path} fillRule="evenodd" />
            </svg>
          ) : (
            <p className="notice">District map unavailable.</p>
          )}
        </div>
      </header>
    </>
  );
}

export function DistrictEquityIndicators({
  districtId,
}: {
  districtId: string;
}) {
  const indicators = loadDistrictEquityIndicators(districtId);
  return (
    <section
      className="stack district-equity-parameters"
      aria-labelledby="district-equity-title"
    >
      <h2 id="district-equity-title">Equity parameters and indicators</h2>
      <nav
        className="district-parameter-links equity-hero-themes"
        aria-label="Factsheet parameters"
      >
        {equityParameters.map(({ displayTitle, icon }) => {
          const Icon = equityThemeIcons[icon];
          return (
            <a
              key={icon}
              href={`#parameter-${icon}`}
              className={`equity-theme-${icon}`}
            >
              <Icon size={20} aria-hidden="true" />
              {displayTitle}
            </a>
          );
        })}
      </nav>
      {equityParameters.map((parameter) => {
        const { displayTitle, icon } = parameter;
        const Icon = equityThemeIcons[icon];
        const entries = indicators.filter((entry) =>
          equityParameterMatches(parameter, entry),
        );
        return (
          <section
            key={icon}
            id={`parameter-${icon}`}
            className={`panel stack equity-headed-panel district-parameter-card equity-theme-${icon}`}
            aria-labelledby={`parameter-title-${icon}`}
          >
            <h2 id={`parameter-title-${icon}`} className="equity-card-heading">
              <Icon size={22} aria-hidden="true" /> {displayTitle}
              <span className="district-indicator-count">
                {entries.length} indicators
              </span>
            </h2>
            <div className="district-indicator-grid">
              {entries.map((indicator) => {
                const DirectionIcon =
                  indicator.worseWhen === "Higher" ? ArrowUp : ArrowDown;
                return (
                  <article
                    key={indicator.code}
                    className="district-indicator-card"
                    aria-labelledby={`indicator-${indicator.code}`}
                  >
                    <h3 id={`indicator-${indicator.code}`}>
                      {indicator.title}
                    </h3>
                    <div className="district-indicator-value-row">
                      <p className="district-indicator-value">
                        {equitySourceValue(indicator.value, indicator.unit)}
                      </p>
                      <div className="equity-benchmark-pills">
                        <p className="district-up-pill">
                          <span className="sr-only">Uttar Pradesh value: </span>
                          <span aria-hidden="true">UP</span>{" "}
                          {equitySourceValue(indicator.upValue, indicator.unit)}
                        </p>
                        <EquityIndiaPill indicator={indicator} />
                      </div>
                    </div>
                    <div className="district-indicator-pills">
                      <p
                        className="source-pill"
                        title={`Equity analysis: ${indicator.sourceSheet}!${indicator.value_cell}; Bottom10_Lists row ${indicator.sourceRow}. Unit: ${indicator.unit}, inferred from source heading.`}
                      >
                        <span className="sr-only">Source: </span>
                        {indicator.sourceLabel}
                      </p>
                      <p className="equity-caution-pill">
                        <DirectionIcon size={12} aria-hidden="true" />
                        <span className="sr-only">Worse when: </span>
                        Worse when: {indicator.worseWhen}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
