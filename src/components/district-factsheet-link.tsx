"use client";

import type { ReactNode } from "react";
import { useDistrictDialog } from "./district-dialog";
import { LoadingIndicator } from "./loading-indicator";

export function DistrictFactsheetLink({
  districtId,
  children,
  className,
  "aria-label": label,
}: {
  districtId: string;
  children: ReactNode;
  className?: string;
  "aria-label": string;
}) {
  const dialog = useDistrictDialog();
  return (
    <>
      <a
        href={dialog.href(districtId)}
        className={className}
        aria-label={label}
        onClick={(event) => {
          if (
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          event.preventDefault();
          dialog.open(districtId);
        }}
      >
        {children}
      </a>
      {dialog.pending && (
        <LoadingIndicator label="Loading district factsheet..." />
      )}
    </>
  );
}
