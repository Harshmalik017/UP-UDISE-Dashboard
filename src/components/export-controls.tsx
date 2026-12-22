"use client";

import { useState } from "react";
import { Download, Info, X } from "lucide-react";
import { Dialog } from "@base-ui/react/dialog";
import { AppDialogPopup } from "@/components/app-dialog";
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
            className="control notes-button"
            aria-label="Data notes"
            title="Data notes"
          >
            <Info size={18} aria-hidden="true" />
          </Dialog.Trigger>
          <AppDialogPopup className="app-dialog stack">
            <div className="heading-actions">
              <Dialog.Title className="text-panel-heading">
                Data notes
              </Dialog.Title>
              <Dialog.Close className="control dialog-close">
                <X size={16} aria-hidden="true" /> Close
              </Dialog.Close>
            </div>
            <Dialog.Description>{notes}</Dialog.Description>
          </AppDialogPopup>
        </Dialog.Root>
      )}
      {downloads && (
        <>
          {downloadHref ? (
            <a className="control" href={downloadHref}>
              <Download size={16} aria-hidden="true" /> Download CSV
            </a>
          ) : (
            <button
              className="control"
              type="button"
              disabled={!report || !report.rows.length}
              onClick={downloadCsv}
            >
              <Download size={16} aria-hidden="true" /> Download CSV
            </button>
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
