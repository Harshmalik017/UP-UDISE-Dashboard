# Finance

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows education expenditure for UP: a percentage series, finance history, and CMS supplementary data.

## In scope
- Expenditure percentage series (FR-014).
- Finance history for 2014-15 to 2022-23 (FR-014, FR-023).
- CMS supplementary data where verified (FR-014).

## Out of scope
- Estimating or filling missing finance years (FR-022).
- Non-UP data (DEC-003).

## Source tables and indicators
- WB-UP-T37: percentage series, 2005-06 to 2025-26 (UP state). WB-UP-T38 to WB-UP-T40: finance history, 2014-15 to 2022-23. Tab-40a is a supplementary series with mixed denominator/unit concerns and must be separately verified before use. Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Verified example indicator in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T38-2014-15-RE-TOTAL-EXPENDITURE-ON-EDUCATION-TRAINING-BY-EDUCATION-OTHER-DEPARTMENT`
- Tab-37's 42 registry bindings are now typed `percent` (OQ-011 correction). This does not resolve other unit-scale questions.

## Requirements
- FR: FR-014, FR-022, FR-023
- NFR: NFR-007, NFR-016
- DEC: DEC-018

## Related tasks (from TASK_REGISTER.csv)
- FIN-001, FIN-001.1 to FIN-001.6
- Dependency: DATA-011

## Open questions and risks
- RISK-007 and OQ-010: unit and scale verification remains required before display.
- RISK-014: finance periods differ from the 2025-26 core. Label each period; do not relabel.
- OQ-010: exact unit scale for currency and percentage bindings.
- DEC-018: source-aware periods; no universal filter.
- CMS supplementary observations are state-level and retain their Survey 2025 label. Their source and definitions must be verified before display.

## Verification (planned)
- Units on each series match the sheet, not only the registry.
- Missing years show as no-data (FR-022).

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
