import { TriangleAlert } from "lucide-react";
import { DistrictJump } from "@/components/district-jump";
import {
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
          <p className="equity-hero-label">District equity factsheet</p>
          <h1>{district.canonical_label}</h1>
          <p className="district-equity-location">Uttar Pradesh</p>
          <p
            className={`district-status-pill${district.aspirational ? " is-aspirational" : ""}`}
          >
            {district.aspirational
              ? "Aspirational district"
              : "Not an aspirational district"}
          </p>
          <dl className="district-profile-details">
            <div>
              <dt>All schools</dt>
              <dd>{formatCount(district.allManagement.total)}</dd>
            </div>
            <div>
              <dt>State government schools</dt>
              <dd>{formatCount(district.stateGovernment.total)}</dd>
            </div>
            <div>
              <dt>Equity parameters</dt>
              <dd>13</dd>
            </div>
            <div>
              <dt>Indicators</dt>
              <dd>120</dd>
            </div>
          </dl>
          <p className="muted">
            School counts and aspirational flag: UDISE+ 2025–26.
          </p>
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
      <p className="notice">
        Cached secondary-source equity analysis, not newly reconciled primary
        observations. Units are inferred from source headings. Ratios and
        percentage-point gaps are not percentages. Missing values retain their
        source markers. Eight limited-coverage ST indicators are excluded.
        “Worse when” describes the indicator direction, not a time trend.
      </p>
      <nav
        className="district-parameter-links"
        aria-label="Factsheet parameters"
      >
        {equityParameters.map(({ title, icon }) => (
          <a
            key={icon}
            href={`#parameter-${icon}`}
            className={`equity-theme-${icon}`}
          >
            {title}
          </a>
        ))}
      </nav>
      {equityParameters.map(({ title, icon }) => {
        const Icon = equityThemeIcons[icon];
        const entries = indicators.filter((entry) => entry.parameter === title);
        return (
          <section
            key={icon}
            id={`parameter-${icon}`}
            className={`panel stack equity-headed-panel district-parameter-card equity-theme-${icon}`}
            aria-labelledby={`parameter-title-${icon}`}
          >
            <h2 id={`parameter-title-${icon}`} className="equity-card-heading">
              <Icon size={22} aria-hidden="true" /> {title}
              <span className="district-indicator-count">
                {entries.length} indicators
              </span>
            </h2>
            <div className="district-indicator-grid">
              {entries.map((indicator) => (
                <article
                  key={indicator.code}
                  className="district-indicator-card"
                  aria-labelledby={`indicator-${indicator.code}`}
                >
                  <h3 id={`indicator-${indicator.code}`}>
                    {indicator.code}. {indicator.title}
                  </h3>
                  <p className="district-indicator-value">
                    {equitySourceValue(indicator.value, indicator.unit)}
                  </p>
                  <div className="district-indicator-pills">
                    <p
                      className="source-pill"
                      title={`Equity analysis: ${indicator.sourceSheet}!${indicator.value_cell}; Bottom10_Lists row ${indicator.sourceRow}. Unit: ${indicator.unit}, inferred from source heading.`}
                    >
                      <span className="sr-only">Source: </span>
                      {indicator.sourceLabel}
                    </p>
                    <p className="equity-caution-pill">
                      <TriangleAlert size={12} aria-hidden="true" />
                      <span className="sr-only">Worse when: </span>
                      <span aria-hidden="true">Worse:</span>{" "}
                      {indicator.worseWhen}
                    </p>
                    <p className="district-up-pill">
                      <span className="sr-only">Uttar Pradesh value: </span>
                      <span aria-hidden="true">UP</span>{" "}
                      {equitySourceValue(indicator.upValue, indicator.unit)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </section>
  );
}
