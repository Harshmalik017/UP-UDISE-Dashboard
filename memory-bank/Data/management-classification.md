# Management classification

Management labels differ by source family and sometimes by table within a family. This document records the labels observed in the two workbooks and the rules for combining them. It does not map labels across sources unless a rule is stated here.

## Source-specific labels

### UDISE+ core tables (WB-IN and WB-UP)

Observed label variants in header paths (occurrences across registry bindings):

| Label (as observed) | Occurrences | Notes |
|---|---:|---|
| All management / All Management | 719 + 40 | Total across managements |
| State government | 498 | Lower-case "government" variant |
| State Government | 261 | Capitalised variant of the same label |
| State Govt. and Govt. aided | 18 | Combined label for state government and government-aided schools |
| Another school | 6 | Residual category; wording differs from "Other schools" |

- The Tab-15 row labels in WB-UP (long table, data from row 4) are: State Government, Central Government, Government aided schools, Private unaided schools, All Management, Other schools.
- Treat the case variants ("State government" and "State Government") as the same label. Do not merge "State Govt. and Govt. aided" into either "State Government" or "Government aided schools"; it is a combined category.

### State Government inclusion note

The WB-UP Table Index states that "State Government" schools include schools managed by:

- Department of Education
- Tribal Welfare Department
- Local Body
- Other State Govt. Managed
- Minority Affairs Department
- Social Welfare Department
- Ministry of Labour

So "State Government" is an aggregate of several sub-managements. It is not interchangeable with every government management:

- It excludes Central Government schools.
- It is not the same as "Government aided schools" (aided schools are privately run with government grants).
- Any UI label or report must say "State Government (as defined by UDISE+)" and must not present it as "all government schools".

### PARAKH assessment tables

Management segments observed in PARAKH headers (occurrences):

| Label (as observed) | Occurrences |
|---|---:|
| School Management | 72 |
| Management | 48 |
| Central Government | 18 |
| State Government | 18 |
| Government Aided | 18 |
| Private Recognised | 18 |
| State Govt. | 12 |
| Others | 18 |

- "School Management" and "Management" are header wrappers, not separate categories. Use the child labels beneath them.
- "State Govt." (abbreviated) and "State Government" are the same management in PARAKH headers, but the abbreviated form appears only in some tables; record both as aliases of one label in the processing rules before grouping.
- PARAKH managements are not comparable with UDISE+ managements without a documented mapping. Keep PARAKH breakdowns inside the PARAKH module (FR-013).

### CMS household survey tables (WB-IN only)

| Label (as observed) | Occurrences |
|---|---:|
| Government | 6 |
| Private aided | 6 |
| Private unaided (recognized) | 6 |
| Others | 11 |
| All items | 5 |

- CMS uses "Government", not "State Government" or "Central Government". These are survey categories, not UDISE+ management codes. Do not map "Government" to "State Government".
- CMS tables are state-level and are not district-level data (see [workbook-inventory.md](workbook-inventory.md)).

## Labels the contract names

The shared labels "Government aided schools", "Private unaided schools", "Other schools" and "All Management" appear in the WB-UP Tab-15 row labels. Note that the header paths use variants:

- "Government aided schools" appears in Tab-15 as a row label; header paths use "Government Aided" (PARAKH) or "Govt. aided" fragments (UDISE+).
- "Other schools" appears in Tab-15 as a row label; header paths use "Another school" (UDISE+) and "Others" (PARAKH, CMS).

Use the source labels exactly as found when displaying a source and only use a harmonised label when a reviewed rule maps it.

## Lalitpur gap (RISK-004)

- In WB-UP Tab-15, the "Other schools" management block is absent for Lalitpur (contract fact; RISK-004).
- Column-A label counts are 760 for each label except "Other schools", which has 750. The 10-row difference matches Lalitpur having 50 rows where Agra has 60.
- Do not create a zero row for Lalitpur's missing "Other schools" block (FR-022). Show it as no data and disclose it in the omissions summary (FR-021).

## Rules

1. Keep the source label in the registry for provenance. Harmonised labels are an additional field, not a replacement.
2. Do not sum management rows that overlap. "All management" is the total; the other rows are components only where the source states the breakdown.
3. Do not compare UDISE+ "State Government" with CMS "Government" or PARAKH "State Government" without a documented equivalence.
4. Show the management definition beside any management filter (FR-016, FR-021).

## Related documents

- [indicator-classification.md](indicator-classification.md) for header-path resolution.
- [education-level-classification.md](education-level-classification.md) for level labels.
- [data-validation.md](data-validation.md) for the Lalitpur check and the marker policy.
