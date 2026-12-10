# Performance Grading Index (PGI)

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows PGI grades for UP by year. PGI grades are categorical. The dashboard shows grade labels and never ranks them numerically.

## In scope
- District categorical grade histories by year from WB-UP-T35.
- Any state-level district-grade distribution only when its source layout and counts are verified; never synthesize one UP grade (FR-012, DEC-020).
- Source period labels (FR-023).

## Out of scope
- Numeric ranking or scoring of grades (FR-012, RISK-015).
- Non-UP observations in the analytical UI (DEC-003).

## Source tables and indicators
- WB-UP-T35: district PGI by year. The source also has a separate summary block; distinguish it from district records and verify the source mapping before publishing it (see [table-inventory.csv](../Data/table-inventory.csv)).
- Verified indicator IDs in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T35-PGI-BY-YEAR-2022-23`
  - `IND-T35-PGI-BY-YEAR-2023-24`
  - `IND-T35-PGI-BY-YEAR-2024-25`
  - `IND-T35-PGI-BY-YEAR-2025-26`

## Requirements
- FR: FR-012, FR-023
- NFR: NFR-004, NFR-016
- DEC: DEC-018

## Related tasks (from TASK_REGISTER.csv)
- PGI-001, PGI-001.1 to PGI-001.6
- Dependency: DATA-011

## Open questions and risks
- RISK-015: PGI grades are categorical. Numeric ranking would misrepresent them.
- OQ-009: `Akanshi-1` occurs in a district grade cell and a separate summary label. Keep the roles distinct; do not treat the summary label as a district or numeric score.
- DEC-018: periods are source-aware. Do not apply a universal 2025-26 filter.
- Grades are typed categorical in the registry, which keeps them out of numeric scales.

## Verification (planned)
- Grade labels render as text, not numbers.
- Year labels match the registry IDs.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
