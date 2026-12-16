"use client";

import { useState } from "react";
import { DistrictMap } from "./district-map";
import { formatMeasuredValue } from "@/lib/catalogue";
import type { MapDistrict, MapObservation } from "@/lib/dashboard-types";
import { rankEquityDistricts } from "@/lib/equity-comparison";
import { EquitySelect } from "./equity-select";

export type EquityLens = {
  title: string;
  group: string;
  order: "low" | "high" | "name";
  description?: string;
  source: string;
  period: string;
  unitInferred: boolean;
  rows: MapObservation[];
  reference?: MapObservation;
};

type District = { district_id: string; canonical_label: string };

function equityValue(row: MapObservation | undefined): string {
  if (!row) return "Not reported";
  if (row.value_status === "unresolved_marker") {
    return `No data (${row.value ?? "blank source cell"})`;
  }
  return formatMeasuredValue(row.value, row.unit);
}

export function EquityExplorer({
  lenses,
  districts,
  map,
  groups,
}: {
  lenses: EquityLens[];
  districts: District[];
  map: MapDistrict[] | null;
  groups: string[];
}) {
  const [selected, setSelected] = useState(0);
  const [selectedId, selectDistrict] = useState("");
  const lens = lenses[selected];
  const rows = rankEquityDistricts(districts, lens.rows, lens.order);
  const reported = lens.rows.filter(
    (row) => row.value_status !== "unresolved_marker",
  ).length;
  return (
    <section
      className="stack"
      aria-labelledby="equity-explorer-title"
      data-equity-topic={lens.group}
    >
      <div className="panel stack">
        <h3 id="equity-explorer-title">Explore reported district indicators</h3>
        <div className="equity-explorer-filters">
          <EquitySelect
            label="Selected district"
            value={selectedId}
            onValueChange={selectDistrict}
            options={[
              { value: "", label: "Choose a district" },
              ...districts.map(({ district_id, canonical_label }) => ({
                value: district_id,
                label: canonical_label,
              })),
            ]}
          />
          <EquitySelect
            label="Planning indicator"
            value={String(selected)}
            onValueChange={(value) => setSelected(Number(value))}
            options={groups.flatMap((group) =>
              lenses.flatMap(({ group: entryGroup, title }, index) =>
                entryGroup === group
                  ? [{ value: String(index), label: title, group }]
                  : [],
              ),
            )}
          />
        </div>
      </div>
      <div className="equity-explorer-grid">
        {map ? (
          <DistrictMap
            key={selected}
            districts={map}
            rows={lens.rows}
            title={lens.title}
            linkToDistrict={false}
            selectedDistrictId={selectedId}
            onDistrictSelect={selectDistrict}
          />
        ) : (
          <p className="notice">
            The map is unavailable. Use the table to see district values.
          </p>
        )}
        <div className="panel stack equity-values-card">
          <div>
            <div className="equity-values-heading">
              <h3 id="equity-values-title">{lens.title}</h3>
              <span className="source-pill">
                <strong>{lens.source}</strong>
                <span>{lens.period}</span>
                <span>District data</span>
              </span>
            </div>
            {lens.description && (
              <p className="heading-hint">{lens.description}</p>
            )}
            <p className="equity-up-reference">
              <strong>Uttar Pradesh reference:</strong>{" "}
              {lens.reference
                ? equityValue(lens.reference)
                : "Not available for this measure"}
            </p>
            <p role="status" className="equity-status">
              {reported} of {districts.length} districts have a reported value.{" "}
              {lens.order === "name"
                ? "Districts are listed A to Z, not ranked."
                : `${lens.order === "high" ? "Highest" : "Lowest"} values first; districts with no value come last.`}
            </p>
            <p className="heading-hint">
              Missing values are not zero and are not replaced with the UP
              reference.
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
                  <tr
                    key={district_id}
                    aria-current={
                      district_id === selectedId ? "true" : undefined
                    }
                  >
                    <th scope="row">{canonical_label}</th>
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
