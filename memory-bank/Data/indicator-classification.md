# Indicator classification

This document defines how source columns (bindings) become indicators, the value types and unit-status values in the registry, and the known defects. The registry itself is [indicator-registry.csv](indicator-registry.csv) (3,847 rows). Counts below were recalculated from that file.

## Bindings versus indicators (DEC-011, DEC-012)

| Term | Meaning | Count (verified) |
|---|---|---:|
| Source binding | One numeric or grade column in one sheet, keyed as `WB-IN!Tab-1!B` (`binding_key`, unique per row) | 3,847 |
| Indicator | A semantic measure identified by `indicator_id` (for example `IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-PRIMARY`) | 2,142 unique IDs |
| Resolved binding | Unique source header path | 3,847 |
| Blocked binding | Unique header path, but source mapping/aggregate/denominator issue remains | 98 |

- Many bindings can map to one indicator ID because the same measure appears in both workbooks (a UP row in WB-IN and a district row in WB-UP) or in repeated blocks. Of the 2,142 IDs, 1,705 have bindings in both workbooks, 430 only in WB-IN and 7 only in WB-UP. IDs embed the table number, so cross-workbook sharing reflects the same table number in both.
- Header paths are table-specific (DEC-011). Blank cells in merged headers are not forward-filled globally.
- Marker tokens stay raw and are never coerced to zero (DEC-012). Every binding carries the same policy text in `missing_marker_policy`.
- Unique indicator counts come from registry IDs. The 106 worksheets and 104 data tables are not a substitute for this count.

## Indicator ID migration snapshot (2026-12-04)

- The binding-level lineage map in [indicator-id-migration.csv](indicator-id-migration.csv) has 630 rows. Each row points to a current registry binding and its current `indicator_id`; 22 original IDs map to multiple final targets, preserving distinct binding-level identities rather than collapsing them.
- The read-only [registry audit](../../data/reports/indicator-id-migration-validation.json) verifies 3,847 unique bindings, 2,142 IDs, zero IDs spanning multiple normalized header paths or value types, zero full-slug mismatches, and an idempotent live migration rerun.
- All 108 source groups with an `Available` / `Not available` pair retain both distinct IDs; no unpaired group or same-workbook repeated ID was found. Tab-13 and Tab-14 PTR bindings have separate ID families; the [table inventory](table-inventory.csv) records Tab-13's pre-primary exclusion and Tab-14's different definition/coverage.
- No table/header path has multiple value types, and percent IDs carry the `-PCT` suffix. This keeps count/percent typing distinct in the registry; it does not certify every denominator or source definition.
- There are 642 distinct IDs at least 60 characters long across 1,261 bindings. Length alone is not evidence of truncation; the audit checks each current ID against its complete table-specific header path.
- DATA-004.1 is Done for ID/type identity and binding lineage. Verification of remaining source definitions, denominators, periods, units and scales continues under DATA-004.2 and related data tasks.

## Value types

| `value_type` | Bindings | Meaning |
|---|---:|---|
| `count` | 3,087 | Whole-number counts (schools, teachers, enrolment, etc.) |
| `percent` | 442 | Percentages and rates, with source-backed scale or explicitly blocked mapping status |
| `ratio/index` | 86 | Ratios, indices and similar non-percent measures |
| `currency` | 228 | Rupee amounts (CMS per-student expenditure, finance tables); source scale is verified per binding |
| `categorical` | 4 | PGI grade labels (`Tab-35`); no numeric unit |

Categorical PGI grades are never ranked numerically (FR-012, RISK-015).

## Unit status

| `unit_status` | Bindings | Meaning |
|---|---:|---|
| `inferred from header` | 3,194 | Unit taken from the header text; no scale check recorded |
| `inferred from header/title` | 86 | Ratio/index unit taken from header and sheet title |
| `verified from source table title (Rupees per student)` | 168 | CMS household expenditure |
| `verified from source header and integer values` | 147 | Corrected count bindings |
| `verified from source header and percent scale; mapping blocked` | 72 | Tab-4–6 proportions; scale is percent but source header/value mapping conflicts |
| `verified from source values and denominator (percent)` | 34 | Percentage values with checked source denominators |
| `verified from official source label (Retention Rate %)` | 24 | Tab-33 retention rates |
| `verified from source values (mean of six percentages)` | 12 | Tab-4–6 digital infrastructure rates |
| `verified from source data (available / total infrastructure)` | 2 | Tab-3 infrastructure rates |
| `verified from source table title (Rs. Crore)` | 18 | Finance table values |
| `verified from source table title (Rupees in Thousands)` | 36 | Finance table values |
| `verified from source header (,000)` | 3 | Tab-40a budget values |
| `verified from source header (Rupees per child)` | 3 | Tab-40a per-child values |
| `source header states percent; denominator unresolved` | 2 | Tab-40a `Total exp. (%)`; blocked pending denominator evidence |
| `verified from source table title (percentage of government expenditure)` | 42 | Tab-37 percentage classification |
| `Categorical labels; no numeric unit` | 4 | PGI grades |

- The source-hash-guarded [unit validation report](../../data/reports/indicator-unit-validation.json) audited all 293 original unit flags: 27 were corrected to counts, 38 percentage units were verified and 228 currency units were verified. It records explicit mapping and denominator omissions rather than guessing.
- Unit and scale verification does not by itself establish semantic correctness. The 72 blocked Tab-4–6 proportion bindings and two Tab-40a percentage bindings remain unavailable for publication. Source precision and display precision are kept separate.

## Corrected typing: Tab-37 percentage series

- `Tab-37` (government education expenditure, percentage series) has 21 bindings in each workbook (42 total), now typed `percent`.
- The WB-UP and WB-IN sheet titles identify a percentage series; ChangeLog Entry 7 records the correction and migration. These bindings have unit status `verified from source table title (percentage of government expenditure)`.
- The correction removes the Tab-37 type defect. The source-guarded audit has since verified the original unit flags; OQ-010 is resolved, while the blocked mappings and denominators remain separate (DATA-004.2).

## Currency bindings by sheet (228)

| Sheet (workbook) | Bindings | Notes |
|---|---:|---|
| `Tab-10b` (WB-IN) | 54 | CMS private coaching expenditure |
| `Tab-40b` (WB-IN) | 54 | CMS household expenditure per student |
| `Tab-40c` (WB-IN) | 30 | CMS expenditure by type of school |
| `Tab-40d` (WB-IN) | 30 | CMS expenditure by items |
| `Tab-38`, `Tab-39`, `Tab-40` (WB-IN) | 27 | Finance tables (9 each) |
| `Tab-40a` (WB-IN) | 6 | Budget and per-child expenditure |
| `Tab-38`, `Tab-39`, `Tab-40` (WB-UP) | 27 | UP finance history (9 each) |

Scale note: `Tab-38` titles give totals in Rs. Crore; `Tab-39` and `Tab-40` indicate Rupees in Thousands. The unit audit verifies each binding against its source title or header. The two Tab-40a percentage fields are not currency and remain blocked because their denominator is unresolved.

## Duplicate header paths resolved (RISK-006)

- All 96 duplicate-header bindings now have a unique source-backed path; zero duplicate header paths remain unresolved.
- Tab-46/47 row-3 categories were added to the row-2 group headers and their data bodies now begin at row 4, resolving 64 teacher-count and percentage-distribution bindings.
- Tab-39/40 percentage columns were qualified by the adjacent year/estimate headers, resolving the other 32 bindings.
- The mapping is implemented in the shared parser and source-guarded registry migration. Any duplicate lacking this explicit source context remains blocked; no global forward-fill or silent merging is used.

## Support metadata (design requirement)

- Each indicator needs supported dimension combinations, not independent filter lists. Filters must reflect the valid combinations recorded in the coverage matrix.
- Observation `value` type in the [defined schema](../../data/schemas/observation.schema.json): `number | string | null`, with an explicit evidence-safe status for marker-derived gaps. PGI grades remain strings; 100 source-backed categorical samples passed schema validation.
- Display formatting never overwrites the raw source value. See [data-validation.md](data-validation.md) for tolerances.

## Related documents

- [table-inventory.csv](table-inventory.csv) and [coverage-matrix.csv](coverage-matrix.csv) for table-level support.
- [management-classification.md](management-classification.md) and [education-level-classification.md](education-level-classification.md) for dimension labels.
- [historical-data.md](historical-data.md) for period semantics.
