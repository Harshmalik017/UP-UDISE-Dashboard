"use client";

import type { ComponentProps } from "react";
import { DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Popup shared by every dialog: viewport-constrained and scrollable. */
export function AppDialogPopup({
  className,
  ...props
}: ComponentProps<typeof DialogContent>) {
  return (
    <DialogContent
      showCloseButton={false}
      className={cn(
        "max-h-[calc(100dvh-2rem)] overflow-auto overscroll-contain p-5 text-base sm:max-w-[70rem]",
        className,
      )}
      {...props}
    />
  );
}
