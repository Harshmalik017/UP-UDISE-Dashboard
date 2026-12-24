import React from "react";
import {
  ChartNoAxesCombined,
  ArrowDown,
  ArrowUp,
  HeartHandshake,
  Layers,
  Wallet,
} from "lucide-react";
import {
  formatFinanceCell,
  type FinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";
import { FinanceNotice } from "@/components/finance-notice";
import { financeCardIcon } from "@/components/finance-card-icon";

type ComparisonRow = {
  id: string;
  cells: string[];
  isTotal?: boolean;
  change?: { cell?: FinanceCell; basisMatches: boolean };
};

function FinanceChange({
  change,
}: {
  change: NonNullable<ComparisonRow["change"]>;
}) {
  const { cell, basisMatches } = change;
  const value = cell?.value;
  const direction =
    basisMatches && typeof value === "number"
      ? value > 0
        ? "increase"
        : value < 0
          ? "decrease"
          : "unchanged"
      : "unavailable";
  const Icon = direction === "increase" ? ArrowUp : ArrowDown;
  return (
    <span
      className={`finance-comparison-change finance-comparison-change--${direction}`}
      title={typeof value === "number" ? `Raw value: ${value}` : undefined}
    >
      {(direction === "increase" || direction === "decrease") && (
        <Icon size={14} aria-hidden="true" />
      )}
      {!basisMatches
        ? "Change unavailable: comparison basis differs"
        : `${direction === "increase" ? "Increase" : direction === "decrease" ? "Decrease" : direction === "unchanged" ? "No change" : "Change"} ${formatFinanceCell(cell)}`}
    </span>
  );
}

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

function ComparisonCards({
  label,
  headers,
  rows,
  titleColumn = 0,
  yearly = false,
}: {
  label: string;
  headers: string[];
  rows: ComparisonRow[];
  titleColumn?: number;
  yearly?: boolean;
}) {
  return (
    <div className="finance-comparison-cards" role="region" aria-label={label}>
      {rows.map(({ id, cells, isTotal, change }) => {
        const CardIcon = financeCardIcon(
          titleColumn === 3 ? cells[1] : cells[titleColumn],
          isTotal,
        );
        return (
          <article
            key={id}
            className={`finance-comparison-item${isTotal ? " finance-comparison-item--total" : ""}`}
          >
            <h4>
              <CardIcon size={16} aria-hidden="true" />
              {cells[titleColumn]}
            </h4>
            <dl className={yearly ? "finance-comparison-years" : undefined}>
              {cells.map((cell, index) =>
                index === titleColumn ? null : (
                  <div
                    className={yearly ? "finance-comparison-year" : undefined}
                    key={headers[index]}
                  >
                    <dt>{headers[index]}</dt>
                    <dd>{cell}</dd>
                  </div>
                ),
              )}
            </dl>
            {change && <FinanceChange change={change} />}
          </article>
        );
      })}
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
    const previousValue = comparisonCell(previous, "P")?.value;
    const sourceBasis = comparisonCell(current, "T")?.value;
    return {
      id: label,
      cells: [label, displayCell(previous, "P"), displayCell(current, "Q")],
      isTotal: label === "Total",
      change: {
        cell: comparisonCell(current, "U"),
        basisMatches:
          typeof previousValue === "number" &&
          typeof sourceBasis === "number" &&
          previousValue === sourceBasis,
      },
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
        <h2 id="finance-comparison-heading" tabIndex={-1}>
          <ChartNoAxesCombined size={19} aria-hidden="true" />
          Compare available years
        </h2>
        <p className="finance-comparison-intro">
          These cards compare only the fields that share a valid source basis
          across years. Where the source basis differs, values remain visible
          but direct change calculations are intentionally not shown.
        </p>
        <FinanceNotice variant="note" title="How to compare">
          Use the side-by-side cards for fresh approvals and recommended
          component budgets. Read equity activities by year because the activity
          lists differ. Total approved amounts include spill-over and are not
          compared because their reporting bases differ.
        </FinanceNotice>
      </header>
      <div className="finance-comparison-grid">
        <section className="stack finance-comparison-card finance-comparison-card--fresh">
          <h3>
            <Wallet size={18} aria-hidden="true" />
            Fresh budget by education level
          </h3>
          <p className="finance-comparison-card-copy">
            Compare fresh approvals only, without spill-over.
          </p>
          <ComparisonCards
            label="Fresh budget by education level, 2025-26 and 2026-27"
            headers={[
              "Education level",
              "2025-26 (Rs lakh)",
              "2026-27 (Rs lakh)",
            ]}
            rows={budgetRows}
            yearly
          />
        </section>
        <section className="stack finance-comparison-card finance-comparison-card--recommended">
          <div>
            <h3>
              <Layers size={18} aria-hidden="true" />
              Recommended budget by major component
            </h3>
            <p className="finance-comparison-card-copy">
              Source-reported recommended totals and source-reported percentage
              change.
            </p>
            <FinanceNotice variant="note" title="Recommended totals">
              Changes are source-reported percentages for 2026-27 compared with
              2025-26, shown with their source rounding.
            </FinanceNotice>
          </div>
          <ComparisonCards
            label="Recommended budget by major component, 2025-26 and 2026-27"
            headers={[
              "Major component",
              "2025-26 (Rs lakh)",
              "2026-27 (Rs lakh)",
            ]}
            rows={componentRows}
            yearly
          />
        </section>
      </div>
      <details className="finance-comparison-details">
        <summary>
          <HeartHandshake size={18} aria-hidden="true" />
          View equity activities for both years
        </summary>
        <FinanceNotice variant="note" title="Equity activity lists">
          These are the source-listed activities and recommendations. Some lines
          differ between years, so the cards do not calculate year-to-year
          changes. “Not available” means the source has no value for that entry.
        </FinanceNotice>
        <ComparisonCards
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
          titleColumn={3}
        />
      </details>
      <FinanceNotice variant="note" title="Spill-over">
        The spill-over reports cover different earlier works and use different
        measures, so they remain in their original reports under Financial
        reports rather than being shown as a year-to-year change.
      </FinanceNotice>
    </section>
  );
}
