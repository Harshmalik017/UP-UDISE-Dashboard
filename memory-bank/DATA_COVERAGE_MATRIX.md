# Data coverage matrix

This is the human-readable summary of [coverage-matrix.csv](./Data/coverage-matrix.csv). The CSV is the record. It has one row per data table (104 rows: WB-IN 57, WB-UP 47) and drives UI support decisions (FR-025). [coverage-support.json](../data/generated/coverage-support.json) mirrors these decisions as machine-readable table-level flags. Column definitions are in [DATA_DICTIONARY](./DATA_DICTIONARY.md). Table-level classification is in [table-inventory.csv](./Data/table-inventory.csv).

The generated flags do not certify individual bindings or valid dimension combinations. State-row presence is marked as a candidate until binding verification; district support reflects source grain only. Filter metadata retains the exact source-family, period and grain tuple, and unlisted combinations must be rejected.

## Workbook summary

| Workbook | Worksheets | Data tables | District support | Missing-marker tables |
|---|---|---|---|---|
| `WB-IN` (India and states) | 58 | 57 | No district support (all 57); UP state rows are candidate observations and require binding-level verification before UI use | 21 (36 with none observed) |
| `WB-UP` (Uttar Pradesh districts) | 48 | 47 | 35 Yes; 11 UP-state-only; 1 not district data (Tab-10) | 7 (40 with none observed) |

Total: 106 worksheets, 104 data tables.

`up_state_row_present` is `Yes` for all 104 tables.

## WB-UP district support (47 tables)

| Decision | Tables | Sheets |
|---|---|---|
| Yes: district observations (75 canonical districts) | 35 | Tab-1 to 9; 11 to 24; 28 to 31; 35 (PGI grade labels); 41 to 45 (PARAKH); 46; 47 |
| No: UP state aggregate only | 11 | Tab-25, 26, 27, 32, 33, 34, 36, 37, 38, 39, 40 |
| No: body is India/state/UT rows (not district data) | 1 | Tab-10 |

**The 35 district-bearing tables** are: 29 UDISE+ core (Tab-1 to 9, 11 to 24, 28 to 31, 46, 47); 5 PARAKH (Tab-41 to 45); and 1 PGI (Tab-35). The 34 district tables and the PGI table together make up the 35.

**The 12 non-district tables in WB-UP** are: Tab-10 (India/state/UT rows; 27 such rows) and the UP-state-only tables Tab-25, 26, 27, 32, 33, 34, 36, 37, 38, 39, 40 (11 tables). Their UP aggregate rows are not districts and must not be counted as districts (AC-004). WB-IN is also state/UT grain; its UP rows may only support state-level observations after their bindings, periods, units, and semantics are verified.

## Tables by source family and workbook

| Source family | WB-IN | WB-UP | Reference period |
|---|---|---|---|
| UDISE+ core | 37 | 36 | 2025-26 |
| PARAKH Rashtriya Sarvekshan | 8 | 5 | Assessment 2024 (not 2025-26) |
| Education finance | 4 | 3 | 2014-15 to 2022-23 (RE/BE qualifiers) |
| CMS household survey | 5 | 0 | Survey 2025 (state-level) |
| District PGI | 1 | 1 | Grades 2022-23 to 2025-26 (categorical) |
| CAMS background survey | 1 | 1 | 2022-23 |
| Government education expenditure (percentage) | 1 | 1 | 2005-06 to 2025-26 (RE/BE qualifiers) |
| **Total** | **57** | **47** | |

## Support by reference period

| Reference period | WB-IN | WB-UP |
|---|---|---|
| 2025-26 | 37 | 36 |
| Assessment 2024 (not 2025-26) | 8 | 5 |
| Survey 2025 (CMS; state-level) | 5 | 0 |
| 2014-15 to 2022-23 (finance) | 4 | 3 |
| 2005-06 to 2025-26 (percentage series) | 1 | 1 |
| Grades 2022-23 to 2025-26 (categorical) | 1 | 1 |
| 2022-23 | 1 | 1 |

Period handling follows DEC-018. There is no universal 2025-26 filter.

## History support

| History decision | WB-IN | WB-UP |
|---|---|---|
| Single period (2025-26); no invented history | 37 | 36 |
| Single reference period (see `reference_period`) | 14 | 6 |
| Multi-year finance series (qualifiers per table) | 5 | 4 |
| Multi-year categorical grades (2022-23 to 2025-26) | 1 | 1 |

History is shown only where the source supports it (FR-005, DEC-006).

## Missing-marker tokens

The observed tokens are `-`, `NA`, `na`, `Not available`, `*`, and blank. They are kept raw and never coerced to zero (DEC-012).

**WB-IN (21 tables with markers).** Tables by token: `-` 17 tables; `Not available` 4 tables; `*` 1 table; `NA` 1 table. Some tables contain more than one token. Cell counts for `-` range from 2 to 324 per table.

**WB-UP (7 tables with markers).**

| Token | Sheets |
|---|---|
| `Not available` | Tab-3, Tab-4, Tab-5, Tab-6 |
| `na` | Tab-12 (66 cells) |
| `-` | Tab-14 (57 cells), Tab-23 (192 cells) |

The UI must display these tokens as no-data, with an explanation, and must never display them as zero.

## Lalitpur (Tab-15)

- Tab-15 has **50 rows** for Lalitpur against **60** for Agra.
- The "Other schools" management block is **absent** for Lalitpur.
- The validated coverage exception is recorded in [tab15-lalitpur-coverage-validation.json](../data/reports/tab15-lalitpur-coverage-validation.json): status `unsupported_source_absent`, source row count 0, generated observation count 0.
- Do not generate zero rows for the missing block (FR-022). Show a no-data state with an omission note (RISK-004).

## Tab-10 (district-titled, India/state/UT rows)

- Tab-10 is titled as a district table, but its body holds 27 India, state and UT rows.
- Its district support is **No**. It is not used as district data (RISK-005).
- Its UP state row is used only as a state-level reference, never as a district.

## Cross-workbook UP check

Eleven UP-level sheets were compared for matching paths between the two workbooks: Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40. The result was **0 differences beyond the 0.5 tolerance**. This check covers only those 11 sheets.

## Known coverage gaps

- **District-sum additivity is not established.** Zero comparable columns were tested. Do not claim that district values add up to the UP total (RISK-008).
- **Tab-45a and Tab-45c** (WB-IN) contain 27 formula cells (14 and 13). Their UP state observations are not UI-ready until the formula meaning is resolved (OQ-008); do not use cached values as verified results.
- **Tab-35 (WB-IN)** is PGI-titled with a state/UT grain. Its UP row is a candidate for state-level PGI distribution only; it is not district data and is not UI-ready until its bindings are verified (ISSUE-C in [RISKS_AND_ISSUES](./RISKS_AND_ISSUES.md)).
- **Units and scales:** 42 Tab-37 percentage bindings are verified against the source title. Currency scale for 231 bindings and rate scale for 62 bindings remain unverified (RISK-007, OQ-010).

## Related

- [INDICATOR_INVENTORY](./INDICATOR_INVENTORY.md): binding and indicator counts.
- [RISKS_AND_ISSUES](./RISKS_AND_ISSUES.md) and [OPEN_QUESTIONS](./OPEN_QUESTIONS.md).
- [district-aliases.csv](./Data/district-aliases.csv): the six PARAKH spelling aliases (DEC-010).
