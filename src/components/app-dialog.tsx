"use client";

import { Dialog } from "@base-ui/react/dialog";
import type { ComponentProps } from "react";

/** Portal, backdrop and popup shared by every dialog and drawer. */
export function AppDialogPopup(props: ComponentProps<typeof Dialog.Popup>) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="dialog-backdrop" />
      <Dialog.Popup {...props} />
    </Dialog.Portal>
  );
}
