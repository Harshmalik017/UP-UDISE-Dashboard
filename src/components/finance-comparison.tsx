import React from "react";
import {
  ArrowDown,
  ArrowUp,
  ChartNoAxesCombined,
  HeartHandshake,
  Layers,
  Wallet,
} from "lucide-react";
import {
  financeDisplayText,
  formatFinanceCell,
  type FinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";
import { FinanceNotice } from "@/components/finance-notice";
import { financeCardIcon } from "@/components/finance-card-icon";
import {
  FinanceComponentDialog,
  type FinanceComponentDetails,
} from "@/components/finance-component-dialog";
import { FinanceSubcomponentsDialog } from "@/components/finance-subcomponents-dialog";

type ComparisonRow = {
  id: string;
  cells: string[];
  isTotal?: boolean;
  change?: { cell?: FinanceCell; basisMatches: boolean };
  details?: FinanceComponentDetails[];
};

function financeChangeDirection(change: NonNullable<ComparisonRow["change"]>) {
  const { cell, basisMatches } = change;
  const value = cell?.value;
  return basisMatches && typeof value === "number"
    ? value > 0
      ? "increase"
      : value < 0
        ? "decrease"
        : "unchanged"
    : "unavailable";
}

function FinanceChangeText({
  change,
}: {
  change: NonNullable<ComparisonRow["change"]>;
}) {
  const { cell, basisMatches } = change;
  const direction = financeChangeDirection(change);
  if (!basisMatches) return "Comparison basis differs";
  if (direction === "increase")
    return (
      <>
        <ArrowUp size={11} aria-hidden="true" />
        {formatFinanceCell(cell)}
      </>
    );
  if (direction === "decrease")
    return (
      <>
        <ArrowDown size={11} aria-hidden="true" />
        {formatFinanceCell(cell)}
      </>
    );
  if (direction === "unchanged") return "No change";
  return "Change unavailable";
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

function componentDetails(
  sheet: FinanceSheet,
  row: FinanceRow,
): FinanceComponentDetails {
  const table = sheet.tables[0];
  const header = sheet.rows.find(({ number }) => number === table?.header);
  if (!table || !header)
    throw new Error(`Missing finance component header: ${sheet.name}.`);
  const columns = [
    ...new Set(
      [header, row].flatMap((entry) => entry.cells.map(({ column }) => column)),
    ),
  ].sort((a, b) => a.length - b.length || a.localeCompare(b));
  const fields = columns
    .filter((column) => column !== "A")
    .flatMap((column) => {
      const heading = comparisonCell(header, column);
      if (
        typeof heading?.value === "string" &&
        /^(?:Printed\b|Check\b|Formula check\b)/i.test(heading.value.trim())
      )
        return [];
      const cell = comparisonCell(row, column);
      return [
        {
          label: heading ? formatFinanceCell(heading) : "Additional detail",
          value: formatFinanceCell(cell),
          title:
            typeof cell?.value === "number"
              ? `Raw value: ${cell.value}${cell.formula ? "\nWorkbook-calculated cached result" : ""}`
              : undefined,
        },
      ];
    });
  const notes = sheet.rows
    .filter(({ number, cells }) => number > table.end && cells.length === 1)
    .flatMap(({ cells }) => {
      const value = cells[0].value;
      return typeof value === "string" &&
        /^(?:Note\b|Reading:)/i.test(value.trimStart())
        ? [
            financeDisplayText(
              value.trimStart().replace(/^(?:Note|Reading):\s*/i, ""),
            ),
          ]
        : [];
    });
  return { period: sheet.group, fields, notes };
}

function ComparisonCards({
  label,
  headers,
  rows,
  titleColumn = 0,
  yearly = false,
  asideTotal = false,
  componentAction,
}: {
  label: string;
  headers: string[];
  rows: ComparisonRow[];
  titleColumn?: number;
  yearly?: boolean;
  asideTotal?: boolean;
  componentAction?: React.ReactNode;
}) {
  const regularRows = asideTotal ? rows.filter((row) => !row.isTotal) : rows;
  const totalRows = asideTotal ? rows.filter((row) => row.isTotal) : [];

  const renderCard = ({
    id,
    cells,
    isTotal,
    change,
    details,
  }: ComparisonRow) => {
    const CardIcon = financeCardIcon(cells[titleColumn], isTotal);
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
                <dd>
                  {cell}
                  {yearly && index === 2 && change && (
                    <span
                      className={`finance-comparison-change-text finance-comparison-change-text--${financeChangeDirection(change)}`}
                      title={
                        typeof change.cell?.value === "number"
                          ? `Raw value: ${change.cell.value}`
                          : undefined
                      }
                    >
                      <FinanceChangeText change={change} />
                    </span>
                  )}
                </dd>
              </div>
            ),
          )}
        </dl>
        {details && (
          <FinanceComponentDialog name={cells[titleColumn]} details={details} />
        )}
      </article>
    );
  };

  return (
    <div
      className={`finance-comparison-cards${asideTotal ? " finance-comparison-cards--aside-total" : ""}`}
      role="region"
      aria-label={label}
    >
      {asideTotal ? (
        <>
          <div className="finance-comparison-component-grid">
            {componentAction && (
              <div className="finance-subcomponents-action">
                {componentAction}
              </div>
            )}
            {[0, 1].map((tableIndex) => {
              const splitIndex = Math.ceil(regularRows.length / 2);
              const tableRows = regularRows.slice(
                tableIndex * splitIndex,
                (tableIndex + 1) * splitIndex,
              );
              return (
                <div
                  className="finance-comparison-table-card"
                  key={`component-table-${tableIndex}`}
                  role="region"
                  aria-label={`${label}, table ${tableIndex + 1}`}
                  tabIndex={0}
                >
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">{headers[0]}</th>
                        <th scope="col">{headers[1]}</th>
                        <th scope="col">{headers[2]}</th>
                        <th scope="col">Change</th>
                        <th scope="col">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableRows.map(({ id, cells, change, details }) => (
                        <tr key={id}>
                          <th scope="row">{cells[titleColumn]}</th>
                          <td>{cells[1]}</td>
                          <td>{cells[2]}</td>
                          <td>
                            {change && (
                              <span
                                className={`finance-comparison-change-text finance-comparison-change-text--${financeChangeDirection(change)}`}
                                title={
                                  typeof change.cell?.value === "number"
                                    ? `Raw value: ${change.cell.value}`
                                    : undefined
                                }
                              >
                                <FinanceChangeText change={change} />
                              </span>
                            )}
                          </td>
                          <td>
                            {details && (
                              <FinanceComponentDialog
                                name={cells[titleColumn]}
                                details={details}
                              />
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
          <div className="finance-comparison-total-rail">
            {totalRows.map(renderCard)}
          </div>
        </>
      ) : (
        rows.map(renderCard)
      )}
    </div>
  );
}

function EquityActivityCards({ sheets }: { sheets: FinanceSheet[] }) {
  const activities = new Map<
    string,
    { area: string; activity: string; years: Map<string, FinanceRow[]> }
  >();
  for (const sheet of sheets) {
    for (const row of tableRows(sheet)) {
      const area = comparisonText(row, "A", sheet.name);
      const level = comparisonText(row, "B", sheet.name);
      const activity = comparisonText(row, "C", sheet.name);
      const key = JSON.stringify([area, level, activity]);
      const entry = activities.get(key) ?? {
        area: financeDisplayText(area),
        activity: financeDisplayText(activity),
        years: new Map<string, FinanceRow[]>(),
      };
      const rows = entry.years.get(sheet.group) ?? [];
      rows.push(row);
      entry.years.set(sheet.group, rows);
      activities.set(key, entry);
    }
  }

  const activityRows = [...activities].flatMap(([key, entry]) => {
    if ([...entry.years.values()].every((rows) => rows.length === 1)) {
      return [{ key, ...entry }];
    }
    return [...entry.years].flatMap(([group, rows]) =>
      rows.map((row) => ({
        key: `${key}-${group}-${row.number}`,
        area: entry.area,
        activity: entry.activity,
        years: new Map([[group, [row]]]),
      })),
    );
  });

  return (
    <div
      className="finance-comparison-cards finance-equity-cards"
      role="region"
      aria-label="Equity activities for both years"
    >
      {activityRows.map(({ key, area, activity, years }) => {
        const CardIcon = financeCardIcon(area);
        return (
          <article className="finance-comparison-item" key={key}>
            <h4>
              <CardIcon size={16} aria-hidden="true" />
              {activity}
            </h4>
            <p className="finance-equity-area">Equity area: {area}</p>
            <div className="finance-equity-years">
              {sheets.map(({ group }) => {
                const row = years.get(group)?.[0];
                return (
                  <section
                    className="finance-equity-year"
                    aria-label={`${activity}, ${group}`}
                    key={group}
                  >
                    <h5>{group}</h5>
                    {row ? (
                      <dl>
                        <div>
                          <dt>Level</dt>
                          <dd>{displayCell(row, "B")}</dd>
                        </div>
                        <div>
                          <dt>Recommended units</dt>
                          <dd>{displayCell(row, "F")}</dd>
                        </div>
                        <div>
                          <dt>Recommended amount (Rs lakh)</dt>
                          <dd>{displayCell(row, "G")}</dd>
                        </div>
                      </dl>
                    ) : (
                      <p>No unambiguous exact match in this report.</p>
                    )}
                  </section>
                );
              })}
            </div>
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
    const previousValue = comparisonCell(previous, "E")?.value;
    const currentValue = comparisonCell(current, "E")?.value;
    return {
      id: key,
      cells: [
        schemeLabels[key],
        displayCell(previous, "E"),
        displayCell(current, "E"),
      ],
      isTotal: key === "total",
      change:
        typeof previousValue === "number" && typeof currentValue === "number"
          ? {
              cell: {
                column: "CHANGE",
                value:
                  previousValue === 0 ? null : currentValue / previousValue - 1,
                format: "0.0%",
                formula: null,
              },
              basisMatches: previousValue !== 0,
            }
          : {
              cell: undefined,
              basisMatches: false,
            },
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
      details: [
        componentDetails(previousComponents, previous),
        componentDetails(currentComponents, current),
      ],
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
      </header>
      <div className="finance-comparison-grid">
        <section className="stack finance-comparison-card finance-comparison-card--fresh">
          <h3>
            <Wallet size={18} aria-hidden="true" />
            Budget by education level
          </h3>
          <ComparisonCards
            label="Fresh budget by education level, 2025-26 and 2026-27"
            headers={[
              "Education level",
              "2025-26 total fresh (Rs lakh)",
              "2026-27 total fresh (Rs lakh)",
            ]}
            rows={budgetRows}
            yearly
          />
        </section>
        <section className="stack finance-comparison-card finance-comparison-card--recommended">
          <h3>
            <Layers size={18} aria-hidden="true" />
            Recommended budget by major component
          </h3>
          <ComparisonCards
            label="Recommended budget by major component, 2025-26 and 2026-27"
            headers={[
              "Major component",
              "2025-26 (Rs lakh)",
              "2026-27 (Rs lakh)",
            ]}
            rows={componentRows}
            yearly
            asideTotal
            componentAction={
              <FinanceSubcomponentsDialog
                sheet={sheetNamed(sheets, "PAB26_SubComponents")}
              />
            }
          />
        </section>
      </div>
      <details className="finance-comparison-details">
        <summary>
          <HeartHandshake size={18} aria-hidden="true" />
          View equity activities for both years
        </summary>
        <FinanceNotice variant="note" title="Equity activity lists">
          Only exact activity, equity area and level labels share a row. Lines
          may differ between years or in scope, so no year-to-year change is
          calculated. “Not available” means the source has no value for that
          entry.
        </FinanceNotice>
        <EquityActivityCards sheets={[previousEquity, currentEquity]} />
      </details>
    </section>
  );
}
