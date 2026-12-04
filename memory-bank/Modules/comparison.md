# Comparison

Phase Three retains `/comparison` as the second top-bar entry alongside Home. Its selection, matching UP references, source-specific periods and shared exports are unchanged; presentation now shares icons, period pills and coloured panels. No reports hub is required.

**DEC-032 override:** Comparison now defaults to Table and reuses factsheet/analytics management tables (blue All Schools, green State Government Schools), hierarchical headers and source-matched count/percentage cells. It shows all published breakdowns/categories for one source table and selected Report Year, rather than one Breakdown/dimension selection. Legacy valid indicator links choose their source year; dimension links no longer hide other categories. Three-column desktop chart groups preserve source, unit, value type, period and dimensions; grades remain categorical. PDF/CSV controls sit beside Table/Chart. PDF is temporarily disabled with a visible explanation pending owner PDF design finalisation; CSV stays independent. Four districts plus optional same-source UP reference, raw markers, missing intersections and invalid-selection blocking remain unchanged.

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PROJECT_STATUS.md) and [current status and verification policy](../PROJECT_STATUS.md).

## Purpose
Lets users compare two districts, or a district against UP. Comparisons are blocked when units or periods do not match.

## In scope
- Up to four districts plus an optional UP reference (FR-017, DEC-014, DEC-021).
- Blocking of incompatible units or periods with a visible reason (FR-017).
- PDF output of comparisons (FR-018).

## Out of scope
- Multi-state or India comparisons (DEC-003).
- Comparisons across mixed source families (RISK-014).

## Source tables and indicators
- Uses district-grain tables listed in [table-inventory.csv](../Data/table-inventory.csv): WB-UP-T1 to WB-UP-T24, WB-UP-T28 to WB-UP-T31, WB-UP-T41 to WB-UP-T47.
- Example indicators, verified in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T2-ALL-MANAGEMENT-TOTAL`
  - `IND-T28-PRIMARY-TOTAL-GENDER-BOYS-PCT`
- Only indicators with a verified unit and period are comparable.

## Requirements
- FR: FR-017, FR-018, FR-022, FR-023
- NFR: NFR-005, NFR-008, NFR-016
- DEC: DEC-014
- RISK: RISK-014

## Related tasks (from TASK_REGISTER.csv)
- COMP-001, COMP-002, COMP-002.1 to COMP-002.4, COMP-003

## Open questions and risks
- OQ-001 is resolved by DEC-021: four districts maximum plus optional UP. Selection must be retained and all chosen districts shown on narrow screens.
- RISK-014: mixed source families and periods risk false comparisons.
- RISK-008: UP totals must not be derived by summing districts.
- RISK-007 and OQ-010: units need verification before comparison.

## Verification (planned)
- Incompatible pairs are blocked with a visible reason (FR-017).
- Missing district values show as no-data, never as zero (FR-022).

## References
- [PRD](../PRD.md)
- [Navigation design](../Designs/navigation.md)
- [Task register](../../tasks/TASK_REGISTER.csv)
