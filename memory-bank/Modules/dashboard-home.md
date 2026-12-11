# Dashboard Home

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

**Current scope:** This dashboard is now UDISE+ at `/udise-plus`; Equity
Planning is the landing page at `/`. Standalone Indicators category pages and
their main navigation entry have been removed.

## Purpose
Single scrolling UDISE+ page. [UDISE+](../../src/app/udise-plus/page.tsx) composes [Home sections](../../src/components/home-sections.tsx): separate source/year pills above Explore indicators, KPIs, two school-count charts, district selector/map, and the Inclusion and Finance reports above Data Sources. The district selector shares a row with the map heading on wider screens and wraps on narrow screens. Technical data notes/definitions, the duplicate district-search panel and the overview table are removed (DEC-026).

## In scope
- UP summary KPI cards and charts, generated from the indicator registry (FR-001).
- Source period and coverage labels on every KPI card (FR-023, FR-025).
- Ten icon-labelled Explore indicators buttons and source names in the first section; Home and Comparison are the only primary menu entries (FR-002).
- State factsheet exports and all 75 district factsheet destinations remain; the school-count overview has no CSV action. Source definitions/provenance are retained in metadata and exports, not Home anchors.

## Out of scope
- Any India or other-state view (DEC-003).
- Live data ingestion or a database (DEC-008).
- Choosing a KPI set without the registry (see open items).

## Source tables and indicators
- Verified current home data: WB-UP Tab-1 district workbook, with 75-district values and a separate Uttar Pradesh total. Additional candidate tables include WB-UP-T2, T7, T8, and T9; publish them only after their source bindings, units, periods, and semantics are verified.
- Example indicators verified in [indicator-registry.csv](../Data/indicator-registry.csv):
  - `IND-T2-ALL-MANAGEMENT-TOTAL`
  - `IND-T7-ALL-MANAGEMENT-TOTAL-SCHOOLS`
  - `IND-T9-ALL-MANAGEMENT-NUMBER-OF-TEACHERS-TOTAL`
- Verified UP observations from either workbook are eligible (DEC-003, DEC-021), but no additional home KPI is considered verified until its binding is resolved.

## Requirements
- FR: FR-001, FR-002, FR-023, FR-025
- NFR: NFR-001, NFR-002, NFR-004, NFR-005, NFR-016

## Open questions and risks
- RISK-014: mixed source families and reference periods can produce false comparisons on the home cards.
- RISK-007: unit and scale of bindings must be verified (OQ-010) before any value is shown.
- OQ-010: exact unit scale for flagged bindings.

## Verification (planned)
- Each KPI card traces to a registry ID and a period label (AC-005).
- Layout is checked at the widths in NFR-005.

## References
- [PRD](../PRD.md)
- [Navigation design](../DESIGN.md#navigation-design)
- [Routing architecture](../Architecture/routing-architecture.md)
- [current status and verification policy](../PRD.md#implementation-status-and-verification)
