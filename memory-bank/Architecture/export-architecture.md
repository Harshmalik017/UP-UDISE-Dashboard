# Export architecture

**Status: CSV implemented locally; PDF acceptance deferred.** Under [DEC-042](../DECISIONS.md#dec-042-analytics-category-dropdown-and-navigation-cleanup), shared export controls expose CSV only: the disabled PDF button and design-pending notice are removed, and there is no active PDF download handler. The unused PDF template and historical architecture below remain, not a working export claim. Dictionary download functionality is retired under DEC-028; the internal dictionary and CSV provenance columns remain. Analytics exports every published breakdown/category for the selected table, geographic report type, source year and area. No Reports/Downloads hub implementation remains. See [export contract](../Modules/reports.md) and OQ-005 for fidelity limits.

Related: [frontend-architecture](frontend-architecture.md), [data-architecture](data-architecture.md), [security-architecture](security-architecture.md), [PRD](../PRD.md), [TRD](../TRD.md).

## Requirements

- One-click PDF download for state, district and comparison outputs, without a print dialog (FR-018, DEC-004).
- UTF-8 CSV with metadata and status columns and spreadsheet-formula injection mitigation (FR-019).
- A4-landscape PDF with pagination, attribution, active filters and page numbers (NFR-008).
- Exports are client-only (DEC-005).

## PDF architecture

1. The user selects an export. The view-model for the current page is built by the same selectors used for the screen.
2. `@react-pdf/renderer` is loaded with a dynamic import only when the export is requested. It is not part of the initial route bundle.
3. A dedicated A4-landscape template renders the document with vector text, tables and chart primitives. Chart series are prepared semantically; Recharts DOM is not rendered into the PDF (plan section 7).
4. The output is a Blob and is downloaded directly. No print dialog and no whole-page screenshot.

### Mandatory report content

- Source name and reference period for every indicator.
- Active filters and comparison selection.
- Availability notes for every omitted section (DEC-006, FR-021).
- Legend and units.
- Page numbers and pagination for multi-page factsheets.
- Attribution and exact disclaimer shared with the global footer (FR-020). DEC-026 removes the duplicate Home notes/disclaimer section, not export metadata or omissions.

### Spike pass criteria (approved; partial evidence)

DEC-021 approved execution and the criteria in the Phase Two plan. Historical local evidence demonstrates direct A4 table downloads, repeated context and page bounds; remaining fidelity/manual acceptance is not waived. Required criteria include:

- Large tables and multi-page factsheets.
- PDF text extraction and non-ASCII district and source text.
- Page size and orientation.
- Chart clipping.
- Filename generation.
- Download errors.
- Mobile and browser compatibility.

No pass threshold is set in this document.

### Fallback

If the spike cannot meet layout or size requirements, an alternative ADR is recorded and approved. A print dialog or "Save as PDF" fallback is not acceptable (plan section 7).

## CSV architecture (proposed)

- Encoding: UTF-8.
- Quoting and newline escaping follow RFC 4180 conventions.
- Metadata and status columns on every row: source, reference period, estimate status, value status and unit.
- Raw values are written, not display-rounded values.
- Formula injection mitigation: text cells beginning with `=`, `+`, `-`, `@`, tab or carriage return are neutralised. Real numeric values stay numeric, so genuine negatives are not converted to text (plan section 7).
- The mitigation rule is a proposal and must be tested with real negative numbers and text.

## Verification plan (planned)

- Parse each generated CSV with a standard parser and compare row counts with the view-model.
- Open generated PDFs with a text extractor to confirm text content and page count.
- Check filenames for non-ASCII and invalid characters.

No test has run; the plan lists these as future verification.
