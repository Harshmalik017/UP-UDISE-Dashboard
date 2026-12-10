# Data dictionary: Phase One catalogues

This document defines every column in the four catalogue CSVs under [Data](./Data/). The catalogues were generated from the two source workbooks by a read-only extraction step (openpyxl, read-only mode). The workbooks and CSVs are not edited by any documentation step.

Related documents: [INDICATOR_INVENTORY](./Data/INDICATOR_INVENTORY.md), [DATA_COVERAGE_MATRIX](./Data/DATA_COVERAGE_MATRIX.md), [RISKS_AND_ISSUES](./RISKS_AND_ISSUES.md), [OPEN_QUESTIONS](./OPEN_QUESTIONS.md), [TRD](./TRD.md).

## Workbook codes

| Code | Workbook | Sheets | Data tables |
|---|---|---|---|
| `WB-IN` | `Tables_Education_Indicators_India_States_2025-26_16_Nov_2026.xlsx` (India and states; state/UT grain, including UP rows eligible for state-level use after binding verification, DEC-003) | 58 | 57 |
| `WB-UP` | `Uttar Pradesh_Districts_Education_Indicators_16_Nov_2026.xlsx` (Uttar Pradesh districts) | 48 | 47 |

Both workbooks are directly in [memory-bank](./); [source-files](./Data/source-files.md) records current paths and immutable hashes. Catalogue `workbook_file` values remain filenames, not root-relative paths. Both workbooks have a `Table Index` sheet, which is not a data table. The table counts are 57 + 47 = 104.

## Conventions used across the CSVs

- **Table numbers** (`table_no`, `sheet`) follow the workbook sheet names, for example `Tab-15` or `Tab-10a`.
- **Binding keys** use the form `WB-<code>!<Sheet>!<Column>`, for example `WB-IN!Tab-1!B`.
- **Missing-value markers** are kept as raw tokens. The observed tokens are `-`, `NA`, `na`, `Not available`, `*`, and blank. A marker is never coerced to zero (DEC-012).
- **Multi-value cells** use `; ` as the separator. Example: `-=63; NA=6`.

---

## 1. `table-inventory.csv`

One row per worksheet, 104 rows (WB-IN 57, WB-UP 47). It classifies every data table once.

| Column | Meaning |
|---|---|
| `table_inventory_id` | Unique row ID for the table (one per workbook sheet). |
| `workbook_code` | `WB-IN` or `WB-UP`. |
| `workbook_file` | Source workbook file name. |
| `sheet` | Worksheet name in the workbook. |
| `table_no` | Table number as used in the `Table Index`. |
| `index_title` | Title of the table as listed in the `Table Index`. |
| `sheet_title_A1` | Title text found in the sheet itself (cell A1 or the title block). |
| `title_matches_index` | `Yes` or `No`. `No` means the sheet title differs from the index title. Four WB-IN sheets are `No`: Tab-10a, Tab-37, Tab-40a, Tab-44. |
| `source_family` | Source family (see the family list below). |
| `reference_period` | Period the table describes, including qualifiers where the source states them. |
| `geographic_grain` | Geography the body rows represent (see the grain list below). |
| `up_rows_in_body` | Count of body rows that represent Uttar Pradesh. The exact matching rule is not recorded in the CSV; it was derived from row arithmetic and should be re-checked before use. |
| `india_rows_in_body` | Count of body rows that represent India or a state/UT. |
| `district_names_matched` | Number of canonical district names matched in the body. |
| `max_row`, `max_col` | Sheet dimensions as reported by openpyxl. |
| `header_rows` | Header row range. |
| `data_start_row`, `data_end_row` | Body row range. |
| `dimension_columns` | Columns holding labels or dimensions rather than measures. |
| `measure_columns` | Columns holding numeric measures. |
| `numeric_cells` | Count of numeric cells in the sheet. |
| `marker_counts` | Missing-value token counts, in the form `token=count; token=count`. |
| `formula_cells` | Count of formula cells. |
| `error_cells` | Count of error-valued cells. |
| `merged_ranges` | Count of merged ranges. |
| `note_text_sample` | Sample of note text found in the sheet. |
| `limitations` | Free-text limitations recorded for the sheet. |
| `dimension_headers` | Header text of the dimension columns. |

**Source families** (value of `source_family`): `UDISE+ core`, `PARAKH Rashtriya Sarvekshan`, `Education finance`, `CMS household survey`, `District PGI`, `CAMS background survey`, `Government education expenditure (percentage)`.

**Geographic grains** (value of `geographic_grain`): `State/UT list (India workbook; includes UP rows)`, `District (75 canonical districts; name-verified)`, `Uttar Pradesh state aggregate only`, `India/state/UT rows (not district data)`, `District PGI grade labels (75 districts; state row)`.

---

## 2. `indicator-registry.csv`

One row per source binding, 3,847 rows (WB-IN 2,135, WB-UP 1,712). A binding is one measure column of one sheet. A binding is not an indicator. See [INDICATOR_INVENTORY](./Data/INDICATOR_INVENTORY.md) for the rule.

| Column | Meaning |
|---|---|
| `binding_key` | Unique key `WB-<code>!<Sheet>!<Column>`. |
| `indicator_id` | Indicator ID, format `IND-T<table>-<slug>`. Several bindings can share one indicator ID across workbooks. |
| `workbook_code` | `WB-IN` or `WB-UP`. |
| `sheet` | Source sheet. |
| `table_no` | Table number. |
| `column` | Source column letter. |
| `header_path` | Table-specific header path, built from the header rows of that sheet only (DEC-011). Levels are joined with ` > `. |
| `value_type` | One of `count`, `percent`, `ratio/index`, `currency`, `categorical`. |
| `unit` | Unit label derived from the header. Values include `count`, `percent`, `rate (percent)`, `currency`, `ratio/index`, `categorical grade`. |
| `unit_status` | How the unit was determined. See the note below. |
| `numeric_cells` | Count of numeric cells in the bound column. |
| `grade_cells` | Count of categorical grade cells (used for PGI bindings). |
| `geographic_grain` | Geography the binding represents (same vocabulary as `table-inventory.csv`). |
| `reference_period` | Period the binding represents. |
| `source_family` | Source family (same vocabulary as `table-inventory.csv`). |
| `binding_status` | `Resolved from header path` (3,749), `Blocked: source header/value mismatch` (72), `Blocked: cross-workbook aggregate mismatch` (24), or `Blocked: denominator unresolved` (2). All 3,847 source header paths are unique. |
| `missing_marker_policy` | Policy text. Every row currently reads: source markers are kept as raw tokens, never coerced to zero; numeric cells only are measures. |

**Note on `unit_status`.** Statuses distinguish inferred values from source-verified units/scales and explicit blocks. The source-guarded unit audit resolved all 293 original "verify" flags; the 72 Tab-4–6 mapping conflicts and two Tab-40a denominator gaps remain blocked. See [indicator-classification.md](./Data/indicator-classification.md) and [data-validation.md](./Data/data-validation.md) for the current counts and evidence. An inferred unit must never be read as verified.

---

## 3. `coverage-matrix.csv`

One row per worksheet, 104 rows (WB-IN 57, WB-UP 47). It records what each table can support in the UI. It drives support decisions (FR-025).

| Column | Meaning |
|---|---|
| `coverage_id` | Unique row ID. |
| `workbook_code` | `WB-IN` or `WB-UP`. |
| `sheet` | Source sheet. |
| `source_family` | Source family. |
| `reference_period` | Period, as in the inventory. |
| `geographic_grain` | Geography, as in the inventory. |
| `up_state_row_present` | Whether a UP state row is present. The value is `Yes` for all 104 rows. |
| `district_support` | District support decision, not general UI eligibility. Values: `Yes: district observations (75 canonical ...)` (WB-UP 35), `No: UP state aggregate only` (WB-UP 11), `No: body is India/state/UT rows` (WB-UP 1, Tab-10), and `No: state/UT grain; UP row requires binding verification before state-level UI use` (WB-IN 57). |
| `history_support` | History decision. Values: `Single period (2025-26); no invented history`, `Single reference period (see reference_period)`, `Multi-year finance series; qualifiers per table`, `Multi-year categorical grades`. |
| `missing_marker_tokens` | Marker tokens observed in the sheet, or `None observed`. |
| `limitations` | Free-text limitation. |

The source-guarded [coverage-support.json](../data/generated/coverage-support.json), generated by [build_coverage_support.py](../pipeline/build_coverage_support.py), mirrors these 104 rows for machine use. Its `state` flag records source-row presence as a candidate requiring binding verification; `district` is source-grain support, not general UI eligibility; `history` preserves the history class; and `filters.table_metadata` is the exact family/period/grain tuple. Indicator dimension combinations are not certified by this table and unlisted combinations must be rejected.

---

## 4. `district-aliases.csv`

81 rows, one per district name variant. It implements the alias rules (DEC-009, DEC-010).

| Column | Meaning |
|---|---|
| `district_id` | Internal stable ID, format `dist-<slug>` (DEC-009). **Not unique across rows**: 75 unique IDs for 81 rows. The six alias rows reuse the ID of their canonical district. Uniqueness holds only on the pair `district_id` + `source_label` (AC-002). |
| `canonical_label` | Canonical district name from `Tab-1` column B. |
| `source_label` | Name as it appears in the source sheet. |
| `source_workbook` | Source workbook code. All rows are `WB-UP`. |
| `source_sheets` | Sheets where the label appears. |
| `match_type` | `Canonical (Tab-1 label)` (75 rows) or `Spelling alias (PARAKH variant)` (6 rows). |
| `review_status` | Canonical district rows remain workbook-verified with human review pending; six PARAKH spelling aliases are workbook-verified and approved in DEC-010. |
| `notes` | Free-text notes. |

The six spelling aliases are Barabanki to Bara Banki, Kushi Nagar to Kushinagar, Maharajganj to Mahrajganj, Sant Kabeer Nagar to Sant Kabir Nagar, Shravasti to Shrawasti, and Siddharth Nagar to Siddharthnagar. They are variant spellings, not six missing districts. All six source labels were checked against their workbook cells and the mappings are approved in DEC-010; canonical rows retain their separate human-review status.

---

## 5. `district-registry.json`

Generated from the verified WB-UP Tab-1 dataset by `pipeline/build_district_registry.py`.

| Field | Meaning |
|---|---|
| `source` | Workbook file, verified SHA-256, Tab-1 sheet and district-name column B |
| `district_count` | Expected canonical district count: 75 |
| `districts[].district_id` | Internal `dist-<slug>` ID, derived from the canonical Tab-1 label |
| `districts[].canonical_label` | Exact canonical district label from Tab-1 column B |
| `districts[].source_label` | Same source label from Tab-1 |
| `districts[].source_workbook` / `districts[].source_sheet` | Provenance (`WB-UP` / `Tab-1`) |

This registry excludes the Uttar Pradesh aggregate row and makes no LGD or UDISE code claim. Generation checks both source workbook hashes and rejects duplicate labels/IDs or disagreement with canonical alias rows.

---

## Field-level rules that apply everywhere

- **Source precision.** Values are kept as read from the source. Display rounding is a separate concern.
- **Missing values.** A marker token or blank is never a zero. A district with no observation is shown as no data (FR-022).
- **Periods.** `reference_period` is a required field for any analytical use. No silent relabelling is allowed (FR-023, DEC-018).
- **Identifiers.** `dist-<slug>` IDs are internal only. No LGD or UDISE official code is claimed (DEC-009, OQ-003).
