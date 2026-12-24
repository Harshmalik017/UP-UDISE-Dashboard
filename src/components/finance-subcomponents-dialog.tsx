"use client";

import { Dialog } from "@base-ui/react/dialog";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { FinanceSheetContent } from "@/components/finance-source-table";
import { Button } from "@/components/ui/button";
import type { FinanceSheet } from "@/lib/finance";

export function FinanceSubcomponentsDialog({ sheet }: { sheet: FinanceSheet }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" size="sm" />}>
        View sub-components
      </Dialog.Trigger>
      <AppDialogPopup className="finance-component-dialog">
        <header className="finance-component-dialog-header">
          <div>
            <p className="finance-component-dialog-kicker">Financial report</p>
            <Dialog.Title className="text-panel-heading">
              Sub-components
            </Dialog.Title>
            <Dialog.Description>
              Full source report, not filtered by major component. Reporting
              bases differ between the two sections.
            </Dialog.Description>
          </div>
          <DialogCloseButton />
        </header>
        <div className="stack finance-component-dialog-content finance-report-body">
          <FinanceSheetContent sheet={sheet} />
        </div>
      </AppDialogPopup>
    </Dialog.Root>
  );
}
