# District factsheet layout

Phase Three keeps individual district routes and exports. Shared factsheet presentation adds topic fills, decorative heading/action icons, source labels and top-right source-period pills. Home's embedded State variant lowers heading levels without altering district page semantics. Owner manual review remains pending.

**Status:** Implemented local multi-section factsheets; owner manual review pending. Route `/districts/[districtId]`, using internal `dist-<slug>` IDs. Highlights, school counts, matching UP references, categorical PGI history strips, expandable topic tables containing every published observation for that district and full published-record exports are implemented. Remaining layout/export details below remain acceptance targets; no state-only values are substituted.

## Hard display rules

These rules are binding for every district page and its PDF ([FR-022](../PRD.md), [DEC-006](../DECISIONS.md)):

1. **Do not show retention, GER, age-specific enrolment rate, GPI, population or finance for a district.** The source gives these only at UP state level ([coverage-matrix.csv](../Data/coverage-matrix.csv)).
2. **Never show a state value in a district cell.** UP values appear only in a separately labelled "Uttar Pradesh (state aggregate)" column in the comparison table.
3. **Missing district observations show as no data.** Never zero, never a state value, never an estimate, never another year.
4. **No PGI numeric ranking.** Grades are categorical text.
5. **PARAKH is labelled 2024.** Never relabelled as 2025-26 ([FR-023](../PRD.md)).
6. **Aliases are applied visibly.** The six PARAKH spelling variants map to canonical names using the reviewed table ([district-aliases.csv](../Data/district-aliases.csv), [DEC-010](../DECISIONS.md)). A footnote states that the district is matched by alias. Spelling variants are not counted as missing districts.
7. **No individual school records.** Profile content is aggregate school statistics ([FR-006](../PRD.md)).

## Section order

1. **Header.** Breadcrumb "Districts > [district name]". Title with canonical name. **Download PDF** button. Action "Compare with Uttar Pradesh" linking to [comparison](../Modules/comparison.md).
2. **Availability summary.** Lists every section hidden for districts, with reason and coverage ID ([FR-021](../PRD.md)). Placed near the top.
3. **Profile.** Aggregate school statistics: school counts by management and education level from the district UDISE+ core tables ([FR-006](../PRD.md)).
4. **Supported KPIs** (each section shows its source period):
   - Infrastructure and digital facilities ([FR-007](../PRD.md)).
   - Teachers and PTR. Tab-13 and Tab-14 are shown as separate measures, because Tab-13 excludes pre-primary enrolment ([FR-008](../PRD.md)).
   - Enrolment, including management categories. A management block absent from the source (for example, the "Other schools" block for Lalitpur) shows as "Not reported in source for this management block" ([FR-009](../PRD.md)).
   - Progression: promotion, repetition, dropout and transition (Tab-28 to Tab-31). Retention is not shown ([FR-011](../PRD.md)).
   - District state-government teacher distribution and multigrade information (Tab-46, Tab-47) with the workbook's state-government definition ([FR-008](../PRD.md)).
5. **PGI.** Categorical grade labels for 2022-23, 2023-24, 2024-25 and 2025-26 (Tab-35). Shown as a history strip because it is the only multi-year district series ([FR-012](../PRD.md)).
6. **PARAKH (assessment 2024).** District observations from Tab-41 to Tab-45 with "Assessment 2024" in the heading ([FR-013](../PRD.md)).
7. **UP comparison.** Table with columns: indicator | district value | Uttar Pradesh (state aggregate) | unit | period | status. Only comparable rows appear (same period, unit and definition). Incompatible rows are listed with the reason ([FR-017](../PRD.md), [DEC-014](../DECISIONS.md)).
8. **History.** Shown only where a series exists: PGI grades. Other sections state "Single period in source" ([FR-023](../PRD.md)).
9. **Omissions summary.** Repeats the availability summary as a closing list for the PDF.

## Sections hidden for districts (listed in the availability summary)

| Section | Reason shown to user | Source sheets |
|---|---|---|
| GER | Source provides this at UP state level only | Tab-25 |
| Age-specific enrolment rate | UP state level only | Tab-26 |
| GPI | UP state level only | Tab-27 |
| Retention and population projection | UP state level only | Tab-32 to Tab-34 |
| Finance history | UP state level only | Tab-37 to Tab-40 |
| CAMS background characteristics | UP state level only; not district estimates | Tab-36 |
| Social-group breakdowns | District support not confirmed at sheet level; hidden until the registry confirms it ([FR-010](../PRD.md)) | To be confirmed |

The list above is the design rule. Implementation must confirm each row against the registry and coverage matrix. Anything not confirmed stays hidden.

## Missing observation example

- A district cell with source marker `-` shows: "Source marker: '-'. No value reported." It never shows 0 or the UP value.
- The no-data text follows [component-guidelines.md](component-guidelines.md).

## Layout

- Desktop: two columns for supported KPI sections, the comparison table spans full width.
- Tablet: one column, sections stacked in the order above.
- Mobile: one column; tables scroll horizontally in labelled regions ([responsive-design.md](responsive-design.md)).

## Export

- **Download PDF** produces an A4 landscape district report with the same sections and omissions ([report-layouts.md](report-layouts.md)).
- No print dialog ([DEC-004](../DECISIONS.md)).

## Verification (planned)

- Automated check that the page contains none of the hidden sections listed above.
- Check that every district cell value is traceable to a district row in the source binding.
- Check that PARAKH labels read "2024" and PGI labels are text.
- Accessibility and responsive checks as in [current status and verification policy](../PROJECT_STATUS.md) and [responsive-design.md](responsive-design.md).
