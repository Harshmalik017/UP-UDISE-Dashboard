# Data validation

This document lists the validation rules for the Phase One data, the results already obtained, and the checks that are still planned. Results marked **Verified** were obtained by reading the source workbooks in this phase. Checks marked **Planned** have not been run and are part of the build pipeline.

## Source integrity

| Check | Status | Rule |
|---|---|---|
| SHA-256 of both workbooks matches the recorded values | Verified (Phase One) | WB-IN and WB-UP hashes are listed in [source-files.md](source-files.md) |
| Source hash check before Tab-1 pipeline run | Verified for recorded run | The Tab-1 pipeline checks both workbook hashes before extraction and fails before reading on mismatch |
| Source hash check after pipeline run | Verified for recorded Tab-1 run | Both workbook hashes are checked after processing, including failed processing; a mismatch prevents JSON output |
| Workbooks are never edited by project code | Required | Read-only access only |

## Structural checks

| Check | Status | Result or rule |
|---|---|---|
| Worksheet count | Verified | WB-IN 58, WB-UP 48 (106 total, including 2 Table Index sheets) |
| Data table count | Verified | 57 WB-IN + 47 WB-UP = 104 |
| Classification of every worksheet and table | Verified (AC-003) | `source_loader.py` matched 106 workbook sheets to the 104-row inventory plus 2 explicit index sheets |
| Table inventory rows parse | Verified (AC-002) | The loader parsed the inventory and matched all 104 data-table sheet names |
| Formula-cache and merged-range scan | Verified for recorded run | 27 WB-IN formulas have cached values; data-table merged ranges: WB-IN 1,401, WB-UP 1,274. See the [source-load report](../../data/reports/source-load-validation.json). |
| UDISE+ core table rows and registered extents | Verified for recorded run | Raw grids for 37 WB-IN and 36 WB-UP core tables were staged (3,623 and 7,177 rows respectively); no parsed end row differs from the corrected inventory. Tab-46/47 row 3 is now captured as a header and their data begins at row 4. The stage is not a publishable analytical dataset. See the [parse report](../../data/reports/core-table-parse-validation.json). |
| Remaining table rows and supplementary blocks | Verified for recorded run | The other 31 tables were staged (1,462 WB-IN and 480 WB-UP rows); all 27 formula cells in WB-IN have cached values. Six PGI/PARAKH district tables each match 75 canonical IDs; both WB-IN and WB-UP Tab-10 extents are included. See the [supplementary parse report](../../data/reports/supplementary-table-parse-validation.json). |
| Core-table header-path duplication audit | Verified for recorded run | 791 repeated header-path groups were surfaced across tables; merge-aware header capture does not globally forward-fill. Tab-39/40 year context and Tab-46/47 subheaders are now applied explicitly. |
| Combined header-path audit | Verified for recorded run | Repeated header paths were checked across all 104 parsed tables (1,107 groups recorded); cross-table repeats remain visible and are not assumed to be the same semantic indicator. |
| Raw markers, blanks and numeric values | Verified for recorded run | Across 104 staging tables, 1,589 source-marker cells retained their raw token and `source_marker` status, 66,091 blanks remained blank, and 5,523 zeros plus 2,016 negatives remained numeric. This confirms serialization only; it does not interpret marker meaning. |
| Canonical district registry | Verified for recorded run | The generated registry contains exactly 75 unique internal IDs derived from WB-UP Tab-1 column B; labels and IDs agree with the 75 canonical alias rows. UP aggregate rows and official LGD/UDISE code fields are absent. Both workbook hashes match before and after generation. |
| PARAKH spelling aliases and district rosters | Verified for recorded run | Six explicit aliases carry the approved DEC-010 review status and map to the matching canonical IDs. Crosswalk construction rejects unreviewed, duplicate or wrong-target aliases; the real supplementary parse verified 75 unique districts in PGI Tab-35 and PARAKH Tabs 41-45. |
| Lalitpur Tab-15 missing management block | Verified for recorded run | Header-derived geography parsing reads district names from column C. Agra has 60 source rows and Lalitpur 50; the "Other schools" block has 0 Lalitpur source rows and 0 generated observations. See the [coverage exception report](../../data/reports/tab15-lalitpur-coverage-validation.json). |
| Dependency graph valid | Planned (AC-006) | No missing target, self-edge or cycle |

## Cross-workbook aggregate check (UP)

- **Verified:** 11 UP aggregate sheets were compared across the two workbooks (Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40). Paths were compared with a 0.5 absolute tolerance. Result: **0 differences**.
- The evidence (per-cell comparison output) is kept as a build review record outside this repository. It is not linked from project documents.
- Scope: this check compares the same UP values in two workbooks. It does not check district values against UP totals.

## District-sum additivity (RISK-008): not established

- **Narrow check verified:** 72 Tab-4–6 digital-infrastructure count columns in WB-UP have 75 numeric district values, and each exact district sum matches its source UP aggregate.
- **Still not established generally:** this does not verify additivity for other tables or units. Do not claim a project-wide "sum of districts equals state" result.
- The corresponding 24 WB-IN UP aggregate values for digital projectors and internet differ from WB-UP. Those WB-IN bindings are blocked; they are not substituted with WB-UP values.
- Continue identifying additive count columns with the same period and management before extending the check. Exclude columns without a verified additive basis.

## Tolerances (NFR-007)

Tolerances are set by unit and precision:

| Value type | Tolerance | Basis |
|---|---|---|
| Verified cross-check (UP aggregates) | 0.5 absolute | Verified; used in the cross-check above |
| Counts | 0 (exact) | Proposed: counts are whole numbers in the source |
| Percentages and rates | 0.05 percentage points | Proposed; to be confirmed against source precision |
| Currency (Rupees) | 1 unit, or the displayed precision, whichever is larger | Proposed; confirm against verified source/display precision before applying |

Proposed tolerances must be confirmed before they are used to pass or fail a build.

## Marker policy (DEC-012)

- Marker tokens are kept raw in the processed data and are never coerced to zero (DEC-012).
- Observed markers in the table inventory:
  - WB-IN: `-` 1,251; "Not available" 54; `*` 17; `NA` 6
  - WB-UP: `-` 249; `na` 66; "Not available" 54
- Blank cells are not counted as markers.
- A marker means "no value reported". It is shown as no data, not as zero (FR-022).
- The Tab-37 "not applicable / not available" symbol renders as replacement characters in both workbooks. Keep the raw text; do not interpret the garbled glyph as a number.

## Duplicate header paths (RISK-006)

- The original 96 same-sheet duplicate paths have been resolved from source layout; the live registry has zero unresolved duplicate header paths. Tab-46/47 include the row-3 category under row-2 group headers and start data at row 4; Tab-39/40 qualify each percentage column with the adjacent year/estimate header.
- Cross-table repeated paths remain in the structural audit. A repeated path is not automatically considered the same indicator across tables or source families.

## Units and scale (RISK-007, OQ-010)

- **Verified with explicit omissions:** the source-hash-guarded [unit validation report](../../data/reports/indicator-unit-validation.json) records an outcome for each of the 293 originally flagged bindings: 27 were corrected to counts, 38 are verified percentages and 228 are verified currency bindings. No original unit flag remains unresolved.
- Source checks verified 1,258 WB-IN and 2,584 WB-UP Tab-3 facility percentage cells, 74 WB-IN and 152 WB-UP Tab-3 infrastructure-rate cells, 4,068 Tab-4–6 proportion cells, 678 digital-infrastructure rate cells, 456 Tab-33 rate values and 111 Tab-40a per-child denominator calculations. Tab-40a's two `Total exp. (%)` bindings remain blocked because their denominator is not established.
- The audit also found 72 Tab-4–6 proportion bindings whose numeric values match a different facility count than their source header says, and 24 WB-IN UP aggregates that differ from the WB-UP UP aggregates. All 96 are explicitly blocked; no uncertain mapping or conflicting value is published.
- OQ-010 is resolved for the original unit/scale question. The remaining 98 blocked bindings (72 header/value mismatches, 24 cross-workbook aggregate mismatches, and 2 unresolved denominators) remain gated under DATA-004.2 and RISK-007/008.

## Known source issues

| Issue | Reference | Handling |
|---|---|---|
| Lalitpur `Tab-15` has 50 rows vs 60 for Agra; "Other schools" block absent | RISK-004 | Show as no data; never generate zero rows (FR-022); disclose in omissions summary (FR-021) |
| `Tab-10` is a district-titled sheet with India, state and UT rows | RISK-005 | Classify as non-district; do not count its rows as districts (AC-004) |
| 27 formula cells: WB-IN Tab-45a (14) and Tab-45c (13); none in WB-UP; no error cells | RISK-013, OQ-008 | Cached values are not proof of correctness; do not present as verified results |
| PARAKH assessment year 2024 differs from the 2025-26 core period | RISK-003 | Label the period; no silent relabelling (FR-023) |
| "Akanshi-1" PGI label occurs once | OQ-009 | Keep raw; do not assign a rank |
| Tab-4–6 proportion headers do not identify the facility their numeric values match | DATA-004.2, RISK-007 | Block the 72 affected bindings; do not relabel based only on values |
| 24 WB-IN Tab-4–6 UP aggregates differ from WB-UP aggregates | DATA-004.2, RISK-008 | Block the WB-IN bindings; retain both source values for review |
| Tab-40a `Total exp. (%)` has no verified denominator | DATA-004.2, OQ-010 | Block both percentage bindings; do not derive a denominator |

## District aliases

- 6 PARAKH spelling aliases: Barabanki to Bara Banki; Kushi Nagar to Kushinagar; Maharajganj to Mahrajganj; Sant Kabeer Nagar to Sant Kabir Nagar; Shravasti to Shrawasti; Siddharth Nagar to Siddharthnagar (DEC-010).
- These are spelling variants, not six missing districts. The alias file has 81 rows: 75 canonical plus 6 aliases.
- The six alias source labels were verified in the workbook and the mappings are approved in DEC-010. Canonical district rows still carry their separately recorded human-review status. This approval does not verify boundary joins.

## Coverage checks

- **Verified:** `build_coverage_support.py` validates exact workbook/sheet parity and source-family, period and grain agreement between the coverage matrix and inventory for all 104 tables. It emits explicit district/history flags, state-row candidates, exact table-level filter metadata, and a reject-unlisted-combinations rule. Six focused tests pass; both source hashes are guarded.
- **Still planned:** UI filter combinations must additionally be supported by verified indicator bindings and dimensions (FR-016, FR-025); table-level metadata alone does not establish that.
- **Still planned:** every table with history support must show its source period in the UI (FR-023).

## Observation schema

- **Verified:** [observation.schema.json](../../data/schemas/observation.schema.json) passed validation against 500 source-backed staged observations: 100 each for count, percent, ratio/index, currency and categorical. All 100 categorical values are strings. The [validation report](../../data/reports/observation-schema-validation.json) records workbook hashes and the schema hash.
- Samples are used only to validate shape; no observations are published by this check. Semantic binding, value and unit validation remain separate tasks.
- **Verified:** the Tab-1 partition builder preserves the reconciled state record and all 75 canonical district records, rejects non-UP rows and mismatched district rosters, and checks both source hashes. This verifies only the school-profile 2025-26 partition pair; remaining domains and periods are still outstanding.

## Related documents

- [data-processing-workflow.md](data-processing-workflow.md) for where these checks run.
- [historical-data.md](historical-data.md) for period rules.
- [current status and verification policy](../PRD.md#implementation-status-and-verification) for the test plan that exercises these checks.
