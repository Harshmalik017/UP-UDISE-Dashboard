# Navigation and Layout

**Status:** Implemented local preview; complete module acceptance remains open. See [current status](../PRD.md#implementation-status-and-verification) and [current status and verification policy](../PRD.md#implementation-status-and-verification).

**Current scope:** The standalone Indicators category pages and their main
navigation link are removed. Home is Equity Planning; the former Home is
available as UDISE+ (`/udise-plus`), alongside Comparison. The legacy
`/equity-planning` route redirects to Home. District factsheets retain their
inline topic reports.

## Purpose
Defines the shared header with Home and Comparison only, mobile dialog, breadcrumbs, skip link and disclaimer footer. Scrolling Home contains Overview, district discovery, State factsheet and data notes; its first section links to ten analytics topics. Individual district factsheets remain. No standalone download/context page or sidebar remains (DEC-025).

## In scope
- Global navigation entries (FR-002).
- Responsive layout at defined widths (NFR-005).
- Keyboard operation and visible focus (NFR-002).
- Accessibility basics: no colour-only meaning (NFR-004), reduced motion (NFR-003).

## Out of scope
- Hindi navigation (NFR-014, DEC-002).
- Non-UP sections (DEC-003).

## Source tables and indicators
- None verified. Navigation does not read workbook data.

## Requirements
- FR: FR-002
- NFR: NFR-001, NFR-002, NFR-003, NFR-004, NFR-005, NFR-014, NFR-016
- DEC: DEC-015 (claymorphism is a surface treatment; WCAG 2.2 AA governs)

## Open questions and risks
- DEC-015: visual style must not reduce contrast or focus visibility.
- DEC-024 approves the illustrative local SVG map; public rights and official-boundary certification remain open.
- The design source is [navigation.md](../DESIGN.md#navigation-design). Its route names must match the module filenames in this folder.

## Verification (planned)
- Every navigation target resolves to a route (FR-002).
- Keyboard-only traversal and focus visibility are checked (NFR-002).

## References
- [Navigation design](../DESIGN.md#navigation-design)
- [Routing architecture](../Architecture/routing-architecture.md)
- [PRD](../PRD.md)
