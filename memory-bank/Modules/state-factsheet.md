# State Factsheet (Uttar Pradesh)

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
UP-level factsheet embedded after district discovery on scrolling Home (`/#state-factsheet`). The standalone page is removed; its legacy URL is a temporary redirect. The shared [Factsheet](../../src/components/factsheet.tsx) retains published observations, source periods, coverage and PDF/CSV controls, with a lower heading hierarchy in embedded mode. Dictionary downloads are retired, not internal metadata (DEC-028).

## Current content

The page and export include all published UP-state observations. Four-column desktop highlights have inline heading/icon period pills; three-column topic cards show used-source pills and open complete topic/source tables in Base UI dialogs (DEC-028). Source-specific periods, categories, units and missing markers remain separate. State PGI is a district-grade distribution, not a statewide grade. DEC-026 removes availability/source/definition/coverage/omission disclosures from the screen; export omissions and metadata remain. Heading actions are inline and wrap. Full source-semantic acceptance and bespoke PDF chart fidelity are not implied; owner manual UI/export review is pending.

## In scope
- UP overview and supported categories (FR-003).
- Source periods and coverage summary (FR-023, FR-025).
- One-click PDF via the approach in DEC-004, subject to the pending spike (OQ-005).
- Omissions summary (FR-021).

## Out of scope
- Browser print dialog as the PDF route (DEC-004 forbids it).
- Non-UP states (DEC-003).

## Source tables and indicators
- Verified UP-state rows from either workbook, including applicable state-level tables. Confirm each source and grain in [table-inventory.csv](../Data/table-inventory.csv) and [coverage-matrix.csv](../Data/coverage-matrix.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-PRIMARY`
  - `IND-T3-INFRASTRUCTURE-FACILITIES-BUILDING-AVAILABLE`
  - `IND-T9-ALL-MANAGEMENT-NUMBER-OF-TEACHERS-TOTAL`

## Requirements
- FR: FR-003, FR-018, FR-021, FR-023, FR-025
- NFR: NFR-008, NFR-016
- DEC: DEC-004, DEC-005

## Related tasks (from TASK_REGISTER.csv)
- STATE-003
- PDF and export work: EXPORT-001 to EXPORT-006 (see [reports.md](reports.md))

## Open questions and risks
- OQ-005: the owner approved the PDF spike and its pass criteria (DEC-021); feasibility remains unverified until the spike passes.
- RISK-002: the one-click PDF approach has not been prototyped.
- NFR-008 sets the A4-landscape, pagination, and attribution requirements; the factsheet must meet them.
- RISK-014: source periods must not be relabelled.
- Do not invent a single UP PGI grade. Use only a verified state grade distribution and district categorical histories, kept separate (DEC-020).

## Verification (planned)
- The PDF downloads with no print dialog (FR-018).
- The PDF includes attribution, filters, and page numbers (NFR-008).

## References
- [PRD](../PRD.md)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
- [Task register](../../tasks/TASK_REGISTER.csv)
