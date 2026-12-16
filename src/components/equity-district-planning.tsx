"use client";

import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { Check, TriangleAlert } from "lucide-react";
import {
  equityThemeIcons,
  equityParameters,
} from "@/components/equity-theme-icons";
import type { MapDistrict } from "@/lib/dashboard-types";
import type { EquityBottomTenIndicator } from "@/lib/equity-bottom-ten";
import { formatValue } from "@/lib/catalogue";
import { equityMapLabels } from "@/lib/equity-map-labels";
import { EquitySelect } from "@/components/equity-select";

type District = { district_id: string; canonical_label: string };

function MapLabels({
  districts,
  dense = false,
}: {
  districts: MapDistrict[];
  dense?: boolean;
}) {
  const labels = useMemo(
    () => equityMapLabels(districts, dense),
    [districts, dense],
  );
  return (
    <g className="equity-planning-map-labels" aria-hidden="true">
      {labels.map(({ id, x, y, anchorX, anchorY, lines, textAnchor }) => (
        <g key={id} data-district-id={id}>
          <line
            x1={anchorX}
            y1={anchorY}
            x2={x}
            y2={y}
            className="equity-map-label-leader"
          />
          <text textAnchor={textAnchor} dominantBaseline="central">
            {lines.map((word, index) => (
              <tspan
                key={index}
                x={x}
                y={y + (index - (lines.length - 1) / 2) * 10}
              >
                {word}
              </tspan>
            ))}
          </text>
        </g>
      ))}
    </g>
  );
}

function sourceValue(
  value: number | string | null,
  unit: EquityBottomTenIndicator["unit"],
) {
  if (typeof value !== "number")
    return `Not available (${value === null || value === "" ? "blank" : value})`;
  return `${formatValue(value)}${unit === "percent" ? "%" : unit === "percentage points" ? " pp" : ""}`;
}

export function EquityDistrictPlanning({
  districts,
  map,
  priorityEvidence,
  indicators,
}: {
  districts: District[];
  map: MapDistrict[] | null;
  priorityEvidence: ReactNode;
  indicators: EquityBottomTenIndicator[];
}) {
  const [selected, setSelected] = useState(0);
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  useEffect(() => {
    if (!selectedRow) return;
    const { scrollX, scrollY } = window;
    const clearSelection = () => {
      if (window.scrollX !== scrollX || window.scrollY !== scrollY)
        setSelectedRow(null);
    };
    window.addEventListener("scroll", clearSelection, { passive: true });
    return () => window.removeEventListener("scroll", clearSelection);
  }, [selectedRow]);
  const indicator = indicators[selected];
  if (!indicator) {
    throw new Error("The selected Bottom10_Lists indicator is unavailable.");
  }
  const parameters = equityParameters.map((parameter) => ({
    ...parameter,
    districtIds: new Set(
      indicators
        .filter((entry) => entry.parameter === parameter.title)
        .flatMap((entry) =>
          entry.districts.map(({ district_id }) => district_id),
        ),
    ),
  }));
  const bottomTen = indicator.districts;
  const bottomTenIds = new Set(bottomTen.map(({ district_id }) => district_id));
  const prefix = useId().replace(/:/g, "");
  const midpoint = Math.ceil(districts.length / 2);
  const districtColumns = [
    districts.slice(0, midpoint),
    districts.slice(midpoint),
  ];
  const pathId = (id: string) => `${prefix}-${id}`;
  const selectIndicator = (index: number) => {
    setSelected(index);
  };

  return (
    <section
      className="stack equity-district-planning"
      aria-labelledby="district-planning-title"
    >
      {map && (
        <svg className="equity-map-definitions" aria-hidden="true">
          <defs>
            {map.map((district) => (
              <path
                id={pathId(district.id)}
                key={district.id}
                d={district.path}
                fillRule="evenodd"
              />
            ))}
          </defs>
        </svg>
      )}
      <div className="panel stack equity-headed-panel">
        <h2 id="district-planning-title" className="equity-card-heading">
          Bottom-ten district indicators
        </h2>
        <div className="equity-bottom-ten-filters">
          <EquitySelect
            label="Parameter"
            value={indicator.parameter}
            onValueChange={(value) =>
              selectIndicator(
                indicators.findIndex(({ parameter }) => parameter === value),
              )
            }
            options={parameters.map(({ title }) => ({
              value: title,
              label: title,
            }))}
          />
          <EquitySelect
            label="Indicator"
            value={String(selected)}
            onValueChange={(value) => selectIndicator(Number(value))}
            options={indicators.flatMap((entry, index) =>
              entry.parameter === indicator.parameter
                ? [
                    {
                      value: String(index),
                      label: `${entry.code}. ${entry.title}`,
                    },
                  ]
                : [],
            )}
          />
        </div>
        <div className="equity-bottom-ten-layout">
          <div className="equity-planning-map-frame">
            {map ? (
              <>
                <svg
                  viewBox="0 0 510 490"
                  className="equity-planning-map"
                  role="img"
                  aria-label={`Uttar Pradesh: ${bottomTen.length} bottom-ten districts highlighted for ${indicator.title}`}
                >
                  {map.map((district) => (
                    <g key={district.id}>
                      <title>{`${district.name}${bottomTenIds.has(district.id) ? " — in the bottom ten" : " — not in the bottom ten"}`}</title>
                      <use
                        href={`#${pathId(district.id)}`}
                        className={`equity-map-district${bottomTenIds.has(district.id) ? " is-bottom-ten" : ""}`}
                      />
                    </g>
                  ))}
                  <MapLabels
                    districts={map.filter(({ id }) => bottomTenIds.has(id))}
                  />
                </svg>
              </>
            ) : (
              <p className="notice">
                The map is unavailable. The table still lists the bottom-ten
                districts.
              </p>
            )}
          </div>
          <article
            className="stack equity-bottom-ten-card"
            aria-labelledby="equity-bottom-ten-title"
          >
            <div className="equity-card-heading equity-bottom-ten-heading">
              <h3 id="equity-bottom-ten-title">
                {indicator.code}. {indicator.title}
              </h3>
              <div className="equity-bottom-ten-pills">
                <p
                  className="source-pill"
                  title={`Equity analysis: Bottom10_Lists row ${indicator.sourceRow}; values: ${indicator.sourceSheet}. Units inferred from source headings, not independently reconciled.`}
                >
                  <strong>Source: {indicator.sourceLabel}</strong>
                </p>
                <p className="equity-caution-pill">
                  <TriangleAlert size={18} aria-hidden="true" />
                  <strong>Worse when:</strong> {indicator.worseWhen}
                </p>
              </div>
            </div>
            <div
              className="table-scroll"
              role="region"
              aria-labelledby="equity-bottom-ten-title"
              tabIndex={0}
            >
              <table>
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">District</th>
                    <th scope="col">District value</th>
                    <th scope="col">UP value</th>
                  </tr>
                </thead>
                <tbody>
                  {bottomTen.map(
                    ({ district_id, canonical_label, value }, index) => (
                      <tr key={district_id}>
                        <td>{index + 1}</td>
                        <th scope="row">{canonical_label}</th>
                        <td>{sourceValue(value, indicator.unit)}</td>
                        <td>
                          {sourceValue(indicator.upValue, indicator.unit)}
                        </td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
          </article>
        </div>
      </div>

      {priorityEvidence}
      <section
        className="panel stack equity-focus-maps equity-headed-panel"
        id="equity-recommendations"
        aria-labelledby="equity-focus-title"
      >
        <h3 id="equity-focus-title" className="equity-card-heading">
          Districts highlighted across {parameters.length} equity parameters
        </h3>
        <div className="stack">
          <div className="equity-theme-maps">
            {parameters.map((parameter) => {
              const ids = parameter.districtIds;
              const Icon = equityThemeIcons[parameter.icon];
              return (
                <article
                  className={`equity-theme-map-card equity-theme-${parameter.icon}`}
                  key={parameter.title}
                  title="Districts named in this parameter's source bottom-ten lists. Membership is not a severity score; boundaries are illustrative."
                >
                  <div className="equity-theme-card-heading">
                    <h4>
                      <Icon size={20} aria-hidden="true" />
                      {parameter.title}
                    </h4>
                    <span
                      className="equity-district-count"
                      aria-label={`${ids.size} districts named in this parameter's bottom-ten lists`}
                    >
                      {ids.size} districts
                    </span>
                  </div>
                  {map ? (
                    <svg
                      viewBox="-150 -20 810 530"
                      className="equity-theme-map"
                      role="img"
                      aria-label={`${parameter.title}: ${ids.size} named districts, labelled on the map`}
                    >
                      {map.map((district) => (
                        <use
                          key={district.id}
                          href={`#${pathId(district.id)}`}
                          className={`equity-map-district${ids.has(district.id) ? " is-named" : ""}`}
                        >
                          <title>{district.name}</title>
                        </use>
                      ))}
                      <MapLabels
                        districts={map.filter(({ id }) => ids.has(id))}
                        dense
                      />
                    </svg>
                  ) : (
                    <p className="notice">Map unavailable.</p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section
        className="panel stack equity-headed-panel"
        aria-labelledby="equity-focus-breakdown-title"
      >
        <h3 id="equity-focus-breakdown-title" className="equity-card-heading">
          All-district parameter breakdown
        </h3>
        <div className="stack">
          <p id="equity-matrix-help" className="heading-hint">
            Red tick: named in the parameter&apos;s bottom-ten lists. Dash: not
            named, not an absence of need. Select a district to highlight its
            row; page scrolling clears the highlight.
          </p>
          <div
            className="table-scroll equity-parameter-matrix"
            role="region"
            aria-label="District and parameter membership matrix"
            aria-describedby="equity-matrix-help"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">District</th>
                  {parameters.map(({ title }) => (
                    <th key={title} scope="col">
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {districts.map(({ district_id, canonical_label }) => (
                  <tr
                    key={district_id}
                    className={
                      selectedRow === district_id ? "is-highlighted" : undefined
                    }
                    onClick={() =>
                      setSelectedRow(
                        selectedRow === district_id ? null : district_id,
                      )
                    }
                  >
                    <th scope="row">
                      <button
                        type="button"
                        aria-pressed={selectedRow === district_id}
                      >
                        {canonical_label}
                      </button>
                    </th>
                    {parameters.map(({ title, districtIds }) => (
                      <td key={title}>
                        {districtIds.has(district_id) ? (
                          <Check
                            className="equity-membership-tick"
                            size={18}
                            role="img"
                            aria-label="Named in bottom-ten lists"
                          />
                        ) : (
                          <span aria-label="Not named in bottom-ten lists">
                            -
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="equity-focus-tables">
            {districtColumns.map((column, index) => (
              <div className="equity-focus-table-card" key={index}>
                <table
                  aria-label={`All-district parameter breakdown, part ${index + 1}. Counts are parameter memberships, not indicator totals or severity. A dash means not named, not no need.`}
                >
                  <thead>
                    <tr>
                      <th scope="col">District</th>
                      <th scope="col">Parameters</th>
                      <th scope="col">Named in bottom-ten lists</th>
                    </tr>
                  </thead>
                  <tbody>
                    {column.map((district) => {
                      const namedParameters = parameters.filter(
                        ({ districtIds }) =>
                          districtIds.has(district.district_id),
                      );
                      return (
                        <tr
                          key={district.district_id}
                          data-focus-count={namedParameters.length}
                        >
                          <th scope="row">{district.canonical_label}</th>
                          <td>
                            {namedParameters.length} / {parameters.length}
                          </td>
                          <td>
                            {namedParameters.length
                              ? namedParameters
                                  .map(({ title }) => title)
                                  .join("; ")
                              : "-"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
