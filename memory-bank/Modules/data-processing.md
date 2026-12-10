# Data Processing

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Describes the build-time pipeline. It reads the UP workbooks with Python and openpyxl, binds indicators to header paths, applies aliases, and writes static JSON and CSV catalogues. No runtime database or live ingestion (DEC-008).

## In scope
- Discovery and classification of all 106 worksheets and 104 data tables (AC-003, DISC-002 to DISC-005).
- Raw structural records for all 104 tables, including source rows in the corrected body ranges. Staging includes non-UP evidence and must not be used as served analytics before semantic verification.
- Verified UP observations may be sourced from either workbook. Non-UP observations remain provenance-only and are not published to analytical UI payloads (DEC-003, DEC-021).
- Header-path binding with table-specific paths, not global forward-fill (FR-024, DEC-011).
- Marker tokens kept raw (DEC-012).
- Canonical districts: 75 (`dist-<slug>`), six explicit PARAKH aliases (DEC-009, DEC-010, AC-004).
- Generated canonical registry: [district-registry.json](../../src/data/generated/district-registry.json), built from source-backed WB-UP Tab-1 labels and checked against canonical alias rows.
- Coverage matrix and indicator registry output (FR-024, FR-025).
- Verification: SHA-256 before and after generation (NFR-012, AC-007).

## Out of scope
- Modifying source workbooks (NFR-012).
- Using the root `python` alias on Windows (RISK-011); use `py -3.11`.
- Docker build (RISK-009).

## Source tables and indicators
- Inputs: both workbooks, with all 104 tables inventoried in [table-inventory.csv](../Data/table-inventory.csv). Publish only individually verified UP observations.
- Outputs: [indicator-registry.csv](../Data/indicator-registry.csv). The registry records source bindings; its presence does not verify semantics, units, periods, or body extents.
- The district registry contains internal IDs only; it does not assign official district codes.
- Example registry IDs for pipeline tests: `IND-T2-ALL-MANAGEMENT-TOTAL`, `IND-T35-PGI-BY-YEAR-2022-23`.

## Requirements
- FR: FR-024, FR-025
- NFR: NFR-009, NFR-011, NFR-012, NFR-013, NFR-015, NFR-016
- DEC: DEC-008, DEC-009, DEC-010, DEC-011, DEC-012

## Related tasks (from TASK_REGISTER.csv)
- DISC-002 to DISC-005
- DATA-001 to DATA-011, with subtasks (see register)
- TEST-001

## Open questions and risks
- RISK-006: the original duplicate-header bindings now have source-resolved paths. Keep future repeats blocked unless source context distinguishes them.
- RISK-007: the source-guarded unit audit resolved the original 293 unit flags, but 72 Tab-4–6 mappings, 24 cross-workbook aggregates and two Tab-40a denominators remain blocked (OQ-010).
- RISK-004: validated coverage report records Lalitpur Tab-15's absent "Other schools" block as unsupported; zero source rows and zero generated observations.
- RISK-005: Tab-10 contains India, state, and UT rows.
- RISK-008: district-sum additivity is verified only for 72 Tab-4–6 WB-UP count columns; no general reconciliation is established.
- The [unit validation report](../../data/reports/indicator-unit-validation.json) records source-backed outcomes and explicit omissions. Tab-37 bindings are retyped as `percent`; the 72 conflicting proportion mappings and two unresolved Tab-40a percentage denominators remain unavailable (DATA-004.2).
- Tab-23 sheet title is divyang, but its headers read "Foundational (Grade 1 & 2)". The registry matches the sheet headers. DATA-002 must check the label.
- Tab-41 to Tab-43 averages are typed `count`. Scores need the right type (RISK-007).
- Some registry IDs carry `-DUP2` suffixes (Tab-46 and Tab-47). Resolve in DATA-002.
- RISK-013: WB-IN formula cells in Tab-45a and Tab-45c. Cached values are not proof of correctness.
- RISK-011: the root `python` alias fails on Windows.

## Verification (planned)
- SHA-256 of both source workbooks is unchanged after generation (AC-007).
- CSV catalogues parse; IDs are unique and non-empty (AC-002).
- Dependencies in the register are valid (AC-006).

## References
- [PRD](../PRD.md)
- [Architecture](../Architecture/routing-architecture.md)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
- [Task register](../../tasks/TASK_REGISTER.csv)
