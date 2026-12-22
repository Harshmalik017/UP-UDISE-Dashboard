# District Factsheet

Phase Three retains all 75 individual routes at `/districts/[district_id]` and their downloads. Only the district landing page moved into scrolling Home (`/#districts`). Heading/action icons, period pills and card fills share the State factsheet implementation; no district detail is replaced by a state value.

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
A one-page factsheet for each of the 75 canonical UP districts. It shows a district profile, supported KPIs, a comparison against UP, history only where the source supports it, and an omissions summary.

## Current content

Each factsheet includes all published observations for that exact district in dialog topic tables and its PDF/CSV export, with a school-level count table, categorical PGI history strip and matching UP reference highlights. DEC-028 uses four desktop highlight columns with inline heading/icon period pills and three-column topic cards with used-source pills and Explore Indicators dialogs. Missing markers and unsupported topics remain explicit. No state-only record is copied into district content. This is a multi-section factsheet, not a one-page-all-values promise; full source semantics, PDF chart fidelity and owner manual review remain open.

The current equity indicator cards keep the district's own value, followed
inline by the UP pill and then an INDIA pill with the flag. Both direct
factsheets and `/districts/[district_id]/dialog` use the same component.
The [source-matched national benchmarks](../Data/equity-coverage.md#same-measure-india-benchmarks)
cover 61 of the 120 entries; the other 59 say `Unavailable`. Benchmark
periods, source cells, percentage-point differences and inferred-unit notes
remain in the tooltip. National values are separate comparisons, never
substitutes for missing district data, and do not change exports or source
observations.

## In scope
- District routes for all 75 canonical districts, using internal IDs `dist-<slug>` (FR-004, DEC-009).
- District profile and supported KPIs (FR-005).
- UP comparison (FR-017, DEC-014).
- History only where the coverage matrix supports it (FR-025).
- Missing values shown as no-data (FR-022).
- One-click PDF (FR-018).

## Out of scope
- Joins to LGD or UDISE official codes (DEC-009, OQ-003).
- Substituting state values, zero, estimates or other years for missing district values (FR-022).
- Treating the UP aggregate rows as districts (AC-004).

## Source tables and indicators
- District-grain tables: WB-UP-T1 to WB-UP-T9, WB-UP-T11 to WB-UP-T24, WB-UP-T28 to WB-UP-T31, WB-UP-T41 to WB-UP-T47. Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Exceptions: WB-UP-T10 contains India, state, and UT rows, not districts (RISK-005). Lalitpur (Tab-15) has 50 rows versus 60 for Agra and lacks the "Other schools" block (RISK-004).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T2-ALL-MANAGEMENT-TOTAL`
  - `IND-T8-ALL-MANAGEMENT-NO-OF-SCHOOLS-TOTAL`
  - `IND-T28-PRIMARY-TOTAL-GENDER-BOYS-PCT`

## Requirements
- FR: FR-004, FR-005, FR-017, FR-021, FR-022, FR-023, FR-025
- NFR: NFR-001, NFR-005, NFR-008, NFR-016
- DEC: DEC-009, DEC-011, DEC-012, DEC-014
- AC: AC-004

## Open questions and risks
- RISK-008: district-sum additivity is not established. Do not show UP totals as sums of districts without verification.
- RISK-004 and RISK-005 apply as noted above.
- RISK-006: duplicate-header paths are resolved; keep any binding blocked for source conflicts or missing denominators hidden with an omission summary.
- RISK-007 and OQ-010: 293 bindings need unit-scale verification.
- OQ-007: the meaning of Other or unspecified category rows is unknown.
- DEC-012: marker tokens are kept raw and never coerced to zero.

## Verification (planned)
- All 75 districts resolve, with no aliases among the 75 (AC-004).
- Missing values render as no-data (FR-022).

## References
- [PRD](../PRD.md)
- [Routing architecture](../Architecture/routing-architecture.md)
- [Indicator registry](../Data/indicator-registry.csv)
