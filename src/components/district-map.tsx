"use client";

import { useId, useState } from "react";
import { formatValue, unitLabel } from "@/lib/catalogue";
import {
  districtMapColours,
  districtMapOrangeColours,
  isDarkShade,
} from "@/lib/equity-indicator-map";
import type { MapDistrict, MapObservation } from "@/lib/dashboard-types";
import { useDistrictDialog } from "./district-dialog";
import { LoadingIndicator } from "./loading-indicator";

export function DistrictMap({
  districts,
  rows,
  title = "District map",
  linkToDistrict = true,
  selectedDistrictId,
  onDistrictSelect,
  orange = false,
  uniformObservedFill = false,
}: {
  districts: MapDistrict[];
  rows: MapObservation[];
  title?: string;
  linkToDistrict?: boolean;
  selectedDistrictId?: string;
  onDistrictSelect?: (id: string) => void;
  orange?: boolean;
  uniformObservedFill?: boolean;
}) {
  const colours = orange ? districtMapOrangeColours : districtMapColours;
  const observedFill = "var(--palette-surface-tint-blue)";
  const [selected, setSelected] = useState<string | null>(null);
  const dialog = useDistrictDialog();
  const [tooltip, setTooltip] = useState<{ x: number; y: number } | null>(null);
  const patternId = useId();
  const values = new Map(
    rows
      .filter(
        (row) =>
          row.geography.type === "district" &&
          districts.some((district) => district.id === row.geography.id),
      )
      .map((row) => [row.geography.id, row]),
  );
  const numeric = [...values.values()]
    .filter(
      (row): row is MapObservation & { value: number } =>
        row.value_status === "observed" && typeof row.value === "number",
    )
    .map((row) => row.value);
  const minimum = numeric.length ? Math.min(...numeric) : 0;
  const maximum = numeric.length ? Math.max(...numeric) : 0;
  const step = (maximum - minimum) / colours.length;
  const hasGrades = [...values.values()].some(
    (row) => row.value_status === "categorical_grade",
  );
  function fill(row: MapObservation | undefined) {
    if (row?.value_status === "observed" && typeof row.value === "number") {
      if (uniformObservedFill) return observedFill;
      const bin = step
        ? Math.min(colours.length - 1, Math.floor((row.value - minimum) / step))
        : 2;
      return colours[bin];
    }
    return row?.value_status === "categorical_grade"
      ? "#ddf3f0"
      : `url(#${patternId})`;
  }
  function valueLabel(row: MapObservation | undefined) {
    if (!row) return "No data";
    if (row.value_status === "unresolved_marker")
      return `No data (${row.value ?? "blank"})`;
    return `${formatValue(row.value)} ${unitLabel(row.unit)} (${row.source_period})`;
  }
  const current = districts.find((district) => district.id === selected);
  return (
    <section
      className="panel stack equity-map-card"
      aria-label="District indicator map"
    >
      <div className="equity-map-legend" aria-label="Map legend">
        {numeric.length > 0 &&
          (uniformObservedFill ? (
            <span className="equity-map-legend-item">
              <span
                className="equity-map-legend-swatch"
                style={{ backgroundColor: observedFill }}
                aria-hidden="true"
              />
              Reported value
            </span>
          ) : step ? (
            <div className="equity-map-scale">
              <span>Lower</span>
              <span className="equity-map-scale-swatches" aria-hidden="true">
                {colours.map((colour) => (
                  <span key={colour} style={{ backgroundColor: colour }} />
                ))}
              </span>
              <span>Higher</span>
            </div>
          ) : (
            <span className="equity-map-legend-item">
              <span
                className="equity-map-legend-swatch"
                style={{ backgroundColor: colours[2] }}
                aria-hidden="true"
              />
              Reported value
            </span>
          ))}
        {hasGrades && (
          <span className="equity-map-legend-item">
            <span
              className="equity-map-legend-swatch"
              style={{ backgroundColor: "#ddf3f0" }}
              aria-hidden="true"
            />
            Grade reported
          </span>
        )}
        <span className="equity-map-legend-item">
          <span className="equity-map-no-data" aria-hidden="true" />
          No data
        </span>
      </div>
      <div className="district-map-frame">
        <svg
          viewBox="0 0 510 490"
          className="district-map"
          role="group"
          aria-label={`${title}: ${districts.length} districts of Uttar Pradesh.${linkToDistrict ? " Select a district to open its factsheet." : " Focus on a district to see its value."}`}
        >
          <defs>
            <pattern
              id={patternId}
              width="6"
              height="6"
              patternUnits="userSpaceOnUse"
            >
              <rect width="6" height="6" fill="#e2e2e6" />
              <path d="M0 6L6 0" stroke="#6b7280" />
            </pattern>
          </defs>
          {districts.map((district) => {
            const label = `${district.name}: ${valueLabel(values.get(district.id))}`;
            const districtFill = fill(values.get(district.id));
            return (
              <g key={district.id}>
                <a
                  href={linkToDistrict ? dialog.href(district.id) : undefined}
                  role={
                    linkToDistrict
                      ? undefined
                      : onDistrictSelect
                        ? "button"
                        : "img"
                  }
                  tabIndex={linkToDistrict ? undefined : 0}
                  aria-label={label}
                  aria-pressed={
                    !linkToDistrict && onDistrictSelect
                      ? selectedDistrictId === district.id
                      : undefined
                  }
                  onClick={(event) => {
                    if (linkToDistrict) {
                      if (
                        event.button !== 0 ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                      )
                        return;
                      event.preventDefault();
                      event.currentTarget.focus();
                      dialog.open(district.id);
                    } else {
                      setSelected(district.id);
                      setTooltip({ x: 2, y: 2 });
                      onDistrictSelect?.(district.id);
                    }
                  }}
                  onFocus={() => {
                    setSelected(district.id);
                    setTooltip({ x: 2, y: 2 });
                  }}
                  onBlur={() => {
                    setSelected(null);
                    setTooltip(null);
                  }}
                  onMouseMove={(event) => {
                    const rect = event.currentTarget
                      .closest("svg")!
                      .getBoundingClientRect();
                    setSelected(district.id);
                    setTooltip({
                      x: Math.max(
                        0,
                        Math.min(
                          100 - (240 / rect.width) * 100,
                          ((event.clientX - rect.left + 12) / rect.width) * 100,
                        ),
                      ),
                      y: Math.min(
                        75,
                        ((event.clientY - rect.top + 12) / rect.height) * 100,
                      ),
                    });
                  }}
                  onMouseLeave={() => {
                    setSelected(null);
                    setTooltip(null);
                  }}
                  onKeyDown={(event) => {
                    if (linkToDistrict && event.key === " ") {
                      event.preventDefault();
                      dialog.open(district.id);
                    }
                    if (
                      !linkToDistrict &&
                      onDistrictSelect &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      onDistrictSelect(district.id);
                    }
                    if (event.key === "Escape") {
                      setSelected(null);
                      setTooltip(null);
                    }
                  }}
                >
                  <path
                    d={district.path}
                    fill={districtFill}
                    fillRule="evenodd"
                    stroke={
                      selected === district.id ||
                      selectedDistrictId === district.id
                        ? "#0f1e33"
                        : "#ffffff"
                    }
                    strokeWidth={
                      selected === district.id ||
                      selectedDistrictId === district.id
                        ? 2
                        : 1
                    }
                  >
                    <title>{label}</title>
                  </path>
                </a>
                <text
                  x={district.label.x}
                  y={district.label.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="district-map-label"
                  color={isDarkShade(districtFill) ? "#ffffff" : "#0f1e33"}
                  aria-hidden="true"
                >
                  {district.name}
                </text>
              </g>
            );
          })}
        </svg>
        {current && tooltip && (
          <div
            className="district-map-tooltip"
            style={{ left: `${tooltip.x}%`, top: `${tooltip.y}%` }}
            aria-hidden="true"
          >
            <strong>{current.name}</strong>:{" "}
            {valueLabel(values.get(current.id))}
          </div>
        )}
      </div>
      <p role="status" className="sr-only">
        {current
          ? `${current.name}: ${valueLabel(values.get(current.id))}`
          : ""}
      </p>
      {dialog.pending && (
        <LoadingIndicator label="Loading district factsheet..." />
      )}
    </section>
  );
}
