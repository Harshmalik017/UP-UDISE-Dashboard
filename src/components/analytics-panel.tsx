import {
  areaNames,
  loadManifest,
  loadPartition,
  reportRows,
} from "@/lib/dashboard-data";
import {
  dimensionLabel,
  indicatorLabel,
  plainLabel,
  TOPICS,
} from "@/lib/catalogue";
import { scalar, validOption } from "@/lib/selection";
import type { Observation, Query } from "@/lib/dashboard-types";
import { HistoryChart } from "./history-chart";
import {
  IndicatorTables,
  SourceBars,
  ValidationMessages,
} from "./data-display";
import { ExportControls } from "./export-controls";
import { SeriesViews } from "./series-views";
import { AnalyticsFilters, type AnalyticsCategory } from "./analytics-filters";
import { loadApprovedDistrictMap } from "@/lib/boundary-data";
import { DistrictMap } from "./district-map";
import {
  breakdownPath,
  groupChartObservations,
  observationColumns,
} from "@/lib/observation-layout";

export function AnalyticsPanel({
  domain,
  query,
  actionPath,
  lockedArea,
  reportAnchor,
  chartOnly = false,
  preservedParams = [],
}: {
  domain: string;
  query: Query;
  actionPath: string;
  lockedArea?: string;
  reportAnchor?: string;
  chartOnly?: boolean;
  preservedParams?: [string, string][];
}) {
  const manifest = loadManifest();
  const tables = manifest.tables.filter((table) => table.domain === domain);
  const available = tables.filter((table) => table.binding_count > 0);
  const messages: string[] = [];
  for (const key of Object.keys(query)) {
    if (
      ![
        "view",
        "topic",
        "table",
        "indicator",
        "area",
        "dimensions",
        "report",
        "period",
      ].includes(key)
    )
      messages.push(`Unknown parameter "${key}" has been removed.`);
  }
  const defaultTable =
    available.find(
      (table) => table.table_id === manifest.default_tables[domain],
    ) ?? available[0];
  if (!defaultTable)
    return (
      <p className="notice">No verified data is available for this topic.</p>
    );
  if (lockedArea && !available.some((table) => table.district_count > 0))
    return (
      <p className="notice">
        {TOPICS.find(([slug]) => slug === domain)?.[1] ?? domain}: reported at
        Uttar Pradesh state level only in the supplied source. Not available at
        district grain.
      </p>
    );

  const requestedTable = scalar(query, "table", messages);
  const requestedArea = lockedArea ?? scalar(query, "area", messages);
  const candidate =
    available.find((table) => table.table_id === requestedTable) ??
    defaultTable;
  const reportTypes = lockedArea
    ? ["district"]
    : [
        ...(available.some((table) => table.state_count > 0) ? ["state"] : []),
        ...(available.some((table) => table.district_count > 0)
          ? ["district"]
          : []),
      ];
  const defaultType = lockedArea
    ? "district"
    : requestedArea && requestedArea !== "up"
      ? "district"
      : candidate.state_count > 0
        ? "state"
        : "district";
  const reportType = lockedArea
    ? "district"
    : validOption(
        scalar(query, "report", messages),
        reportTypes,
        reportTypes.includes(defaultType) ? defaultType : reportTypes[0],
        "report type",
        messages,
      );
  const eligible = available.filter((table) =>
    reportType === "district"
      ? table.district_count > 0
      : table.state_count > 0,
  );
  const fallback =
    eligible.find(
      (table) =>
        table.sheet === candidate.sheet &&
        table.workbook_code === (reportType === "state" ? "WB-IN" : "WB-UP"),
    ) ??
    eligible.find((table) => table.sheet === candidate.sheet) ??
    eligible[0];
  const tableId = validOption(
    requestedTable,
    eligible.map((table) => table.table_id),
    fallback.table_id,
    "category for the selected report type",
    messages,
  );
  const partition = loadPartition(tableId);
  const info = eligible.find((table) => table.table_id === tableId)!;
  const geographyRows = partition.observations.filter(
    (row) => row.geography.type === reportType,
  );
  const periods = [
    ...new Set(geographyRows.map((row) => row.source_period)),
  ].sort();
  const legacyBinding = scalar(query, "indicator", messages);
  const linkedPeriod = geographyRows.find(
    (row) => row.provenance.binding_key === legacyBinding,
  )?.source_period;
  const period = validOption(
    scalar(query, "period", messages),
    periods,
    linkedPeriod ?? periods.at(-1)!,
    "report year",
    messages,
  );
  const periodRows = geographyRows.filter(
    (row) => row.source_period === period,
  );
  const areaIds = [...new Set(periodRows.map((row) => row.geography.id))];
  const area = lockedArea
    ? lockedArea
    : validOption(
        requestedArea,
        reportType === "district" ? ["districts", ...areaIds] : ["up"],
        reportType === "district" ? "districts" : "up",
        "geography",
        messages,
      );
  // Old indicator links remain valid entry points, but no longer hide other breakdowns.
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
    !geographyRows.some(
      (row) => JSON.stringify(row.dimensions) === legacyDimensions,
    )
  )
    messages.push(
      "Unsupported dimension tuple. All published categories are shown.",
    );

  const rows = periodRows.filter(
    (row) => area === "districts" || row.geography.id === area,
  );
  const series = new Map<string, Observation[]>();
  for (const row of rows) {
    const key = JSON.stringify([row.provenance.binding_key, row.dimensions]);
    const group = series.get(key);
    if (group) group.push(row);
    else series.set(key, [row]);
  }
  const bindingByKey = new Map(
    partition.bindings.map((binding) => [binding.binding_key, binding]),
  );
  const map = area === "districts" ? loadApprovedDistrictMap() : null;
  const mapRows =
    [...series.values()].find(
      (group) => group[0].provenance.binding_key === legacyBinding,
    ) ?? [...series.values()][0];
  const categories: AnalyticsCategory[] = available.map((table) => {
    const observations = loadPartition(table.table_id).observations;
    const districtsByPeriod: Record<string, string[]> = {};
    for (const row of observations) {
      if (row.geography.type !== "district") continue;
      const ids = (districtsByPeriod[row.source_period] ??= []);
      if (!ids.includes(row.geography.id)) ids.push(row.geography.id);
    }
    return {
      id: table.table_id,
      label: indicatorLabel(table),
      sheet: table.sheet,
      workbook: table.workbook_code,
      statePeriods: [
        ...new Set(
          observations
            .filter((row) => row.geography.type === "state")
            .map((row) => row.source_period),
        ),
      ].sort(),
      districtPeriods: Object.keys(districtsByPeriod).sort(),
      districtsByPeriod,
    };
  });
  const label = TOPICS.find(([slug]) => slug === domain)![1];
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
      path.slice(0, -1).join(" / ") || label,
      ...(new Set(observations.map((row) => row.geography.id)).size === 1 &&
      first.geography.id !== "up"
        ? [areaNames[first.geography.id]]
        : []),
      ...(Object.keys(first.dimensions).length
        ? [dimensionLabel(first.dimensions)]
        : []),
    ].join(" · ");
  };
  const exportedRows = reportRows(rows, partition);
  const report = {
    title: `${label} - source observations`,
    filters: `${tableId}; ${reportType} report; ${period}; ${areaNames[area] ?? "All districts"}; all published breakdowns and categories`,
    rows: exportedRows,
    charts: chartGroups.map((observations) => ({
      title: chartTitle(observations),
      rows: reportRows(observations, partition),
    })),
    omissions: [
      ...manifest.limitations,
      ...manifest.omissions
        .filter((omission) =>
          tables.some((table) => table.table_id === omission.table_id),
        )
        .map((omission) => `${omission.binding_key}: ${omission.reason}`),
    ],
  };
  const resolvedActionPath = actionPath;
  const anchor = lockedArea
    ? "#indicators"
    : reportAnchor
      ? `#${reportAnchor}`
      : "";
  const formParams: Record<string, string> = lockedArea
    ? { view: "indicators", topic: domain }
    : reportAnchor
      ? { topic: domain }
      : {};
  const resetParams = new URLSearchParams([
    ...preservedParams,
    ...Object.entries(formParams),
  ]).toString();
  const corrected = new URLSearchParams([
    ...preservedParams,
    ...Object.entries({
      ...formParams,
      table: tableId,
      report: reportType,
      period,
      area,
    }),
  ]);
  const dataNotes: Record<string, string> = {
    enrolment:
      "Enrolment for the Other schools management category is not reported for Lalitpur. It is not zero.",
    teachers:
      "Tab-13 excludes pre-primary enrolment; Tab-14 is a separate source definition. These series are never merged.",
    inclusion:
      "Gross enrolment ratio, age-specific enrolment rate and gender parity index are state-level only. Gross enrolment ratios above 100 are displayed as reported.",
    progression:
      "Retention and population context are state-level only; promotion, repetition, dropout and transition retain their published district observations.",
    pgi: "District PGI grades are categorical labels, not scores or ranks. State distribution counts remain separate. Akanshi-1 is preserved without invented ordering.",
    parakh:
      "Assessment 2024, not the technical report publication year. Verified average performance percentages are not the percentage of proficient students. Unverified scales and formula semantics remain omitted.",
  };
  const notes = dataNotes[domain];

  return (
    <div className="stack">
      <ValidationMessages
        messages={messages}
        correctedUrl={`${anchor ? resolvedActionPath : ""}?${corrected}${anchor}`}
      />
      <AnalyticsFilters
        key={corrected.toString()}
        categories={categories}
        initialTable={tableId}
        initialType={reportType}
        initialPeriod={period}
        initialArea={area}
        names={areaNames}
        actionPath={`${resolvedActionPath}${anchor}`}
        resetHref={`${resolvedActionPath}${resetParams ? `?${resetParams}` : ""}${anchor}`}
        formParams={formParams}
        preservedParams={preservedParams}
        lockedArea={lockedArea}
      />
      {!rows.length ? (
        <>
          <ExportControls
            report={report}
            filename={`${domain}-${tableId}`}
            notes={notes}
            downloads={!chartOnly}
          />
          <p className="notice">No data is available for this selection.</p>
        </>
      ) : (
        <SeriesViews
          defaultView="table"
          actions={
            chartOnly && !notes ? undefined : (
              <ExportControls
                report={report}
                filename={`${domain}-${tableId}`}
                notes={notes}
                downloads={!chartOnly}
              />
            )
          }
          chart={
            <div className="chart-grid">
              {chartGroups.map((observations) => {
                const first = observations[0];
                const title = chartTitle(observations);
                const keys = [
                  ...new Set(
                    observations.map((row) => row.provenance.binding_key),
                  ),
                ];
                const labels = Object.fromEntries(
                  keys.map((key) => [
                    key,
                    breakdownPath(bindingByKey.get(key)!).at(-1)!,
                  ]),
                );
                const histories = keys.map((key) => {
                  const binding = bindingByKey.get(key)!;
                  const definition = (header: string) =>
                    header.replace(/\b(?:19|20)\d{2}-\d{2}\b/g, "").trim();
                  const historyBindings = new Set(
                    partition.bindings
                      .filter(
                        (item) =>
                          item.unit === binding.unit &&
                          item.value_type === binding.value_type &&
                          definition(item.header_path) ===
                            definition(binding.header_path),
                      )
                      .map((item) => item.binding_key),
                  );
                  const history =
                    info.history_supported &&
                    area !== "districts" &&
                    binding.value_type !== "categorical"
                      ? partition.observations
                          .filter(
                            (row) =>
                              row.geography.id === area &&
                              JSON.stringify(row.dimensions) ===
                                JSON.stringify(first.dimensions) &&
                              historyBindings.has(row.provenance.binding_key),
                          )
                          .map((row) => ({
                            period: row.source_period,
                            value:
                              row.value_status === "observed" &&
                              typeof row.value === "number"
                                ? row.value
                                : null,
                            unit: row.unit,
                          }))
                          .sort((a, b) => a.period.localeCompare(b.period))
                      : [];
                  return history.length > 1 ? (
                    <div key={key}>
                      <h4>{plainLabel(binding.header_path)}</h4>
                      <HistoryChart rows={history} />
                    </div>
                  ) : null;
                });
                return (
                  <div
                    className="stack"
                    key={JSON.stringify([
                      first.provenance.binding_key,
                      first.dimensions,
                    ])}
                  >
                    <SourceBars
                      rows={observations}
                      names={areaNames}
                      title={title}
                      labels={labels}
                      hideXAxis
                    />
                    {histories}
                  </div>
                );
              })}
            </div>
          }
          table={
            chartOnly ? undefined : (
              <IndicatorTables
                rows={rows}
                names={areaNames}
                bindings={partition.bindings}
                districtActions={reportType === "district"}
              />
            )
          }
        />
      )}
      {map && mapRows?.length > 0 && (
        <DistrictMap
          key={`${tableId}-${period}-${mapRows[0].provenance.binding_key}`}
          districts={map}
          rows={mapRows}
          title={`${plainLabel(bindingByKey.get(mapRows[0].provenance.binding_key)!.header_path)}${Object.keys(mapRows[0].dimensions).length ? ` · ${dimensionLabel(mapRows[0].dimensions)}` : ""} by district`}
        />
      )}
    </div>
  );
}
