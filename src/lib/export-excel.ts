import { ATTRIBUTION, DISCLAIMER } from "./catalogue";
import type { Report, ReportRow } from "./dashboard-types";

export async function reportExcel(report: Report): Promise<Blob> {
  const { default: writeExcelFile } =
    await import("write-excel-file/universal");
  const context = [
    ["Report", report.title],
    ["Scope", report.filters],
    ["Disclaimer", DISCLAIMER],
    ["Attribution", ATTRIBUTION],
    ...report.omissions.map((reason) => ["Omission", reason]),
  ];
  const columns = [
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
  ] satisfies (keyof ReportRow)[];
  const data = [
    columns,
    ...report.rows.map((row) =>
      columns.map((key) => {
        const value = row[key];
        if (typeof value === "number" && !Number.isFinite(value)) {
          throw new Error("Cannot export a non-finite numeric value.");
        }
        return value;
      }),
    ),
  ];
  return writeExcelFile([
    { sheet: "Report context", data: context },
    { sheet: "Source observations", data, stickyRowsCount: 1 },
  ]).toBlob();
}
