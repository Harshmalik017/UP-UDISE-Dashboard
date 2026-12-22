"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { AppDialogPopup } from "./app-dialog";
import { DialogCloseButton } from "./dialog-close-button";

export function LicencesDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="app-footer-licences-trigger">
        Licences
      </Dialog.Trigger>
      <AppDialogPopup className="stack">
        <div className="heading-actions">
          <Dialog.Title className="text-panel-heading">Licences</Dialog.Title>
          <DialogCloseButton />
        </div>
        {children}
      </AppDialogPopup>
    </Dialog.Root>
  );
}
