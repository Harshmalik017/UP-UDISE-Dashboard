import {
  formatFinanceCell,
  type FinanceCell,
  type FinanceRow,
  type FinanceSheet,
} from "@/lib/finance";

function rawValue(cell?: FinanceCell) {
  return typeof cell?.value === "number"
    ? `Raw value: ${cell.value}${cell.formula ? "\nWorkbook-calculated cached result" : ""}`
    : undefined;
}

function FinanceTable({
  label,
  header,
  rows,
  columns,
}: {
  label: string;
  header: FinanceRow;
  rows: FinanceRow[];
  columns: string[];
}) {
  return (
    <div
      className="table-scroll finance-table-scroll"
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="finance-table">
        <caption className="sr-only">
          {label}. R = recurring; NR = non-recurring.
        </caption>
        <thead>
          <tr>
            {columns.map((column) => {
              const cell = header.cells.find(
                (entry) => entry.column === column,
              );
              return (
                <th scope="col" key={column}>
                  {cell ? formatFinanceCell(cell) : "Additional detail"}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.number}
              className={
                row.cells.some(
                  ({ column, value }) =>
                    (column === "A" || column === "B") &&
                    typeof value === "string" &&
                    /^(?:Total\b|Uttar Pradesh\s*[–-]\s*total$)/i.test(value),
                )
                  ? "finance-total-row"
                  : undefined
              }
            >
              {columns.map((column) => {
                const cell = row.cells.find((entry) => entry.column === column);
                return (
                  <td
                    key={column}
                    className={
                      typeof cell?.value === "number"
                        ? "numeric"
                        : "finance-text-cell"
                    }
                    title={rawValue(cell)}
                  >
                    {formatFinanceCell(cell)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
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
  const workingColumns = columns.filter((column) => {
    const heading = header.cells.find((cell) => cell.column === column)?.value;
    return typeof heading === "string" && /^rank /i.test(heading);
  });
  const primaryColumns = columns.filter(
    (column) => !workingColumns.includes(column),
  );
  const [identityColumn] = primaryColumns;
  if (!identityColumn)
    throw new Error(`Missing finance table labels: ${sheet.name}.`);
  const label = `${sheet.group} ${sheet.label}`;
  return (
    <>
      <FinanceTable
        label={label}
        header={header}
        rows={rows}
        columns={primaryColumns}
      />
      {workingColumns.length > 0 && (
        <details className="finance-table-details">
          <summary>District ranking calculations</summary>
          <FinanceTable
            label={`${label} · ranking calculations`}
            header={header}
            rows={rows}
            columns={[identityColumn, ...workingColumns]}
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
        if (/^(?:Note\b|Reading:)/i.test(row.cells[0].value.trimStart()))
          return null;
        return (
          <h4 className="finance-section-heading" key={row.number}>
            {formatFinanceCell(row.cells[0])}
          </h4>
        );
      }
      return (
        <div className="finance-supplementary-values" key={row.number}>
          {row.cells.map((cell) => (
            <p key={cell.column} title={rawValue(cell)}>
              {formatFinanceCell(cell)}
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
            {formatFinanceCell(row.cells.find(({ column }) => column === "A"))}.{" "}
            {formatFinanceCell(row.cells.find(({ column }) => column === "B"))}
          </summary>
          <dl>
            {row.cells
              .filter(({ column }) => column !== "A" && column !== "B")
              .map((cell) => (
                <div key={cell.column}>
                  <dt>
                    {formatFinanceCell(
                      header.cells.find(({ column }) => column === cell.column),
                    )}
                  </dt>
                  <dd title={rawValue(cell)}>{formatFinanceCell(cell)}</dd>
                </div>
              ))}
          </dl>
        </details>
      ))}
    </div>
  );
}
