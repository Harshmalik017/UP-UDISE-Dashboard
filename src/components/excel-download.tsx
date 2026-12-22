"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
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
      <Button disabled={busy || !report.rows.length} onClick={download}>
        <Download aria-hidden="true" />
        {busy ? "Preparing Excel..." : "Download XLSX"}
      </Button>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
