"use client";

import { Dialog } from "@base-ui/react/dialog";
import { CircleAlert, Info } from "lucide-react";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { FinanceSheetContent } from "@/components/finance-source-table";
import { Button } from "@/components/ui/button";
import type { FinanceSheet } from "@/lib/finance";

function FinanceReportInfo({
  sheet,
  title,
}: {
  sheet: FinanceSheet;
  title: string;
}) {
  const table = sheet.tables[0];
  if (!table || sheet.tables.length !== 1)
    throw new Error(`Expected one finance table: ${sheet.name}.`);
  const supplementary = {
    ...sheet,
    tables: [],
    rows: sheet.rows.filter(({ number }) => number > table.end),
  };
  if (!supplementary.rows.length)
    throw new Error(`Missing finance supplementary details: ${sheet.name}.`);

  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={<Button variant="outline" size="icon-sm" />}
        aria-label={`${title} details, ${sheet.group}`}
      >
        <Info size={16} aria-hidden="true" />
      </Dialog.Trigger>
      <AppDialogPopup className="finance-component-dialog">
        <header className="finance-component-dialog-header">
          <Dialog.Title className="text-panel-heading">
            {title} details &middot; {sheet.group}
          </Dialog.Title>
          <DialogCloseButton />
        </header>
        <div className="finance-component-dialog-content stack">
          <FinanceSheetContent sheet={supplementary} />
        </div>
      </AppDialogPopup>
    </Dialog.Root>
  );
}

function FinanceReportTable({ sheet }: { sheet: FinanceSheet }) {
  const table = sheet.tables[0];
  if (!table || sheet.tables.length !== 1)
    throw new Error(`Expected one finance table: ${sheet.name}.`);
  return (
    <FinanceSheetContent
      sheet={{
        ...sheet,
        rows: sheet.rows.filter(({ number }) => number <= table.end),
      }}
      tableView
    />
  );
}

function FinanceReportDialog({ sheet }: { sheet: FinanceSheet }) {
  const table = sheet.tables[0];
  if (!table || sheet.tables.length !== 1)
    throw new Error(`Expected one finance table: ${sheet.name}.`);
  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={
          <Button
            className="finance-highlighted-button"
            variant="outline"
            size="sm"
          />
        }
        aria-label={`View ${sheet.label}, ${sheet.group}`}
      >
        {sheet.group}
      </Dialog.Trigger>
      <AppDialogPopup className="finance-component-dialog finance-snapshot-dialog">
        <header className="finance-component-dialog-header">
          <div className="finance-highlighted-dialog-title">
            <Dialog.Title className="text-panel-heading">
              {sheet.label} &middot; {sheet.group}
            </Dialog.Title>
            {sheet.rows.some(({ number }) => number > table.end) && (
              <FinanceReportInfo sheet={sheet} title={sheet.label} />
            )}
          </div>
          <DialogCloseButton />
        </header>
        <div className="finance-component-dialog-content">
          <FinanceReportTable sheet={sheet} />
        </div>
      </AppDialogPopup>
    </Dialog.Root>
  );
}

export function FinanceHighlightedReports({
  sheets,
}: {
  sheets: FinanceSheet[];
}) {
  const sheetNamed = (name: string) => {
    const sheet = sheets.find((entry) => entry.name === name);
    if (!sheet) throw new Error(`Missing finance worksheet: ${name}.`);
    return sheet;
  };
  const equity = [
    sheetNamed("PAB_Equity_Lines"),
    sheetNamed("PAB26_Equity_Lines"),
  ];
  const progress = [
    sheetNamed("PAB_Spillover_Key"),
    sheetNamed("PAB26_Spillover_Progress"),
  ];
  const issues = sheetNamed("PAB26_Key_Issues");

  return (
    <section
      className="panel stack finance-highlighted-report"
      aria-labelledby="finance-highlighted-heading"
    >
      <h2 id="finance-highlighted-heading">
        Activity, progress and key issues
      </h2>
      <div className="finance-highlighted-grid">
        <section
          className="stack finance-comparison-card finance-comparison-card--fresh finance-highlighted-card"
          aria-labelledby="finance-equity-activities-heading"
        >
          <h3 id="finance-equity-activities-heading">Equity activity</h3>
          <div className="finance-highlighted-actions">
            {equity.map((sheet) => (
              <FinanceReportDialog key={sheet.name} sheet={sheet} />
            ))}
          </div>
        </section>
        <section
          className="stack finance-comparison-card finance-comparison-card--recommended finance-highlighted-card"
          aria-labelledby="finance-progress-heading"
        >
          <h3 id="finance-progress-heading">Progress on earlier works</h3>
          <p>
            2025-26 shows spill-over and surrender; the reports use different
            bases.
          </p>
          <div className="finance-highlighted-actions">
            {progress.map((sheet) => (
              <FinanceReportDialog key={sheet.name} sheet={sheet} />
            ))}
          </div>
        </section>
        <section
          className="stack finance-comparison-card finance-highlighted-card finance-highlighted-card--issue"
          aria-labelledby="finance-key-issues-heading"
        >
          <h3 id="finance-key-issues-heading">
            <CircleAlert size={18} aria-hidden="true" />
            Key issues and directions
          </h3>
          <div className="finance-highlighted-actions">
            <FinanceReportDialog sheet={issues} />
          </div>
        </section>
      </div>
    </section>
  );
}
