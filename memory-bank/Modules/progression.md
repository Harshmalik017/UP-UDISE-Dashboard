# Progression

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows promotion, repetition, dropout, transition and retention for UP at state and district level.

## In scope
- District-grain promotion, repetition, dropout, and transition where supported (Tabs 28-31).
- State-level retention only (Tabs 32-34); district pages must list retention as omitted, not reuse state data.
- Source period labels (FR-023).

## Out of scope
- Computing rates from raw counts without a verified source definition.
- Non-UP data (DEC-003).

## Source tables and indicators
- Progression tables: WB-UP-T28 to WB-UP-T31 (district-grain families); retention tables WB-UP-T32 to WB-UP-T34 are UP-state grain. Verify the exact level and gender mapping in [table-inventory.csv](../Data/table-inventory.csv) and [coverage-matrix.csv](../Data/coverage-matrix.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T28-PRIMARY-TOTAL-GENDER-BOYS-PCT`
  - `IND-T33-RETENTION-RATE-BY-LEVEL-OF-EDUCATION-PRIMARY-1-TO-5-BOYS-PCT`
- Promotion, repetition, dropout, and transition indicator IDs are not listed here. Verify each in the registry before use.

## Requirements
- FR: FR-011, FR-021, FR-022, FR-023
- NFR: NFR-007, NFR-016
- DEC: DEC-011, DEC-012

## Related tasks (from TASK_REGISTER.csv)
- PROG-001, PROG-001.1 to PROG-001.6

## Open questions and risks
- RISK-007 and OQ-010: percentage and count units need verification.
- RISK-006: duplicate-header paths are resolved; do not infer definitions for any remaining blocked bindings.
- RISK-008: district rates are not verified as additive to UP rates.
- DEC-012: marker tokens stay raw, never zero.

## Verification (planned)
- Each rate traces to a registry ID with its header path.
- Rates are not recomputed without a verified definition.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
