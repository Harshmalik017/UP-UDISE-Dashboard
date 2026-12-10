# State Overview (Uttar Pradesh)

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
A UP-level summary within scrolling Home's Overview/State content. There is no separate State overview page; its legacy URL redirects to `/#state-factsheet`. This retained contract documents supported categories, source periods and coverage, not another navigation entry.

## In scope
- UP-level summary across the ten analytics categories (FR-002, FR-003).
- Source period labels per category (FR-023).
- Coverage summary driven by the coverage matrix (FR-025).
- Availability summary for hidden or unsupported sections (FR-021, DEC-006).

## Out of scope
- India or other-state comparisons (DEC-003).
- Replacing the state factsheet (see [state-factsheet.md](state-factsheet.md)).

## Source tables and indicators
- Verified UP rows may come from either workbook, including district-grain source tables and UP-state-only tables. Confirm the exact source, period, grain, and definition in [table-inventory.csv](../Data/table-inventory.csv), [indicator-registry.csv](../Data/indicator-registry.csv), and [coverage-matrix.csv](../Data/coverage-matrix.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T27-GENDER-PARITY-INDEX-GPI-OF-GER-BY-SCHOOL-EDUCATION-LEVEL-PRIMARY`
  - `IND-T36-PERCENTAGE-OF-CHILDREN-ATTENDING-SCHOOL-BY-AGE-GROUPS-6-10-PCT`
- Coverage summary source: [coverage-matrix.csv](../Data/coverage-matrix.csv), refined to observed indicator/grain/period/dimension tuples before use.

## Requirements
- FR: FR-002, FR-003, FR-021, FR-023, FR-025
- NFR: NFR-001, NFR-002, NFR-016

## Related tasks (from TASK_REGISTER.csv)
- STATE-001, STATE-001.1, STATE-001.2, STATE-002, STATE-003

## Open questions and risks
- RISK-014: mixing source families and reference periods can cause false comparisons across categories.
- RISK-003: PARAKH assessment year 2024 differs from the 2025-26 core period. Label it; do not relabel it.
- OQ-010: unit scale still unverified for flagged bindings.
- WB-UP-T36 CAMS is labelled with its source period and kept separate from UDISE+ 2025-26 indicators.

## Verification (planned)
- Every category card shows its source period (FR-023).
- The coverage summary matches the coverage matrix (FR-025).

## References
- [PRD](../PRD.md)
- [Navigation design](../DESIGN.md#navigation-design)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
- [Task register](../../tasks/TASK_REGISTER.csv)
