import {
  financeDisplayText,
  formatFinanceCell,
  type FinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";
import { FinanceNotice } from "@/components/finance-notice";
import { TriangleAlert } from "lucide-react";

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

function displayValue(cell?: FinanceCell) {
  return financeDisplayText(formatFinanceCell(cell));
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
          <div key={column}>
            <dt>{heading ? displayValue(heading) : "Additional detail"}</dt>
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
}: {
  row: FinanceRow;
  header: FinanceRow;
  columns: string[];
  identityColumn: string;
  amountGroups?: {
    fresh: string[];
    spillover: string;
    approvedTotal: string;
  };
}) {
  const fields = columns.filter((column) => column !== identityColumn);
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
        <h5>Fresh approval</h5>
        <p>Fresh non-recurring + fresh recurring = total fresh.</p>
        <FinanceValueFields
          row={row}
          header={header}
          columns={amountGroups.fresh}
        />
      </section>
      <section className="finance-record-amount-group">
        <h5>Earlier spill-over</h5>
        <p>Funds carried forward from earlier approvals.</p>
        <FinanceValueFields
          row={row}
          header={header}
          columns={[amountGroups.spillover]}
        />
      </section>
      <section className="finance-record-amount-group">
        <h5>Approved total, including spill-over</h5>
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
  issueCards,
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
  issueCards?: boolean;
}) {
  const expandableRows = rows.length > 25;
  const gridClass =
    !expandableRows && columns.length > 6
      ? "finance-record-grid finance-record-grid--wide"
      : "finance-record-grid";
  const sectionHeading = header.cells.find((cell) => cell.column === "A");
  const sectionTitle =
    typeof sectionHeading?.value === "string" &&
    /^[A-Z]\.\s/.test(sectionHeading.value)
      ? displayValue(sectionHeading)
      : undefined;
  const identityHeading = header.cells.find(
    (cell) => cell.column === identityColumn,
  );
  const identityLabel =
    typeof identityHeading?.value === "string" &&
    !/^[A-Z]\.\s/.test(identityHeading.value)
      ? displayValue(identityHeading)
      : undefined;
  const summaryColumns = columns
    .filter((column) => column !== identityColumn)
    .slice(0, 2);
  return (
    <div className={gridClass} role="region" aria-label={label}>
      {sectionTitle && (
        <h4 className="finance-record-section-title">{sectionTitle}</h4>
      )}
      {rows.map((row) => {
        const title = displayValue(
          row.cells.find((cell) => cell.column === identityColumn),
        );
        const labeledTitle = identityLabel
          ? `${identityLabel}: ${title}`
          : title;
        const total = isTotalRow(row);
        const cardClass = [
          "finance-record-card",
          total && "finance-record-card--total",
          issueCards && "finance-record-card--issue",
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
          />
        );
        const noteCell = row.cells.find(
          (cell) => cell.column === identityColumn,
        );
        const noteText =
          typeof noteCell?.value === "string" ? noteCell.value.trim() : "";
        if (/^(?:Note\b|Reading:)/i.test(noteText))
          return (
            <article className={cardClass} key={row.number}>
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
        const titleIcon = issueCards ? (
          <TriangleAlert size={17} aria-hidden="true" />
        ) : null;

        if (expandableRows && !total)
          return (
            <details className={cardClass} key={row.number}>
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
          <article className={cardClass} key={row.number}>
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
}

export function FinanceSourceTable({
  sheet,
  header,
  rows,
}: {
  sheet: FinanceSheet;
  header: FinanceRow;
  rows: FinanceRow[];
}) {
  const columns = [
    ...new Set(
      [header, ...rows].flatMap((row) => row.cells.map(({ column }) => column)),
    ),
  ].sort((a, b) => a.length - b.length || a.localeCompare(b));
  const visibleColumns = columns.filter((column) => {
    const heading = header.cells.find((cell) => cell.column === column)?.value;
    return !diagnosticColumn(heading);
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
        issueCards={sheet.name === "PAB26_Key_Issues"}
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

export function FinanceSheetContent({ sheet }: { sheet: FinanceSheet }) {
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
            {displayValue(row.cells[0])}
          </h4>
        );
      }
      return (
        <div className="finance-supplementary-values" key={row.number}>
          {row.cells.map((cell) => (
            <p key={cell.column} title={rawValue(cell)}>
              {displayValue(cell)}
            </p>
          ))}
        </div>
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
