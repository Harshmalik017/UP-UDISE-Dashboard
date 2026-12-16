import { formatMeasuredValue, sourceLabel } from "@/lib/catalogue";
import { loadPartition } from "@/lib/dashboard-data";
import type { MapObservation, Observation } from "@/lib/dashboard-types";

export type EquitySeriesSpec = {
  table: number;
  column: string;
  management?: "All Management" | "State Government";
  workbook?: "WB-IN";
};

export function loadEquitySeries(
  spec: EquitySeriesSpec,
  grain: Observation["geography"]["type"],
) {
  const workbook = spec.workbook ?? "WB-UP";
  const partition = loadPartition(`${workbook}-T${spec.table}`);
  const sheet = `Tab-${String(spec.table).toLowerCase()}`;
  const key = `${workbook}!${sheet}!${spec.column}`;
  const binding = partition.bindings.find(
    ({ binding_key }) => binding_key === key,
  );
  const observations = partition.observations.filter(
    (row) =>
      row.provenance.binding_key === key &&
      row.geography.type === grain &&
      (grain === "district" || row.geography.id === "up") &&
      (spec.management
        ? row.dimensions["Magagement [A]"] === spec.management
        : Object.keys(row.dimensions).length === 0),
  );
  const first = observations[0];
  if (
    !binding ||
    !first ||
    observations.some((row) => row.source_period !== first.source_period) ||
    new Set(observations.map((row) => row.geography.id)).size !==
      observations.length
  ) {
    throw new Error(`Invalid ${grain} equity planning series: ${key}.`);
  }
  const rows: MapObservation[] = observations.map(
    ({ geography, source_period, value, value_status, unit }) => ({
      geography,
      source_period,
      value,
      value_status,
      unit,
    }),
  );
  const period = first.source_period;
  return {
    rows,
    source: sourceLabel(binding.source_family),
    period:
      first.estimate_status === "BUDGET ESTIMATE"
        ? `${period} (BE)`
        : period.replace(/^(Assessment 2024|Survey 2025) \(.*\)$/, "$1"),
    unitInferred: binding.unit_status.startsWith("inferred"),
  };
}

export function formatEquityValue(row: MapObservation): string {
  if (row.value_status === "unresolved_marker") {
    return `No data (${row.value ?? "blank source cell"})`;
  }
  if (typeof row.value !== "number")
    return formatMeasuredValue(row.value, row.unit);
  const number = (digits: number) =>
    row.value!.toLocaleString("en-IN", { maximumFractionDigits: digits });
  switch (row.unit) {
    case "percent":
      return `${number(2)}%`;
    case "ratio/index":
      return row.value.toLocaleString("en-IN", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2,
      });
    case "Rupees per student":
      return `₹${number(0)}`;
    case "Rupees in thousands":
      return `₹${(row.value / 10_000).toLocaleString("en-IN", { maximumFractionDigits: 0 })} crore`;
    default:
      return formatMeasuredValue(row.value, row.unit);
  }
}
