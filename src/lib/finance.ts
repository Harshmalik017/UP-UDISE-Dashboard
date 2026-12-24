export type FinanceCell = {
  column: string;
  value: string | number | null;
  format: string;
  formula: string | null;
};

export type FinanceRow = { number: number; cells: FinanceCell[] };
export type FinanceSheet = {
  name: string;
  group: string;
  label: string;
  column_count: number;
  tables: { header: number; end: number }[];
  rows: FinanceRow[];
};
export type FinancePublication = {
  schema_version: number;
  source: { file: string; sha256: string };
  sheets: FinanceSheet[];
};

export function financeDisplayText(text: string): string {
  return text
    .replace(
      /\b(?:PAB(?:26)?_[A-Za-z_]+|Equity_PAB_Linkage|R\d{2}_[A-Za-z_]+|State_Context|Vulnerability_Frequency)\b(?:!\$?[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?)?/g,
      (reference) =>
        reference
          .split("!")[0]
          .replace(/^Equity_PAB_Linkage$/, "Equity and finance linkage")
          .replace(/^PAB26_/, "2026-27 ")
          .replace(/^PAB_/, "2025-26 ")
          .replace(/^R\d{2}_/, "")
          .replace(/SubComponents/g, "Sub-components")
          .replace(/District_Alloc/g, "District allocations")
          .replace(/Spillover/g, "Spill-over")
          .replace(/_/g, " "),
    )
    .replace(/\s*\([A-Z]{1,3} row \d+\)/g, "")
    .replace(/,? row \d+/g, "");
}

export function formatFinanceCell(cell: FinanceCell | undefined): string {
  if (!cell || cell.value === null || cell.value === "") return "Not available";
  if (typeof cell.value === "string") return financeDisplayText(cell.value);
  const percent = cell.format.includes("%");
  const precision =
    cell.format === "General"
      ? undefined
      : (cell.format.split(";")[0].match(/\.(0+)/)?.[1].length ?? 0);
  const formatted = new Intl.NumberFormat("en-IN", {
    style: percent ? "percent" : "decimal",
    minimumFractionDigits: precision,
    maximumFractionDigits: precision ?? 8,
  }).format(cell.value);
  return cell.format.startsWith("\\+") && cell.value >= 0
    ? `+${formatted}`
    : formatted;
}

export function financeCell(sheet: FinanceSheet, address: string) {
  const match = /^([A-Z]+)(\d+)$/.exec(address);
  if (!match) throw new Error(`Invalid finance cell address: ${address}.`);
  const cell = sheet.rows
    .find((row) => row.number === Number(match[2]))
    ?.cells.find(({ column }) => column === match[1]);
  if (!cell)
    throw new Error(`Missing finance source cell: ${sheet.name}!${address}.`);
  return cell;
}

export function financeReportForPeriod(
  sheets: FinanceSheet[],
  current: FinanceSheet,
  group: string,
): FinanceSheet {
  const available = sheets.filter((sheet) => sheet.group === group);
  if (!available.length) throw new Error(`Unknown finance period: ${group}.`);
  return (
    available.find((sheet) => sheet.label === current.label) ?? available[0]
  );
}

export function financeTableSection(
  sheet: FinanceSheet,
  tableIndex: number,
): FinanceSheet {
  const table = sheet.tables[tableIndex];
  if (!table)
    throw new Error(`Missing finance table ${tableIndex + 1}: ${sheet.name}.`);

  const nextTable = sheet.tables[tableIndex + 1];
  const sectionHeading = (row: FinanceRow) =>
    row.cells.length === 1 &&
    typeof row.cells[0].value === "string" &&
    /^[A-Z]\.\s/.test(row.cells[0].value);
  const precedingHeading = sheet.rows.find(
    (row) => row.number === table.header - 1 && sectionHeading(row),
  );
  const followingHeading = sheet.rows.find(
    (row) =>
      row.number > table.end &&
      (!nextTable || row.number < nextTable.header) &&
      sectionHeading(row),
  );
  const start = precedingHeading?.number ?? table.header;
  const end = followingHeading
    ? followingHeading.number - 1
    : nextTable
      ? nextTable.header - 1
      : (sheet.rows.at(-1)?.number ?? table.end);

  return {
    ...sheet,
    rows: sheet.rows.filter(({ number }) => number >= start && number <= end),
    tables: [table],
  };
}
