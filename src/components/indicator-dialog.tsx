"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, X } from "lucide-react";

export function IndicatorDialog({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <Dialog.Root>
      <Dialog.Trigger className="control" ref={trigger}>
        <ArrowRight size={16} aria-hidden="true" /> Explore Indicators
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="drawer-backdrop" />
        <Dialog.Popup className="indicator-dialog stack" finalFocus={trigger}>
          <div className="heading-actions">
            <Dialog.Title className="text-panel-heading">{title}</Dialog.Title>
            <Dialog.Close className="control dialog-close">
              <X size={16} aria-hidden="true" /> Close
            </Dialog.Close>
          </div>
          <Dialog.Description>
            All published breakdowns and source periods for this location.
          </Dialog.Description>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
