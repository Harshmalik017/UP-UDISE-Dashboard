# Historical data and source-aware periods

Each source family in the workbooks has its own reference period. There is no universal 2025-26 filter (DEC-018). Every period shown must carry its source label, and periods must never be silently relabelled (FR-023).

## Period by source family

| Source family | Period(s) as stated in the workbooks | Form | Notes |
|---|---|---|---|
| UDISE+ core | 2025-26 (core reference period for most tables) | Counts and rates | Core academic-year data; confirm per table in the table title |
| PGI (district performance grading) | 2022-23 to 2025-26 | Categorical grades | Grades are labels only (FR-012, RISK-015); no numeric ranking |
| PARAKH Rashtriya Sarvekshan | 2024 (assessment year) | Assessment results | Differs from the 2025-26 core period (RISK-003); label it 2024 |
| CAMS background survey | 2022-23 | Survey-based | Single reference year |
| Government education expenditure (percentage) | 2005-06 to 2025-26 | Percentage series with RE/BE qualifiers | Long series; qualifiers must be shown (see Tab-37 note below) |
| Education finance (Tabs 38-40) | 2014-15 to 2022-23 | Rupee amounts with actual/revised/budget qualifiers | Ends before 2025-26 |
| CMS household survey (WB-IN) | 2025 | Survey estimates | State-level only |
| Tab-40a per-child expenditure | 2022-23 | Rupees per child | Single period; source title and table headers agree |

## Specific points

### Tab-37 (percentage series) coverage break

- Footnote in the WB-IN (state/India) Tab-37 sheet: "Data from 2017-18 onwards include Delhi and Puducherry also." The UP workbook's Tab-37 covers Uttar Pradesh only and does not carry this note.
- Before 2017-18 the series covers the state alone. Comparisons across the break must show the coverage change; do not present the series as one consistent coverage without a note (FR-023, RISK-014).
- In both workbooks, the footnote symbol that marks "not applicable / not available" renders as replacement characters ("���"). Keep the raw text and display a plain-language note, not the garbled glyph.

### Tab-40a period resolution

- The read-only WB-IN Tab-40a title and all year-bearing table headers identify 2022-23. The expenditure columns are labelled Budget Estimate; the enrolment columns also identify 2022-23, and the per-child values belong to that same table period.
- The source note cites an MoE analysis covering 2020-21 to 2022-23, but that citation does not make the Tab-40a data a multi-year series. Both source workbook hashes matched before and after the read-only check.
- Updated the 11 registry bindings, table inventory and coverage matrix to `2022-23`; the coverage history support is now `Single period`. Budget-estimate qualifiers remain in the source header paths. **OQ-012 is resolved.**

### Education finance and expenditure

- Finance tables (Tab-38, 39, 40 in both workbooks) cover 2014-15 to 2022-23. They must not be presented as 2025-26 values.
- The expenditure percentage series (Tab-37) covers 2005-06 to 2025-26 and includes RE (revised estimate) and BE (budget estimate) qualifiers. Show which qualifier applies to each value.

### PGI

- PGI covers 2022-23 to 2025-26 as categorical grades. Show grades by year; never convert them to a number or average them (FR-012).
- The single label "Akanshi-1" appears once and is unresolved (OQ-009).

## Coverage counts from the coverage matrix

The coverage matrix classifies the 104 data tables by history support:

- 73 tables: one 2025-26 period
- 1 table: one 2022-23 period (Tab-40a)
- 20 tables: single reference period
- 8 tables: multi-year finance series
- 2 tables: multi-year categorical grade series

These counts come from [coverage-matrix.csv](coverage-matrix.csv) and drive the UI: history views appear only where the matrix supports them (FR-025, FR-005).

## Rules for the application

1. Every period selector must list only the periods supported for the chosen indicator and geography (FR-016, FR-025).
2. Never fill a missing year from another year or another source (FR-022).
3. A UP district or state page shows the source period beside every value. Where a series has no history, show the single period and state that history is not available (FR-005, FR-021).
4. Comparisons across source families (for example PARAKH 2024 against UDISE+ 2025-26) are blocked or labelled as different periods (FR-017, RISK-014).
5. Do not use a universal "latest year" filter across families.

## Period validation evidence

[validate_indicator_periods.py](../../pipeline/validate_indicator_periods.py) checks every registry binding against the table inventory and coverage matrix, enforces the PARAKH, Tab-37 and Tab-40a period rules, and reads the Tab-40a title/header rows with both source workbook hashes guarded. The latest result is [indicator-period-validation.json](../../data/reports/indicator-period-validation.json).

## Related documents

- [workbook-inventory.md](workbook-inventory.md) for table families.
- [data-validation.md](data-validation.md) for coverage and marker checks.
- [indicator-classification.md](indicator-classification.md) for the corrected Tab-37 percentage typing.
