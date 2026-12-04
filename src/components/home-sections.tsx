import Link from "next/link";
import { School, MapPinned, BookOpen } from "lucide-react";
import { tab1, LEVELS, formatCount } from "@/lib/tab1";
import {
  districts,
  loadDictionary,
  loadManifest,
  loadPartition,
} from "@/lib/dashboard-data";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { sourceLabel, TOPICS } from "@/lib/catalogue";
import { TOPIC_ICONS } from "./topic-icons";
import { SchoolLevelChart } from "./school-level-chart";
import { DistrictMap } from "./district-map";
import { Factsheet } from "./factsheet";
import { CopyChartButton } from "./copy-chart-button";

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

export function OverviewSection() {
  const schoolCards = [
    {
      label: "All schools",
      count: tab1.state.allManagement.total,
      id: "IND-T1-ALL-MANAGEMENT-TOTAL",
      tone: "tone-teal",
    },
    {
      label: "State Government Schools",
      count: tab1.state.stateGovernment.total,
      id: "IND-T1-STATE-GOVERNMENT-TOTAL",
      tone: "tone-amber",
    },
  ];
  return (
    <section id="overview" className="stack" aria-label="Overview">
      <section className="panel stack" aria-labelledby="explore-heading">
        <h2 id="explore-heading">
          <BookOpen size={20} aria-hidden="true" /> Explore indicators
          <span className="heading-hint"> - click to open</span>
        </h2>
        <div className="topic-grid">
          {TOPICS.map(([slug, label]) => {
            const Icon = TOPIC_ICONS[slug];
            return (
              <Link
                className="control icon-button"
                key={slug}
                href={`/analytics/${slug}`}
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </Link>
            );
          })}
        </div>
      </section>
      <section
        aria-label="State school statistics"
        className="cards school-statistics"
      >
        {schoolCards.map(({ label, count, id, tone }) => (
          <article className={`panel card ${tone}`} key={id}>
            <div className="card-heading">
              <h3>
                <School size={22} aria-hidden="true" /> {label}
              </h3>
              <span className="period-pill">{SCHOOL_PERIOD}</span>
            </div>
            <p className="kpi-value">{formatCount(Number(count))}</p>
          </article>
        ))}
        <article className="panel card tone-violet">
          <div className="card-heading">
            <h3>
              <MapPinned size={22} aria-hidden="true" /> Districts
            </h3>
            <span className="period-pill">{SCHOOL_PERIOD}</span>
          </div>
          <p className="kpi-value">{districts.length}</p>
        </article>
      </section>
      <section
        className="school-charts"
        aria-label="School counts by management"
      >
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
              <h2>
                <School size={20} aria-hidden="true" /> {label}
              </h2>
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
      </section>
    </section>
  );
}

export function DistrictsSection() {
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
    <section
      id="districts"
      className="stack"
      aria-labelledby="districts-heading"
    >
      <h2 id="districts-heading">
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
          <h2>District map not yet available</h2>
          <p>
            Boundary approval is still pending. District factsheets remain
            available through Comparison.
          </p>
        </section>
      )}
    </section>
  );
}

export function StateSection() {
  return (
    <section id="state-factsheet" aria-label="State factsheet">
      <Factsheet area="up" embedded />
    </section>
  );
}
