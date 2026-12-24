"use client";

import { Dialog } from "@base-ui/react/dialog";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { Button } from "@/components/ui/button";

export type FinanceComponentDetails = {
  period: string;
  fields: { label: string; value: string; title?: string }[];
  notes: string[];
};

function comparisonLabel(label: string) {
  const amount =
    /^(approved|exp\.|proposed|recommended) \d{4}-\d{2} (r|nr|total)$/i.exec(
      label,
    ) ??
    /^\d{4}-\d{2} (approved|exp\.|proposed|recommended) (r|nr|total)$/i.exec(
      label,
    );
  if (amount) {
    const category =
      amount[1].toLowerCase() === "exp."
        ? "Expenditure"
        : amount[1][0].toUpperCase() + amount[1].slice(1).toLowerCase();
    const part =
      amount[2].toLowerCase() === "total" ? "total" : amount[2].toUpperCase();
    return `${category} ${part}`;
  }
  const utilisation = /^utilisation (?:\d{4}-\d{2} )?(r|nr|total) %$/i.exec(
    label,
  );
  if (utilisation) {
    const part =
      utilisation[1].toLowerCase() === "total"
        ? "total"
        : utilisation[1].toUpperCase();
    return `Utilisation ${part} %`;
  }
  if (/^share of \d{4}-\d{2} recommended %$/i.test(label))
    return "Share of recommended %";
  return label;
}

function comparisonRows(details: FinanceComponentDetails[]) {
  const rows: {
    label: string;
    fields: (FinanceComponentDetails["fields"][number] | undefined)[];
  }[] = [];
  details.forEach(({ fields }, periodIndex) => {
    fields.forEach((field) => {
      const label = comparisonLabel(field.label);
      let row = rows.find(
        (entry) => entry.label === label && !entry.fields[periodIndex],
      );
      if (!row) {
        row = { label, fields: [] };
        rows.push(row);
      }
      row.fields[periodIndex] = field;
    });
  });
  return rows;
}

function expandedLabel(label: string) {
  return label.replace(/\b(?:NR|R)\b/g, (part) =>
    part === "NR" ? "Non-recurring" : "Recurring",
  );
}

function FinanceDetailValue({
  field,
  hideLabel = false,
}: {
  field?: FinanceComponentDetails["fields"][number];
  hideLabel?: boolean;
}) {
  return field ? (
    <>
      {!hideLabel && <span>{expandedLabel(field.label)}</span>}
      <strong title={field.title}>{field.value}</strong>
    </>
  ) : (
    <span>Not reported</span>
  );
}

export function FinanceComponentDialog({
  name,
  details,
}: {
  name: string;
  details: FinanceComponentDetails[];
}) {
  const rows = comparisonRows(details);
  const grouped: {
    label: string;
    parts: Record<string, (typeof rows)[number]>;
  }[] = [];
  const standalone: typeof rows = [];
  for (const row of rows) {
    const match =
      /^(Approved|Expenditure|Utilisation|Proposed|Recommended) (R|NR|total)( %)?$/.exec(
        row.label,
      );
    if (!match) {
      standalone.push(row);
      continue;
    }
    const label = `${match[1]}${match[3] ?? ""}`;
    let group = grouped.find(
      (entry) => entry.label === label && !entry.parts[match[2]],
    );
    if (!group) {
      group = { label, parts: {} };
      grouped.push(group);
    }
    group.parts[match[2]] = row;
  }
  const groupOrder = [
    "Recommended",
    "Proposed",
    "Approved",
    "Expenditure",
    "Utilisation %",
  ];
  grouped.sort(
    (a, b) => groupOrder.indexOf(a.label) - groupOrder.indexOf(b.label),
  );
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={<Button variant="outline" size="sm" />}
        aria-label={`View ${name} details`}
      >
        View
      </Dialog.Trigger>
      <AppDialogPopup className="finance-component-dialog">
        <header className="finance-component-dialog-header">
          <div>
            <p className="finance-component-dialog-kicker">Major component</p>
            <Dialog.Title className="text-panel-heading">{name}</Dialog.Title>
            <Dialog.Description>
              Rows show source reports; figures may have different bases.
              Amounts are in Rs lakh where applicable.
            </Dialog.Description>
          </div>
          <DialogCloseButton />
        </header>
        <div className="finance-component-dialog-content">
          {grouped.length > 0 && (
            <div className="finance-component-dialog-tables">
              {grouped.map((group, index) => (
                <div
                  className="finance-component-dialog-table"
                  role="region"
                  aria-label={`${name}: ${group.label === "Utilisation %" ? "Utilisation Percentage" : group.label} by source report`}
                  tabIndex={0}
                  key={`${group.label}-${index}`}
                >
                  <table>
                    <thead className="sr-only">
                      <tr>
                        <th scope="col">Source report</th>
                        <th scope="col">Recurring</th>
                        <th scope="col">Non-recurring</th>
                        <th scope="col">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="finance-component-dialog-group">
                        <th scope="rowgroup" colSpan={4}>
                          {group.label === "Utilisation %"
                            ? "Utilisation Percentage"
                            : group.label}
                        </th>
                      </tr>
                      {details.map(({ period }, periodIndex) => (
                        <tr key={period}>
                          <th scope="row">{period} report</th>
                          {["R", "NR", "total"].map((part) => (
                            <td key={part}>
                              <FinanceDetailValue
                                field={group.parts[part]?.fields[periodIndex]}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}
          {standalone.length > 0 && (
            <div className="finance-component-dialog-singles">
              {standalone.some(({ fields }) =>
                details.some((_, periodIndex) => !fields[periodIndex]),
              ) && (
                <p>
                  Reports without a matching measure are omitted from these
                  cards.
                </p>
              )}
              {standalone.map(({ label, fields }, index) => (
                <section
                  className="finance-component-dialog-single"
                  key={`${label}-${index}`}
                >
                  <h3>{expandedLabel(label)}</h3>
                  <dl>
                    {details.map(({ period }, periodIndex) => {
                      const field = fields[periodIndex];
                      return field ? (
                        <div key={period}>
                          <dt>{period} report</dt>
                          <dd>
                            <FinanceDetailValue
                              field={field}
                              hideLabel={
                                expandedLabel(field.label) ===
                                expandedLabel(label)
                              }
                            />
                          </dd>
                        </div>
                      ) : null;
                    })}
                  </dl>
                </section>
              ))}
            </div>
          )}
          {details.map(({ period, notes }) =>
            notes.map((note) => (
              <p
                className="finance-component-dialog-note"
                key={`${period}-${note}`}
              >
                <strong>{period} source note: </strong>
                {note}
              </p>
            )),
          )}
        </div>
      </AppDialogPopup>
    </Dialog.Root>
  );
}
