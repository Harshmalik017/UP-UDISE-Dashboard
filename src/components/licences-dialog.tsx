"use client";

import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";

export function LicencesDialog({ children }: { children: ReactNode }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="app-footer-licences-trigger">
        Licences
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop" />
        <Dialog.Popup className="indicator-dialog stack">
          <div className="heading-actions">
            <Dialog.Title className="text-panel-heading">Licences</Dialog.Title>
            <Dialog.Close className="control dialog-close">Close</Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
