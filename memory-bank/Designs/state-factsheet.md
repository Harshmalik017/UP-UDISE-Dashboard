# State factsheet layout

**Status:** Implemented within scrolling Home at `/#state-factsheet`, after district content; owner manual review pending. The old `/state-factsheet` route is a temporary redirect, not a page. Highlights, dialog topic tables containing all published state observations and full PDF/CSV exports remain. DEC-027 removes the separate school-level and PGI summary panels from the embedded view, not their data or exports. The remaining layout/export rules below are acceptance targets, not a claim of completed fidelity. See [current status](../PROJECT_STATUS.md).

## Purpose

A one-page-per-section factsheet for Uttar Pradesh as a whole: UP overview, supported categories, source periods, coverage summary and a one-click PDF ([FR-018](../PRD.md)).

## Data scope

- Uttar Pradesh aggregate rows only. Several UP aggregate sheets exist in the district workbook, and 11 of them were compared across workbooks (Tab-10, 25, 26, 27, 32, 33, 34, 37, 38, 39, 40) ([coverage-matrix.csv](../Data/coverage-matrix.csv)).
- India and other-state rows are not shown ([DEC-003](../DECISIONS.md)).
- Single-period sheets are shown as single-period. No history is invented ([coverage-matrix.csv](../Data/coverage-matrix.csv)).

## Section order

DEC-026/027/028 supersede the original target list below: the actual UI has inline title/PDF/CSV controls, highlights and published topic tables in dialogs. Highlights use four columns from 1200 px, two from 480 px and one below, with responsive headings and period pills sharing a wrapping heading/icon row. Topic cards use one/two/three columns at base/768/1200 px, with used-source pills and Explore Indicators actions opening modal tables. Non-count units appear beside values (including `%`), not as separate unit/source-note paragraphs. Dictionary downloads, availability/source-coverage/omission disclosures and Source/definition actions are removed; export metadata/omission summaries remain. The page-wide footer carries the disclaimer rather than a second technical/disclaimer section.

1. **Header.** Title "Uttar Pradesh: state factsheet". Source-period chips. **Download PDF** button, top right, and a second instance at the end of the page.
2. **Availability summary.** Full list for the state view ([FR-021](../PRD.md)). Shown near the top because some sections are state-only and some district-only sections are absent.
3. **UP overview.** KPI cards from UDISE+ core 2025-26 (school, enrolment, teacher and progression headline values), each with period and unit.
4. **Supported categories.** Table of the ten analytics categories with status for the state view: supported, partly supported, or not shown, each with a reason. Links to each analytics page.
5. **State-only indicators** (presented as state aggregates, not district estimates):
   - Inclusion: GER, age-specific enrolment rate and GPI, UP state rows, 2025-26 (Tab-25 to Tab-27).
   - Progression: retention and population projection, UP state rows (Tab-32 to Tab-34).
   - Background: CAMS background characteristics, 2022-23 (Tab-36). Not district estimates.
   - Finance: government education expenditure percentage series, 2005-06 to 2025-26 (Tab-37), and education finance history, 2014-15 to 2022-23 (Tab-38 to Tab-40). Percentage series are never shown as currency. Actual, revised and budget qualifiers are shown exactly as the source gives them ([FR-023](../PRD.md)).
6. **PGI.** Verified UP district-grade distribution counts across 2022-23 to 2025-26. A distribution of district grades is not a single statewide grade; source blanks stay blank ([FR-012](../PRD.md), [RISK-015](../RISKS_AND_ISSUES.md)).
7. **PARAKH.** Assessment 2024 is labelled as such. A state-level PARAKH row is shown only if it is verified in data validation. Otherwise the section shows an availability note.
8. **Coverage summary.** Table by source family: reference period, geographic grain, district support, history support and limitations, taken from [coverage-matrix.csv](../Data/coverage-matrix.csv).
9. **Methodology and disclaimer.** Link to [methodology](../Modules/methodology.md). Disclaimer text is shown in full (see [report-layouts.md](report-layouts.md)).

## Chart and table rules

- Every chart has a table equivalent with the same values, units and markers ([component-guidelines.md](component-guidelines.md)).
- Source markers from the workbook (for example `-`, `NA`, `Not available`) show as text with their meaning, never zero ([DEC-012](../DECISIONS.md)).
- No figure is derived by summing district values or averaging rates ([current status and verification policy](../PROJECT_STATUS.md) warns against this; see [DATA_DICTIONARY.md](../DATA_DICTIONARY.md) for definitions).

## Export

- **Download PDF** produces an A4 landscape report with the sections above in the order listed ([report-layouts.md](report-layouts.md), state factsheet report).
- Browser print dialog is not used ([DEC-004](../DECISIONS.md)).

## States

- No data for a section: no-data state with source period ([component-guidelines.md](component-guidelines.md)).
- Not supported: entry in availability summary only; the section is not rendered.
- Export failure: inline error with retry; the page is not reloaded.

## Verification (planned)

- Each figure traced to a source binding in the registry during implementation.
- Check that no district-only section appears on this page.
- Keyboard and responsive checks as in [responsive-design.md](responsive-design.md).
