# Reports and Exports

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Defines the download outputs: UTF-8 CSV exports and one-click PDFs for the state factsheet, district factsheet, and comparison outputs.

## In scope
- UTF-8 CSV export with metadata and status columns, and mitigation of spreadsheet formula injection (FR-019).
- One-click PDF for state, district, and comparison outputs (FR-018, DEC-004).
- A4-landscape layout, pagination, attribution, filters and page numbers (NFR-008).

## Out of scope
- Browser print dialog as the PDF route (DEC-004).
- Server-side export services (DEC-005).

## Source tables and indicators
- Export content draws from the same registry IDs as the modules. No new tables are used.
- PDF consumers: [state-factsheet.md](state-factsheet.md) (STATE-003), [district-factsheet.md](district-factsheet.md) (DIST-006), [comparison.md](comparison.md) (COMP-003).

## Requirements
- FR: FR-018, FR-019, FR-020, FR-021
- NFR: NFR-008, NFR-016
- DEC: DEC-004, DEC-005
- OQ: OQ-005

## Related tasks (from TASK_REGISTER.csv)
- EXPORT-001 to EXPORT-006
- Consumers: STATE-003, DIST-006, COMP-003

## Open questions and risks
- OQ-005: direct downloads, A4 pages, repeated headers/page numbers and page bounds are tested. Full chart fidelity, exhaustive overlap/content and failure/retry acceptance remain open.
- RISK-002: the browser-side approach works for source tables; broader spike acceptance remains partial.
- OQ-006: public redistribution permission for supplied workbooks is not verified. Do not offer raw-workbook downloads; local analytical exports must retain attribution and provenance.
- RISK-010: source redistribution and licence rights are not verified.
- FR-021: every omitted section must appear in the export summary.

## Implemented export contract

- DEC-038 adds browser-side XLSX downloads to Equity Planning's Inclusion and Finance sections, replacing their Open report links and expandable report interface. Workbooks contain Report context and Source observations sheets, with all published UP rows for the displayed source tables (all source periods/categories, not just summary metrics). Inclusion includes WB-UP Tabs 25, 26, 27 and 33; Finance includes WB-UP Tabs 37, 39, 40 and WB-IN's five CMS tables (10a, 10b, 40b, 40c, 40d). Raw numeric precision, units, missing markers, source bindings/cells/hashes, omissions, disclaimer and attribution remain. Text cells are written as strings, not formulas. Generation failures are logged and announced; duplicate downloads are disabled while preparing. The lazily loaded `write-excel-file` writer is pinned to the audit-clean 4.1.1 release. This is a derived analytical export, not a source-workbook download.
- **DEC-053 overlay:** The Inclusion and Finance Download XLSX actions are removed from Equity Planning. No section XLSX export is currently exposed on that page; report data and other exports are unchanged.
- **DEC-054 overlay:** Finance omits its CMS Table 10a and 10b cards on Equity Planning; the published observations remain unchanged.
- **DEC-056 overlay:** The Inclusion Table 27 gender parity card is omitted on Equity Planning; published observations and other routes remain unchanged.
- **DEC-057 overlay:** The first Finance row retains its responsive grid; remaining CMS cards are shown one at a time in a horizontal-scroll region. Their content is unchanged.
- DEC-032 temporarily disables every Download PDF button pending owner PDF design finalisation. Shared controls expose no generation handler and show an explicit reason; PDF templates remain for later work. This supersedes enabled-PDF claims below without accepting FR-018 or closing OQ-005. Valid CSV downloads remain available.
- Comparison now exports all source-table breakdowns/categories for the selected source year and locations, matching its shared management tables. Its retained PDF chart definitions use the same homogeneous groups as the screen, but no PDF action is enabled.

- There is no reports/download hub. Home's embedded State factsheet, individual district factsheets and comparison expose direct downloads; existing analytics exports remain. Shared exporters/templates and source contracts are retained.
- CSV columns include raw value, value status, source cell/binding, source SHA-256, value type, unit/unit status, period and observed dimensions. Metadata and omission rows carry the exact disclaimer and attribution.
- Dictionary download actions and the dictionary CSV helper are retired under DEC-028. The internal integrity-checked dictionary remains; ordinary CSV retains indicator, unit, source and status metadata.
- PDF code is loaded only after activation. Generation errors are visibly announced, logged and leave CSV available. No print fallback or server export service exists.
- Factsheet PDFs/CSVs contain every published observation for the selected area. Analytics exports all breakdowns and dimension tuples for the selected source table, State/District report type, year and area; comparison still exports its matching selected series. Analytics has standalone PDF/CSV actions, not a separate heading/export card. Withheld source cells remain omitted with reasons. PDFs use source-labelled tables and omissions rather than image copies of on-screen charts. Full spike acceptance is not claimed.
- DEC-029 aligns analytics PDF/CSV with the Table/Chart tabs. CSV stays long-form at original precision despite the pivoted on-screen table. Analytics PDF chart groups match the screen's sibling breakdowns and keep workbook, sheet, unit, value type, period and dimension tuple separate. Multi-breakdown charts retain breakdown labels alongside locations; factsheet/comparison chart contracts are unchanged.

## Verification
- DEC-030 adds icon-only PNG clipboard actions after chart-card years. Lazy browser-side `html-to-image` captures full chart cards (including scrollable content), excludes copy UI and appends the exact disclaimer/attribution. Success and errors are announced; unsupported clipboard/image permissions are explicit failures, not text-copy fallbacks. PDF/CSV provenance is unchanged. Clipboard paste behavior still requires owner manual review.
- Existing nonempty topic Data notes open in an information dialog immediately before Download PDF; topics with no notes show no trigger. The old standalone notes panel is removed.

- CSV formula-like text is neutralised (FR-019); typed numeric negatives retain numeric signs and raw precision.
- PDFs have attribution, filters, and page numbers (NFR-008).

## References
- [PRD](../PRD.md)
- [Task register](../../tasks/TASK_REGISTER.csv)
