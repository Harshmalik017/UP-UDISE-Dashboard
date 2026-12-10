"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { reportExcel } from "@/lib/export-excel";
import type { Report } from "@/lib/dashboard-types";
import { saveDownload } from "./export-controls";

export function ExcelDownload({
  report,
  filename,
}: {
  report: Report;
  filename: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function download() {
    setBusy(true);
    setError("");
    try {
      saveDownload(await reportExcel(report), `${filename}.xlsx`);
    } catch (cause) {
      console.error("Excel generation failed", cause);
      setError("Excel generation failed. Please retry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="export-controls">
      <button
        type="button"
        className="control"
        disabled={busy || !report.rows.length}
        onClick={download}
      >
        <Download size={16} aria-hidden="true" />
        {busy ? "Preparing Excel..." : "Download XLSX"}
      </button>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
