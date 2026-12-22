"use client";

import { useEffect, useState } from "react";
import { ArrowDownAZ, ArrowUpAZ, ArrowRight } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  dimensionLabel,
  formatValue,
  formatMeasuredValue,
  unitLabel,
  CHART_COLOURS,
} from "@/lib/catalogue";
import { buttonVariants } from "@/components/ui/button";
import type { Binding, Observation } from "@/lib/dashboard-types";
import {
  compactObservationColumns,
  indicatorTableSections,
} from "@/lib/observation-layout";
import { CopyChartButton } from "./copy-chart-button";
import { DistrictFactsheetLink } from "./district-factsheet-link";

export function ValidationMessages({
  messages,
  correctedUrl,
}: {
  messages: string[];
  correctedUrl?: string;
}) {
  useEffect(() => {
    if (messages.length && correctedUrl)
      window.history.replaceState(null, "", correctedUrl);
  }, [messages.length, correctedUrl]);
  return messages.length ? (
    <section className="notice" role="alert" aria-label="Invalid filters">
      <h2>Please check your filters</h2>
      {correctedUrl && (
        <p>
          The address has been corrected to valid source filters. Invalid
          district selections are cleared; review the controls before applying
          them.
        </p>
      )}
      <ul>
        {messages.map((message, index) => (
          <li key={index}>{message}</li>
        ))}
      </ul>
    </section>
  ) : null;
}

export function IndicatorTables({
  rows,
  names,
  bindings,
  districtActions = false,
}: {
  rows: Observation[];
  names: Record<string, string>;
  bindings: Binding[];
  districtActions?: boolean;
}) {
  const sections = indicatorTableSections(rows, bindings);
  const missing = ["All Schools", "State Government Schools"].filter(
    (title) => !sections.some((section) => section.title === title),
  );
  return (
    <div className="stack">
      {missing.length > 0 && (
        <p className="source-note">
          {missing.join(" and ")}: separate management data is not reported in
          this source table.
        </p>
      )}
      {sections.map((section) => (
        <section
          className="stack"
          data-management={
            section.title === "All Schools"
              ? "all"
              : section.title === "State Government Schools"
                ? "government"
                : undefined
          }
          key={section.title}
          aria-label={section.title}
        >
          <h3>{section.title}</h3>
          <ObservationTable
            rows={section.rows}
            names={names}
            bindings={section.bindings}
            districtActions={districtActions}
            title={section.title}
          />
        </section>
      ))}
    </div>
  );
}

export function ObservationTable({
  rows,
  names,
  bindings,
  districtActions = false,
  title = "Source observations",
}: {
  rows: Observation[];
  names: Record<string, string>;
  bindings?: Binding[];
  districtActions?: boolean;
  title?: string;
}) {
  const [sort, setSort] = useState<"ascending" | "descending">("ascending");
  const columns = bindings ? compactObservationColumns(rows, bindings) : [];
  const depth = Math.max(1, ...columns.map((column) => column.path.length));
  const headers = Array.from({ length: depth }, (_, level) => {
    const cells: {
      key: string;
      label: string;
      colSpan: number;
      rowSpan: number;
    }[] = [];
    for (let index = 0; index < columns.length;) {
      const column = columns[index];
      if (level >= column.path.length) {
        index++;
        continue;
      }
      const leaf = level === column.path.length - 1;
      let end = index + 1;
      if (!leaf) {
        const prefix = JSON.stringify(column.path.slice(0, level + 1));
        while (
          end < columns.length &&
          columns[end].path.length > level + 1 &&
          JSON.stringify(columns[end].path.slice(0, level + 1)) === prefix
        )
          end++;
      }
      cells.push({
        key: column.binding.binding_key,
        label: column.path[level],
        colSpan: end - index,
        rowSpan: leaf ? depth - level : 1,
      });
      index = end;
    }
    return cells;
  });
  const grouped = new Map<
    string,
    { first: Observation; values: Map<string, Observation> }
  >();
  for (const row of rows) {
    const key = JSON.stringify([
      row.geography.id,
      row.source_period,
      row.estimate_status,
      Object.entries(row.dimensions).sort(([a], [b]) => a.localeCompare(b)),
    ]);
    let group = grouped.get(key);
    if (!group) {
      group = { first: row, values: new Map() };
      grouped.set(key, group);
    }
    if (group.values.has(row.provenance.binding_key))
      throw new Error(
        `Duplicate source observation: ${key}; ${row.provenance.binding_key}`,
      );
    group.values.set(row.provenance.binding_key, row);
  }
  const SortIcon = sort === "ascending" ? ArrowDownAZ : ArrowUpAZ;
  const sorted = [...grouped.values()].sort(
    (a, b) =>
      names[a.first.geography.id].localeCompare(names[b.first.geography.id]) *
      (sort === "ascending" ? 1 : -1),
  );
  function valueCell(row: Observation | undefined, parenthesize = false) {
    if (!row)
      return parenthesize
        ? "(No data: not reported)"
        : "No data (not reported)";
    return (
      <>
        {parenthesize ? "(" : ""}
        {row.value_status === "unresolved_marker"
          ? `No data (${row.value ?? "blank"})`
          : formatMeasuredValue(row.value, row.unit)}
        {parenthesize ? ")" : ""}
        {row.estimate_status && (
          <span className="source-note">{row.estimate_status}</span>
        )}
      </>
    );
  }
  return (
    <div className="table-scroll" role="region" aria-label={title} tabIndex={0}>
      <table
        className="observation-matrix"
        aria-label={`${title} by breakdown`}
      >
        <thead>
          {headers.map((cells, level) => (
            <tr key={level}>
              {level === 0 && (
                <th scope="col" aria-sort={sort} rowSpan={depth}>
                  <button
                    type="button"
                    className="table-sort"
                    aria-label={`Sort locations ${sort === "ascending" ? "Z to A" : "A to Z"}`}
                    onClick={() =>
                      setSort(sort === "ascending" ? "descending" : "ascending")
                    }
                  >
                    Location <SortIcon size={16} aria-hidden="true" />
                  </button>
                </th>
              )}
              {cells.map((cell) => (
                <th
                  key={cell.key}
                  scope={cell.colSpan > 1 ? "colgroup" : "col"}
                  colSpan={cell.colSpan}
                  rowSpan={cell.rowSpan}
                >
                  {cell.label}
                </th>
              ))}
              {level === 0 && !columns.length && <th scope="col">Value</th>}
              {level === 0 && (
                <th scope="col" rowSpan={depth}>
                  Period
                </th>
              )}
              {level === 0 && districtActions && (
                <th scope="col" rowSpan={depth}>
                  Actions
                </th>
              )}
            </tr>
          ))}
        </thead>
        <tbody>
          {sorted.map(({ first: row, values }) => (
            <tr
              key={JSON.stringify([
                row.geography.id,
                row.source_period,
                row.estimate_status,
                row.dimensions,
              ])}
            >
              <th scope="row">
                {names[row.geography.id]}
                {Object.keys(row.dimensions).length > 0 && (
                  <span className="source-note">
                    {dimensionLabel(row.dimensions)}
                  </span>
                )}
              </th>
              {columns.length ? (
                columns.map((column) => (
                  <td className="numeric" key={column.binding.binding_key}>
                    {valueCell(
                      values.get(column.binding.binding_key),
                      column.binding.unit === "percent",
                    )}
                    {"percentageBinding" in column &&
                      column.percentageBinding && (
                        <>
                          {" "}
                          {valueCell(
                            values.get(column.percentageBinding.binding_key),
                            true,
                          )}
                        </>
                      )}
                  </td>
                ))
              ) : (
                <td className="numeric">{valueCell(row)}</td>
              )}
              <td>{row.source_period}</td>
              {districtActions && (
                <td>
                  {row.geography.type === "district" && (
                    <DistrictFactsheetLink
                      className={buttonVariants({ size: "sm" })}
                      districtId={row.geography.id}
                      aria-label={`Open Factsheet for ${names[row.geography.id]}`}
                    >
                      Open Factsheet <ArrowRight size={16} aria-hidden="true" />
                    </DistrictFactsheetLink>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SourceBars({
  rows,
  names,
  title = "Indicator chart",
  labels,
  hideXAxis = false,
}: {
  rows: Observation[];
  names: Record<string, string>;
  title?: string;
  labels?: Record<string, string>;
  hideXAxis?: boolean;
}) {
  const periods = [...new Set(rows.map((row) => row.source_period))];
  const period = periods.length === 1 ? periods[0] : "Multiple periods";
  const numeric = rows.filter(
    (row): row is Observation & { value: number } =>
      typeof row.value === "number" && row.value_status === "observed",
  );
  if (
    !numeric.length &&
    rows.some((row) => row.value_status === "categorical_grade")
  )
    return (
      <section
        className="panel"
        data-chart-card
        aria-label="District performance grades"
      >
        <div className="card-heading">
          <h3>{title}</h3>
          <span className="period-pill">{period}</span>
          <CopyChartButton />
        </div>
        <div className="cards">
          {rows.map((row) => (
            <article
              className="panel tone-amber"
              key={`${row.provenance.binding_key}-${row.provenance.cell}`}
            >
              <div className="card-heading">
                <h3>
                  {labels?.[row.provenance.binding_key]
                    ? `${names[row.geography.id]} - ${labels[row.provenance.binding_key]}`
                    : names[row.geography.id]}
                </h3>
                <span className="period-pill">{row.source_period}</span>
              </div>
              <strong>
                {row.value_status === "categorical_grade"
                  ? String(row.value)
                  : "No data"}
              </strong>
            </article>
          ))}
        </div>
      </section>
    );
  if (!numeric.length)
    return (
      <section className="panel" data-chart-card aria-label={title}>
        <div className="card-heading">
          <h3>{title}</h3>
          <span className="period-pill">{period}</span>
          <CopyChartButton />
        </div>
        <p className="notice">
          No numeric chart is available. Categorical labels and missing values
          are not plotted.
        </p>
      </section>
    );
  const missing = rows.length - numeric.length;
  const minimum = Math.min(...numeric.map((row) => row.value));
  const maximum = Math.max(...numeric.map((row) => row.value));
  const singleLocation =
    new Set(rows.map((row) => row.geography.id)).size === 1;
  const data = numeric.map((row) => ({
    label: labels?.[row.provenance.binding_key]
      ? `${singleLocation ? "" : `${names[row.geography.id]} - `}${labels[row.provenance.binding_key]}`
      : names[row.geography.id],
    value: row.value,
    management: `${title} / ${dimensionLabel(row.dimensions)} / ${labels?.[row.provenance.binding_key] ?? ""}`,
  }));
  const rowHeight = Math.max(
    38,
    ...data.map((row) => Math.ceil(row.label.length / 18) * 16 + 12),
  );
  return (
    <section className="panel" data-chart-card aria-label={title}>
      <div className="card-heading">
        <h3>{title}</h3>
        <span className="period-pill">{period}</span>
        <CopyChartButton />
      </div>
      {missing > 0 && (
        <p className="notice">
          {missing} observations have no numeric value and are not plotted.
        </p>
      )}
      <div className="chart-scroll">
        <div
          style={{
            height: Math.max(220, numeric.length * rowHeight),
            minWidth: 280,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 16, right: 80, bottom: 8, left: 8 }}
              accessibilityLayer
            >
              <XAxis
                type="number"
                domain={[Math.min(0, minimum), Math.max(0, maximum)]}
                hide={hideXAxis}
                tick={{ fontSize: 11, fontWeight: 700 }}
                tickFormatter={(value: number) =>
                  value.toLocaleString("en-IN", { notation: "compact" })
                }
              />
              <YAxis
                type="category"
                dataKey="label"
                width={125}
                interval={0}
                tick={{ fontSize: 12, fontWeight: 700 }}
              />
              <Tooltip
                formatter={(value) =>
                  typeof value === "number"
                    ? formatMeasuredValue(value, numeric[0].unit)
                    : String(value)
                }
              />
              <ReferenceLine x={0} stroke="var(--palette-text-secondary)" />
              <Bar
                dataKey="value"
                name={unitLabel(numeric[0].unit)}
                isAnimationActive={false}
              >
                {data.map((row, index) => (
                  <Cell
                    key={row.label}
                    fill={
                      /\bstate government(?: schools)?\b/i.test(row.management)
                        ? "var(--palette-schools-government)"
                        : /\ball (?:schools|management)\b/i.test(row.management)
                          ? "var(--palette-schools-all)"
                          : CHART_COLOURS[index % CHART_COLOURS.length]
                    }
                  />
                ))}
                <LabelList
                  dataKey="value"
                  position="right"
                  formatter={(value) =>
                    typeof value === "number"
                      ? formatValue(value)
                      : String(value)
                  }
                  fill="var(--palette-text-primary)"
                  fontSize={11}
                  fontWeight={700}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
