# School Profile

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows aggregate school statistics by area and management type. It never exposes individual school records.

## In scope
- Aggregate school counts and profile indicators by management and level (FR-006).
- Source period labels (FR-023).
- Availability notes where a sub-breakdown is not supported (FR-021).

## Out of scope
- Individual school records or identifiers (FR-006).
- School-level lookup or search.

## Source tables and indicators
- School profile counts: WB-UP-T7 (total schools), WB-UP-T8 (number of schools). Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T7-ALL-MANAGEMENT-TOTAL-SCHOOLS`
  - `IND-T8-ALL-MANAGEMENT-NO-OF-SCHOOLS-TOTAL`
- The current route uses only the verified WB-UP Tab-1 source partition. Other management-type breakdowns are not included unless their binding is verified.

## Requirements
- FR: FR-006, FR-021, FR-022, FR-023
- NFR: NFR-016
- DEC: DEC-011

## Related tasks (from TASK_REGISTER.csv)
- SCHOOL-001, SCHOOL-001.1, SCHOOL-001.2, SCHOOL-001.3, SCHOOL-001.4, SCHOOL-001.5, SCHOOL-001.6

## Open questions and risks
- RISK-006: duplicate-header paths are resolved; preserve explicit omissions for any source-conflicted binding.
- RISK-007: units of count bindings need verification (OQ-010).
- RISK-008: district sums are not verified as additive.
- OQ-007: the meaning of Other or unspecified rows is unknown.

## Verification (planned)
- No individual school identifiers appear in any route, export, or JSON payload (FR-006).
- Aggregates trace to registry IDs.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
- [Task register](../../tasks/TASK_REGISTER.csv)
