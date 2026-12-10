# Enrolment and Inclusion

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows enrolment counts and rates for UP. It also covers inclusion: gross enrolment ratio (GER), age-specific enrolment rate, the gender parity index (GPI), and social-group breakdowns.

## In scope
- Enrolment counts and enrolment-by-gender tables (FR-009).
- Inclusion is a separate topic route and factsheet section: GER, age-specific enrolment, GPI, and social-group breakdowns (FR-010).
- Source period labels (FR-023).

## Out of scope
- Non-UP observations in the analytical UI (DEC-003). Verified UP observations from either workbook remain eligible.

## Source tables and indicators
- Enrolment: WB-UP-T15 to WB-UP-T24, subject to the source-specific layout and coverage checks. Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Inclusion: WB-UP-T25 (social groups, UP state only), WB-UP-T26 (age 6-10, UP state only), WB-UP-T27 (GPI, UP state only).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T16-FOUNDATIONAL-GRADE-1-2-ALL-MANAGEMENT-BOYS`
  - `IND-T24-CHILDREN-WITH-PRE-SCHOOL-EXPERIENCE-IN-SAME-SCHOOL-BOYS`
  - `IND-T25-ALL-SOCIAL-GROUPS-PRIMARY-1-TO-5-GENDER-BOYS-PCT`
  - `IND-T26-AGE-6-10-YEARS-GENDER-BOYS-PCT`
  - `IND-T27-GENDER-PARITY-INDEX-GPI-OF-GER-BY-SCHOOL-EDUCATION-LEVEL-PRIMARY`
- Caution: Tab-23 (divyang share of enrolment) has a title about divyang but its sheet header reads "Foundational (Grade 1 & 2)". Flagged as an open item below.

## Requirements
- FR: FR-009, FR-010, FR-021, FR-022, FR-023
- NFR: NFR-004, NFR-016
- DEC: DEC-011, DEC-012

## Related tasks (from TASK_REGISTER.csv)
- ENROL-001, ENROL-001.1 to ENROL-001.6
- INCL-001, INCL-001.1 to INCL-001.6

## Open questions and risks
- Tab-23 header mismatch: the workbook sheet title is about divyang enrolment, but its column headers read "Foundational (Grade 1 & 2)". Registry bindings match the sheet headers. Not verified which label is correct, so treat as unverified until checked in DATA-002.
- OQ-007: the meaning of Other or unspecified rows is unknown.
- RISK-007 and OQ-010: units and scales need verification.
- RISK-006: duplicate-header paths are resolved; source-conflicted or denominator-unresolved bindings remain unavailable.

## Route separation
- `/analytics/enrolment` contains supported enrolment counts and breakdowns.
- `/analytics/inclusion` contains supported inclusion measures. GER, age-specific enrolment rate, and GPI are UP-state-only; do not present them as district observations.

## Verification (planned)
- Each inclusion value traces to a registry ID.
- The Tab-23 header question is closed before publication.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
