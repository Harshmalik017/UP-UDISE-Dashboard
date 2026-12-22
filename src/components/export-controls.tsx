"use client";

import { useState } from "react";
import { Download, Info } from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { AppDialogPopup } from "@/components/app-dialog";
import { DialogCloseButton } from "@/components/dialog-close-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { reportCsv } from "@/lib/export-csv";
import type { Report } from "@/lib/dashboard-types";

export function saveDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function ExportControls({
  report,
  filename,
  notes,
  downloads = true,
  downloadHref,
}: {
  report?: Report;
  filename: string;
  notes?: string;
  downloads?: boolean;
  downloadHref?: string;
}) {
  const [error, setError] = useState("");
  if (!downloads && !notes?.trim()) return null;

  function downloadCsv() {
    if (!report) return;
    setError("");
    try {
      saveDownload(
        new Blob([reportCsv(report)], {
          type: "text/csv;charset=utf-8",
        }),
        `${filename}.csv`,
      );
    } catch (cause) {
      console.error("CSV generation failed", cause);
      setError("CSV generation failed. Please retry or choose another format.");
    }
  }

  return (
    <section aria-label="Download current view" className="export-controls">
      {notes?.trim() && (
        <Dialog.Root>
          <Dialog.Trigger
            render={<Button variant="outline" size="icon" />}
            aria-label="Data notes"
            title="Data notes"
          >
            <Info aria-hidden="true" />
          </Dialog.Trigger>
          <AppDialogPopup className="stack">
            <div className="heading-actions">
              <Dialog.Title className="text-panel-heading">
                Data notes
              </Dialog.Title>
              <DialogCloseButton />
            </div>
            <Dialog.Description>{notes}</Dialog.Description>
          </AppDialogPopup>
        </Dialog.Root>
      )}
      {downloads && (
        <>
          {downloadHref ? (
            <a className={buttonVariants()} href={downloadHref}>
              <Download aria-hidden="true" /> Download CSV
            </a>
          ) : (
            <Button
              disabled={!report || !report.rows.length}
              onClick={downloadCsv}
            >
              <Download aria-hidden="true" /> Download CSV
            </Button>
          )}
        </>
      )}
      {error && (
        <p role="alert" className="notice">
          {error}
        </p>
      )}
    </section>
  );
}
