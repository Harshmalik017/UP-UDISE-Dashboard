# District Map

**Status:** Native SVG enabled for illustrative local use under DEC-024. DEC-027 simplifies Home to a full-card-width map below Overview's charts. All 75 keyboard-focusable district links, source periods, labels, no-data hatching and focus/hover values remain. Map dropdowns, legend, count, value list and explanatory paragraph are removed. Licence notices are displayed in a collapsible global footer section; limitations remain in the canonical [boundary evidence](../Data/boundary-source.md). Manual review, official-boundary certification and public rights remain open.

**Current route overlay:** The former Home map is on `/udise-plus`. Equity
Planning is Home and adds a selectable district map plus one map per
recommendation theme. These maps highlight named focus-list districts, not
indicator values or a comprehensive ranking; a district selector and named
lists provide alternatives to map interaction.

## Purpose
A map of the 75 UP districts. On Home and analytics, users open a district factsheet directly by clicking or keyboard-activating its map link. The Equity Planning explorer keeps district interactions on the same page while retaining focus and hover values. Home fills use the verified all-management school-count series; analytics maps retain the selected source series. Missing values retain hatching and explicit text in accessible labels and focus/hover values.

## In scope
- Data-backed fills, hover/focus values, click, keyboard selection and no-data state (FR-015, presentation override DEC-027).
- Routing to the district factsheet on selection (FR-004).

## Out of scope
- Boundary joins that depend on unverified GeoJSON (RISK-001).
- LGD or UDISE official code joins (DEC-009, OQ-003).

## Source tables and indicators
- Map values come from district-grain tables (WB-UP-T1 to WB-UP-T9, WB-UP-T11 to WB-UP-T24, WB-UP-T28 to WB-UP-T31, WB-UP-T41 to WB-UP-T47). Confirm in [table-inventory.csv](../Data/table-inventory.csv).
- Verified example indicator in [indicator-registry.csv](../Data/indicator-registry.csv): `IND-T2-ALL-MANAGEMENT-TOTAL`.
- District GeoJSON candidate: [staged NFHS source](../Data/boundary-source.md), not verified for lineage/licence, vintage, topology, CRS, or the full district crosswalk.

## Requirements
- FR: FR-004, FR-015, FR-022, FR-025
- NFR: NFR-001, NFR-002, NFR-004, NFR-005, NFR-016
- DEC: DEC-009, DEC-006

## Open questions and risks
- RISK-001: candidate GeoJSON is staged but map use and spatial joins are unverified.
- OQ-002: boundary source, licence, and administrative vintage are not decided.
- OQ-004: map rendering library (ADR pending).
- OQ-003: availability of official LGD and UDISE codes.
- RISK-005: Tab-10 is state and UT data. It must not appear as a district on the map.
- NFR-004: choropleth colour must not carry meaning alone.
- FR-022: missing districts render as no-data, never as a neighbour's value or zero.

## Verification (planned)
- All 75 districts appear once on the map (AC-004).
- No-data districts render the no-data state.

## References
- [PRD](../PRD.md)
- [Routing architecture](../Architecture/routing-architecture.md)
