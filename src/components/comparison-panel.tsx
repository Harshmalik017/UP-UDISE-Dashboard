import Link from "next/link";
import {
  areaNames,
  districts,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import {
  dimensionLabel,
  indicatorLabel,
  omissionStatements,
} from "@/lib/catalogue";
import { ArrowLeftRight, RotateCcw } from "lucide-react";
import { comparisonSelection, scalar, validOption } from "@/lib/selection";
import type { Observation, Query } from "@/lib/dashboard-types";
import {
  breakdownPath,
  groupChartObservations,
  observationColumns,
} from "@/lib/observation-layout";
import { ExportControls } from "./export-controls";
import { SeriesViews } from "./series-views";
import {
  IndicatorTables,
  SourceBars,
  ValidationMessages,
} from "./data-display";

export function ComparisonPanel({ query }: { query: Query }) {
  const selection = comparisonSelection(
    query,
    districts.map((district) => district.district_id),
  );
  const manifest = loadManifest();
  const tables = manifest.tables.filter(
    (table) =>
      table.workbook_code === "WB-UP" &&
      table.district_count > 0 &&
      table.binding_count > 0,
  );
  const messages = [...selection.messages];
  const tableId = validOption(
    scalar(query, "table", messages),
    tables.map((table) => table.table_id),
    "WB-UP-T1",
    "table",
    messages,
  );
  const partition = loadPartition(tableId);
  const info = tables.find((table) => table.table_id === tableId)!;
  const districtRows = partition.observations.filter(
    (row) => row.geography.type === "district",
  );
  const periods = [
    ...new Set(districtRows.map((row) => row.source_period)),
  ].sort();
  const legacyBinding = scalar(query, "indicator", messages);
  const linkedPeriod = districtRows.find(
    (row) => row.provenance.binding_key === legacyBinding,
  )?.source_period;
  if (
    legacyBinding &&
    !partition.bindings.some((binding) => binding.binding_key === legacyBinding)
  )
    messages.push(
      `Unsupported indicator: "${legacyBinding}". All published breakdowns are shown.`,
    );
  const legacyDimensions = scalar(query, "dimensions", messages);
  if (
    legacyDimensions &&
    !districtRows.some(
      (row) => JSON.stringify(row.dimensions) === legacyDimensions,
    )
  )
    messages.push(
      "Unsupported dimension tuple. All published categories are shown.",
    );
  const period = validOption(
    scalar(query, "period", messages),
    periods,
    linkedPeriod ?? periods.at(-1)!,
    "report year",
    messages,
  );
  const requested = [
    ...selection.selected,
    ...(selection.includeUp ? ["up"] : []),
  ];
  const rows = messages.length
    ? []
    : partition.observations.filter(
        (row) =>
          requested.includes(row.geography.id) && row.source_period === period,
      );
  const missing = requested
    .filter((id) => !rows.some((row) => row.geography.id === id))
    .map(
      (id) =>
        `${areaNames[id] ?? id}: no observation at the identical source definition and period. No substitute is used.`,
    );
  const bindingByKey = new Map(
    partition.bindings.map((binding) => [binding.binding_key, binding]),
  );
  const chartGroups = groupChartObservations(
    observationColumns(rows, partition.bindings).flatMap(({ binding }) =>
      rows.filter((row) => row.provenance.binding_key === binding.binding_key),
    ),
    partition.bindings,
  );
  const chartTitle = (observations: Observation[]) => {
    const first = observations[0];
    const path = breakdownPath(bindingByKey.get(first.provenance.binding_key)!);
    return [
      path.slice(0, -1).join(" / ") || indicatorLabel(info),
      ...(Object.keys(first.dimensions).length
        ? [dimensionLabel(first.dimensions)]
        : []),
    ].join(" · ");
  };
  const report = {
    title: "District comparison",
    filters: `${tableId}; ${period}; ${requested.map((id) => areaNames[id]).join(", ")}; all published breakdowns and categories`,
    rows: reportRows(rows, partition),
    charts: chartGroups.map((observations) => ({
      title: chartTitle(observations),
      rows: reportRows(observations, partition),
    })),
    omissions: [
      ...manifest.limitations,
      ...missing,
      ...omissionStatements(
        manifest.omissions.filter((item) => item.table_id === tableId),
      ),
    ],
  };
  const corrected = new URLSearchParams({
    view: "comparison",
    table: tableId,
    period,
  });
  if (selection.valid) {
    for (const id of selection.selected) corrected.append("district", id);
    if (selection.includeUp) corrected.set("up", "yes");
  }
  const downloads = (
    <ExportControls report={report} filename="district-comparison" />
  );
  return (
    <div className="stack">
      <ValidationMessages
        messages={messages}
        correctedUrl={`/?${corrected}#comparison`}
      />
      <form action="/#comparison" method="get" className="panel filter-grid">
        <input type="hidden" name="view" value="comparison" />
        <label>
          Indicators
          <select name="table" defaultValue={tableId}>
            {tables.map((table) => (
              <option key={table.table_id} value={table.table_id}>
                {indicatorLabel(table)}
              </option>
            ))}
          </select>
        </label>
        {selection.selected
          .filter((id) => areaNames[id])
          .map((id, index) => (
            <input
              type="hidden"
              name="district"
              value={id}
              key={`${id}-${index}`}
            />
          ))}
        {selection.includeUp && <input type="hidden" name="up" value="yes" />}
        <button className="control" type="submit">
          <ArrowLeftRight size={16} aria-hidden="true" /> Show indicator
        </button>
      </form>
      <form
        action="/#comparison"
        method="get"
        className="panel stack"
        key={`${tableId}-${period}`}
      >
        <input type="hidden" name="view" value="comparison" />
        <input type="hidden" name="table" value={tableId} />
        <label>
          Report Year
          <select name="period" defaultValue={period}>
            {periods.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>Select up to four districts</legend>
          <div className="selection-grid">
            {districts.map((district) => (
              <label key={district.district_id}>
                <input
                  type="checkbox"
                  name="district"
                  value={district.district_id}
                  defaultChecked={selection.selected.includes(
                    district.district_id,
                  )}
                />
                {district.canonical_label}
              </label>
            ))}
          </div>
        </fieldset>
        <label>
          <input
            type="checkbox"
            name="up"
            value="yes"
            defaultChecked={selection.includeUp}
          />{" "}
          Include a separate Uttar Pradesh reference
        </label>
        <div className="export-controls">
          <button className="control primary" type="submit">
            <ArrowLeftRight size={16} aria-hidden="true" /> Compare
          </button>
          <Link href="/?view=comparison#comparison" className="control">
            <RotateCcw size={16} aria-hidden="true" /> Reset
          </Link>
        </div>
      </form>
      <header className="stack">
        <div className="card-heading">
          <h2>
            <ArrowLeftRight size={20} aria-hidden="true" />{" "}
            {indicatorLabel(info)}
          </h2>
          <span className="period-pill">{period}</span>
        </div>
        <p>
          <a href="https://udiseplus.gov.in/" target="_blank" rel="noreferrer">
            Data source: UDISE+ portal
          </a>
          {" · "}Supplementary series retain their supplied workbook sources.
        </p>
        <p className="source-note">
          All published breakdowns are shown for one source table and report
          year. Only matching source bindings, units and dimension tuples are
          compared. PGI grades remain categorical.
        </p>
      </header>
      {rows.length ? (
        <SeriesViews
          defaultView="table"
          actions={downloads}
          chart={
            <div className="chart-grid">
              {chartGroups.map((observations) => {
                const first = observations[0];
                const labels = Object.fromEntries(
                  observations.map((row) => [
                    row.provenance.binding_key,
                    breakdownPath(
                      bindingByKey.get(row.provenance.binding_key)!,
                    ).at(-1)!,
                  ]),
                );
                return (
                  <SourceBars
                    key={JSON.stringify([
                      first.provenance.binding_key,
                      first.dimensions,
                    ])}
                    rows={observations}
                    names={areaNames}
                    title={chartTitle(observations)}
                    labels={labels}
                    hideXAxis
                  />
                );
              })}
            </div>
          }
          table={
            <IndicatorTables
              rows={rows}
              names={areaNames}
              bindings={partition.bindings}
              districtActions
            />
          }
        />
      ) : (
        <>
          {downloads}
          <p className="notice">
            {messages.length
              ? "Comparison blocked until invalid selections are corrected."
              : "Choose one to four districts and activate Compare. No district is preselected."}
          </p>
        </>
      )}
      {missing.length > 0 && !messages.length && (
        <section className="notice">
          <h2>{missing.length} unavailable reference(s)</h2>
          <ul>
            {missing.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
