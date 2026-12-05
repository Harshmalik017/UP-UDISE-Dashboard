import { School, MapPinned } from "lucide-react";
import { tab1, LEVELS } from "@/lib/tab1";
import {
  districts,
  loadDictionary,
  loadHighlights,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { omissionStatements, sourceLabel, TOPICS } from "@/lib/catalogue";
import { SchoolLevelChart } from "./school-level-chart";
import { DistrictMap } from "./district-map";
import { CopyChartButton } from "./copy-chart-button";
import { SummaryBand } from "./summary-band";
import { DistrictJump } from "./district-jump";
import { ExportControls } from "./export-controls";

const SCHOOL_PERIOD = "2025-26";

export function DataSources() {
  const tables = loadManifest().tables;
  const sources = new Map<
    string,
    { periods: Set<string>; state: boolean; district: boolean }
  >();
  for (const binding of loadDictionary()) {
    const name = sourceLabel(binding.source_family);
    if (!sources.has(name))
      sources.set(name, { periods: new Set(), state: false, district: false });
    const source = sources.get(name)!;
    source.periods.add(binding.reference_period);
    const table = tables.find(
      (table) =>
        table.workbook_code === binding.workbook_code &&
        table.sheet === binding.sheet,
    );
    if (!table)
      throw new Error(`Missing source table for ${binding.binding_key}.`);
    source.state ||= table.state_count > 0;
    source.district ||= table.district_count > 0;
  }
  return (
    <div className="source-pills" aria-label="Data Sources">
      {[...sources]
        .sort(([a], [b]) =>
          a === "UDISE+" ? -1 : b === "UDISE+" ? 1 : a.localeCompare(b),
        )
        .map(([name, { periods, state, district }]) => (
          <span className="source-pill" key={name}>
            <strong>{name}</strong>
            <span>{[...periods].sort().join(" · ")}</span>
            <span>
              {state && district
                ? "State and district level data"
                : district
                  ? "District level data"
                  : "State level data"}
            </span>
          </span>
        ))}
    </div>
  );
}

export function HeroBandSection() {
  const map = loadApprovedDistrictMap();
  const partition = map ? loadPartition("WB-UP-T1") : null;
  const rows = partition
    ? partition.observations.filter(
        (row) =>
          row.indicator_id === "IND-T1-ALL-MANAGEMENT-TOTAL" &&
          row.geography.type === "district",
      )
    : [];

  return (
    <section className="hero-band" aria-label="Uttar Pradesh overview and map">
      <div className="map-discovery-card" id="districts">
        <h2>
          <MapPinned size={20} aria-hidden="true" /> Explore your district
        </h2>
        {map ? (
          <DistrictMap
            districts={map}
            rows={rows}
            title="Uttar Pradesh district map"
          />
        ) : (
          <section className="notice">
            <h3>District map not yet available</h3>
            <p>
              Boundary approval is still pending. Use the district selector
              below to open a district page.
            </p>
          </section>
        )}
        <DistrictJump
          districts={districts}
          label="Select a district"
          buttonLabel="Open district"
        />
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
  const manifest = loadManifest();
  const highlights = loadHighlights().areas.up ?? [];
  const highlightedDomains = new Set(
    highlights.map((highlight) => highlight.domain),
  );
  const pgi = loadPartition("WB-IN-T35");
  if (pgi.observations.some((row) => row.geography.id === "up"))
    highlightedDomains.add("pgi");
  const missing = TOPICS.filter(([slug]) => !highlightedDomains.has(slug)).map(
    ([slug, label]) =>
      `${label}: no comparable source observation at state grain for the documented default indicator (${manifest.default_tables[slug]}).`,
  );
  const stateSections = manifest.tables
    .filter((table) => table.binding_count > 0 && table.state_count > 0)
    .map((table) => {
      const partition = loadPartition(table.table_id);
      return reportRows(
        partition.observations.filter((row) => row.geography.id === "up"),
        partition,
      );
    });
  const stateReport = {
    title: "Uttar Pradesh education factsheet",
    filters:
      "Uttar Pradesh; all published observations and categories; source-specific periods; UP and national report series kept separate",
    rows: stateSections.flat(),
    omissions: [
      ...manifest.limitations,
      ...missing,
      ...omissionStatements(manifest.omissions),
    ],
  };

  return (
    <section
      id="overview"
      className="stack"
      aria-label="School counts overview"
    >
      <div className="heading-actions">
        <h2>School counts by management and level</h2>
        <ExportControls report={stateReport} filename="up-factsheet" />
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
