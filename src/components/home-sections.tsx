import { School } from "lucide-react";
import { tab1, LEVELS } from "@/lib/tab1";
import { districts, loadPartition } from "@/lib/dashboard-data";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { SchoolLevelChart } from "./school-level-chart";
import { DistrictMap } from "./district-map";
import { CopyChartButton } from "./copy-chart-button";
import { SummaryBand } from "./summary-band";
import { DistrictJump } from "./district-jump";

const SCHOOL_PERIOD = "2025-26";

export function HeroBandSection() {
  const map = loadApprovedDistrictMap();
  const partition = map ? loadPartition("WB-UP-T1") : null;
  const rows = partition
    ? partition.observations
        .filter(
          (row) =>
            row.indicator_id === "IND-T1-ALL-MANAGEMENT-TOTAL" &&
            row.geography.type === "district",
        )
        .map(({ geography, source_period, value, value_status, unit }) => ({
          geography,
          source_period,
          value,
          value_status,
          unit,
        }))
    : [];

  return (
    <section className="hero-band" aria-label="Uttar Pradesh overview and map">
      <div
        className="map-discovery-card [&_.district-map]:mx-auto [&_.district-map]:max-h-[850px]"
        id="districts"
      >
        <div className="district-discovery-header">
          <DistrictJump
            districts={districts}
            label="Select a district"
            buttonLabel="Open district"
          />
        </div>
        {map ? (
          <DistrictMap
            districts={map}
            rows={rows}
            title="Uttar Pradesh district map"
            orange
          />
        ) : (
          <section className="notice">
            <h3>District map not yet available</h3>
            <p>
              Boundary approval is still pending. Use the district selector
              above to open a district factsheet.
            </p>
          </section>
        )}
      </div>

      <SummaryBand
        areaId="up"
        areaLabel="Uttar Pradesh"
        districtCount={districts.length}
      />
    </section>
  );
}

export function OverviewChartsSection() {
  return (
    <section
      id="overview"
      className="stack"
      aria-label="School counts overview"
    >
      <div className="heading-actions">
        <h2 className="!m-0 border-l-4 border-orange-700 pl-3 !text-xl !font-bold text-orange-950">
          School counts by management and level
        </h2>
      </div>
      <div className="school-charts" aria-label="School counts by management">
        {(
          [
            ["All Schools in Uttar Pradesh", tab1.state.allManagement, "all"],
            [
              "State Government Schools",
              tab1.state.stateGovernment,
              "government",
            ],
          ] as const
        ).map(([label, block, management]) => (
          <section
            className={`panel stack chart-${management}`}
            data-chart-card
            key={label}
          >
            <div className="card-heading">
              <h3>
                <School size={20} aria-hidden="true" /> {label}
              </h3>
              <span className="period-pill">{SCHOOL_PERIOD}</span>
              <CopyChartButton />
            </div>
            <SchoolLevelChart
              label={label}
              colour={`var(--palette-schools-${management})`}
              data={LEVELS.map((level) => ({
                level,
                count: block.counts[level],
              }))}
            />
          </section>
        ))}
      </div>
    </section>
  );
}
