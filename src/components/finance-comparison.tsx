import React from "react";
import {
  formatFinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";
import { FinanceNotice } from "@/components/finance-notice";

type ComparisonRow = {
  id: string;
  cells: string[];
  isTotal?: boolean;
};

function comparisonCell(row: FinanceRow, column: string) {
  return row.cells.find((cell) => cell.column === column);
}

function comparisonText(row: FinanceRow, column: string, sheetName: string) {
  const cell = comparisonCell(row, column);
  if (typeof cell?.value !== "string")
    throw new Error(
      `Missing finance comparison label: ${sheetName}!${column}${row.number}.`,
    );
  return cell.value;
}

function displayCell(row: FinanceRow, column: string) {
  return formatFinanceCell(comparisonCell(row, column));
}

function sheetNamed(sheets: FinanceSheet[], name: string) {
  const sheet = sheets.find((entry) => entry.name === name);
  if (!sheet) throw new Error(`Missing finance comparison sheet: ${name}.`);
  return sheet;
}

function tableRows(sheet: FinanceSheet) {
  const table = sheet.tables[0];
  if (!table)
    throw new Error(`Missing finance comparison table: ${sheet.name}.`);
  return sheet.rows.filter(
    ({ number }) => number > table.header && number <= table.end,
  );
}

function schemeKey(label: string) {
  const normalized = label
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+Education$/i, "")
    .trim()
    .toLowerCase();
  if (normalized === "elementary") return "elementary";
  if (normalized === "secondary") return "secondary";
  if (normalized === "teacher") return "teacher";
  if (normalized === "total") return "total";
  throw new Error(`Unknown finance scheme in comparison: ${label}.`);
}

function rowsByScheme(sheet: FinanceSheet) {
  const rows = new Map<string, FinanceRow>();
  for (const row of tableRows(sheet)) {
    const key = schemeKey(comparisonText(row, "A", sheet.name));
    if (rows.has(key))
      throw new Error(`Duplicate finance scheme in comparison: ${key}.`);
    rows.set(key, row);
  }
  return rows;
}

function rowsByComponent(sheet: FinanceSheet) {
  const rows = new Map<string, FinanceRow>();
  for (const row of tableRows(sheet)) {
    const label = comparisonText(row, "A", sheet.name);
    if (/^(?:Printed totals?|Difference\b)/i.test(label)) continue;
    if (rows.has(label))
      throw new Error(`Duplicate finance component in comparison: ${label}.`);
    rows.set(label, row);
  }
  return rows;
}

function ComparisonTable({
  label,
  headers,
  rows,
  numericColumns,
}: {
  label: string;
  headers: string[];
  rows: ComparisonRow[];
  numericColumns: number[];
}) {
  return (
    <div
      className="table-scroll finance-table-scroll finance-comparison-scroll"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="finance-table">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th scope="col" key={header}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, cells, isTotal }) => (
            <tr key={id} className={isTotal ? "finance-total-row" : undefined}>
              {cells.map((cell, index) => (
                <td
                  key={`${id}-${index}`}
                  className={
                    numericColumns.includes(index)
                      ? "numeric"
                      : "finance-text-cell"
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FinanceComparison({ sheets }: { sheets: FinanceSheet[] }) {
  const previousBudget = sheetNamed(sheets, "PAB_Overview");
  const currentBudget = sheetNamed(sheets, "PAB26_Overview");
  const previousSchemes = rowsByScheme(previousBudget);
  const currentSchemes = rowsByScheme(currentBudget);
  if (
    previousSchemes.size !== currentSchemes.size ||
    [...previousSchemes.keys()].some((key) => !currentSchemes.has(key))
  )
    throw new Error("Finance budget schemes do not match across periods.");

  const schemeLabels: Record<string, string> = {
    elementary: "Elementary education",
    secondary: "Secondary education",
    teacher: "Teacher education",
    total: "Total",
  };
  const budgetRows = [...previousSchemes].map(([key, previous]) => {
    const current = currentSchemes.get(key);
    if (!current)
      throw new Error(`Missing current finance scheme: ${schemeLabels[key]}.`);
    return {
      id: key,
      cells: [
        schemeLabels[key],
        displayCell(previous, "E"),
        displayCell(current, "E"),
      ],
      isTotal: key === "total",
    };
  });

  const previousComponents = sheetNamed(sheets, "PAB_Components");
  const currentComponents = sheetNamed(sheets, "PAB26_Components");
  const previousComponentRows = rowsByComponent(previousComponents);
  const currentComponentRows = rowsByComponent(currentComponents);
  if (
    previousComponentRows.size !== currentComponentRows.size ||
    [...previousComponentRows.keys()].some(
      (label) => !currentComponentRows.has(label),
    )
  )
    throw new Error("Finance components do not match across periods.");

  const componentRows = [...previousComponentRows].map(([label, previous]) => {
    const current = currentComponentRows.get(label);
    if (!current)
      throw new Error(`Missing current finance component: ${label}.`);
    return {
      id: label,
      cells: [label, displayCell(previous, "P"), displayCell(current, "Q")],
      isTotal: label === "Total",
    };
  });

  const previousEquity = sheetNamed(sheets, "PAB_Equity_Lines");
  const currentEquity = sheetNamed(sheets, "PAB26_Equity_Lines");
  const equityRows = [
    ...tableRows(previousEquity).map((row) => ({
      id: `2025-26-${row.number}`,
      cells: [
        "2025-26",
        displayCell(row, "A"),
        displayCell(row, "B"),
        displayCell(row, "C"),
        displayCell(row, "F"),
        displayCell(row, "G"),
      ],
    })),
    ...tableRows(currentEquity).map((row) => ({
      id: `2026-27-${row.number}`,
      cells: [
        "2026-27",
        displayCell(row, "A"),
        displayCell(row, "B"),
        displayCell(row, "C"),
        displayCell(row, "F"),
        displayCell(row, "G"),
      ],
    })),
  ];

  return (
    <section
      className="panel stack finance-comparison"
      aria-labelledby="finance-comparison-heading"
    >
      <header className="stack finance-comparison-heading">
        <h2 id="finance-comparison-heading">Compare available years</h2>
        <FinanceNotice variant="note" title="How to compare">
          Compare fresh approvals and recommended component budgets side by
          side. Equity activities are listed for both years, but are not matched
          line by line because the activity lists differ.
        </FinanceNotice>
      </header>
      <div className="finance-comparison-grid">
        <section className="stack finance-comparison-card">
          <div>
            <h3>Fresh budget by education level</h3>
            <FinanceNotice variant="note" title="Fresh approval">
              Fresh approvals only. Total approved amounts include spill-over
              and are not compared here because their reporting bases differ.
            </FinanceNotice>
          </div>
          <ComparisonTable
            label="Fresh budget by education level, 2025-26 and 2026-27"
            headers={[
              "Education level",
              "2025-26 fresh approval (Rs lakh)",
              "2026-27 fresh approval (Rs lakh)",
            ]}
            rows={budgetRows}
            numericColumns={[1, 2]}
          />
        </section>
        <section className="stack finance-comparison-card">
          <div>
            <h3>Recommended budget by major component</h3>
            <FinanceNotice variant="note" title="Recommended totals">
              Source-reported recommended totals, shown side by side without
              calculating a new increase or decrease.
            </FinanceNotice>
          </div>
          <ComparisonTable
            label="Recommended budget by major component, 2025-26 and 2026-27"
            headers={[
              "Major component",
              "2025-26 recommended (Rs lakh)",
              "2026-27 recommended (Rs lakh)",
            ]}
            rows={componentRows}
            numericColumns={[1, 2]}
          />
        </section>
      </div>
      <details className="finance-comparison-details">
        <summary>View equity activities for both years</summary>
        <FinanceNotice variant="note" title="Equity activity lists">
          These are the source-listed activities and recommendations. Some lines
          differ between years, so the table does not calculate year-to-year
          changes. “Not available” means the source has no value for that entry.
        </FinanceNotice>
        <ComparisonTable
          label="Equity activities for both years"
          headers={[
            "Year",
            "Equity area",
            "Level",
            "Activity",
            "Recommended units",
            "Recommended amount (Rs lakh)",
          ]}
          rows={equityRows}
          numericColumns={[4, 5]}
        />
      </details>
      <FinanceNotice variant="note" title="Spill-over">
        The spill-over reports cover different earlier works and use different
        measures, so they remain in their original reports below rather than
        being shown as a year-to-year change.
      </FinanceNotice>
    </section>
  );
}
