# Workbook inventory

This document groups every source table by family and by geographic grain. The row-level inventory is [table-inventory.csv](table-inventory.csv) (104 rows: 57 WB-IN and 47 WB-UP). Source files are described in [source-files.md](source-files.md).

## Family summary

| Source family | WB-IN tables | WB-UP tables | Reference period (verified) |
|---|---|---|---|
| UDISE+ core | 37 | 36 | 2025-26 |
| District PGI (grade labels) | 1 (`Tab-35`) | 1 (`Tab-35`) | Grades for 2022-23, 2023-24, 2024-25, 2025-26 (categorical) |
| PARAKH Rashtriya Sarvekshan | 8 | 5 | Assessment 2024 (not 2025-26) |
| CAMS background survey | 1 (`Tab-36`) | 1 (`Tab-36`) | 2022-23 |
| Government education expenditure (percentage) | 1 (`Tab-37`) | 1 (`Tab-37`) | 2005-06 to 2025-26 (RE/BE qualifiers) |
| Education finance | 4 | 3 | 2014-15 to 2022-23 (actual/revised/budget qualifiers per table) |
| CMS household survey | 5 | 0 | Survey 2025 (state level) |
| **Total** | **57** | **47** | |

Totals: 57 WB-IN + 47 WB-UP = 104 data tables.

## Table numbers by family

**WB-IN**

- UDISE+ core (37): 1, 2, 3, 4, 5, 6, 7, 8, 9, 9a, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 46, 47
- CMS household survey (5): 10a, 10b, 40b, 40c, 40d
- District PGI (1): 35
- CAMS background survey (1): 36
- Government education expenditure, percentage (1): 37
- Education finance (4): 38, 39, 40, 40a
- PARAKH Rashtriya Sarvekshan (8): 41, 42, 43, 44, 45, 45a, 45b, 45c

**WB-UP**

- UDISE+ core (36): 1 to 34, 46, 47 (base tables only)
- District PGI (1): 35
- CAMS background survey (1): 36
- Government education expenditure, percentage (1): 37
- Education finance (3): 38, 39, 40
- PARAKH Rashtriya Sarvekshan (5): 41, 42, 43, 44, 45

## District split in WB-UP: 35 district-bearing and 12 non-district

**District-bearing (35):** 34 tables with 75 matched district names (`Tab-1` to `Tab-9`, `Tab-11` to `Tab-24`, `Tab-28` to `Tab-31`, `Tab-41` to `Tab-47`) plus `Tab-35` (PGI grade labels for 75 districts and a state row).

**Non-district (12):**

| Sheet | What it holds |
|---|---|
| `Tab-10` | India/state/UT rows (see caution below) |
| `Tab-25`, `Tab-26`, `Tab-27` | UP state aggregate only (GER, age-specific enrolment rate, GPI) |
| `Tab-32`, `Tab-33`, `Tab-34` | UP state aggregate only (retention, population projection) |
| `Tab-36` | UP state CAMS background observations |
| `Tab-37` | UP state government education expenditure percentage series |
| `Tab-38`, `Tab-39`, `Tab-40` | UP state finance history |

These 12 sheets must not be exposed as district indicators (FR-021, FR-022).

## Caution: Tab-10 in WB-UP

- The title is district-oriented, but the body holds 1 UP row and 1 India/state/UT row, with 0 district names matched.
- It is excluded from district views (RISK-005). It remains in the inventory for provenance.

## Index title differences

Four WB-IN index titles differ from the worksheet titles: `Tab-10a`, `Tab-37`, `Tab-40a`, `Tab-44`. Both titles are kept. The differences are wording differences (for example, the WB-IN `Tab-37` index omits "Percentage", which the sheet title includes). The sheet title and values govern the unit: `Tab-37` holds percentages.

## Source-specific notes

**District PGI (`Tab-35`).** Grade labels (Prachesta, Akanshi, Uttam) for 2022-23 to 2025-26, not numeric PGI scores. The first data row is row 4. One label, "Akanshi-1", occurs once (OQ-009). WB-UP `Tab-35` covers 75 districts plus a state row. WB-IN `Tab-35` is a state/UT table whose index title reads "Number of districts by different grades of Performance Grading Index (PGI)", so it is a distribution of district counts, not a district-level grade table.

**PARAKH (`Tab-41` to `Tab-45`).** Assessment year 2024, not 2025-26 (RISK-003). The 2026 date in the source text refers to the technical report publication, not the assessment. WB-IN adds `Tab-45a`, `Tab-45b` and `Tab-45c` (proficiency by subject, grades 3, 6 and 9). These three sheets contain 14 and 13 cached formula cells (RISK-013). WB-UP `Tab-41` to `Tab-45` carry district spelling variants; see [district-aliases.csv](district-aliases.csv).

**CAMS (`Tab-36`).** 2022-23 background-characteristic survey. In WB-IN it is state/UT level. In WB-UP it is UP state only, not district estimates.

**Government education expenditure percentage (`Tab-37`).** A percentage series for 2005-06 to 2025-26, 21 year columns. The RE/BE (Revised/Budget Estimates) qualifiers apply. The WB-UP footnote states that data from 2017-18 onwards include Delhi and Puducherry. Its 42 registry bindings are now typed as percent based on the source title; the migration and remaining unit checks are described in [indicator-classification.md](indicator-classification.md).

**Education finance (`Tab-38` to `Tab-40`, `Tab-40a`).** Finance history for 2014-15 to 2022-23 in the family assignment. `Tab-40a` is titled per-child expenditure for 2022-23; see [historical-data.md](historical-data.md).

**CMS household survey (WB-IN only).** `Tab-10a`, `Tab-10b`, `Tab-40b`, `Tab-40c`, `Tab-40d`. Survey 2025, state level. Covers private coaching and household expenditure. Not UDISE+ district observations.

**PTR variants.** `Tab-13` and `Tab-14` share similar titles but have different definitions. `Tab-13` explicitly excludes pre-primary enrolment. Do not deduplicate them by title.

**Repeated layouts.** `Tab-12` repeats education-level rows per geography. `Tab-3` and `Tab-24` include repeated management blocks. These are not duplicates when their dimensions differ.

**District teacher distribution (`Tab-46`, `Tab-47`).** District tables on the number and percentage of schools managed by state government by number of teachers (UDISE+ 2025-26). Per workbook, 13 (`Tab-46`) and 19 (`Tab-47`) registry bindings are unresolved duplicate header paths (see [indicator-classification.md](indicator-classification.md)).

## Other UDISE+ tables with period or scope notes

- `Tab-9a` (WB-IN only): number of teachers by education level and management, states (2025-26).
- `Tab-40b` to `Tab-40d` are CMS tables, not UDISE+ finance.
- `Tab-40a` inventory row carries the finance family and a 2014-15 to 2022-23 label; its title reads 2022-23. Flagged for review in [historical-data.md](historical-data.md).
