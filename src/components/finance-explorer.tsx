"use client";

import { useState } from "react";
import {
  ArrowLeftRight,
  BarChart3,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  FileSpreadsheet,
  GraduationCap,
  Layers,
  MapPin,
  Network,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FinanceLinkage,
  FinanceSheetContent,
} from "@/components/finance-source-table";
import { FinanceNotice } from "@/components/finance-notice";
import { financeReportForPeriod, type FinanceSheet } from "@/lib/finance";

const reportIcons: Record<string, LucideIcon> = {
  "Budget overview": BarChart3,
  "Major components": Layers,
  "Sub-components": ClipboardList,
  "Equity activity lines": GraduationCap,
  "Spill-over and surrender": ArrowLeftRight,
  "Progress on earlier works": ArrowLeftRight,
  "Key issues and directions": CircleAlert,
  "District allocations and targeting": MapPin,
  "Equity findings and planning": Network,
};

export function FinanceExplorer({ sheets }: { sheets: FinanceSheet[] }) {
  const [selected, setSelected] = useState("PAB26_Overview");
  const sheet = sheets.find(({ name }) => name === selected);
  if (!sheet) throw new Error(`Unknown finance worksheet: ${selected}.`);
  const SheetIcon = reportIcons[sheet.label] ?? FileSpreadsheet;
  const groups = sheets.filter(
    (entry, index) =>
      sheets.findIndex(({ group }) => group === entry.group) === index,
  );
  const reportsInGroup = sheets.filter((entry) => entry.group === sheet.group);
  return (
    <section
      className="panel stack finance-explorer"
      aria-labelledby="finance-details-heading"
    >
      <h2 id="finance-details-heading" tabIndex={-1}>
        Financial reports
      </h2>
      <p className="finance-explorer-intro">
        Use the two-step picker to open source report cards. All values and
        notes are shown as published in the selected period.
      </p>
      <div className="finance-period-picker">
        <p className="finance-picker-label">
          1. Choose a period or equity linkage
        </p>
        <nav className="finance-period-tabs" aria-label="Financial periods">
          {groups.map(({ group }) => (
            <Button
              key={group}
              variant={sheet.group === group ? "default" : "ghost"}
              aria-pressed={sheet.group === group}
              aria-controls="finance-worksheet"
              onClick={() =>
                setSelected(financeReportForPeriod(sheets, sheet, group).name)
              }
            >
              {group}
            </Button>
          ))}
        </nav>
      </div>
      <div className="finance-workspace">
        <nav
          className="finance-report-tabs"
          aria-label={`${sheet.group} reports`}
        >
          <p className="finance-picker-label">2. Choose a report</p>
          {reportsInGroup.map((entry) => {
            const ReportIcon = reportIcons[entry.label] ?? FileSpreadsheet;
            return (
              <Button
                key={entry.name}
                variant={selected === entry.name ? "default" : "outline"}
                className="finance-report-button"
                aria-pressed={selected === entry.name}
                aria-controls="finance-worksheet"
                onClick={() => setSelected(entry.name)}
              >
                <ReportIcon size={16} aria-hidden="true" />
                <span>{entry.label}</span>
                <ChevronRight
                  className="finance-report-chevron"
                  size={16}
                  aria-hidden="true"
                />
              </Button>
            );
          })}
        </nav>
        <section
          id="finance-worksheet"
          className="stack finance-report-body"
          aria-labelledby="finance-sheet-heading"
        >
          <header
            className="finance-report-heading"
            aria-live="polite"
            aria-atomic="true"
          >
            <h3 id="finance-sheet-heading">
              <SheetIcon size={18} aria-hidden="true" />
              {sheet.label}
            </h3>
            <span className="finance-period-badge">{sheet.group}</span>
          </header>
          <p className="finance-report-context">
            Showing <strong>{sheet.label}</strong> from{" "}
            <strong>{sheet.group}</strong> ({reportsInGroup.length} reports in
            this group).
          </p>
          {sheet.name === "PAB26_District_Alloc" && (
            <FinanceNotice variant="note" title="District allocations">
              District figures are approved quantities, such as classrooms or
              toilets, not funding amounts assigned to each district.
            </FinanceNotice>
          )}
          {sheet.name === "Equity_PAB_Linkage" ? (
            <>
              <FinanceNotice variant="note" title="Planning linkages">
                Equity findings and proposed planning implications are
                recommendations, not approved activities.
              </FinanceNotice>
              <FinanceLinkage key={sheet.name} sheet={sheet} />
              <details className="finance-table-details">
                <summary>Full linkage table</summary>
                <FinanceSheetContent sheet={sheet} />
              </details>
            </>
          ) : (
            <FinanceSheetContent key={sheet.name} sheet={sheet} />
          )}
        </section>
      </div>
    </section>
  );
}
