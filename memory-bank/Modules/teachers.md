# Teachers and Pupil-Teacher Ratio (PTR)

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows teacher counts, teacher requirement and surplus, and pupil-teacher ratios for UP at state and district level.

## In scope
- Teacher counts and requirement (FR-008).
- PTR, with Tab-13 (primary and upper primary) and Tab-14 (pre-primary to 12) kept as separate series (FR-008).
- Source period labels (FR-023).

## Out of scope
- Deduplicating or merging Tab-13 and Tab-14 (FR-008).
- Non-UP observations in the analytical UI (DEC-003). Verified UP observations from either workbook remain eligible.

## Source tables and indicators
- Teacher counts: WB-UP-T9, WB-UP-T10 (state rows only, see RISK-005), WB-UP-T11 (requirement and surplus). Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- PTR: WB-UP-T13 (primary to 5 and upper primary) and WB-UP-T14 (pre-primary to 12). These are different definitions.
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T9-ALL-MANAGEMENT-NUMBER-OF-TEACHERS-TOTAL`
  - `IND-T11-ALL-MANAGEMENT-DISTRIBUTION-OF-SCHOOLS-BY-TEACHER-REQUIREMENT-SURPLUS`
  - `IND-T13-ALL-MANAGEMENT-PRIMARY-1-TO-5`
  - `IND-T14-ALL-MANAGEMENT-PRE-PRIMARY-TOTAL`

## Requirements
- FR: FR-008, FR-021, FR-022, FR-023
- NFR: NFR-007, NFR-016
- DEC: DEC-011, DEC-012

## Related tasks (from TASK_REGISTER.csv)
- TEACH-001, TEACH-001.1 to TEACH-001.6

## Open questions and risks
- RISK-005: Tab-10 is state and UT data, not districts. Do not use it as district data.
- RISK-007 and OQ-010: units of ratio and count bindings need verification.
- RISK-008: district sums are not verified as additive, so UP PTR must not be derived by summing district values.
- RISK-006: duplicate-header paths are resolved using source categories and groups; preserve each distinct teacher-count band.

## Verification (planned)
- Tab-13 and Tab-14 appear as separate series with their own definitions.
- PTR values match registry IDs.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
