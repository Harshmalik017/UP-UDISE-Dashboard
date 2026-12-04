# Indicator inventory

This document summarises [indicator-registry.csv](./Data/indicator-registry.csv): how many source bindings exist, how many distinct indicator IDs they map to, and how they break down by workbook, value type, unit status and binding status. Column definitions are in [DATA_DICTIONARY](./DATA_DICTIONARY.md).

## The rule: bindings are not indicators

- A **binding** is one measure column of one worksheet (`binding_key` = `WB-<code>!<Sheet>!<Column>`). The registry holds **3,847** bindings.
- An **indicator** is a distinct measure identified by `indicator_id`. The registry holds **2,142** unique indicator IDs.
- One indicator can have several bindings, one per workbook and sheet it appears in. The same indicator ID can therefore appear in both workbooks. Counting bindings as indicators would overstate the count.
- A binding is only a candidate. It becomes usable once its header path is resolved and its unit status is known.

## Totals

| Measure | Count |
|---|---|
| Source bindings | 3,847 |
| Unique indicator IDs | 2,142 |
| Indicator IDs from resolved bindings | 2,104 |
| Indicator IDs that exist only in blocked bindings | 38 |
| Resolved bindings | 3,749 |
| Blocked bindings | 98 |
| Unresolved duplicate header paths | 0 |
| Indicator IDs shared by both workbooks | 1,645 |

## By workbook

| Workbook | Bindings | Unique indicator IDs | Resolved | Blocked |
|---|---|---|---|---|
| `WB-IN` (India and states) | 2,135 | 2,135 | 2,073 | 62 |
| `WB-UP` (Uttar Pradesh districts) | 1,712 | 1,712 | 1,676 | 36 |
| Both (union) | 3,847 | 2,142 | 3,749 | 98 |

Check: 2,135 + 1,712 − 1,705 (shared) = 2,142.

## By value type

| Value type | All | WB-IN | WB-UP |
|---|---|---|---|
| `count` | 3,087 | 1,669 | 1,418 |
| `percent` | 442 | 222 | 220 |
| `ratio/index` | 86 | 43 | 43 |
| `currency` | 228 | 201 | 27 |
| `categorical` | 4 | 0 | 4 |
| **Total** | **3,847** | **2,135** | **1,712** |

All 442 percent bindings use the `percent` unit label. The source-guarded audit resolved the original unit flags; see [indicator-classification.md](./Data/indicator-classification.md) for verified source units and remaining explicit blocks.

## By unit status

| `unit_status` | Bindings | Meaning |
|---|---|---|
| `inferred from header` | 3,194 | Unit read from header text. Heuristic. |
| `verified from source table title (Rupees per student)` | 168 | CMS household expenditure. |
| `verified from source header and integer values` | 147 | Corrected count bindings. |
| `inferred from header/title` | 86 | Ratio/index. Heuristic. |
| `verified from source header and percent scale; mapping blocked` | 72 | Tab-4–6 proportions; source header/value mapping conflicts. |
| `verified from source values and denominator (percent)` | 34 | Percentage values with checked denominators. |
| `verified from official source label (Retention Rate %)` | 24 | Tab-33 rates. |
| `verified from source table title (percentage of government expenditure)` | 42 | Tab-37 percentage classification. |
| Other source-verified or explicitly blocked rate/currency statuses | 76 | Finance, Tab-3 and Tab-4–6 rate checks, and Tab-40a units/denominators. |
| `Categorical labels; no numeric unit` | 4 | PGI grade labels. |

No original "verify" unit flag remains. The 72 blocked proportion mappings and two unresolved Tab-40a percentage denominators remain unavailable for publication (DATA-004.2, RISK-007).

## By binding status

- `Resolved from header path`: 3,749.
- `Blocked: source header/value mismatch`: 72.
- `Blocked: cross-workbook aggregate mismatch`: 24.
- `Blocked: denominator unresolved`: 2.
- All 3,847 bindings have a unique source header path; the 98 blocked bindings are withheld for the reasons above.

## By source family

| Source family | Bindings (WB-IN / WB-UP) | Unique IDs | Reference period |
|---|---|---|---|
| UDISE+ core | 2,916 (1,463 / 1,453) | 1,466 | 2025-26 |
| PARAKH Rashtriya Sarvekshan | 486 (321 / 165) | 321 | Assessment 2024 (not 2025-26) |
| CMS household survey | 222 (222 / 0) | 222 | Survey 2025 (state-level) |
| Education finance | 137 (74 / 63) | 72 | 2014-15 to 2022-23 (RE/BE qualifiers) |
| Government education expenditure (percentage) | 42 (21 / 21) | 21 | 2005-06 to 2025-26 (RE/BE qualifiers) |
| District PGI | 32 (28 / 4) | 32 | Grades 2022-23 to 2025-26 (categorical) |
| CAMS background survey | 12 (6 / 6) | 6 | 2022-23 |

The bindings sum to 3,847. The unique IDs also sum to 2,142 across families, so each indicator ID belongs to exactly one source family.

**Value types by family**

- UDISE+ core: count 2,492; percent 338; ratio/index 86.
- PARAKH: count 486.
- CMS: currency 168; count 54.
- Education finance: percent 74; currency 63.
- Government education expenditure (percentage): percent 42. The Tab-37 classification correction is recorded in ChangeLog Entry 7; verify source-driven regression coverage before closing DATA-004.1.
- District PGI: count 28 (WB-IN Tab-35); categorical 4 (WB-UP Tab-35).
- CAMS: percent 12.

## Examples of indicator IDs per source family

ID format: `IND-T<table number>-<slug>`. The slug is built from the header path.

- **UDISE+ core:** `IND-T1-ALL-MANAGEMENT-LEVEL-OF-SCHOOL-EDUCATION-PRIMARY`
- **PARAKH:** `IND-T41-AVERAGE-PERFORMANCE-OF-STUDENTS-IN-LANGUAGE-FOR-FOUNDATIONAL-STAGE-GRADE-3-TOTAL`
- **CMS household survey:** `IND-T10A-RURAL-PRE-PRIMARY-MALE`
- **Education finance:** `IND-T38-2014-15-RE-TOTAL-EXPENDITURE-ON-EDUCATION-TRAINING-BY-EDUCATION-OTHER-DEPARTMENT`
- **District PGI:** `IND-T35-GRADE-YEAR-UTTAM-2-2022-23` (categorical in WB-UP); `IND-T35-GRADE-YEAR-AKANSHI-1-2022-23`
- **CAMS background survey:** `IND-T36-PERCENTAGE-OF-CHILDREN-ATTENDING-SCHOOL-BY-AGE-GROUPS-6-10-PCT`
- **Government education expenditure (percentage):** `IND-T37-YEAR-2005-06-PCT`

These are examples, not a complete list. The full list is in the registry.

## Duplicate header paths resolved (RISK-006)

The original 96 duplicate-header bindings are now resolved from source layout; no duplicate header path remains unresolved.

- In Tab-46 and Tab-47, category labels from source row 3 are included with group labels from row 2. Those tables' data bodies begin at row 4, not row 3. This resolves 64 teacher-count and percentage-distribution bindings and removes numeric category labels from the staged data body.
- In Tab-39 and Tab-40, each repeated percentage header is qualified by the adjacent year/estimate header (for example `2015-16 (ACTUAL) > % AGE TO TOTAL EXP. ON EDUCATION`). This resolves the other 32 bindings without inventing a year or estimate status.

Original duplicate-header counts by sheet (per workbook; WB-IN and WB-UP were identical):

| Sheet | Family | Per workbook | Both workbooks | Value types |
|---|---|---|---|---|
| Tab-39 | Education finance | 8 | 16 | percent |
| Tab-40 | Education finance | 8 | 16 | percent |
| Tab-46 | UDISE+ core | 13 | 26 | percent 7, count 6 |
| Tab-47 | UDISE+ core | 19 | 38 | percent 10, count 9 |

Totals at discovery: 48 per workbook, 96 overall. All 96 now have unique source-backed header paths.

**Handling.** The 64 Tab-46/47 bindings use the row-3 category under the row-2 group; the 32 Tab-39/40 percentage bindings use the adjacent year/estimate header. No global forward-fill is used. Repeated headers without this source context remain blocked (DEC-011).

## Other notes

- **PGI categorical bindings.** The four categorical bindings are in WB-UP Tab-35 (`IND-T35-PGI-BY-YEAR-2022-23` through `2025-26`). They hold 75 grade cells and no numeric cells. They are not ranked (RISK-015).
- **Geographic grain of bindings.** WB-IN state/UT list, including UP rows, 2,135; WB-UP district 1,334; UP state aggregate 347; India/state/UT rows 27 (Tab-10); PGI district labels 4. WB-IN UP rows are state-level candidates only and require binding verification before use.
- **Missing markers.** Markers stay raw. Only numeric cells are measures (DEC-012).
