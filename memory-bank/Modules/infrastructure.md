# Infrastructure

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows school building and facility availability, and digital infrastructure such as ICT labs, for UP at state and district level.

## In scope
- Infrastructure facilities (FR-007).
- Digital facilities have a separate topic route and module contract; do not merge its measures with infrastructure totals.
- Source period labels (FR-023).

## Out of scope
- Digital-facilities measures documented in the separate digital-facilities section/route.
- Non-UP observations in the analytical UI (DEC-003). Verified UP observations from either workbook remain eligible.

## Source tables and indicators
- Infrastructure: WB-UP-T3 (infrastructure facilities). Digital facilities use WB-UP-T4, T5, and T6 as separate school universes and belong to `/analytics/digital-facilities`. Confirm each source in [table-inventory.csv](../Data/table-inventory.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T3-INFRASTRUCTURE-FACILITIES-BUILDING-AVAILABLE`
  - `IND-T4-ALL-MANAGEMENT-DIGITAL-INFRASTRUCTURE-FACILITIES-ICT-LABS-AVAILABLE`

## Requirements
- FR: FR-007, FR-021, FR-022, FR-023
- NFR: NFR-001, NFR-004, NFR-016
- DEC: DEC-006, DEC-011, DEC-012

## Related tasks (from TASK_REGISTER.csv)
- INFRA-001, INFRA-001.1 to INFRA-001.6
- DIGITAL-001, DIGITAL-001.1 to DIGITAL-001.6

## Open questions and risks
- RISK-007: units of facility counts need verification (OQ-010).
- RISK-006: duplicate-header paths are resolved; keep the source-conflicted Tab-4–6 proportion bindings hidden and note the omission.
- DEC-012: marker tokens stay raw, never zero.
- NFR-004: charts must not rely on colour alone.

## Route separation
- `/analytics/infrastructure` contains infrastructure facilities only.
- `/analytics/digital-facilities` is a distinct destination using only verified observations. Tabs 4, 5, and 6 represent different school universes and must not be combined by label alone.

## Verification (planned)
- Facility values match registry IDs and header paths.
- Missing values show as no-data (FR-022).

## References
- [PRD](../PRD.md)
- [Routing architecture](../Architecture/routing-architecture.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
