# Component architecture

**Status: Implemented local components; full acceptance pending.** The inventory below names the retained implementation, not speculative wrapper APIs. See [current status](../PRD.md#implementation-status-and-verification).

Related: [frontend-architecture](frontend-architecture.md), [routing-architecture](routing-architecture.md), [export-architecture](export-architecture.md), [map-architecture](map-architecture.md).

## Component rules

- Server containers use verified data loaders and construct typed props; client components do not import server loaders.
- A component receives only the data for its scope; no component receives the full partitioned data set.
- Analytics charts retain table equivalents; DEC-026 explicitly removes the overview table. The map retains its accessible district-value links.
- Unsupported content retains reasons in metadata and exports; DEC-026 removes the separate on-screen availability ledger.
- Missing values render through the no-data component, never as zero or as a state value (FR-022).

## Inventory

| Component | Purpose | Requirements | Status |
|---|---|---|---|
| `RootLayout`, `AppNavigation`, `MobileNavigation`, `NavLinks`, `HeaderSignOut`, `InactivitySignOut`, `AppDialogPopup` | Skip link, header, sidebar, mobile drawer, sign-out dialog, inactivity timeout and the shared dialog wrapper | FR-002, FR-020 | Implemented; manual review pending |
| `AppFooter` | Disclaimer, official portal, Licences and attribution; rendered by the login page | FR-020 | Implemented |
| `EquityDistrictPlanning`, `EquityIndicatorsDialog`, `MapLabels`, `useFocusEvidenceConnector` | District-wise Gaps and Indicator-Wise views and their map helpers | FR-002, FR-015 | Implemented; manual review pending |
| `OverviewSection`, `DistrictsSection`, `StateSection` | Sequential Home content without tabs | FR-001, FR-003, FR-015 | Implemented server composition |
| `SchoolLevelChart`, `HistoryChart`, `SeriesViews` | Source-backed numeric/categorical charts with table equivalents | FR-001, NFR-004 | Implemented; manual review pending |
| `Factsheet` | Full published observations and exports for state or district; embedded state heading hierarchy | FR-003, FR-005 | Implemented; broader acceptance partial |
| `AnalyticsPanel`, `AnalyticsFilters` | Source-aware filters, matching selections and exports inside factsheets | FR-016 | Implemented |
| `ObservationTable` | Values, raw-marker explanation, periods and public source labels | FR-022, NFR-002 | Implemented |
| `ValidationMessages` | Invalid filter feedback; withholding reasons remain in exports | FR-016, FR-021 | Implemented; separate omission component removed |
| `DistrictMap` | Indicator/district dropdowns, SVG, legend and district-value factsheet links | FR-004, FR-015 | Illustrative local use under DEC-024; duplicate DistrictList removed |
| `ExportControls`, `PdfReport` | Shared PDF/CSV/dictionary downloads; no hub-only wrapper | FR-018, FR-019 | Implemented; full spike acceptance partial |
| Source/year card and footer | Concise source periods, disclaimer and attribution; technical notes/definition UI removed | FR-020 | Implemented under DEC-026 |

## Module containers

Each analytics module is a route-level container that composes the components above. Module list and status are in [routing-architecture](routing-architecture.md).

## Shared patterns

- **Unit-aware display.** Shared catalogue formatters never convert currency or percentage scales silently.
- **Categorical data.** PGI grades use a category component, not a numeric bar or rank.
- **Responsive variants** are pending defined test widths (NFR-005).

## Not included

- Individual school record components (FR-006 is aggregate-only).
- Hindi-specific components (deferred, NFR-014).
