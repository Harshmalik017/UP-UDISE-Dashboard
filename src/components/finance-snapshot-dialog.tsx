"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight } from "lucide-react";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { Button } from "@/components/ui/button";
import { FinanceSheetContent } from "@/components/finance-source-table";
import type { FinanceSheet } from "@/lib/finance";

export function FinanceSnapshotDialog({
  title,
  details,
}: {
  title: string;
  details: { sheet: FinanceSheet }[];
}) {
  const [selectedPeriod, setSelectedPeriod] = useState(
    details[details.length - 1]?.sheet.group ?? "",
  );
  const selected =
    details.find(({ sheet }) => sheet.group === selectedPeriod) ?? details[0];
  if (!selected) throw new Error(`Missing finance snapshot details: ${title}.`);
  const worksheetId = `finance-worksheet-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}-${selected.sheet.group
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <Dialog.Root>
      <Dialog.Trigger
        render={<Button className="finance-snapshot-action" size="sm" />}
        aria-label={`View more: ${title}`}
      >
        View more
        <ArrowRight size={15} aria-hidden="true" />
      </Dialog.Trigger>
      <AppDialogPopup className="finance-component-dialog finance-snapshot-dialog">
        <header className="finance-component-dialog-header">
          <div>
            <p className="finance-component-dialog-kicker">Financial details</p>
            <Dialog.Title className="text-panel-heading">{title}</Dialog.Title>
          </div>
          <DialogCloseButton />
        </header>
        <div className="finance-component-dialog-content">
          <nav className="finance-period-tabs" aria-label={`${title} periods`}>
            {details.map(({ sheet }) => (
              <Button
                key={sheet.group}
                variant={
                  selected.sheet.group === sheet.group ? "default" : "ghost"
                }
                aria-pressed={selected.sheet.group === sheet.group}
                aria-controls={worksheetId}
                onClick={() => setSelectedPeriod(sheet.group)}
              >
                {sheet.group}
              </Button>
            ))}
          </nav>
          <section
            id={worksheetId}
            className="stack finance-report-body"
            aria-label={`${title}, ${selected.sheet.group}`}
          >
            <FinanceSheetContent sheet={selected.sheet} />
          </section>
        </div>
      </AppDialogPopup>
    </Dialog.Root>
  );
}
