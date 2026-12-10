"use client";

import Link from "next/link";
import { useState } from "react";
import { DistrictMap } from "./district-map";
import { formatMeasuredValue } from "@/lib/catalogue";
import type { MapDistrict, MapObservation } from "@/lib/dashboard-types";

export type EquityLens = {
  title: string;
  group: string;
  order: "low" | "high" | "name";
  source: string;
  period: string;
  unitInferred: boolean;
  rows: MapObservation[];
};

type District = { district_id: string; canonical_label: string };

function equityValue(row: MapObservation | undefined): string {
  if (!row) return "Not reported";
  if (row.value_status === "unresolved_marker") {
    return `No data (${row.value ?? "blank source cell"})`;
  }
  return formatMeasuredValue(row.value, row.unit);
}

function numericValue(row: MapObservation | undefined): number | null {
  return row?.value_status === "observed" && typeof row.value === "number"
    ? row.value
    : null;
}

export function EquityExplorer({
  lenses,
  districts,
  map,
}: {
  lenses: EquityLens[];
  districts: District[];
  map: MapDistrict[] | null;
}) {
  const [selected, setSelected] = useState(0);
  const lens = lenses[selected];
  const groups = [...new Set(lenses.map(({ group }) => group))];
  const rowsByDistrict = new Map(
    lens.rows.map((row) => [row.geography.id, row]),
  );
  const rows = districts.map((district) => {
    const observation = rowsByDistrict.get(district.district_id);
    return { ...district, observation, value: numericValue(observation) };
  });
  rows.sort((a, b) => {
    const byName = a.canonical_label.localeCompare(b.canonical_label, "en");
    if (lens.order === "name" || a.value === b.value) return byName;
    if (a.value === null) return 1;
    if (b.value === null) return -1;
    return lens.order === "high" ? b.value - a.value : a.value - b.value;
  });
  const reported = lens.rows.filter(
    (row) => row.value_status !== "unresolved_marker",
  ).length;

  return (
    <section className="stack" aria-labelledby="equity-explorer-title">
      <div className="panel">
        <h2 id="equity-explorer-title">Explore district indicators</h2>
        <label>
          Planning indicator
          <select
            value={selected}
            onChange={(event) => setSelected(Number(event.currentTarget.value))}
          >
            {groups.map((group) => (
              <optgroup key={group} label={group}>
                {lenses.map(({ group: entryGroup, title }, index) =>
                  entryGroup === group ? (
                    <option key={title} value={index}>
                      {title}
                    </option>
                  ) : null,
                )}
              </optgroup>
            ))}
          </select>
        </label>
      </div>
      <div className="equity-explorer-grid">
        {map ? (
          <div className="stack">
            <DistrictMap
              key={selected}
              districts={map}
              rows={lens.rows}
              title={lens.title}
            />
            <p className="heading-hint">
              Boundaries are simplified.{" "}
              {lens.rows.some((row) => row.value_status === "categorical_grade")
                ? "Each colour shows the grade a district reported."
                : "A darker colour means a higher value."}{" "}
              Striped districts have no value reported.
            </p>
          </div>
        ) : (
          <p className="notice">
            The map is unavailable. Use the table to see district values.
          </p>
        )}
        <div className="panel stack">
          <div>
            <div className="equity-values-heading">
              <h3 id="equity-values-title">{lens.title}</h3>
              <span className="source-pill">
                <strong>{lens.source}</strong>
                <span>{lens.period}</span>
                <span>District data</span>
              </span>
            </div>
            <p role="status" className="equity-status">
              {reported} of {districts.length} districts have a reported value.{" "}
              {lens.order === "name"
                ? "Districts are listed A to Z, not ranked."
                : `${lens.order === "high" ? "Highest" : "Lowest"} values first; districts with no value come last.`}
            </p>
            {lens.unitInferred && (
              <p className="heading-hint">
                The unit is inferred from the source column heading.
              </p>
            )}
          </div>
          <div
            className="table-scroll equity-district-values"
            role="region"
            aria-labelledby="equity-values-title"
            tabIndex={0}
            key={selected}
          >
            <table aria-labelledby="equity-values-title">
              <thead>
                <tr>
                  <th scope="col">District</th>
                  <th scope="col">Reported value</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ district_id, canonical_label, observation }) => (
                  <tr key={district_id}>
                    <th scope="row">
                      <Link href={`/districts/${district_id}`}>
                        {canonical_label}
                      </Link>
                    </th>
                    <td>{equityValue(observation)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
