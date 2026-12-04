import { ATTRIBUTION, DISCLAIMER } from "./catalogue";
import type { Report } from "./dashboard-types";

export function csvCell(value: number | string | null): string {
  if (typeof value === "number") {
    if (!Number.isFinite(value))
      throw new Error("Cannot export a non-finite numeric value.");
    return String(value);
  }
  const text = value ?? "";
  const safe = /^[=+\-@\t\r\n]/.test(text) ? `'${text}` : text;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function reportCsv(report: Report): string {
  const rows: (string | number | null)[][] = [
    ["report", report.title],
    ["active_filters", report.filters],
    ["disclaimer", DISCLAIMER],
    ["attribution", ATTRIBUTION],
    ...report.omissions.map((reason) => ["omission", reason]),
    [
      "geography",
      "indicator_id",
      "indicator",
      "period",
      "dimensions",
      "value",
      "status",
      "unit",
      "unit_status",
      "source",
      "value_type",
      "source_sha256",
    ],
    ...report.rows.map((row) => [
      row.geography,
      row.indicator_id,
      row.indicator,
      row.period,
      row.dimensions,
      row.value,
      row.status,
      row.unit,
      row.unit_status,
      row.source,
      row.value_type,
      row.source_sha256,
    ]),
  ];
  return (
    "\uFEFF" +
    rows.map((row) => row.map(csvCell).join(",")).join("\r\n") +
    "\r\n"
  );
}
