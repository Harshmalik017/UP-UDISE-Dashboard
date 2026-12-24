"use client";

import { useState } from "react";
import { ChevronRight, FileSpreadsheet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FinanceLinkage,
  FinanceSheetContent,
} from "@/components/finance-source-table";
import { FinanceNotice } from "@/components/finance-notice";
import { financeReportForPeriod, type FinanceSheet } from "@/lib/finance";

export function FinanceExplorer({ sheets }: { sheets: FinanceSheet[] }) {
  const [selected, setSelected] = useState("PAB26_Overview");
  const sheet = sheets.find(({ name }) => name === selected);
  if (!sheet) throw new Error(`Unknown finance worksheet: ${selected}.`);
  const groups = sheets.filter(
    (entry, index) =>
      sheets.findIndex(({ group }) => group === entry.group) === index,
  );
  return (
    <section
      className="panel stack finance-explorer"
      aria-labelledby="finance-details-heading"
    >
      <header className="finance-explorer-heading">
        <h2 id="finance-details-heading">Financial reports</h2>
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
      </header>
      <div className="finance-workspace">
        <nav
          className="finance-report-tabs"
          aria-label={`${sheet.group} reports`}
        >
          {sheets
            .filter((entry) => entry.group === sheet.group)
            .map((entry) => (
              <Button
                key={entry.name}
                variant={selected === entry.name ? "default" : "outline"}
                className="finance-report-button"
                aria-pressed={selected === entry.name}
                aria-controls="finance-worksheet"
                onClick={() => setSelected(entry.name)}
              >
                <FileSpreadsheet size={16} aria-hidden="true" />
                <span>{entry.label}</span>
                <ChevronRight
                  className="finance-report-chevron"
                  size={16}
                  aria-hidden="true"
                />
              </Button>
            ))}
        </nav>
        <section
          id="finance-worksheet"
          className="stack finance-report-body"
          aria-labelledby="finance-sheet-heading"
        >
          <header className="finance-report-heading">
            <h3 id="finance-sheet-heading">{sheet.label}</h3>
            <span className="finance-period-badge">{sheet.group}</span>
          </header>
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
