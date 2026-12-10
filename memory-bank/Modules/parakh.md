# PARAKH Learning Outcomes

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

## Purpose
Shows PARAKH assessment results for UP. Results are from the 2024 assessment, which differs from the 2025-26 core period.

## In scope
- PARAKH results from WB-UP-T41 to WB-UP-T45, district-grain (FR-013).
- Six spelling aliases, applied as explicit reviewed mappings (DEC-010).
- Assessment year label of 2024 shown on every chart (FR-023).

## Out of scope
- Relabelling 2024 results as 2025-26 (FR-023).
- Non-UP data (DEC-003).

## Source tables and indicators
- WB-UP-T41: foundational stage grade 3 language. WB-UP-T42: preparatory stage grade 6. WB-UP-T43 to WB-UP-T45: grade 3 detail. Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Verified example indicators in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T41-AVERAGE-PERFORMANCE-OF-STUDENTS-IN-LANGUAGE-FOR-FOUNDATIONAL-STAGE-GRADE-3-TOTAL-PCT`
  - `IND-T44-GRADE-3-LANGUAGE-PCT`
  - `IND-T45-GRADE-3-LANGUAGE-BELOW-BASIC`
- Do not cite `IND-T43-TOTAL-PCT`. Its ID is ambiguous.
- Tab-41 to Tab-43 averages are typed `count` but are scores. Flagged below.

## Requirements
- FR: FR-013, FR-022, FR-023
- NFR: NFR-007, NFR-016
- DEC: DEC-010, DEC-018

## Related tasks (from TASK_REGISTER.csv)
- PARAKH-001, PARAKH-001.1 to PARAKH-001.6

## Open questions and risks
- RISK-003: assessment year 2024 differs from the 2025-26 core period. Label it.
- RISK-007: average scores are typed `count`. Their unit is unverified (OQ-010).
- DEC-010: six aliases have been verified against the workbook and approved as explicit mappings; they do not establish boundary joins.
- RISK-006: duplicate-header paths are resolved; future repeated paths without source context must remain blocked.
- RISK-014: do not compare PARAKH results directly with CAMS or PGI.

## Verification (planned)
- The assessment year label appears on every chart.
- All six aliases are explicit in the mapping file.

## References
- [PRD](../PRD.md)
- [Indicator registry](../Data/indicator-registry.csv)
- [Task register](../../tasks/TASK_REGISTER.csv)
