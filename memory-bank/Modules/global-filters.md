# Global Filters

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

**Current scope:** Standalone Indicators category pages are removed. The
analytics-page filter descriptions below are historical; district factsheets
retain their inline topic reports and source-aware filters.

## Purpose
Filters that apply across modules (district, category, period). They offer only combinations the registry supports, and URL state is validated with visible feedback.

## Current interaction

- Analytics use Indicators (one choice per published sheet, without workbook suffixes), Report Type (State or District geography), Report Year (source-specific period), and Select District (District reports only, including All districts). Except on School Profile, Report Year precedes the district selector. School Profile places Report Type first, Select District second for District reports, then Category, Indicators and Report Year (DEC-046).
- State prefers an eligible WB-IN source and District prefers WB-UP; explicit valid source-table links retain their source. Workbook provenance remains in the source details and exports, not duplicated choices. State/District never means treating WB-IN rows as district data. Equivalent-looking workbook series are not merged.
- The Breakdown and dimension selectors are removed from analytics. Every published binding and observed dimension tuple for the selected table/year/geography appears in the default Table view. Breakdowns are hierarchical columns with shared headings; dimension tuples remain distinct rows and are described with the location. Source/status/cell/unit details are always visible per value; the Categories column, source checkbox and rounding caption are removed.
- Table/Chart and PDF/CSV share one wrapping toolbar, with a filled active tab and outlined inactive tab. Charts group sibling columns only when workbook, sheet, unit, type, period and dimensions match; long labels receive extra vertical spacing. The chart grid retains one/two/three columns at base/768/1200 px.
- Category/report/year changes constrain dependent choices using actual published observations. Invalid URL combinations show feedback and a corrected URL. Existing indicator/dimension links open the all-breakdown view; a valid linked binding's period is retained unless an explicit year overrides it.
- Table values include `%` or other non-count units inline, never Number as a value suffix. Source details retain explicit unit/status metadata. Location cells are plain text; compact sorting is retained. Only District reports have a final Actions column linking each location/dimension row to its factsheet.
- Comparison retains its existing single-binding and observed-category controls to ensure comparable definitions; this redesign does not broaden comparison semantics.
- No raw header `>` separators or column suffixes appear in filter labels. Reset and apply actions use the installed Lucide icon set.
- Browser verification confirms the School Profile State and District filter
  order and that other analytics topics keep their previous order. The owner
  will manually review the rendered, responsive and keyboard behavior.

## In scope
- Filters constrained to registry-supported valid combinations (FR-016, FR-025).
- URL state validation with visible feedback on invalid input (FR-016).
- Source-aware period filters (FR-023, DEC-018). No universal 2025-26 filter.

## Out of scope
- Filters that offer unsupported combinations (FR-016).
- Free-text data search.

## Source tables and indicators
- None directly. Filter options derive from [table-inventory.csv](../Data/table-inventory.csv) and [indicator-registry.csv](../Data/indicator-registry.csv).
- District filter uses the 75 canonical districts (`dist-<slug>`) with six PARAKH aliases (DEC-009, DEC-010).

## Requirements
- FR: FR-004, FR-016, FR-023, FR-025
- NFR: NFR-002, NFR-016
- DEC: DEC-009, DEC-010, DEC-018
- AC: AC-004

## Open questions and risks
- RISK-014: filters must stop incompatible source periods from being combined.
- OQ-001/DEC-021 initially allowed an optional UP reference; DEC-050 supersedes this for the current Comparison UI, which always includes UP. This is a comparison control, not a global filter.
- RISK-007 and OQ-010: filter labels use unit and scale data that is still being verified.
- Coverage is driven by the coverage matrix (FR-025). The matrix must be complete before filters ship.

## Verification (planned)
- Invalid URL state produces a visible message, not a silent reset (FR-016).
- Every filter option maps to a registry-supported combination.

## References
- [PRD](../PRD.md)
- [Navigation design](../DESIGN.md#navigation-design)
