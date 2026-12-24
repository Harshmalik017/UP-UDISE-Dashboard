import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  financeDisplayText,
  formatFinanceCell,
  type FinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";
import { FinanceNotice } from "@/components/finance-notice";
import { financeCardIcon } from "@/components/finance-card-icon";
import { Calculator, CircleDollarSign, Clock3, Wallet } from "lucide-react";

function rawValue(cell?: FinanceCell) {
  return typeof cell?.value === "number"
    ? `Raw value: ${cell.value}${cell.formula ? "\nWorkbook-calculated cached result" : ""}`
    : undefined;
}

function diagnosticColumn(value: unknown) {
  return (
    typeof value === "string" &&
    /^(?:Printed\b|Check\b|Formula check\b)/i.test(value.trim())
  );
}

function diagnosticRow(row: FinanceRow, identityColumn: string) {
  const value = row.cells.find((cell) => cell.column === identityColumn)?.value;
  return (
    typeof value === "string" &&
    /^(?:Printed\b|Difference\b)/i.test(value.trim())
  );
}

function noteVariant(text: string) {
  return /(?:difference|note on checks|discrepancy|mismatch|reconciliation)/i.test(
    text,
  )
    ? "issue"
    : "note";
}

function noticeContent(value: string) {
  return value.trimStart().replace(/^(?:Note|Reading):\s*/i, "");
}

function printedCroreNote(heading?: FinanceCell, cell?: FinanceCell) {
  return (
    typeof heading?.value === "string" &&
    /^Note\b/i.test(heading.value.trim()) &&
    typeof cell?.value === "string" &&
    /^(?:Note:\s*)?Printed as Rs\.?\s+[\d,.]+\s+crore\.?$/i.test(
      cell.value.trim(),
    )
  );
}

function displayValue(cell?: FinanceCell) {
  return financeDisplayText(formatFinanceCell(cell));
}

function displaySectionHeading(cell: FinanceCell) {
  return displayValue(cell).replace(/\s+\(Annexure III, pp\.[^)]*\)$/, "");
}

function identityColumnFor(header: FinanceRow, columns: string[]) {
  const priorities = [
    /^activity\b/i,
    /^district$/i,
    /^issue$/i,
    /^sub.?component$/i,
    /^major component$/i,
    /^component$/i,
    /^scheme$/i,
    /^head$/i,
    /^equity parameter$/i,
    /^parameter$/i,
    /^description$/i,
  ];
  return (
    priorities
      .map((pattern) =>
        columns.find((column) => {
          const heading = header.cells.find(
            (cell) => cell.column === column,
          )?.value;
          return typeof heading === "string" && pattern.test(heading);
        }),
      )
      .find(Boolean) ?? columns[0]
  );
}

function isTotalRow(row: FinanceRow) {
  return row.cells.some(
    ({ column, value }) =>
      (column === "A" || column === "B") &&
      typeof value === "string" &&
      /^(?:Total\b|Uttar Pradesh\s*[–-]\s*total$)/i.test(value),
  );
}

const VISIBLE_CARDS = 12;

export function financeExpansionSelection(
  ids: number[],
  expanded: Set<number>,
) {
  return {
    allExpanded: ids.length > 0 && ids.every((id) => expanded.has(id)),
    allCollapsed: ids.every((id) => !expanded.has(id)),
  };
}

export function financeToggleExpanded(
  previous: Set<number>,
  id: number,
  open: boolean,
) {
  if (previous.has(id) === open) return previous;
  const next = new Set(previous);
  if (open) next.add(id);
  else next.delete(id);
  return next;
}

// Headline figures shown on a collapsed card, in order of preference.
const previewPatterns = [
  /^level$/i,
  /^sub.?component$|^activity\b|^PAB 2026-27 figure$|^State Govt schools/i,
  /recommended(?: 20\d\d-\d\d)? total$|^recommended Rs|^approved total$|^approved Rs|^grand total/i,
  /^utilisation(?: total)? %|^% of amount|^spill-over|^balance|^recommended units$|^earlier figure/i,
];

function previewColumnsFor(header: FinanceRow, columns: string[]) {
  const preferred = previewPatterns.flatMap((pattern) => {
    const match = columns.find((column) => {
      const value = header.cells.find((cell) => cell.column === column)?.value;
      return typeof value === "string" && pattern.test(value);
    });
    return match ? [match] : [];
  });
  return [...new Set([...preferred, ...columns])].slice(0, 3);
}

function FinanceValueFields({
  row,
  header,
  columns,
}: {
  row: FinanceRow;
  header: FinanceRow;
  columns: string[];
}) {
  return (
    <dl className="finance-record-fields">
      {columns.map((column) => {
        const heading = header.cells.find((cell) => cell.column === column);
        const cell = row.cells.find((entry) => entry.column === column);
        if (printedCroreNote(heading, cell)) return null;
        const headingText =
          typeof heading?.value === "string" ? heading.value : "";
        const valueText = typeof cell?.value === "string" ? cell.value : "";
        const hasNote =
          Boolean(cell) &&
          (/^(?:Note\b|PAB remark\b|PAB direction\b|Reading\b|Observation\b)/i.test(
            headingText,
          ) ||
            /^(?:Note:|Reading:)/i.test(valueText.trim()));
        const variant = noteVariant(`${headingText} ${valueText}`);
        return (
          <div
            className={hasNote ? "finance-record-note" : undefined}
            key={column}
          >
            <dt className={hasNote ? "sr-only" : undefined}>
              {heading ? displayValue(heading) : "Additional detail"}
            </dt>
            <dd
              className={
                typeof cell?.value === "number" ? "numeric" : undefined
              }
              title={rawValue(cell)}
            >
              {hasNote ? (
                <FinanceNotice
                  variant={variant}
                  title={
                    variant === "issue"
                      ? "Source issue"
                      : /^(?:PAB remark|Observation)/i.test(headingText)
                        ? "Source remark"
                        : "Note"
                  }
                >
                  {noticeContent(displayValue(cell))}
                </FinanceNotice>
              ) : (
                displayValue(cell)
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function FinanceCardFields({
  row,
  header,
  columns,
  identityColumn,
  amountGroups,
  componentCards,
}: {
  row: FinanceRow;
  header: FinanceRow;
  columns: string[];
  identityColumn: string;
  componentCards?: boolean;
  amountGroups?: {
    fresh: string[];
    spillover: string;
    approvedTotal: string;
  };
}) {
  const fields = columns.filter((column) => column !== identityColumn);
  if (componentCards) {
    const groups = new Map<string, { column: string; part: string }[]>();
    for (const column of fields) {
      const heading = header.cells.find(
        (cell) => cell.column === column,
      )?.value;
      const match =
        typeof heading === "string"
          ? heading.match(/^(.*?)\s+(R|NR|total)(\s*%)?$/i)
          : null;
      if (match) {
        const label = `${match[1]}${match[3] ?? ""}`;
        const group = groups.get(label) ?? [];
        group.push({ column, part: match[2].toLowerCase() });
        groups.set(label, group);
      }
    }
    const completeGroups = [...groups].filter(([, group]) =>
      ["r", "nr", "total"].every((part) =>
        group.some((entry) => entry.part === part),
      ),
    );
    const grouped = new Set(
      completeGroups.flatMap(([, group]) => group.map(({ column }) => column)),
    );
    return (
      <div className="finance-record-amount-groups">
        {completeGroups.map(([label, group]) => (
          <section className="finance-record-amount-group" key={label}>
            <h5>
              <Wallet size={15} aria-hidden="true" />
              {label}
            </h5>
            <FinanceValueFields
              row={row}
              header={header}
              columns={group.map(({ column }) => column)}
            />
          </section>
        ))}
        {fields
          .filter((column) => !grouped.has(column))
          .map((column) => (
            <section
              className="finance-record-amount-group finance-record-amount-group--single"
              key={column}
            >
              <FinanceValueFields
                row={row}
                header={header}
                columns={[column]}
              />
            </section>
          ))}
      </div>
    );
  }
  const columnFor = (label: string) =>
    fields.find(
      (column) =>
        header.cells.find((cell) => cell.column === column)?.value === label,
    );
  const performance = [
    "Approved 2024-25",
    "Expenditure till date (PAB)",
    "Utilisation %",
    "Anticipated exp. to 31 Mar 2025",
    "Anticipated utilisation %",
  ].map(columnFor);
  const spilloverFields = [
    "Total approval (cumulative NR)",
    "Expenditure",
    "Surrender",
    "Spill-over",
    "Unspent share (surrender+spill-over)",
  ].map(columnFor);
  const currentPerformance = [
    "Approved R",
    "Approved NR",
    "Approved total",
    "Expenditure R",
    "Expenditure NR",
    "Expenditure total",
    "Utilisation R %",
    "Utilisation NR %",
    "Utilisation total %",
  ].map(columnFor);
  const currentSpillover = [
    "Total approved (NR)",
    "Financially completed",
    "Ministry surrender",
    "Balance remaining",
    "Cancelled",
    "Actual spill-over",
    "Unspent share (balance ÷ approved)",
  ].map(columnFor);
  const relationship = performance.every(Boolean)
    ? {
        groups: [
          {
            title: "Approved",
            description: "Basis for utilisation.",
            columns: performance.slice(0, 1),
          },
          {
            title: "Reported expenditure",
            description: "Expenditure and utilisation to date.",
            columns: performance.slice(1, 3),
          },
          {
            title: "Anticipated expenditure",
            description: "Expected expenditure and utilisation by 31 March.",
            columns: performance.slice(3),
          },
        ],
      }
    : spilloverFields.every(Boolean)
      ? {
          groups: [
            {
              title: "Cumulative approval",
              description: "Non-recurring approval basis.",
              columns: spilloverFields.slice(0, 1),
            },
            {
              title: "Expenditure",
              description: "Amount spent.",
              columns: spilloverFields.slice(1, 2),
            },
            {
              title: "Unspent",
              description:
                "Surrender and spill-over make up the unspent share.",
              columns: spilloverFields.slice(2),
            },
          ],
        }
      : currentPerformance.every(Boolean)
        ? {
            groups: [
              {
                title: "Approved",
                description: "Recurring and non-recurring approvals.",
                columns: currentPerformance.slice(0, 3),
              },
              {
                title: "Expenditure and utilisation",
                description: "Reported spending and its share of approval.",
                columns: currentPerformance.slice(3),
              },
            ],
          }
        : currentSpillover.every(Boolean)
          ? {
              groups: [
                {
                  title: "Approved and completed",
                  description:
                    "Non-recurring approval and financially completed works.",
                  columns: currentSpillover.slice(0, 2),
                },
                {
                  title: "Surrender and balance",
                  description: "Ministry surrender and balance remaining.",
                  columns: currentSpillover.slice(2, 4),
                },
                {
                  title: "Balance and spill-over",
                  description:
                    "Cancellations, actual spill-over and the unspent share of approval.",
                  columns: currentSpillover.slice(4),
                },
              ],
            }
          : undefined;
  if (relationship) {
    const groups = relationship.groups.map((group) => ({
      ...group,
      columns: group.columns.filter((column): column is string =>
        Boolean(column),
      ),
    }));
    const grouped = new Set(groups.flatMap((group) => group.columns));
    const remaining = fields.filter((column) => !grouped.has(column));
    return (
      <div className="finance-record-amount-groups">
        {groups.map((group) => (
          <section className="finance-record-amount-group" key={group.title}>
            <h5>
              {group.title.includes("Anticipated") ? (
                <Clock3 size={15} aria-hidden="true" />
              ) : (
                <Wallet size={15} aria-hidden="true" />
              )}
              {group.title}
            </h5>
            <p>{group.description}</p>
            <FinanceValueFields
              row={row}
              header={header}
              columns={group.columns}
            />
          </section>
        ))}
        {remaining.length > 0 && (
          <FinanceValueFields row={row} header={header} columns={remaining} />
        )}
      </div>
    );
  }

  if (!amountGroups)
    return <FinanceValueFields row={row} header={header} columns={fields} />;
  const groupedColumns = new Set([
    ...amountGroups.fresh,
    amountGroups.spillover,
    amountGroups.approvedTotal,
  ]);
  const otherFields = fields.filter((column) => !groupedColumns.has(column));
  return (
    <div className="finance-record-amount-groups">
      <section className="finance-record-amount-group finance-record-amount-group--fresh">
        <h5>
          <CircleDollarSign size={15} aria-hidden="true" />
          Fresh approval
        </h5>
        <p>Fresh non-recurring + fresh recurring = total fresh.</p>
        <FinanceValueFields
          row={row}
          header={header}
          columns={amountGroups.fresh}
        />
      </section>
      <section className="finance-record-amount-group">
        <h5>
          <Clock3 size={15} aria-hidden="true" />
          Earlier spill-over
        </h5>
        <p>Funds carried forward from earlier approvals.</p>
        <FinanceValueFields
          row={row}
          header={header}
          columns={[amountGroups.spillover]}
        />
      </section>
      <section className="finance-record-amount-group">
        <h5>
          <Calculator size={15} aria-hidden="true" />
          Approved total, including spill-over
        </h5>
        <p>Total fresh + earlier spill-over.</p>
        <FinanceValueFields
          row={row}
          header={header}
          columns={[amountGroups.approvedTotal]}
        />
      </section>
      {otherFields.length > 0 && (
        <FinanceValueFields row={row} header={header} columns={otherFields} />
      )}
    </div>
  );
}

function FinanceCards({
  label,
  header,
  rows,
  columns,
  identityColumn,
  amountGroups,
  zeroCardHeadings,
  tableView,
  tableCaption,
  reportTable,
  issueCards,
  componentCards,
}: {
  label: string;
  header: FinanceRow;
  rows: FinanceRow[];
  columns: string[];
  identityColumn: string;
  amountGroups?: {
    fresh: string[];
    spillover: string;
    approvedTotal: string;
  };
  zeroCardHeadings?: string[];
  tableView?: boolean;
  tableCaption?: string;
  reportTable?: boolean;
  issueCards?: boolean;
  componentCards?: boolean;
}) {
  const [showAll, setShowAll] = useState(false);
  const [expanded, setExpanded] = useState<Set<number>>(() => new Set());
  const expandableRows = !tableView && rows.length > 6 && columns.length > 3;
  const gridClass =
    !expandableRows && amountGroups
      ? "finance-record-grid finance-record-grid--wide"
      : "finance-record-grid";
  const records = rows.filter((row) => !isTotalRow(row));
  const longList = records.length > VISIBLE_CARDS;
  const collapsed = new Set(
    showAll ? [] : records.slice(VISIBLE_CARDS).map(({ number }) => number),
  );
  const expandableIds = records
    .filter((row) => {
      const title = row.cells.find(
        (cell) => cell.column === identityColumn,
      )?.value;
      return (
        typeof title !== "string" || !/^(?:Note\b|Reading:)/i.test(title.trim())
      );
    })
    .map(({ number }) => number);
  const { allExpanded, allCollapsed } = financeExpansionSelection(
    expandableIds,
    expanded,
  );
  const sectionHeading = header.cells.find((cell) => cell.column === "A");
  const zeroCardColumns = zeroCardHeadings?.map((heading) => {
    const column = header.cells.find((cell) => cell.value === heading)?.column;
    if (!column)
      throw new Error(`Missing finance zero-card heading: ${heading}.`);
    return column;
  });
  const hasZeroAmounts = (row: FinanceRow) =>
    Boolean(zeroCardColumns?.length) &&
    (zeroCardColumns ?? []).every((column) => {
      const value = row.cells.find((cell) => cell.column === column)?.value;
      return typeof value === "number" && value === 0;
    });
  const sectionTitle =
    typeof sectionHeading?.value === "string" &&
    /^[A-Z]\.\s/.test(sectionHeading.value)
      ? displaySectionHeading(sectionHeading)
      : undefined;
  const identityHeading = header.cells.find(
    (cell) => cell.column === identityColumn,
  );
  const identityLabel =
    typeof identityHeading?.value === "string" &&
    !/^[A-Z]\.\s/.test(identityHeading.value)
      ? displayValue(identityHeading)
      : undefined;
  const summaryColumns = previewColumnsFor(
    header,
    columns.filter((column) => column !== identityColumn),
  );
  const toolbar = (longList || expandableRows) && (
    <div className="finance-record-toolbar">
      {longList && (
        <Button
          variant="outline"
          size="sm"
          aria-expanded={showAll}
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show fewer" : "Show all records"}
        </Button>
      )}
      {expandableRows && (
        <div
          className="finance-record-switch"
          role="group"
          aria-label="Record expansion"
        >
          <Button
            variant={allExpanded ? "default" : "ghost"}
            size="sm"
            aria-pressed={allExpanded}
            onClick={() => setExpanded(new Set(expandableIds))}
          >
            Expand all
          </Button>
          <Button
            variant={allCollapsed ? "default" : "ghost"}
            size="sm"
            aria-pressed={allCollapsed}
            onClick={() => setExpanded(new Set())}
          >
            Collapse all
          </Button>
        </div>
      )}
    </div>
  );
  const cards = tableView ? (
    <div
      className={
        reportTable ? "finance-report-table" : "finance-subcomponents-table"
      }
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      {sectionTitle && (
        <h4 className="finance-record-section-title">{sectionTitle}</h4>
      )}
      <table>
        <caption className="sr-only">{tableCaption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th scope="col" key={column}>
                {displayValue(
                  header.cells.find((cell) => cell.column === column),
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const title = displayValue(
              row.cells.find((cell) => cell.column === identityColumn),
            );
            const total = isTotalRow(row);
            const rowClass = [
              total && "finance-subcomponents-table__row--total",
              hasZeroAmounts(row) && "finance-subcomponents-table__row--zero",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <tr
                className={rowClass || undefined}
                key={row.number}
                hidden={collapsed.has(row.number)}
              >
                {columns.map((column) => {
                  const cell = row.cells.find(
                    (entry) => entry.column === column,
                  );
                  return column === identityColumn ? (
                    <th scope="row" key={column}>
                      {title}
                    </th>
                  ) : (
                    <td
                      className={
                        typeof cell?.value === "number" ? "numeric" : undefined
                      }
                      key={column}
                      title={rawValue(cell)}
                    >
                      {displayValue(cell)}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  ) : (
    <div className={gridClass} role="region" aria-label={label}>
      {sectionTitle && (
        <h4 className="finance-record-section-title">{sectionTitle}</h4>
      )}
      {rows.map((row) => {
        const allZeroAmounts = hasZeroAmounts(row);
        const title = displayValue(
          row.cells.find((cell) => cell.column === identityColumn),
        );
        const labeledTitle =
          identityLabel &&
          !componentCards &&
          !/^sub.?component$/i.test(identityLabel.trim())
            ? `${identityLabel}: ${title}`
            : title;
        const total = isTotalRow(row);
        const hidden = collapsed.has(row.number);
        const cardClass = [
          "finance-record-card",
          total && "finance-record-card--total",
          allZeroAmounts && "finance-record-card--zero",
          issueCards && "finance-record-card--issue",
          !issueCards &&
            !total &&
            /teacher/i.test(title) &&
            "finance-record-card--teacher",
          !issueCards &&
            !total &&
            /secondary/i.test(title) &&
            "finance-record-card--secondary",
          !issueCards &&
            !total &&
            /elementary|primary/i.test(title) &&
            "finance-record-card--elementary",
        ]
          .filter(Boolean)
          .join(" ");
        const fields = (
          <FinanceCardFields
            row={row}
            header={header}
            columns={columns}
            identityColumn={identityColumn}
            amountGroups={amountGroups}
            componentCards={componentCards}
          />
        );
        const noteCell = row.cells.find(
          (cell) => cell.column === identityColumn,
        );
        const noteText =
          typeof noteCell?.value === "string" ? noteCell.value.trim() : "";
        if (/^(?:Note\b|Reading:)/i.test(noteText))
          return (
            <article className={cardClass} key={row.number} hidden={hidden}>
              <FinanceNotice
                variant={noteVariant(noteText)}
                title={
                  noteVariant(noteText) === "issue"
                    ? "Source issue"
                    : "Source note"
                }
              >
                {noticeContent(displayValue(noteCell))}
              </FinanceNotice>
              {fields}
            </article>
          );
        const CardIcon = financeCardIcon(title, total, issueCards);
        const titleIcon = <CardIcon size={17} aria-hidden="true" />;

        if (expandableRows && !total)
          return (
            <details
              className={cardClass}
              key={row.number}
              hidden={hidden}
              open={expanded.has(row.number)}
              onToggle={(event) => {
                const open = event.currentTarget.open;
                setExpanded((previous) =>
                  financeToggleExpanded(previous, row.number, open),
                );
              }}
            >
              <summary>
                <span
                  className={`finance-record-title${issueCards ? " finance-record-title--issue" : ""}`}
                >
                  {titleIcon}
                  {labeledTitle}
                </span>
                <span className="finance-record-preview">
                  {summaryColumns.map((column) => {
                    const heading = header.cells.find(
                      (cell) => cell.column === column,
                    );
                    const cell = row.cells.find(
                      (entry) => entry.column === column,
                    );
                    if (printedCroreNote(heading, cell)) return null;
                    return (
                      <span
                        className="finance-record-preview-item"
                        key={column}
                      >
                        <strong>
                          {heading
                            ? displayValue(heading)
                            : "Additional detail"}
                        </strong>
                        {displayValue(cell)}
                      </span>
                    );
                  })}
                </span>
              </summary>
              {fields}
            </details>
          );

        return (
          <article className={cardClass} key={row.number} hidden={hidden}>
            <h4
              className={`finance-record-title${issueCards ? " finance-record-title--issue" : ""}`}
            >
              {titleIcon}
              {labeledTitle}
            </h4>
            {fields}
          </article>
        );
      })}
    </div>
  );
  return (
    <div className="finance-record-block">
      {toolbar}
      {cards}
    </div>
  );
}

export function FinanceSourceTable({
  sheet,
  header,
  rows,
  tableView = false,
}: {
  sheet: FinanceSheet;
  header: FinanceRow;
  rows: FinanceRow[];
  tableView?: boolean;
}) {
  const columns = [
    ...new Set(
      [header, ...rows].flatMap((row) => row.cells.map(({ column }) => column)),
    ),
  ].sort((a, b) => a.length - b.length || a.localeCompare(b));
  const subcomponentApproval =
    sheet.name === "PAB26_SubComponents" &&
    header.number === sheet.tables[0]?.header;
  const subcomponentProposal =
    sheet.name === "PAB26_SubComponents" &&
    header.number === sheet.tables[1]?.header;
  const approvalHeadings = [
    "Sub-component",
    "Approved total",
    "Expenditure total",
    "Unspent (approved − expenditure)",
  ];
  const proposalHeadings = [
    "Sub-component",
    "Proposed total",
    "Recommended total",
  ];
  const subcomponentTableHeadings = subcomponentApproval
    ? approvalHeadings
    : subcomponentProposal
      ? proposalHeadings
      : undefined;
  const subcomponentTable = Boolean(subcomponentTableHeadings);
  const zeroCardHeadings = subcomponentApproval
    ? approvalHeadings.slice(1)
    : subcomponentProposal
      ? ["Proposed total", "Recommended total"]
      : undefined;
  if (subcomponentTableHeadings) {
    for (const heading of subcomponentTableHeadings) {
      if (!header.cells.some((cell) => cell.value === heading))
        throw new Error(`Missing sub-component heading: ${heading}.`);
    }
  }
  const visibleColumns = columns.filter((column) => {
    const heading = header.cells.find((cell) => cell.column === column)?.value;
    return (
      !diagnosticColumn(heading) &&
      (!subcomponentTableHeadings ||
        (typeof heading === "string" &&
          subcomponentTableHeadings.includes(heading)))
    );
  });
  const workingColumns = columns.filter((column) => {
    const heading = header.cells.find((cell) => cell.column === column)?.value;
    return (
      visibleColumns.includes(column) &&
      typeof heading === "string" &&
      /^rank /i.test(heading)
    );
  });
  const primaryColumns = visibleColumns.filter(
    (column) => !workingColumns.includes(column),
  );
  const identityColumn = identityColumnFor(header, primaryColumns);
  if (!identityColumn)
    throw new Error(`Missing finance table labels: ${sheet.name}.`);
  const label = `${sheet.group} ${sheet.label}`;
  const visibleRows = rows.filter((row) => !diagnosticRow(row, identityColumn));
  const headerLabel = (column: string) => {
    const value = header.cells.find((cell) => cell.column === column)?.value;
    return typeof value === "string" ? value : "";
  };
  const columnFor = (pattern: RegExp) =>
    primaryColumns.find((column) => pattern.test(headerLabel(column)));
  const freshNonRecurring = columnFor(/^Fresh non-recurring$/i);
  const freshRecurring = columnFor(/^Fresh recurring$/i);
  const totalFresh = columnFor(/^Total fresh$/i);
  const spillover = columnFor(/^Spill-over$/i);
  const approvedTotal = columnFor(/^Grand total(?: \(incl\. spill-over\))?$/i);
  const amountGroups =
    freshNonRecurring &&
    freshRecurring &&
    totalFresh &&
    spillover &&
    approvedTotal
      ? {
          fresh: [freshNonRecurring, freshRecurring, totalFresh],
          spillover,
          approvedTotal,
        }
      : undefined;
  return (
    <>
      <FinanceCards
        label={label}
        header={header}
        rows={visibleRows}
        columns={primaryColumns}
        identityColumn={identityColumn}
        amountGroups={amountGroups}
        zeroCardHeadings={zeroCardHeadings}
        tableView={subcomponentTable || tableView}
        tableCaption={
          subcomponentTable
            ? `${sheet.group} sub-component amounts (Rs lakh)`
            : tableView
              ? label
              : undefined
        }
        reportTable={tableView && !subcomponentTable}
        issueCards={sheet.name === "PAB26_Key_Issues"}
        componentCards={
          sheet.name === "PAB_Components" || sheet.name === "PAB26_Components"
        }
      />
      {workingColumns.length > 0 && (
        <details className="finance-table-details">
          <summary>District ranking calculations</summary>
          <FinanceCards
            label={`${label} · ranking calculations`}
            header={header}
            rows={visibleRows}
            columns={[identityColumn, ...workingColumns]}
            identityColumn={identityColumn}
            issueCards={sheet.name === "PAB26_Key_Issues"}
          />
        </details>
      )}
    </>
  );
}

export function FinanceSheetContent({
  sheet,
  tableView = false,
}: {
  sheet: FinanceSheet;
  tableView?: boolean;
}) {
  return sheet.rows
    .filter(({ number }) => number > 2)
    .map((row) => {
      const table = sheet.tables.find(({ header }) => header === row.number);
      if (table) {
        return (
          <FinanceSourceTable
            key={row.number}
            sheet={sheet}
            header={row}
            tableView={tableView}
            rows={sheet.rows.filter(
              ({ number }) => number > table.header && number <= table.end,
            )}
          />
        );
      }
      if (
        sheet.tables.some(
          ({ header, end }) => row.number > header && row.number <= end,
        )
      )
        return null;
      if (row.cells.length === 1 && typeof row.cells[0].value === "string") {
        const value = row.cells[0].value.trimStart();
        if (/^(?:Note\b|Reading:)/i.test(value)) {
          const variant = noteVariant(value);
          return (
            <FinanceNotice
              key={row.number}
              variant={variant}
              title={variant === "issue" ? "Source issue" : "Source note"}
            >
              {financeDisplayText(noticeContent(value))}
            </FinanceNotice>
          );
        }
        return (
          <h4 className="finance-section-heading" key={row.number}>
            {displaySectionHeading(row.cells[0])}
          </h4>
        );
      }
      const titleCell = row.cells.find(
        (cell) =>
          typeof cell.value === "string" &&
          !/^(?:Denominator:)/i.test(cell.value),
      );
      return (
        <article className="finance-supplementary-values" key={row.number}>
          <h4>{titleCell ? displayValue(titleCell) : "Source figure"}</h4>
          <div className="finance-supplementary-content">
            {row.cells
              .filter((cell) => cell !== titleCell)
              .map((cell) => {
                const label =
                  sheet.name === "PAB_Spillover_Key" && row.number === 37
                    ? cell.column === "G"
                      ? "% of total surrender"
                      : cell.column === "H"
                        ? "% of total spill-over"
                        : undefined
                    : undefined;
                return (
                  <div
                    className={
                      typeof cell.value === "number"
                        ? "finance-supplementary-number"
                        : undefined
                    }
                    key={cell.column}
                  >
                    {label && <span>{label}</span>}
                    <p title={rawValue(cell)}>{displayValue(cell)}</p>
                  </div>
                );
              })}
          </div>
        </article>
      );
    });
}

export function FinanceLinkage({ sheet }: { sheet: FinanceSheet }) {
  const header = sheet.rows.find(({ number }) => number === 4);
  if (!header) throw new Error("Missing equity/PAB linkage headings.");
  const rows = sheet.rows.filter(({ number }) => number > 4);
  return (
    <div className="finance-linkage-list">
      {rows.map((row) => (
        <details className="finance-linkage" key={row.number}>
          <summary>
            {displayValue(row.cells.find(({ column }) => column === "A"))}.{" "}
            {displayValue(row.cells.find(({ column }) => column === "B"))}
          </summary>
          <dl>
            {row.cells
              .filter(({ column }) => column !== "A" && column !== "B")
              .map((cell) => (
                <div key={cell.column}>
                  <dt>
                    {displayValue(
                      header.cells.find(({ column }) => column === cell.column),
                    )}
                  </dt>
                  <dd title={rawValue(cell)}>{displayValue(cell)}</dd>
                </div>
              ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
